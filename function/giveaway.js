const mongoose = require("mongoose");
const { Schema, model, models } = mongoose;
const { EmbedBuilder } = require("discord.js");
const { CreateRow } = require("../function/function");

const giveawaySchema = new Schema({
  ended: { type: Boolean, default: false },
  guildId: { type: String, required: true },
  channelId: { type: String, required: true },
  messageId: { type: String, required: true },
  hoster: { type: String, required: true },
  endEmbed: { type: Object, required: true },
  winnerCount: { type: Number, default: 1 },
  prize: { type: String, required: true },
  winners: { type: Array, default: [] },
  paused: { type: Boolean, default: false },
  pausedTime: { type: Array, default: [] },
  endTime: { type: String, required: true },
  endType: String,
  reaction: {
    type: String,
    enum: ["reaction", "button"],
    default: "reaction",
  },
  requiredRoles: { type: [String], default: [] },
  users: { type: [String], default: [] },
});

giveawaySchema.index({ messageId: 1 });
giveawaySchema.index({ guildId: 1, ended: 1, paused: 1 });

const giveaway = models.giveaway || model("giveaway", giveawaySchema);

const activeCheckIntervals = new WeakMap();

async function fetchGiveawayMessage(client, g) {
  const guild = client.guilds.cache.get(g.guildId);
  if (!guild) return { error: "❌ Guild not found" };
  let channel = guild.channels.cache.get(g.channelId);
  if (!channel && typeof guild.channels.fetch === "function") {
    channel = await guild.channels.fetch(g.channelId).catch(() => null);
  }
  if (!channel) return { error: "❌ No Channel found" };
  const message = await channel.messages.fetch(g.messageId).catch(() => null);
  if (!message) return { error: "❌ No Message found" };
  return { guild, channel, message };
}

async function fetchAllReactionUsers(reaction) {
  const userIds = [];
  let after;
  while (true) {
    const opts = after ? { limit: 100, after } : { limit: 100 };
    const batch = await reaction.users.fetch(opts);
    if (!batch || batch.size === 0) break;
    for (const u of batch.values()) {
      if (!u.bot) userIds.push(u.id);
    }
    if (batch.size < 100) break;
    after = batch.lastKey();
  }
  return userIds;
}

async function filterRequiredRolesUsers(guild, userIds, requiredRoles) {
  if (!Array.isArray(requiredRoles) || requiredRoles.length === 0) return userIds;
  const eligible = [];
  for (const uid of userIds) {
    const member =
      guild.members.cache.get(uid) ||
      (await guild.members.fetch(uid).catch(() => null));
    if (member && requiredRoles.some((rid) => member.roles?.cache?.has(rid))) {
      eligible.push(uid);
    }
  }
  return eligible;
}

function formatGiveawayFieldValue(prize, winnerCount, timeValue, hosterId, requiredRoles = []) {
  const reqText =
    Array.isArray(requiredRoles) && requiredRoles.length > 0
      ? `\n- Required Roles: ${requiredRoles.map((r) => `<@&${r}>`).join(", ")}`
      : "";
  return `- Prize: ${prize}\n- Winner(s) : ${winnerCount}\n- Time : ${timeValue}\n- Hosted By : <@${hosterId}>${reqText}`;
}

////////////////////////////////* Start Giveaway 🎬

