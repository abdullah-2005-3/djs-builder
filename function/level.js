const { Schema, model, models } = require("mongoose");

////////////////////////////////! 👤 User Level Schema
const levelSchema = new Schema({
  userId: { type: String, required: true },
  guildId: { type: String, required: true },
  text: { type: Number, default: 0 },
  voice: { type: Number, default: 0 },
  totalXP: { type: Number, default: 0 },
  level: { type: Number, default: 0 },
  lastMessageTimestamp: { type: Date, default: null },
});

levelSchema.index({ guildId: 1, userId: 1 }, { unique: true });
levelSchema.index({ guildId: 1, totalXP: -1 });
levelSchema.index({ guildId: 1, text: -1 });
levelSchema.index({ guildId: 1, voice: -1 });

////////////////////////////////! ⚙️ Leveling Sub-Schema
const levelingSchema = new Schema(
  {
    type: { type: String, default: "line" },
    amount: { type: Number, default: 100 },
    a: { type: Number, default: 5 },
    b: { type: Number, default: 50 },
    c: { type: Number, default: 100 },
    customLevels: { type: Object, default: {} },
  },
  { _id: false },
);

////////////////////////////////! ⚙️ Guild Config Schema
const guildSchema = new Schema({
  guildId: { type: String, required: true, unique: true },
  initialized: { type: Boolean, default: false },

  minXP: { type: Number, default: 3 },
  maxXP: { type: Number, default: 8 },
  xpMultiplier: { type: Number, default: 1 },
  maxLevel: { type: Number, default: null },
  cooldown: { type: Number, default: 0 },
  roleReward: { type: Object, default: {} },
  blacklistedChannels: { type: Array, default: [] },
  disabled: { type: Boolean, default: false },
  leveling: {
    type: levelingSchema,
    default: () => ({
      type: "line",
      amount: 100,
      a: 5,
      b: 50,
      c: 100,
      customLevels: {},
    }),
  },
});

const Level = models.Level || model("Level", levelSchema);
const levelGuild = models.levelGuild || model("levelGuild", guildSchema);

////////////////////////////////! 🗃️ Cache System
const configCache = new Map();
const cooldownCache = new Map(); // `${guildId}:${userId}` -> expiresAt ms

function clearCooldownCache(guildId, userId = null) {
  if (userId && guildId) {
    cooldownCache.delete(`${guildId}:${userId}`);
  } else if (guildId) {
    const prefix = `${guildId}:`;
    for (const k of cooldownCache.keys()) {
      if (k.startsWith(prefix)) cooldownCache.delete(k);
    }
  } else {
    cooldownCache.clear();
  }
}

function clearConfigCache(guildId) {
  if (guildId) {
    configCache.delete(guildId);
  } else {
    configCache.clear();
  }
}

async function getCachedConfig(guildId) {
  if (configCache.has(guildId)) {
    return configCache.get(guildId);
  }
  const config = await levelGuild.findOne({ guildId });
  if (config) configCache.set(guildId, config);
  return config;
}

////////////////////////////////! 🧮 Calculate XP needed for level
function xpNeeded(level, config = {}) {
  const safeLevel = Math.max(0, Math.floor(Number(level) || 0));
  const leveling = config?.leveling || { type: "line", amount: 100 };
  const type = leveling.type || "line";

  if (
    leveling.customLevels &&
    Number(leveling.customLevels[safeLevel]) > 0
  ) {
    return Math.floor(Number(leveling.customLevels[safeLevel]));
  }

  let needed;
  switch (type) {
    case "exponential": {
      const base = Math.max(1, Number(leveling.amount) || 100);
      needed = Math.floor(base * Math.pow(2, Math.min(safeLevel, 40)));
      break;
    }
    case "balanced": {
      const a = Number(leveling.a) || 5;
      const b = Number(leveling.b) || 50;
      const c = Number(leveling.c) || 100;
      needed = Math.floor(a * Math.pow(safeLevel, 2) + b * safeLevel + c);
      break;
    }
    case "custom": {
      const customVal = Number(leveling.customLevels?.[safeLevel]);
      needed = customVal > 0 ? Math.floor(customVal) : (safeLevel + 1) * 1000;
      break;
    }
    case "line":
    default: {
      const amt = Math.max(1, Number(leveling.amount) || 100);
      needed = (safeLevel + 1) * amt;
      break;
    }
  }

  return Math.max(1, needed);
}

