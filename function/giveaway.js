const mongoose = require("mongoose");
const { Schema, model } = mongoose;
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
  winners: Array,
  paused: { type: Boolean, default: false },
  pausedTime: Array,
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

const giveaway = model("giveaway", giveawaySchema);

////////////////////////////////* Start Giveaway 🎬

async function Gstart({
  context,
  endTime: endTime,
  winers: winnerCount,
  channelId: channelId,
  prize: prize,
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
    type: type = false,
    emoji: emoji = false,
    label: label = false,
    style: style = false,
    id: id = false,
  },
  requirements: { requiredRoles: requiredRoles = [] } = {},
}) {
  if (!winnerCount) winnerCount = 1;
  if (!endTime) return { error: "End time is required." };
  if (!channelId) return { error: "Channel ID is required." };
  if (!context) return { error: "Context is required." };
  if (!prize) return { error: "Prize is required." };

  if (type === "reaction" && !emoji) return { error: "Emoji is not required." };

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

  embed.addFields({
    name: "🎉 Giveaway",
    value: `- Prize: ${prize}\n- Winner(s) : ${winnerCount}\n- Time : <t:${Math.floor(
      endTime / 1000
    )}:R>\n- Hosted By : ${
      context.user ? context.user : context.author
    }${requirementsText}`,
    inline: true,
  });

  const channel = await context.guild.channels.cache.get(channelId);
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
        endTime / 1000
      )}:R>\n- Hosted By : ${context.user ? context.user : context.author}`,
      inline: true,
    });

    await giveaway.create({
      guildId: context.guild.id,
      channelId: channelId,
      messageId: message.id,
      hoster: context.user ? context.user.id : context.author.id,
      endTime: endTime,
      prize: prize,
      endType: false,
      paused: false,
      pausedTime: [],
      winners: [],
      winnerCount: winnerCount,
      ended: false,
      reaction: type,
      endEmbed: end_embed.toJSON(),
      users: [],
      requiredRoles: requiredRoles,
    });

    if (type === "reaction") message.react(emoji);
  } catch (e) {
    console.log(e);
  }
}

////////////////////////////////? Giveaway Check 📆

async function Gcheck(client) {
  const check = async () => {
    // Skip if MongoDB is not connected (prevents buffering timeout errors)
    if (mongoose.connection.readyState !== 1) return;

    try {
      const giveaways = await giveaway.find({ ended: false, paused: false });
      for (let g of giveaways) {
        if (Date.now() >= g.endTime) {
          await giveaway_end(client, g);
        }
      }
    } catch (e) {
      // Silently ignore buffering/connection errors to prevent console spam
      if (e.name === 'MongooseError' || e.name === 'MongoServerError' || e.name === 'MongoNetworkError') return;
      console.error('❌ Giveaway check error:', e);
    }
  };

  check();
  setInterval(check, 10 * 1000);
}

//////////////////////////////////* Giveaway Pick Winners 🎛️

function pickWinners(arr, count) {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

//////////////////////////////////! Giveaway End 📆

async function giveaway_end(client, g, type) {
  const guild = await client.guilds.cache.get(g.guildId);
  const channel = await guild.channels.cache.get(g.channelId);
  if (!channel) return { error: "❌ No Channel found" };
  const message = await channel.messages.fetch(g.messageId);
  if (!message) return { error: "❌ No Message found" };

  try {
    let users_id = [];
    if (g.reaction === "reaction") {
      const reaction = message.reactions.cache.first();
      const users = await reaction.users.fetch();
      users_id = users.filter((u) => !u.bot).map((u) => u.id);
    } else {
      users_id = g.users;
    }

    if (!users_id.length) {
      await message.reply("❌ No Users found for this giveaway.");
      await giveaway.findOneAndUpdate(
        { messageId: message.id },
        { ended: true }
      );
      return;
    }

    const winners = pickWinners(users_id, g.winnerCount);

    await message.edit({
      embeds: [g.endEmbed],
      components: [],
    });
    await message.reply({
      content: `🎉 **Giveaway Ended!**\n> Winner(s):\n- <@${winners
        .map((u) => `${u}`)
        .join(">, <@")}>`,
    });

    await giveaway.findOneAndUpdate(
      { messageId: message.id },
      { ended: true, winners: winners, endType: type ? type : "Time End" }
    );
  } catch (e) {
    console.log(e);
  }
}

//////////////////////////////////! Giveaway Reroll 🔄️

async function Greroll(client, messageId) {
  const g = await giveaway.findOne({ messageId });
  if (!g) return { error: "❌ Giveaway Data Not Found" };

  const guild = await client.guilds.cache.get(g.guildId);
  const channel = await guild.channels.cache.get(g.channelId);
  if (!channel) return { error: "❌ No Channel found" };
  const message = await channel.messages.fetch(g.messageId);
  if (!message) return { error: "❌ No Message found" };

  try {
    let users_id = [];
    if (g.reaction === "reaction") {
      const reaction = message.reactions.cache.first();
      const users = await reaction.users.fetch();
      users_id = users.filter((u) => !u.bot).map((u) => u.id);
    } else {
      users_id = g.users;
    }

    if (!users_id.length) {
      await message.reply("❌ No Users found for this giveaway.");
      return giveaway.findOneAndUpdate(
        { messageId: message.id },
        { ended: true }
      );
    }

    const winners = pickWinners(users_id, g.winnerCount);

    await message.reply({
      content: `🔄️ **Giveaway Reroll!**\n> Winner(s):\n- <@${winners
        .map((u) => `${u}`)
        .join(">, <@")}>`,
    });

    let new_endType;
    if (!g.endType.includes("Reroll")) {
      new_endType = g.endType + "Reroll: 1 time(s)";
    } else {
      const times = g.endType.split(":")[1];
      new_endType =
        g.endType.split(":")[0] + ": " + (Number(times) + 1) + " time(s)";
    }

    await giveaway.findOneAndUpdate(
      { messageId: messageId },
      { winners: winners, endType: new_endType }
    );
  } catch (e) {
    console.log(e);
  }
}

//////////////////////////////////? Giveaway LIST 📜

async function Glist(type) {
  let giveaways;
  if (type === "ended") giveaways = await giveaway.find({ ended: true });
  if (type === "active")
    giveaways = await giveaway.find({ ended: false, paused: false });
  if (type === "paused") giveaways = await giveaway.find({ paused: true });
  if (type === "all") giveaways = await giveaway.find();

  const list = giveaways.map((g) => {
    return {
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
    };
  });

  return list;
}

//////////////////////////////////* Giveaway Pause ⏸️

async function Gpause(client, messageId) {
  const g = await giveaway.findOne({ messageId });
  if (!g) return { error: "❌ Giveaway Data Not Found" };

  if (g.paused === true) return { error: "❌ Giveaway Already Paused" };
  if (g.ended === true) return { error: "❌ Giveaway Already Ended" };

  const guild = await client.guilds.cache.get(g.guildId);
  const channel = await guild.channels.cache.get(g.channelId);
  if (!channel) return { error: "❌ No Channel found" };
  const message = await channel.messages.fetch(g.messageId);
  if (!message) return { error: "❌ No Message found" };

  message.embeds[0].data.fields.find(
    (f) => f.name === "🎉 Giveaway"
  ).value = `- Winner(s): ${g.winnerCount}\n- Time : Pause ⏸️\n- Hosted By : <@${g.hoster}>`;

  await message.edit({ embeds: [message.embeds[0]] });
  await giveaway.findOneAndUpdate(
    { messageId: messageId },
    { $push: { pausedTime: g.endTime - Date.now() }, paused: true }
  );
}

//////////////////////////////////* Giveaway Resume ▶️

async function Gresume(client, messageId) {
  const g = await giveaway.findOne({ messageId });
  if (!g) return { error: "❌ Giveaway Data Not Found" };

  if (g.paused === false) return { error: "❌ Giveaway Already Paused" };
  if (g.ended === true) return { error: "❌ Giveaway Already Ended" };

  const guild = await client.guilds.cache.get(g.guildId);
  const channel = await guild.channels.cache.get(g.channelId);
  if (!channel) return { error: "❌ No Channel found" };
  const message = await channel.messages.fetch(g.messageId);
  if (!message) return { error: "❌ No Message found" };

  const time = Date.now() + g.pausedTime[g.pausedTime.length - 1];

  message.embeds[0].data.fields.find(
    (f) => f.name === "🎉 Giveaway"
  ).value = `- Winner(s): ${g.winnerCount}\n- Time : <t:${Math.floor(
    time / 1000
  )}:R>\n- Hosted By : <@${g.hoster}>`;

  await message.edit({ embeds: [message.embeds[0]] });

  await giveaway.findOneAndUpdate(
    { messageId: messageId },
    {
      paused: false,
      endTime: time,
    }
  );
}

//////////////////////////////////////! Giveaway Delete 🗑

async function Gdelete(messageId) {
  const g = await giveaway.findOne({ messageId });
  if (!g) return { error: "❌ Giveaway Data Not Found" };

  await giveaway.findOneAndDelete({ messageId: messageId });

  return {
    delete: true,
    data: g,
  };
}

////////////////////////////////////* Giveaway Add User
async function GaddUser(messageId, userId, guild) {
  const g = await giveaway.findOne({ messageId });
  if (!g) return { error: "❌ Giveaway Data Not Found" };

  if (g.ended) return { error: "❌ Giveaway Already Ended" };

  const all_users = g.users || [];
  if (all_users.includes(userId)) return { error: "❌ User Already Joined" };

  if (g.requiredRoles && g.requiredRoles.length > 0) {
    if (!guild) return { error: "❌ Guild object is required to check roles." };
    const member = await guild.members.fetch(userId).catch(() => null);
    if (!member) return { error: "❌ Member not found in guild." };

    const hasRole = g.requiredRoles.some((roleId) =>
      member.roles.cache.has(roleId)
    );
    if (!hasRole) {
      return {
        error: `❌ You need one of the following roles to join: ${g.requiredRoles
          .map((r) => `<@&${r}>`)
          .join(", ")}`,
      };
    }
  }

  if (!all_users.includes(userId)) {
    all_users.push(userId);
    await giveaway.findOneAndUpdate({ messageId }, { users: all_users });
  }
}

////////////////////////////////////! Giveaway Remove User
async function GremoveUser(messageId, userId) {
  const g = await giveaway.findOne({ messageId });
  if (!g) return { error: "❌ Giveaway Data Not Found" };

  const all_users = g.users || [];

  if (!all_users.includes(userId)) return { error: "❌ User Not Joined" };

  const index = all_users.indexOf(userId);
  if (index !== -1) all_users.splice(index, 1);

  await giveaway.findOneAndUpdate({ messageId }, { users: all_users });
}

////////////////////////////////////* Giveaway Add Time

async function GaddTime(messageId, client, time) {
  const g = await giveaway.findOne({ messageId });
  if (!g) return { error: "❌ Giveaway Data Not Found" };

  if (g.paused === true) return { error: "❌ Giveaway Already Paused" };
  if (g.ended === true) return { error: "❌ Giveaway Already Ended" };

  const guild = await client.guilds.cache.get(g.guildId);
  const channel = await guild.channels.cache.get(g.channelId);
  if (!channel) return { error: "❌ No Channel found" };
  const message = await channel.messages.fetch(g.messageId);
  if (!message) return { error: "❌ No Message found" };
  if (typeof time !== "number" || time <= 0)
    return { error: "❌ Invalid time provided" };
  const finel_time = Number(g.endTime) + Number(time);

  message.embeds[0].data.fields.find(
    (f) => f.name === "🎉 Giveaway"
  ).value = `- Winner(s): ${g.winnerCount}\n- Time : <t:${Math.floor(
    finel_time / 1000
  )}:R>\n- Hosted By : <@${g.hoster}>`;

  await message.edit({ embeds: [message.embeds[0]] });

  await giveaway.findOneAndUpdate(
    { messageId: messageId },
    { endTime: finel_time }
  );
}

////////////////////////////////////! Giveaway Remove Time

async function GremoveTime(messageId, client, time) {
  const g = await giveaway.findOne({ messageId });
  if (!g) return { error: "❌ Giveaway Data Not Found" };

  if (g.paused === true) return { error: "❌ Giveaway Already Paused" };
  if (g.ended === true) return { error: "❌ Giveaway Already Ended" };

  const guild = await client.guilds.cache.get(g.guildId);
  const channel = await guild.channels.cache.get(g.channelId);
  if (!channel) return { error: "❌ No Channel found" };
  const message = await channel.messages.fetch(g.messageId);
  if (!message) return { error: "❌ No Message found" };
  if (typeof time !== "number" || time <= 0)
    return { error: "❌ Invalid time provided" };
  const finel_time = Number(g.endTime) - Number(time);

  message.embeds[0].data.fields.find(
    (f) => f.name === "🎉 Giveaway"
  ).value = `- Winner(s): ${g.winnerCount}\n- Time : <t:${Math.floor(
    finel_time / 1000
  )}:R>\n- Hosted By : <@${g.hoster}>`;

  await message.edit({ embeds: [message.embeds[0]] });

  await giveaway.findOneAndUpdate(
    { messageId: messageId },
    { endTime: finel_time }
  );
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