async function Gstart({
  context,
  endTime,
  winners,
  winers,
  channelId,
  prize,
  embed: {
    custom: Scustom = false,
    title: Stitle = false,
    description: Sdescription = false,
    color: Scolor = false,
    image: Simage = false,
    thumbnail: Sthumbnail = false,
  } = {},
  endEmbed: {
    custom: Ecustom = false,
    title: Etitle = false,
    description: Edescription = false,
    color: Ecolor = false,
    image: Eimage = false,
    thumbnail: Ethumbnail = false,
  } = {},
  reaction: {
    type = false,
    emoji = false,
    label = false,
    style = false,
    id = false,
  } = {},
  requirements: { requiredRoles = [] } = {},
}) {
  let winnerCount = winners ?? winers;
  if (!winnerCount) winnerCount = 1;
  if (!endTime) return { error: "End time is required." };
  if (!channelId) return { error: "Channel ID is required." };
  if (!context) return { error: "Context is required." };
  if (!prize) return { error: "Prize is required." };
  if (type === "reaction" && !emoji) return { error: "Emoji is required for reaction giveaways." };

  let row = [];
  if (type === "button") {
    row = CreateRow([
      [
        {
          id: id || "djs-builder-giveaway",
          style: style || 1,
          label: label,
          emoji: emoji,
        },
      ],
    ]);
  }

  let embed;
  if (Scustom) {
    embed = Scustom;
  } else {
    embed = new EmbedBuilder()
      .setTitle(Stitle || "🎉 Giveaway")
      .setColor(Scolor || "Yellow");

    if (Sdescription) embed.setDescription(Sdescription);
    if (Simage) embed.setImage(Simage);
    if (Sthumbnail) embed.setThumbnail(Sthumbnail);
  }

  let requirementsText = "";
  if (requiredRoles.length > 0) {
    requirementsText = `\n- Required Roles: ${requiredRoles
      .map((r) => `<@&${r}>`)
      .join(", ")}`;
  }

  const hosterObj = context.user ? context.user : context.author;

  embed.addFields({
    name: "🎉 Giveaway",
    value: `- Prize: ${prize}\n- Winner(s) : ${winnerCount}\n- Time : <t:${Math.floor(
      Number(endTime) / 1000,
    )}:R>\n- Hosted By : ${hosterObj}${requirementsText}`,
    inline: true,
  });

  let channel = context.guild?.channels.cache.get(channelId);
  if (!channel && typeof context.guild?.channels?.fetch === "function") {
    channel = await context.guild.channels.fetch(channelId).catch(() => null);
  }
  if (!channel) return { error: "❌ No Channel found" };

  try {
    const message = await channel.send({
      embeds: [embed],
      components: row,
    });

    let end_embed;
    if (Ecustom) {
      end_embed = new EmbedBuilder(Ecustom);
    } else {
      end_embed = new EmbedBuilder()
        .setTitle(Etitle || "🎉 Giveaway Ended")
        .setColor(Ecolor || "Green");

      if (Edescription) end_embed.setDescription(Edescription);
      if (Eimage) end_embed.setImage(Eimage);
      if (Ethumbnail) end_embed.setThumbnail(Ethumbnail);
    }

    end_embed.addFields({
      name: "🎉 Giveaway",
      value: `- Prize: ${prize}\n- Winner(s): ${winnerCount}\n- Time : <t:${Math.floor(
        Number(endTime) / 1000,
      )}:R>\n- Hosted By : ${hosterObj}`,
      inline: true,
    });

    await giveaway.create({
      guildId: context.guild.id,
      channelId,
      messageId: message.id,
      hoster: hosterObj.id,
      endTime: String(endTime),
      prize,
      endType: "",
      paused: false,
      pausedTime: [],
      winners: [],
      winnerCount,
      ended: false,
      reaction: type || "reaction",
      endEmbed: end_embed.toJSON(),
      users: [],
      requiredRoles,
    });

    if (type === "reaction" && emoji) await message.react(emoji).catch(() => {});
    return { success: true, messageId: message.id };
  } catch (e) {
    console.error("❌ Gstart error:", e);
    return { error: e.message };
  }
}

////////////////////////////////? Giveaway Check 📆

async function runGiveawayCheckOnce(client) {
  if (mongoose.connection.readyState !== 1) return;

  try {
    const giveaways = await giveaway.find({ ended: false, paused: false });
    const now = Date.now();
    for (const g of giveaways) {
      if (now >= Number(g.endTime)) {
        await giveaway_end(client, g);
      }
    }
  } catch (e) {
    if (
      e.name === "MongooseError" ||
      e.name === "MongoServerError" ||
      e.name === "MongoNetworkError"
    )
      return;
    console.error("❌ Giveaway check error:", e);
  }
}

async function Gcheck(client) {
  await runGiveawayCheckOnce(client);

  if (!activeCheckIntervals.has(client)) {
    const timer = setInterval(() => runGiveawayCheckOnce(client), 10 * 1000);
    if (typeof timer.unref === "function") timer.unref();
    activeCheckIntervals.set(client, timer);
  }
}

//////////////////////////////////* Giveaway Pick Winners (Fisher-Yates) 🎛️