function calculateLevel(totalXP, config = {}) {
  const safeXP = Math.max(0, Number(totalXP) || 0);
  let level = 0;
  const maxLevel = Number(config?.maxLevel) > 0 ? Math.floor(Number(config.maxLevel)) : null;
  const HARD_CAP = maxLevel ? Math.min(maxLevel, 10000) : 10000;

  while (level < HARD_CAP) {
    const req = xpNeeded(level, config);
    if (!Number.isFinite(req) || req <= 0 || safeXP < req) break;
    level++;
  }
  return maxLevel ? Math.min(level, maxLevel) : level;
}

function randomXP(min, max) {
  const low = Math.min(min, max);
  const high = Math.max(min, max);
  return Math.floor(Math.random() * (high - low + 1)) + low;
}

////////////////////////////////* 🎮 Main setLevel Function

async function setLevel(client, guilds, callbacks = {}) {
  client.levelGuilds = new Set(guilds.map((g) => g.id));
  client.levelDashboardGuilds = new Set(
    guilds.filter((g) => g.Dashboard === true).map((g) => g.id),
  );

  for (const guild of guilds) {
    const trueGuild = client.guilds.cache.get(guild.id);
    if (!trueGuild) continue;

    const existingConfig = await levelGuild.findOne({ guildId: guild.id });
    const { id, Dashboard, ...guildConfig } = guild;

    if (!existingConfig) {
      const newConfig = await levelGuild.findOneAndUpdate(
        { guildId: id },
        { $set: { guildId: id, initialized: true, ...guildConfig } },
        { upsert: true, new: true },
      );
      configCache.set(id, newConfig);
    } else if (Dashboard) {
      await levelGuild.findOneAndUpdate(
        { guildId: id },
        { $set: { initialized: true } },
        { new: true },
      );
      clearConfigCache(id);
    } else {
      const updated = await levelGuild.findOneAndUpdate(
        { guildId: id },
        { $set: { guildId: id, initialized: true, ...guildConfig } },
        { upsert: true, new: true },
      );
      configCache.set(id, updated);
    }
  }

  if (client.__djsLevelListener) {
    client.removeListener("messageCreate", client.__djsLevelListener);
  }

  const onMessage = async (msg) => {
    if (msg.author.bot || !msg.guild) return;
    if (!client.levelGuilds || !client.levelGuilds.has(msg.guild.id)) return;

    const guildConfig = await getCachedConfig(msg.guild.id);
    if (!guildConfig) return;

    const guildOptions = guilds.find((g) => g.id === msg.guild.id) || {};

    const result = await addXP(msg.author.id, msg.guild.id, {
      ...guildOptions,
      channelId: msg.channel.id,
      member: msg.member,
      xpType: "text",
    });

    if (result.disabled || result.blacklisted || result.onCooldown) return;

    if (callbacks.onXP) {
      try {
        await callbacks.onXP(msg, result);
      } catch (e) {
        console.error("setLevel onXP error:", e);
      }
    }

    if (result.leveledUp && callbacks.onLevelUp) {
      try {
        await callbacks.onLevelUp(msg, result);
      } catch (e) {
        console.error("setLevel onLevelUp error:", e);
      }
    }

    if (result.newRole?.length > 0 && callbacks.onRoleReward) {
      for (const role of result.newRole) {
        try {
          await callbacks.onRoleReward(msg, result, role);
        } catch (e) {
          console.error("setLevel onRoleReward error:", e);
        }
      }
    }
  };

  client.__djsLevelListener = onMessage;
  client.on("messageCreate", onMessage);
}

////////////////////////////////! 🎮 Main addXP Function

