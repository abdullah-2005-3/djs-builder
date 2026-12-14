const {
  EmbedBuilder,
  ChannelType,
  AuditLogEvent,
  PermissionsBitField,
} = require("discord.js");

let _LogModel = null;
function getLogModel() {
  if (_LogModel) return _LogModel;
  const { Schema, model, models } = require("mongoose");
  const logschema = new Schema({
    guildId: { type: String, required: true, unique: true },
    channelId: String,
    channels: Object,
    colors: Object,
    disable: Array,
  });
  _LogModel = models.Log || model("Log", logschema);
  return _LogModel;
}

// Per-client isolated config map (safe for multi-bot processes!)
const clientLogConfigMap = new WeakMap();
let latestLogConfigData = {
  databaseEnabled: false,
  configs: [],
};

function getLogConfigData(client) {
  if (client && clientLogConfigMap.has(client)) {
    return clientLogConfigMap.get(client);
  }
  return latestLogConfigData;
}

async function log(client, mine_data) {
  const { inviteTracker } = require("discord-inviter");
  const tracker = new inviteTracker(client);

  let Data;
  let isDatabaseMode = false;

  const logConfigData = {
    databaseEnabled: false,
    configs: [],
    clearCache: null,
  };

  if (Array.isArray(mine_data)) {
    Data = mine_data;
    isDatabaseMode = false;
    logConfigData.databaseEnabled = false;
    logConfigData.configs = mine_data;
  } else if (mine_data && mine_data.database) {
    Data = getLogModel();
    isDatabaseMode = true;
    logConfigData.databaseEnabled = true;
    logConfigData.configs = [];
  } else if (mine_data && mine_data.Data) {
    Data = mine_data.Data || [];
    isDatabaseMode = false;
    logConfigData.databaseEnabled = false;
    logConfigData.configs = mine_data.Data || [];
  } else {
    Data = [];
    isDatabaseMode = false;
    logConfigData.databaseEnabled = false;
    logConfigData.configs = [];
  }

  ////////////////////! cache ////////////////////
  const dataCache = new Map();

  function clearCache(guildId) {
    if (guildId) {
      dataCache.delete(guildId);
    } else {
      dataCache.clear();
    }
  }

  logConfigData.clearCache = clearCache;
  clientLogConfigMap.set(client, logConfigData);
  latestLogConfigData = logConfigData;

  async function getCachedData(guildId) {
    if (dataCache.has(guildId)) {
      return dataCache.get(guildId);
    }
    let data;
    if (isDatabaseMode) {
      data = await Data.findOne({ guildId }).catch(() => null);
    } else {
      data = Data.find((c) => c.guildId === guildId);
    }
    if (data) dataCache.set(guildId, data);
    return data;
  }

  ////////////////////? check ////////////////////
  async function check(type, key, fetched, auditType = null) {
    if (!key?.guild) return null;
    const chack = await getCachedData(key.guild.id);
    if (!chack) return null;

    if (chack.disable?.includes(type)) return null;

    const channelId = (chack.channels && chack.channels[type]) || chack.channelId;
    if (!channelId) return null;

    const channel = key.guild.channels.cache.get(channelId);
    if (!channel) return null;

    const color = chack.colors?.[type] || false;
    if (!fetched) {
      return { channel, color, data: chack, log: null };
    }

    let entry = null;
    try {
      const auditOptions = auditType ? { limit: 1, type: auditType } : { limit: 1 };
      const fetchedLogs = await channel.guild.fetchAuditLogs(auditOptions);
      entry = fetchedLogs.entries.first() || null;
    } catch {
      // Missing ViewAuditLog permission or rate-limited — continue gracefully
      entry = null;
    }

    return { channel, color, data: chack, log: entry };
  }

  ////////////////////* send ////////////////////
  function createLogEmbed(title, description, color, fields = [], thumbnail = null, timestamp = true) {
    const embed = new EmbedBuilder().setTitle(title).setColor(color);
    if (description) {
      embed.setDescription(
        description.length > 4000 ? description.slice(0, 4000) + "..." : description,
      );
    }
    if (fields.length > 0) embed.addFields(fields);
    if (thumbnail) embed.setThumbnail(thumbnail);
    if (timestamp) embed.setTimestamp();
    return embed;
  }

  async function sendLogEmbed(data, embed) {
    try {
      await data.channel.send({ embeds: [embed] });
    } catch (error) {
      console.error("Error sending log embed:", error.message || error);
    }
  }

  /////////////////messages ✉️
  client.on("messageDelete", async (message) => {
    try {
      if (!message?.guild || message.author?.bot) return;
      const data = await check("messageDelete", message, true, AuditLogEvent.MessageDelete);
      if (!data) return;

      let executor = message.author || "Unknown";
      if (
        data.log &&
        data.log.target?.id === message.author?.id &&
        Date.now() - data.log.createdTimestamp < 5000
      ) {
        executor = data.log.executor || executor;
      }

      const contentText = message.content || "*[No text / Uncached]*";
      const embed = createLogEmbed(
        "Message Deleted ! ❌",
        `**- Message Author : ${message.author || "Unknown"}\n\n- Deleted By : ${executor}\n- Message Channel:** ${message.channel}\n- Message Content :\n ${contentText}\n\n> Message Data : \n - Embeds : ${message.embeds?.length || 0}\n - Attachments : ${message.attachments?.size || 0}`,
        data.color || "Red",
        [],
        message.author?.displayAvatarURL?.({ dynamic: true }) || null,
      );
      await sendLogEmbed(data, embed);
    } catch (e) {
      console.error("Log messageDelete error:", e.message || e);
    }
  });

  client.on("messageUpdate", async (oldMessage, newMessage) => {
    try {
      if (!oldMessage?.guild || newMessage?.author?.bot) return;
      if (oldMessage.content === newMessage.content) return;
      if (!oldMessage.content || !newMessage.content) return;

      const data = await check("messageUpdate", oldMessage, false);
      if (!data) return;

      const embed = createLogEmbed(
        "Message Edited! ⚠️",
        `**> Old Message:\n${oldMessage.content}\n\n> New Message:\n${newMessage.content}\n\n> Message Channel: <#${newMessage.channel.id}>\n\nMessage Link: [here](${newMessage.url})\n\nSent By: ${newMessage.author}**`,
        data.color || "Yellow",
        [],
        newMessage.author?.displayAvatarURL?.({ dynamic: true }) || null,
      );
      await sendLogEmbed(data, embed);
    } catch (e) {
      console.error("Log messageUpdate error:", e.message || e);
    }
  });

  /////////////////channel 📁
  client.on("channelCreate", async (channel) => {
    try {
      const data = await check("channelCreate", channel, true, AuditLogEvent.ChannelCreate);
      if (!data) return;

      const executor = data.log?.executor || null;
      if (executor?.bot) return;

      const fields = [
        { name: "Name", value: channel.name, inline: false },
        { name: "Type", value: String(ChannelType[channel.type] ?? channel.type), inline: false },
        { name: "Category", value: channel.parent ? channel.parent.name : "None", inline: false },
        { name: "Created By", value: executor ? executor.toString() : "Unknown", inline: false },
        { name: "Channel ID", value: channel.id, inline: false },
      ];

      const embed = createLogEmbed(
        "📁 Channel Created ! ✅",
        null,
        data.color || "Green",
        fields,
        executor?.displayAvatarURL?.({ dynamic: true }) || null,
      );
      await sendLogEmbed(data, embed);
    } catch (e) {
      console.error("Log channelCreate error:", e.message || e);
    }
  });

  client.on("channelDelete", async (channel) => {
    try {
      const data = await check("channelDelete", channel, true, AuditLogEvent.ChannelDelete);
      if (!data) return;

      const executor = data.log?.executor || null;
      const embed = createLogEmbed(
        "📁 Channel Deleted ! ❌",
        `**Channel Name: ${channel.name}\n\nType: ${ChannelType[channel.type] ?? channel.type}\n\nChannel ID: ${channel.id}\n\nDeleted By: ${executor || "Unknown"}**`,
        data.color || "Red",
        [],
        executor?.displayAvatarURL?.({ dynamic: true }) || null,
      );
      await sendLogEmbed(data, embed);
    } catch (error) {
      console.error("Log channelDelete error:", error.message || error);
    }
  });

  client.on("channelUpdate", async (oldChannel, newChannel) => {
    try {
      const data = await check("channelUpdate", newChannel, true, AuditLogEvent.ChannelUpdate);
      if (!data) return;

      const executor = data.log?.executor || null;
      let descriptionText = "";

      if (oldChannel.name !== newChannel.name) {
        descriptionText += `**Name:** Changed from \`${oldChannel.name}\` to \`${newChannel.name}\`\n`;
      }

      const oldOverwrites = oldChannel.permissionOverwrites?.cache;
      const newOverwrites = newChannel.permissionOverwrites?.cache;
      const changes = [];

      if (oldOverwrites && newOverwrites) {
        newOverwrites.forEach((newOverwrite, id) => {
          const oldOverwrite = oldOverwrites.get(id);

          if (!oldOverwrite) {
            if (newOverwrite.allow.bitfield !== 0n) {
              changes.push(
                `✅ Allowed to <@&${id}>: \`${newOverwrite.allow.toArray().join("`, `")}\``,
              );
            }
            if (newOverwrite.deny.bitfield !== 0n) {
              changes.push(
                `⛔ Denied to <@&${id}>: \`${newOverwrite.deny.toArray().join("`, `")}\``,
              );
            }
            return;
          }

          const addedAllow = newOverwrite.allow.bitfield & ~oldOverwrite.allow.bitfield;
          const removedAllow = oldOverwrite.allow.bitfield & ~newOverwrite.allow.bitfield;
          const addedDeny = newOverwrite.deny.bitfield & ~oldOverwrite.deny.bitfield;
          const removedDeny = oldOverwrite.deny.bitfield & ~newOverwrite.deny.bitfield;

          if (addedAllow) {
            changes.push(
              `✅ Added allow for <@&${id}>: \`${new PermissionsBitField(addedAllow).toArray().join("`, `")}\``,
            );
          }
          if (removedAllow) {
            changes.push(
              `❌ Removed allow for <@&${id}>: \`${new PermissionsBitField(removedAllow).toArray().join("`, `")}\``,
            );
          }
          if (addedDeny) {
            changes.push(
              `⛔ Added deny for <@&${id}>: \`${new PermissionsBitField(addedDeny).toArray().join("`, `")}\``,
            );
          }
          if (removedDeny) {
            changes.push(
              `❗ Removed deny for <@&${id}>: \`${new PermissionsBitField(removedDeny).toArray().join("`, `")}\``,
            );
          }
        });
      }

      if (changes.length > 0) {
        descriptionText += `**Permission Changes:**\n${changes.join("\n")}\n`;
      }

      if (descriptionText !== "") {
        const fields = [
          {
            name: "Updated By :",
            value: executor ? executor.toString() : "Unknown",
            inline: false,
          },
        ];

        const embed = createLogEmbed(
          `📁 Channel Updated ! ⚠️: "${newChannel.name}"`,
          descriptionText,
          data.color || "Blue",
          fields,
          newChannel.guild.iconURL(),
        );
        await sendLogEmbed(data, embed);
      }
    } catch (error) {
      console.error("Log channelUpdate error:", error.message || error);
    }
  });

  /////////////////member 🧑
  client.on("guildMemberRemove", async (member) => {
    try {
      const data = await check("guildMemberRemove", member, true, AuditLogEvent.MemberKick);
      if (!data) return;

      const kickLog = data.log;
      const isKicked =
        kickLog?.target?.id === member.id &&
        Date.now() - kickLog.createdTimestamp < 5000;

      if (isKicked) {
        const executor = kickLog.executor || "Unknown";
        const embed = createLogEmbed(
          "👟 Member Kicked",
          `**<@${member.id}> was kicked by ${executor}**`,
          "Red",
          [],
          member.user?.displayAvatarURL?.({ dynamic: true }) || null,
        );
        await sendLogEmbed(data, embed);
      } else {
        let timeStr = "Unknown";
        if (member.joinedAt) {
          const duration = Math.max(0, Date.now() - member.joinedAt.getTime());
          const days = Math.floor(duration / (1000 * 60 * 60 * 24));
          const hours = Math.floor((duration % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          const minutes = Math.floor((duration % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((duration % (1000 * 60)) / 1000);
          timeStr = `${days}d ${hours}h ${minutes}m ${seconds}s`;
        }

        const embed = createLogEmbed(
          "🚪 Member Left",
          `<@${member.id}> left the server.\n\nTime in server:\n**${timeStr}**`,
          data.color || "DarkRed",
          [],
          member.user?.displayAvatarURL?.({ dynamic: true }) || null,
        );
        await sendLogEmbed(data, embed);
      }
    } catch (err) {
      console.error("❌ Error in guildMemberRemove event:", err.message || err);
    }
  });

  tracker.on("guildMemberAdd", async (member, inviter, invite) => {
    try {
      const data = await check("guildMemberAdd", member, false);
      if (!data) return;

      const embed = createLogEmbed(
        "🎉 Member Joined",
        `**- ${member} joined the server\n\n- Invited by ${inviter || "Unknown"} \n\n- Invite Link: ${invite?.code ? `https://discord.gg/${invite.code}` : "Unknown"}**`,
        data.color || "Green",
        [],
        member.user?.displayAvatarURL?.({ dynamic: true }) || null,
      );
      await sendLogEmbed(data, embed);
    } catch (e) {
      console.error("Log guildMemberAdd error:", e.message || e);
    }
  });

  client.on("guildBanAdd", async (ban) => {
    try {
      const data = await check("guildBanAdd", ban, true, AuditLogEvent.MemberBanAdd);
      if (!data) return;
      const executor = data.log?.executor || "Unknown";

      const embed = createLogEmbed(
        "New Member Banned ! ✈",
        `**<@${ban.user.id}> Was Banned By ${executor}**`,
        data.color || "Blue",
        [],
        ban.user.displayAvatarURL({ dynamic: true }),
      );
      await sendLogEmbed(data, embed);
    } catch (e) {
      console.error("Log guildBanAdd error:", e.message || e);
    }
  });

  client.on("guildBanRemove", async (ban) => {
    try {
      const data = await check("guildBanRemove", ban, true, AuditLogEvent.MemberBanRemove);
      if (!data) return;
      const executor = data.log?.executor || "Unknown";

      const embed = createLogEmbed(
        "New Member Unbanned ! 🤗",
        `**<@${ban.user.id}> Was Unbanned By ${executor}**`,
        data.color || "Green",
        [],
        ban.user.displayAvatarURL({ dynamic: true }),
      );
      await sendLogEmbed(data, embed);
    } catch (e) {
      console.error("Log guildBanRemove error:", e.message || e);
    }
  });

  /////////////////role 🏅
  client.on("roleCreate", async (role) => {
    try {
      const data = await check("roleCreate", role, true, AuditLogEvent.RoleCreate);
      if (!data) return;
      const executor = data.log?.executor || null;
      const embed = createLogEmbed(
        "🛠️ 🏅 Role Created ! ✅",
        `**Role Name : ${role}\n\nRole ID : ${role.id}\n\nCreated By : ${executor || "Unknown"}**`,
        role.hexColor && role.hexColor !== "#000000" ? role.hexColor : "Green",
        [],
        executor?.displayAvatarURL?.({ dynamic: true }) || null,
      );
      await sendLogEmbed(data, embed);
    } catch (e) {
      console.error("Log roleCreate error:", e.message || e);
    }
  });

  client.on("roleDelete", async (role) => {
    try {
      const data = await check("roleDelete", role, true, AuditLogEvent.RoleDelete);
      if (!data) return;
      const executor = data.log?.executor || null;
      const embed = createLogEmbed(
        "🛠️ 🏅 Role Deleted ! ❌",
        `**Role Name : ${role.name}\n\nRole ID : ${role.id}\n\nDeleted By : ${executor || "Unknown"}**`,
        data.color || "Red",
        [],
        executor?.displayAvatarURL?.({ dynamic: true }) || null,
      );
      await sendLogEmbed(data, embed);
    } catch (e) {
      console.error("Log roleDelete error:", e.message || e);
    }
  });

  client.on("roleUpdate", async (oldRole, newRole) => {
    try {
      const data = await check("roleUpdate", newRole, true, AuditLogEvent.RoleUpdate);
      if (!data) return;

      const executor = data.log?.executor || null;
      let descriptionText = "";

      if (oldRole.hexColor !== newRole.hexColor) {
        descriptionText += `**Color:** Changed from \`${oldRole.hexColor.toUpperCase()}\` to \`${newRole.hexColor.toUpperCase()}\`\n`;
      }

      const oldPerms = new PermissionsBitField(oldRole.permissions);
      const newPerms = new PermissionsBitField(newRole.permissions);
      const addedPerms = newPerms.bitfield & ~oldPerms.bitfield;
      const removedPerms = oldPerms.bitfield & ~newPerms.bitfield;

      if (addedPerms || removedPerms) {
        descriptionText += "**Permissions:**\n";
        if (addedPerms) {
          descriptionText += `\`Added ✅\`: \`${new PermissionsBitField(addedPerms).toArray().join("`, `")}\`\n`;
        }
        if (removedPerms) {
          descriptionText += `\`Removed ⛔\`: \`${new PermissionsBitField(removedPerms).toArray().join("`, `")}\`\n`;
        }
      }

      if (oldRole.name !== newRole.name) {
        descriptionText += `**Name:**\nOld: \`${oldRole.name}\`\nNew: \`${newRole.name}\`\n`;
      }

      const thumbnail = newRole.iconURL() || newRole.guild.iconURL();
      if (descriptionText !== "") {
        const fields = [
          {
            name: "Updated By:",
            value: executor ? executor.toString() : "Unknown",
            inline: false,
          },
        ];

        const embed = createLogEmbed(
          `🏅 Role Updated: "${newRole.name}"`,
          descriptionText,
          newRole.hexColor && newRole.hexColor !== "#000000" ? newRole.hexColor : "Blue",
          fields,
          thumbnail,
        );
        await sendLogEmbed(data, embed);
      }
    } catch (e) {
      console.error("Log roleUpdate error:", e.message || e);
    }
  });

  client.on("guildMemberUpdate", async (oldMember, newMember) => {
    try {
      const removedRoles = oldMember.roles.cache.filter(
        (role) => !newMember.roles.cache.has(role.id),
      );
      const addedRoles = newMember.roles.cache.filter(
        (role) => !oldMember.roles.cache.has(role.id),
      );
      if (removedRoles.size === 0 && addedRoles.size === 0) return;

      const data = await check("guildMemberUpdate", newMember, true, AuditLogEvent.MemberRoleUpdate);
      if (!data) return;
      const executor = data.log?.executor || "Unknown";

      if (removedRoles.size > 0) {
        const embed = createLogEmbed(
          "🏅 Member Role Removed ! ❌",
          `**Role : ${removedRoles.map((r) => r).join(", ")}\n\nRemoved From : ${newMember.user}\n\nRemoved By : ${executor}**`,
          data.color || "Red",
          [],
          newMember.user.displayAvatarURL({ dynamic: true }),
        );
        await sendLogEmbed(data, embed);
      }

      if (addedRoles.size > 0) {
        const embed = createLogEmbed(
          "🏅 Member Role Added ! ✅",
          `**Role : ${addedRoles.map((r) => r).join(", ")}\n\nAdded To : <@${newMember.user.id}>\n\nAdded By : ${executor}**`,
          data.color || "Gold",
          [],
          newMember.user.displayAvatarURL({ dynamic: true }),
        );
        await sendLogEmbed(data, embed);
      }
    } catch (e) {
      console.error("Log guildMemberUpdate error:", e.message || e);
    }
  });

  /////////////////voice 🎤
  client.on("voiceStateUpdate", async (oldState, newState) => {
    try {
      if (oldState.member?.user?.bot || newState.member?.user?.bot) return;
      if (oldState.channelId === newState.channelId) return;

      const data = await check("voiceStateUpdate", newState, false);
      if (!data) return;

      const user = newState.member?.user || oldState.member?.user;
      if (!user) return;

      if (!oldState.channelId && newState.channelId) {
        const embed = createLogEmbed(
          "🎤 Member Voice Connected ! ✅",
          `**${user} has joined voice channel \n- Channel: ${newState.channel}**`,
          data.color || "Green",
          [],
          user.displayAvatarURL({ dynamic: true }),
        );
        return await sendLogEmbed(data, embed);
      }

      if (oldState.channelId && !newState.channelId) {
        const embed = createLogEmbed(
          "🎤 Member Voice Disconnected ! ❌",
          `**- ${user} has disconnected\n- from voice channel ${oldState.channel}**`,
          data.color || "Red",
          [],
          user.displayAvatarURL({ dynamic: true }),
        );
        return await sendLogEmbed(data, embed);
      }

      const embed = createLogEmbed(
        "🎤 Member Voice Moved ! 🔁",
        `**${user} has moved\nfrom ${oldState.channel} to ${newState.channel}**`,
        data.color || "Blue",
        [],
        user.displayAvatarURL({ dynamic: true }),
      );
      return await sendLogEmbed(data, embed);
    } catch (e) {
      console.error("Log voiceStateUpdate error:", e.message || e);
    }
  });

  /////////////////invite 👥
  client.on("inviteCreate", async (invite) => {
    try {
      const data = await check("inviteCreate", invite, true, AuditLogEvent.InviteCreate);
      if (!data) return;
      const executor = data.log?.executor || invite.inviter || null;
      const embed = createLogEmbed(
        "🔗 Invite Created ! ✅",
        `**Invite Url : ${invite.url}\n\nCreated By : ${executor || "Unknown"}**`,
        data.color || "Gold",
        [],
        executor?.displayAvatarURL?.({ dynamic: true }) || null,
      );
      await sendLogEmbed(data, embed);
    } catch (error) {
      console.error("Log inviteCreate error:", error.message || error);
    }
  });

  /////////////////emoji 😀
  client.on("emojiCreate", async (emoji) => {
    try {
      const data = await check("emojiCreate", emoji, true, AuditLogEvent.EmojiCreate);
      if (!data) return;
      const executor = data.log?.executor || null;

      const fields = [
        { name: "Emoji", value: `${emoji}`, inline: false },
        { name: "Emoji Name", value: `\`${emoji.name}\``, inline: false },
        { name: "Emoji ID", value: `\`${emoji.id}\``, inline: false },
        { name: "Animated", value: emoji.animated ? "Yes" : "No", inline: false },
        { name: "Uploader", value: executor?.toString() || "Unknown", inline: false },
      ];

      const embed = createLogEmbed(
        "😀 New Emoji Added",
        "A new emoji has been added to the server!",
        data.color || "Green",
        fields,
        emoji.imageURL(),
      );
      await sendLogEmbed(data, embed);
    } catch (e) {
      console.error("Log emojiCreate error:", e.message || e);
    }
  });

  client.on("emojiDelete", async (emoji) => {
    try {
      const data = await check("emojiDelete", emoji, true, AuditLogEvent.EmojiDelete);
      if (!data) return;
      const executor = data.log?.executor || null;

      const fields = [
        { name: "Emoji Name", value: `\`${emoji.name}\``, inline: false },
        { name: "Emoji ID", value: `\`${emoji.id}\``, inline: false },
        { name: "Deleted by", value: executor?.toString() || "Unknown", inline: false },
      ];

      const embed = createLogEmbed(
        "🚫 Emoji Deleted",
        "An emoji was deleted from the server.",
        data.color || "Red",
        fields,
        emoji.imageURL(),
      );
      await sendLogEmbed(data, embed);
    } catch (e) {
      console.error("Log emojiDelete error:", e.message || e);
    }
  });

  client.on("emojiUpdate", async (oldEmoji, newEmoji) => {
    try {
      const data = await check("emojiUpdate", newEmoji, true, AuditLogEvent.EmojiUpdate);
      if (!data) return;
      const executor = data.log?.executor || null;

      const fields = [
        { name: "Old Emoji Name", value: `\`${oldEmoji.name}\``, inline: false },
        { name: "New Emoji Name", value: `\`${newEmoji.name}\``, inline: false },
        { name: "Emoji ID", value: `\`${newEmoji.id}\``, inline: false },
        { name: "Updated by", value: executor?.toString() || "Unknown", inline: false },
      ];

      const embed = createLogEmbed(
        "🔄 Emoji Updated",
        "An emoji has been updated in the server.",
        data.color || "Yellow",
        fields,
        newEmoji.imageURL(),
      );
      await sendLogEmbed(data, embed);
    } catch (e) {
      console.error("Log emojiUpdate error:", e.message || e);
    }
  });

  /////////////////Sticker 📜
  client.on("stickerCreate", async (sticker) => {
    try {
      const data = await check("stickerCreate", sticker, true, AuditLogEvent.StickerCreate);
      if (!data) return;
      const executor = data.log?.executor || null;

      const fields = [
        { name: "Sticker Name", value: `\`${sticker.name}\``, inline: false },
        { name: "Sticker ID", value: `\`${sticker.id}\``, inline: false },
        { name: "Format Type", value: `\`${sticker.format}\``, inline: false },
        { name: "Uploader", value: executor?.toString() || "Unknown", inline: false },
      ];

      const embed = createLogEmbed(
        "✨ New Sticker Added",
        "A new sticker has been added to the server!",
        data.color || "Green",
        fields,
        sticker.url,
      );
      await sendLogEmbed(data, embed);
    } catch (e) {
      console.error("Log stickerCreate error:", e.message || e);
    }
  });

  client.on("stickerDelete", async (sticker) => {
    try {
      const data = await check("stickerDelete", sticker, true, AuditLogEvent.StickerDelete);
      if (!data) return;
      const executor = data.log?.executor || null;

      const fields = [
        { name: "Sticker Name", value: `\`${sticker.name}\``, inline: false },
        { name: "Sticker ID", value: `\`${sticker.id}\``, inline: false },
        { name: "Deleted by", value: executor?.toString() || "Unknown", inline: false },
      ];

      const embed = createLogEmbed(
        "🚫 Sticker Deleted",
        "A sticker was deleted from the server.",
        data.color || "Red",
        fields,
        sticker.url,
      );
      await sendLogEmbed(data, embed);
    } catch (e) {
      console.error("Log stickerDelete error:", e.message || e);
    }
  });

  client.on("stickerUpdate", async (oldSticker, newSticker) => {
    try {
      const data = await check("stickerUpdate", newSticker, true, AuditLogEvent.StickerUpdate);
      if (!data) return;
      const executor = data.log?.executor || null;

      const fields = [
        { name: "Sticker ID", value: `\`${newSticker.id}\``, inline: false },
        { name: "Updated by", value: executor?.toString() || "Unknown", inline: false },
      ];

      if (oldSticker.name !== newSticker.name) {
        fields.push(
          { name: "Old Name 🏷", value: `\`${oldSticker.name}\``, inline: true },
          { name: "New Name 🏷", value: `\`${newSticker.name}\``, inline: true },
        );
      }

      if (oldSticker.description !== newSticker.description) {
        fields.push(
          { name: "Old Description 📜", value: `\`${oldSticker.description || "None"}\``, inline: true },
          { name: "New Description 📜", value: `\`${newSticker.description || "None"}\``, inline: true },
        );
      }

      if (oldSticker.tags !== newSticker.tags) {
        let os = oldSticker.tags;
        if (os?.length > 3) os = oldSticker.guild.emojis.cache.get(os) || os;

        let ns = newSticker.tags;
        if (ns?.length > 3) ns = newSticker.guild.emojis.cache.get(ns) || ns;

        fields.push(
          { name: "Old Tags ⚓", value: `${os}`, inline: true },
          { name: "New Tags ⚓", value: `${ns}`, inline: true },
        );
      }

      const embed = createLogEmbed(
        "🌀 Sticker Updated",
        "A sticker has been updated in the server.",
        data.color || "Yellow",
        fields,
        newSticker.url,
      );
      await sendLogEmbed(data, embed);
    } catch (e) {
      console.error("Log stickerUpdate error:", e.message || e);
    }
  });
}

const logExports = {
  log,
  getLogConfigData,
};

Object.defineProperty(logExports, "Log", {
  enumerable: true,
  configurable: true,
  get() {
    return getLogModel();
  },
});

module.exports = logExports;