function pickWinners(arr, count) {
  const pool = [...new Set(arr)];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.max(1, Number(count) || 1));
}

//////////////////////////////////! Giveaway End 📆

async function giveaway_end(client, g, type) {
  const found = await fetchGiveawayMessage(client, g);
  if (found.error) {
    // Mark orphaned giveaway as ended so it doesn't loop forever
    await giveaway.findOneAndUpdate(
      { messageId: g.messageId },
      { ended: true, endType: "Orphaned" },
    );
    return found;
  }
  const { guild, message } = found;

  try {
    let users_id = [];
    if (g.reaction === "reaction") {
      const reaction = message.reactions.cache.first();
      if (reaction) {
        users_id = await fetchAllReactionUsers(reaction);
        users_id = await filterRequiredRolesUsers(guild, users_id, g.requiredRoles);
      }
    } else {
      users_id = await filterRequiredRolesUsers(guild, g.users || [], g.requiredRoles);
    }

    if (!users_id.length) {
      await message.reply("❌ No Users found for this giveaway.").catch(() => {});
      await giveaway.findOneAndUpdate(
        { messageId: message.id },
        { ended: true, endType: type || "Time End" },
      );
      return;
    }

    const winners = pickWinners(users_id, g.winnerCount);

    await message
      .edit({
        embeds: [g.endEmbed],
        components: [],
      })
      .catch(() => {});

    await message
      .reply({
        content: `🎉 **Giveaway Ended!**\n> Winner(s):\n- <@${winners.join(">, <@")}>`,
      })
      .catch(() => {});

    await giveaway.findOneAndUpdate(
      { messageId: message.id },
      { ended: true, winners, endType: type || "Time End" },
    );
  } catch (e) {
    console.error("❌ giveaway_end error:", e);
  }
}

//////////////////////////////////! Giveaway Reroll 🔄️

async function Greroll(client, messageId) {
  const g = await giveaway.findOne({ messageId });
  if (!g) return { error: "❌ Giveaway Data Not Found" };

  const found = await fetchGiveawayMessage(client, g);
  if (found.error) return found;
  const { guild, message } = found;

  try {
    let users_id = [];
    if (g.reaction === "reaction") {
      const reaction = message.reactions.cache.first();
      if (reaction) {
        users_id = await fetchAllReactionUsers(reaction);
        users_id = await filterRequiredRolesUsers(guild, users_id, g.requiredRoles);
      }
    } else {
      users_id = await filterRequiredRolesUsers(guild, g.users || [], g.requiredRoles);
    }

    if (!users_id.length) {
      await message.reply("❌ No Users found for this giveaway.").catch(() => {});
      await giveaway.findOneAndUpdate({ messageId: message.id }, { ended: true });
      return { error: "❌ No Users found" };
    }

    const winners = pickWinners(users_id, g.winnerCount);

    await message.reply({
      content: `🔄️ **Giveaway Reroll!**\n> Winner(s):\n- <@${winners.join(">, <@")}>`,
    });

    const prevEndType = String(g.endType || "Time End");
    const match = prevEndType.match(/Reroll:\s*(\d+)\s*time\(s\)/i);
    const nextCount = match ? Number(match[1]) + 1 : 1;
    const baseEndType = prevEndType.replace(/\s*\|\s*Reroll:.*$/i, "").replace(/Reroll:.*$/i, "").trim() || "Time End";
    const new_endType = `${baseEndType} | Reroll: ${nextCount} time(s)`;

    await giveaway.findOneAndUpdate(
      { messageId },
      { winners, endType: new_endType },
    );
    return { success: true, winners };
  } catch (e) {
    console.error("❌ Greroll error:", e);
    return { error: e.message };
  }
}

////////////////////////////////? Giveaway LIST 📜

async function Glist(type = "all", guildId = null) {
  const filter = {};
  if (guildId) filter.guildId = guildId;
  if (type === "ended") filter.ended = true;
  else if (type === "active") {
    filter.ended = false;
    filter.paused = false;
  } else if (type === "paused") filter.paused = true;

  const giveaways = await giveaway.find(filter).sort({ endTime: -1 });

  return giveaways.map((g) => ({
    prize: g.prize,
    messageId: g.messageId,
    guildId: g.guildId,
    channelId: g.channelId,
    hoster: g.hoster,
    ended: g.ended,
    endTime: g.endTime,
    paused: g.paused,
    pausedTime: g.pausedTime,
    endType: g.endType,
    winners: g.winners,
    winnerCount: g.winnerCount,
    endEmbed: g.endEmbed,
  }));
}