async function addXP(userId, guildId, options = {}) {
  ////////////////////////////////! 🗃️ Get config from Dashboard or options
  const config = options.Dashboard
    ? (await getCachedConfig(guildId)) || {}
    : options;

  ////////////////////////////////! ❌ Check if disabled
  if (config.disabled) {
    return {
      disabled: true,
      newLevel: 0,
      oldLevel: 0,
      totalXP: 0,
      leveledUp: false,
    };
  }

  ////////////////////////////////! 🚫 Blacklist check (before DB read to save queries)
  if (
    options.channelId &&
    config.blacklistedChannels?.includes(options.channelId)
  ) {
    return {
      newLevel: 0,
      oldLevel: 0,
      totalXP: 0,
      leveledUp: false,
      blacklisted: true,
    };
  }

  ////////////////////////////////! ⏱️ Fast In-Memory Cooldown Check (saves 70-90% DB queries)
  const cooldownDuration = Number(config.cooldown ?? options.cooldown ?? 0) || 0;
  const cdKey = `${guildId}:${userId}`;
  const nowMs = Date.now();
  if (cooldownDuration > 0 && cooldownCache.has(cdKey)) {
    const expiresAt = cooldownCache.get(cdKey);
    if (nowMs < expiresAt) {
      return {
        newLevel: 0,
        oldLevel: 0,
        totalXP: 0,
        leveledUp: false,
        onCooldown: true,
        remainingCooldown: Math.ceil((expiresAt - nowMs) / 1000),
      };
    }
    cooldownCache.delete(cdKey);
  }

  let data = await Level.findOne({ userId, guildId });
  if (!data) {
    data = new Level({ userId, guildId });
  }

  const oldLevel = data.level || 0;
  let leveledUp = false;
  let roleRewardAdded = false;
  const newRole = [];

  ////////////////////////////////! ⏱️ Persistent Cooldown Fallback (handles bot restarts)
  if (cooldownDuration > 0) {
    const now = new Date(nowMs);
    if (data.lastMessageTimestamp) {
      const timeDiff = (nowMs - new Date(data.lastMessageTimestamp).getTime()) / 1000;
      if (timeDiff < cooldownDuration) {
        cooldownCache.set(cdKey, new Date(data.lastMessageTimestamp).getTime() + cooldownDuration * 1000);
        return {
          newLevel: data.level,
          oldLevel,
          totalXP: data.totalXP,
          leveledUp: false,
          onCooldown: true,
          remainingCooldown: Math.ceil(cooldownDuration - timeDiff),
        };
      }
    }
    data.lastMessageTimestamp = now;
    cooldownCache.set(cdKey, nowMs + cooldownDuration * 1000);
    if (cooldownCache.size > 10000) {
      for (const [k, exp] of cooldownCache.entries()) {
        if (exp <= nowMs) cooldownCache.delete(k);
        if (cooldownCache.size <= 5000) break;
      }
    }
  }

  ////////////////////////////////! 🎲 XP
  let xpToAdd =
    options.amount_add ??
    randomXP(config.minXP || 5, config.maxXP || 12);

  xpToAdd = Math.floor(xpToAdd * (config.xpMultiplier || 1));

  const xpField = options.xpType === "voice" ? "voice" : "text";
  data[xpField] += xpToAdd;
  data.totalXP += xpToAdd;

  ////////////////////////////////! 🎯 Level boost
  if (options.level_add) {
    data.level += options.level_add;
    leveledUp = true;
  }

  ////////////////////////////////! 🔋 xp boost
  if (options.totalXP_add) {
    data.totalXP += options.totalXP_add;
  }

  if (options.text_add) {
    data.text += options.text_add;
  }

  if (options.voice_add) {
    data.voice += options.voice_add;
  }

  ////////////////////////////////! ✅ Calculate correct level
  const newCalculatedLevel = calculateLevel(data.totalXP, config);

  if (newCalculatedLevel > data.level) {
    const previousLevel = data.level;
    if (config.roleReward) {
      const rewardLevels = Object.keys(config.roleReward)
        .map(Number)
        .filter((lvl) => Number.isFinite(lvl) && lvl > previousLevel && lvl <= newCalculatedLevel)
        .sort((a, b) => a - b);

      for (const lvl of rewardLevels) {
        if (config.roleReward[lvl]) {
          newRole.push({
            level: lvl,
            roleId: config.roleReward[lvl],
          });
        }
      }
    }
    data.level = newCalculatedLevel;
    leveledUp = true;
  }

  await data.save();

  ////////////////////////////////! 🎖️ Auto add roles
  if (options.member && newRole.length > 0) {
    for (const role of newRole) {
      try {
        await options.member.roles.add(role.roleId);
        roleRewardAdded = true;
      } catch (err) {
        roleRewardAdded = "Failed to add role: " + err.message;
      }
    }
  }

  const nextXP = xpNeeded(data.level, config);

  return {
    newLevel: data.level,
    oldLevel,
    totalXP: data.totalXP,
    leveledUp,
    xpAdded: xpToAdd,
    xpForNextLevel: nextXP,
    remainingXP: Math.max(0, nextXP - data.totalXP),
    roleRewardAdded,
    newRole,
    multiplierUsed: config.xpMultiplier || 1,
  };
}

