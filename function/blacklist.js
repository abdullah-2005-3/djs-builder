const { Schema, model, models } = require("mongoose");

const blacklistschema = new Schema({
  guild: { type: String, required: true },
  type: { type: String, required: true },
  id: { type: String, required: true },
});

blacklistschema.index({ guild: 1, type: 1, id: 1 }, { unique: true });

const Blacklist = models.Blacklist || model("Blacklist", blacklistschema);

async function isBlacklisted(guildId, type, id) {
  const guilds = guildId ? [guildId, "global"] : ["global"];
  return await Blacklist.findOne({
    guild: { $in: guilds },
    type,
    id,
  });
}

async function checkMemberBlacklist(guildId, userId, roleIds = [], channelId = null) {
  const guilds = guildId ? [guildId, "global"] : ["global"];
  const conditions = [];

  if (userId) {
    conditions.push({ guild: { $in: guilds }, type: "user", id: userId });
  }
  if (guildId && Array.isArray(roleIds) && roleIds.length > 0) {
    conditions.push({
      guild: { $in: guilds },
      type: "role",
      id: { $in: roleIds },
    });
  }
  if (channelId) {
    conditions.push({ guild: { $in: guilds }, type: "channel", id: channelId });
  }

  if (conditions.length === 0) return null;
  return await Blacklist.findOne({ $or: conditions }).lean();
}

async function addToBlacklist(guildId, type, id) {
  const guild = guildId || "global";
  const exists = await Blacklist.findOne({ guild, type, id });
  if (exists) return false;

  await Blacklist.create({ guild, type, id });
  return true;
}

async function removeFromBlacklist(guildId, type, id) {
  const guild = guildId || "global";
  const res = await Blacklist.deleteOne({ guild, type, id });
  return res.deletedCount > 0;
}

async function getBlacklist(guildId, type) {
  const query = { guild: guildId || "global" };
  if (type) query.type = type;
  return await Blacklist.find(query);
}

module.exports = {
  Blacklist,
  isBlacklisted,
  checkMemberBlacklist,
  addToBlacklist,
  removeFromBlacklist,
  getBlacklist,
};