////////////////////////////////* Giveaway Pause ⏸️

async function Gpause(client, messageId) {
  const g = await giveaway.findOne({ messageId });
  if (!g) return { error: "❌ Giveaway Data Not Found" };
  if (g.paused === true) return { error: "❌ Giveaway Already Paused" };
  if (g.ended === true) return { error: "❌ Giveaway Already Ended" };

  const found = await fetchGiveawayMessage(client, g);
  if (found.error) return found;
  const { message } = found;

  const embed0 = message.embeds?.[0];
  if (embed0?.data?.fields) {
    const updatedEmbed = EmbedBuilder.from(embed0);
    const fields = [...(updatedEmbed.data.fields || [])];
    const idx = fields.findIndex((f) => f.name === "🎉 Giveaway");
    if (idx !== -1) {
      fields[idx] = {
        ...fields[idx],
        value: formatGiveawayFieldValue(g.prize, g.winnerCount, "Paused ⏸️", g.hoster, g.requiredRoles),
      };
      updatedEmbed.setFields(fields);
      await message.edit({ embeds: [updatedEmbed] }).catch(() => {});
    }
  }

  const remaining = Math.max(0, Number(g.endTime) - Date.now());
  await giveaway.findOneAndUpdate(
    { messageId },
    { $push: { pausedTime: remaining }, paused: true },
  );
  return { success: true };
}

////////////////////////////////* Giveaway Resume ▶️

async function Gresume(client, messageId) {
  const g = await giveaway.findOne({ messageId });
  if (!g) return { error: "❌ Giveaway Data Not Found" };
  if (g.paused === false) return { error: "❌ Giveaway Is Not Paused" };
  if (g.ended === true) return { error: "❌ Giveaway Already Ended" };

  const found = await fetchGiveawayMessage(client, g);
  if (found.error) return found;
  const { message } = found;

  const lastRemaining = Number(g.pausedTime?.[g.pausedTime.length - 1]) || 0;
  const time = Date.now() + Math.max(0, lastRemaining);

  const embed0 = message.embeds?.[0];
  if (embed0?.data?.fields) {
    const updatedEmbed = EmbedBuilder.from(embed0);
    const fields = [...(updatedEmbed.data.fields || [])];
    const idx = fields.findIndex((f) => f.name === "🎉 Giveaway");
    if (idx !== -1) {
      fields[idx] = {
        ...fields[idx],
        value: formatGiveawayFieldValue(g.prize, g.winnerCount, `<t:${Math.floor(time / 1000)}:R>`, g.hoster, g.requiredRoles),
      };
      updatedEmbed.setFields(fields);
      await message.edit({ embeds: [updatedEmbed] }).catch(() => {});
    }
  }

  await giveaway.findOneAndUpdate(
    { messageId },
    { paused: false, endTime: String(time) },
  );
  return { success: true };
}

//////////////////////////////////////! Giveaway Delete 🗑

async function Gdelete(messageId) {
  const g = await giveaway.findOne({ messageId });
  if (!g) return { error: "❌ Giveaway Data Not Found" };

  await giveaway.findOneAndDelete({ messageId });
  return { delete: true, data: g };
}

////////////////////////////////////* Giveaway Add User

async function GaddUser(messageId, userId, guild) {
  const g = await giveaway.findOne({ messageId });
  if (!g) return { error: "❌ Giveaway Data Not Found" };
  if (g.ended) return { error: "❌ Giveaway Already Ended" };

  if (g.users?.includes(userId)) return { error: "❌ User Already Joined" };

  if (g.requiredRoles && g.requiredRoles.length > 0) {
    if (!guild) return { error: "❌ Guild object is required to check roles." };
    const member = await guild.members.fetch(userId).catch(() => null);
    if (!member) return { error: "❌ Member not found in guild." };

    const hasRole = g.requiredRoles.some((roleId) =>
      member.roles.cache.has(roleId),
    );
    if (!hasRole) {
      return {
        error: `❌ You need one of the following roles to join: ${g.requiredRoles
          .map((r) => `<@&${r}>`)
          .join(", ")}`,
      };
    }
  }

  await giveaway.findOneAndUpdate(
    { messageId },
    { $addToSet: { users: userId } },
  );
  return { success: true };
}

