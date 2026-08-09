const { Schema, model } = require("mongoose");

const blacklistschema = new Schema({
  guild: { type: String, required: true },
  type: { type: String, required: true },
  id: { type: String, required: true },
});

const Blacklist = model("Blacklist", blacklistschema);

async function isBlacklisted(guildId, type, id) {
  const is = await Blacklist.findOne({
    guild: guildId,
    type: type,
    id: id,
  });
  return is;
}

async function addToBlacklist(guildId, type, id) {
  const is = await Blacklist.findOne({
    guild: guildId,
    type: type,
    id: id,
  });
  if (is) return false;

  await Blacklist.create({
    guild: guildId,
    type: type,
    id: id,
  });
  return true;
}

async function removeFromBlacklist(guildId, type, id) {
  const is = await Blacklist.findOne({
    guild: guildId,
    type: type,
    id: id,
  });
  if (!is) return false;
  await Blacklist.deleteOne({
    guild: guildId,
    type: type,
    id: id,
  });
  return true;
}

async function getBlacklist(guildId, type) {
  const query = { guild: guildId };
  if (type) query.type = type;
  return await Blacklist.find(query);
}


module.exports = {
    Blacklist,
    isBlacklisted,
    addToBlacklist,
    removeFromBlacklist,
    getBlacklist
};