////////////////////////////////! 🧑‍🤝‍🧑 User data
async function UserLevel(userId, guildId) {
  return (
    (await Level.findOne({ userId, guildId })) || {
      text: 0,
      voice: 0,
      totalXP: 0,
      level: 0,
    }
  );
}

////////////////////////////////! 🏆 Leaderboard
async function leaderboard(guildId, type = "totalXP", limit = 10) {
  const allowedFields = new Set(["totalXP", "text", "voice", "level"]);
  const sortField = allowedFields.has(type) ? type : "totalXP";
  return await Level.find({ guildId })
    .sort({ [sortField]: -1 })
    .limit(Math.max(1, Math.min(Number(limit) || 10, 500)));
}

////////////////////////////////! 🏅 Get user rank (O(log N) via index + countDocuments)
async function getUserRank(userId, guildId, type = "totalXP") {
  const allowedFields = new Set(["totalXP", "text", "voice", "level"]);
  const sortField = allowedFields.has(type) ? type : "totalXP";

  const user = await Level.findOne({ userId, guildId }).lean();
  if (!user) return null;

  const higherCount = await Level.countDocuments({
    guildId,
    [sortField]: { $gt: user[sortField] || 0 },
  });
  return higherCount + 1;
}

////////////////////////////////! 🗑️ Delete user data
async function resetUser(userId, guildId) {
  clearCooldownCache(guildId, userId);
  return await Level.findOneAndDelete({ userId, guildId });
}

////////////////////////////////! 🔥 Reset all users in a guild
async function resetGuild(guildId) {
  clearCooldownCache(guildId);
  return await Level.deleteMany({ guildId });
}

////////////////////////////////! 📋 Get level info
function getLevelInfo(level, config = {}) {
  const cur = xpNeeded(level, config);
  const next = xpNeeded(level + 1, config);
  return {
    level,
    xpNeeded: cur,
    xpForNext: next,
    xpDifference: next - cur,
  };
}

////////////////////////////////! ⚙️ Get Guild Config
async function getGuildConfig(guildId) {
  return await getCachedConfig(guildId);
}

////////////////////////////////! ✏️ Update Guild Config
async function updateGuildConfig(guildId, updates) {
  const result = await levelGuild.findOneAndUpdate(
    { guildId },
    { $set: { guildId, ...updates } },
    { upsert: true, new: true },
  );

  clearConfigCache(guildId);
  return result;
}

////////////////////////////////! 🗑️ Delete Guild Config
async function deleteGuildConfig(guildId) {
  const result = await levelGuild.findOneAndDelete({ guildId });
  clearConfigCache(guildId);
  return result;
}

module.exports = {
  Level,
  levelGuild,
  addXP,
  UserLevel,
  leaderboard,
  getUserRank,
  resetUser,
  resetGuild,
  xpNeeded,
  calculateLevel,
  getLevelInfo,
  getGuildConfig,
  updateGuildConfig,
  deleteGuildConfig,
  clearConfigCache,
  setLevel,
};