////////////////////////////////////! Giveaway Remove User

async function GremoveUser(messageId, userId) {
  const g = await giveaway.findOne({ messageId });
  if (!g) return { error: "❌ Giveaway Data Not Found" };
  if (!g.users?.includes(userId)) return { error: "❌ User Not Joined" };

  await giveaway.findOneAndUpdate(
    { messageId },
    { $pull: { users: userId } },
  );
  return { success: true };
}

////////////////////////////////////* Giveaway Add Time

async function GaddTime(messageId, client, time) {
  const g = await giveaway.findOne({ messageId });
  if (!g) return { error: "❌ Giveaway Data Not Found" };
  if (g.paused === true) return { error: "❌ Giveaway Already Paused" };
  if (g.ended === true) return { error: "❌ Giveaway Already Ended" };
  if (typeof time !== "number" || time <= 0)
    return { error: "❌ Invalid time provided" };

  const found = await fetchGiveawayMessage(client, g);
  if (found.error) return found;
  const { message } = found;

  const finalTime = Number(g.endTime) + Number(time);

  const embed0 = message.embeds?.[0];
  if (embed0?.data?.fields) {
    const updatedEmbed = EmbedBuilder.from(embed0);
    const fields = [...(updatedEmbed.data.fields || [])];
    const idx = fields.findIndex((f) => f.name === "🎉 Giveaway");
    if (idx !== -1) {
      fields[idx] = {
        ...fields[idx],
        value: formatGiveawayFieldValue(g.prize, g.winnerCount, `<t:${Math.floor(finalTime / 1000)}:R>`, g.hoster, g.requiredRoles),
      };
      updatedEmbed.setFields(fields);
      await message.edit({ embeds: [updatedEmbed] }).catch(() => {});
    }
  }

  await giveaway.findOneAndUpdate({ messageId }, { endTime: String(finalTime) });
  return { success: true };
}

////////////////////////////////////! Giveaway Remove Time

async function GremoveTime(messageId, client, time) {
  const g = await giveaway.findOne({ messageId });
  if (!g) return { error: "❌ Giveaway Data Not Found" };
  if (g.paused === true) return { error: "❌ Giveaway Already Paused" };
  if (g.ended === true) return { error: "❌ Giveaway Already Ended" };
  if (typeof time !== "number" || time <= 0)
    return { error: "❌ Invalid time provided" };

  const found = await fetchGiveawayMessage(client, g);
  if (found.error) return found;
  const { message } = found;

  const finalTime = Math.max(Date.now(), Number(g.endTime) - Number(time));

  const embed0 = message.embeds?.[0];
  if (embed0?.data?.fields) {
    const updatedEmbed = EmbedBuilder.from(embed0);
    const fields = [...(updatedEmbed.data.fields || [])];
    const idx = fields.findIndex((f) => f.name === "🎉 Giveaway");
    if (idx !== -1) {
      fields[idx] = {
        ...fields[idx],
        value: formatGiveawayFieldValue(g.prize, g.winnerCount, `<t:${Math.floor(finalTime / 1000)}:R>`, g.hoster, g.requiredRoles),
      };
      updatedEmbed.setFields(fields);
      await message.edit({ embeds: [updatedEmbed] }).catch(() => {});
    }
  }

  await giveaway.findOneAndUpdate({ messageId }, { endTime: String(finalTime) });
  return { success: true };
}

////////////////////////////////////? Giveaway Data

async function Gdata(messageId) {
  const g = await giveaway.findOne({ messageId });
  if (!g) return { error: "❌ Giveaway Data Not Found" };
  return g;
}

module.exports = {
  giveaway,
  Gstart,
  Gcheck,
  runGiveawayCheckOnce,
  Greroll,
  Glist,
  Gpause,
  Gresume,
  Gdelete,
  GaddUser,
  GremoveUser,
  GaddTime,
  GremoveTime,
  Gdata,
};
