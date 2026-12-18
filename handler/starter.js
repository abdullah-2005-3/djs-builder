const { PermissionsBitField } = require("discord.js");
const {
  readFile,
  cooldowns,
  terminalInfo,
  data_conecter,
  set_anticrash,
  cmd_log,
  update,
} = require("./helper");

const _lazyCache = new Map();
function lazyRequire(modulePath, featureName) {
  if (_lazyCache.has(modulePath)) return _lazyCache.get(modulePath);
  try {
    const mod = require(modulePath);
    _lazyCache.set(modulePath, mod);
    return mod;
  } catch (err) {
    if (err.code === "MODULE_NOT_FOUND" && /mongoose/i.test(err.message)) {
      throw new Error(
        `[djs-builder] "${featureName}" requires "mongoose". Install it with: npm install mongoose`,
      );
    }
    throw err;
  }
}

async function checkCommandBlacklist(guild, userId, memberRolesCache, channelId) {
  const bl = lazyRequire("../function/blacklist", "Blacklist");
  const guildId = guild ? guild.id : null;
  const roleIds = memberRolesCache ? Array.from(memberRolesCache.keys()) : [];

  if (typeof bl.checkMemberBlacklist === "function") {
    return await bl.checkMemberBlacklist(guildId, userId, roleIds, channelId);
  }

  const userBlocked = await bl.isBlacklisted(guildId, "user", userId);
  if (userBlocked) return userBlocked;
  for (const rId of roleIds) {
    const rBlocked = await bl.isBlacklisted(guildId, "role", rId);
    if (rBlocked) return rBlocked;
  }
  const chBlocked = await bl.isBlacklisted(guildId, "channel", channelId);
  return chBlocked || null;
}
function getCounts(client) {
  if (!client.djsCounts) {
    client.djsCounts = { prefix: 0, slash: 0, events: 0 };
  }
  return client.djsCounts;
}

async function loadPrefix(client, path) {
  const prefix_files = await readFile(path);
  client.prefixCommands = new Map();

  for (const file of prefix_files) {
    delete require.cache[require.resolve(file.path)];
    const command = require(file.path);

    if (!command.name) continue;

    const commandWithMeta = {
      ...command,
      file_path: file.path,
    };

    client.prefixCommands.set(command.name.toLowerCase(), commandWithMeta);

    if (Array.isArray(command.aliases)) {
      for (const alias of command.aliases) {
        if (typeof alias === "string") {
          client.prefixCommands.set(alias.toLowerCase(), commandWithMeta);
        }
      }
    }
  }
  const counts = getCounts(client);
  counts.prefix = client.prefixCommands.size;
  return client.prefixCommands.size;
}

async function loadSlash(client, path) {
  const slash_files = await readFile(path);

  for (const file of slash_files) {
    delete require.cache[require.resolve(file.path)];
  }

  const validAppCommands = slash_files
    .map((f) => {
      const cmd = require(f.path);
      cmd.file_path = f.path;
      return cmd;
    })
    .filter(
      (cmd) =>
        cmd.data &&
        (typeof cmd.run === "function" || typeof cmd.execute === "function")
    );

  const slashMap = new Map();
  const contextMap = new Map();
  const slashData = [];

  for (const cmd of validAppCommands) {
    const json = typeof cmd.data.toJSON === "function" ? cmd.data.toJSON() : {};
    const cmdName = json.name || cmd.data?.name;
    const cmdType = json.type;
    if (!cmdName) continue;

    if (cmdType === 2 || cmdType === 3) {
      contextMap.set(`${cmdType}:${cmdName}`, cmd);
    } else {
      slashMap.set(cmdName, cmd);
    }
    slashData.push(json);
  }

  client.slashCommands = slashMap;
  client.contextCommands = contextMap;
  client.slashData = slashData;

  const counts = getCounts(client);
  counts.slash = validAppCommands.length;
  counts.context = contextMap.size;
  return validAppCommands.length;
}

async function loadEvents(client, path) {
  const event_files = await readFile(path);

  if (!client.djsEventListeners) {
    client.djsEventListeners = new Map();
  }

  for (const [filePath, { name, listener }] of client.djsEventListeners) {
    client.removeListener(name, listener);
    client.djsEventListeners.delete(filePath);
  }

  for (const file of event_files) {
    delete require.cache[require.resolve(file.path)];
  }

  const counts = getCounts(client);
  counts.events = 0;

  for (const file of event_files) {
    const event = require(file.path);

    if (
      !event.name ||
      (typeof event.run !== "function" && typeof event.execute !== "function")
    )
      continue;

    const listener = (...args) => {
      if (typeof event.run === "function") {
        return event.run(...args, client);
      } else if (typeof event.execute === "function") {
        return event.execute(...args, client);
      }
    };

    if (event.once) {
      client.once(event.name, listener);
    } else {
      client.on(event.name, listener);
    }

    client.djsEventListeners.set(file.path, { name: event.name, listener });
    counts.events++;
  }
  return counts.events;
}

async function reload(client, type) {
  if (!client.djsOptions)
    return console.error("❌ Options not found on client.");

  if (type === "prefix" && client.djsOptions.prefix) {
    await loadPrefix(client, client.djsOptions.prefix.path);
    console.log("✅ Prefix commands reloaded.");
  } else if (type === "slash" && client.djsOptions.slash) {
    await loadSlash(client, client.djsOptions.slash.path);
    console.log("✅ Slash commands reloaded (Internal Cache).");
  } else if (type === "events" && client.djsOptions.events) {
    await loadEvents(client, client.djsOptions.events.path);
    console.log("✅ Events reloaded.");
  } else if (type === "all") {
    if (client.djsOptions.prefix)
      await loadPrefix(client, client.djsOptions.prefix.path);
    if (client.djsOptions.slash)
      await loadSlash(client, client.djsOptions.slash.path);
    if (client.djsOptions.events)
      await loadEvents(client, client.djsOptions.events.path);
    console.log("✅ All systems reloaded.");
  }
}

async function starter(client, options) {
  //////////////////////////////////////////! mine data !////////////////////////////////////////////////////////
  client.djsOptions = options;
  const token = options.bot.token;
  const ownerId = options.bot.ownerId;
  const Status = options.Status || null;
  const prefix = options.prefix || null;
  const slash = options.slash || null;
  const events = options.events || null;
  const anticrash = options.anticrash || null;
  const terminal = options.terminal || null;
  


  //////////////////////////////////////////! terminal info !////////////////////////////////////////////////////////
  if (terminal) {
    console.log("🚀 Bot is starting...");
  }




  //////////////////////////////////////////* status set !////////////////////////////////////////////////////////
  client.once("clientReady", () => {
    if (Status) {
      let activities = [];
      if (Status.activities) {
        activities = Array.isArray(Status.activities)
          ? Status.activities.filter((act) => typeof act === "string" && act.trim().length > 0)
          : typeof Status.activities === "string" && Status.activities.trim().length > 0
            ? [Status.activities]
            : [];
      }

      const type = Status.type ?? 0;
      const time = Status.time ?? 20000;
      const presence = Status.status ?? "online";

      if (activities.length === 0) {
        client.user.setPresence({
          status: presence,
          activities: [],
        });
        return;
      }

      let index = 0;

      const updatePresence = (currentActivity) => {
        const activity = Status.url
          ? { name: currentActivity, type: 1, url: Status.url }
          : { name: currentActivity, type };
        client.user.setPresence({
          activities: [activity],
          status: presence,
        });
      };

      updatePresence(activities[index]);

      if (activities.length > 1) {
        const statusTimer = setInterval(() => {
          index = (index + 1) % activities.length;
          updatePresence(activities[index]);
        }, time);
        if (typeof statusTimer.unref === "function") statusTimer.unref();
      }
    }
  });


  //////////////////////////////////////////? Prefix Loader ////////////////////////////////////////////////////////

  if (prefix) {
    await loadPrefix(client, prefix.path);
  }

  //////////////////////////////////////////? Slash Loader ////////////////////////////////////////////////////////

  if (slash) {
    await loadSlash(client, slash.path);
  }

  //////////////////////////////////////////? Event Loader ////////////////////////////////////////////////////////

  if (events) {
    await loadEvents(client, events.path);
  }

  //////////////////////////////////////////* prefix run !////////////////////////////////////////////////////////

  client.on("messageCreate", async (message) => {
    if (message.author.bot) return;

    const content = message.content.trim();
    let command_name = null;
    let pre = false;

    let usedPrefix = prefix?.prefix || "!";

    if (options.prefix && options.prefix.custom_prefix && message.guild) {
      const guildId = message.guild.id;
      if (options.prefix.custom_prefix[guildId]) {
        usedPrefix = options.prefix.custom_prefix[guildId];
      }
    }

    if (content.startsWith(usedPrefix)) {
      command_name = content.slice(usedPrefix.length).trim().split(/\s+/)[0]?.toLowerCase();
      pre = true;
    } else {
      command_name = content.split(/\s+/)[0]?.toLowerCase();
    }

    if (!command_name) return;
    if (!client.prefixCommands) return;
    if (!client.prefixCommands.has(command_name)) return;
    const command = client.prefixCommands.get(command_name);

    if (!command) return;

    if (!pre && !command.fastUse) return;

    const devId = client.owner?.id || ownerId;
    if (command.guildOnly && !message.guild) return;
    if (command.dmOnly && message.guild) return;
    if ((command.devOnly || command.owner) && message.author.id !== devId) return;
    if (command.ownerOnly) {
      const guildOwnerId =
        message.guild?.ownerId ||
        (message.guild ? (await message.guild.fetchOwner().catch(() => null))?.id : null);
      if (message.guild && message.author.id !== guildOwnerId) return;
    }

    if (command.Permissions && Array.isArray(command.Permissions) && message.guild && message.member) {
      const memberPerms = message.member.permissions;
      if (memberPerms && typeof memberPerms.has === "function") {
        const hasPermissions = command.Permissions.every((perm) => {
          try {
            return (
              memberPerms.has(perm) ||
              (PermissionsBitField.Flags[perm] &&
                memberPerms.has(PermissionsBitField.Flags[perm]))
            );
          } catch {
            return false;
          }
        });

        if (!hasPermissions) return;
      }
    }

    if (command.Blacklist) {
      const blocked = await checkCommandBlacklist(
        message.guild,
        message.author.id,
        message.member?.roles?.cache,
        message.channel.id,
      );
      if (blocked) {
        if (blocked.type === "user") {
          return message.reply({
            content: "`❌` You are blacklisted from using bot commands.",
          });
        }
        if (blocked.type === "role") {
          const role = message.guild?.roles.cache.get(blocked.id);
          return message.reply({
            content: `\`❌\` The role **${role ? role.name : "Unknown"}** is blacklisted from using bot commands.`,
          });
        }
        if (blocked.type === "channel") {
          return message.reply({
            content: "`❌` This channel is blacklisted from using bot commands.",
          });
        }
      }
    }

    if (command.cooldown > 0) {
      const cooldown = await cooldowns(
        client,
        command.name,
        command.cooldown,
        message.author
      );
      if (cooldown.type) return message.reply(cooldown.text);
    }

    const args = (pre ? content.slice(usedPrefix.length).trim() : content)
      .split(/\s+/)
      .slice(1);

    if (options.prefix?.log) {
      cmd_log(client, message, command.name, options.prefix.log).catch(() => {});
    }

    try {
      if (typeof command.run === "function") {
        await command.run(client, message, args);
      } else if (typeof command.execute === "function") {
        await command.execute(client, message, args);
      }
    } catch (e) {
      console.error(`❌ Error in command ${command.name}:`, e);
    }
  });

  //////////////////////////////////////////* slash run !////////////////////////////////////////////////////////

  client.on("interactionCreate", async (interaction) => {
    if (interaction.isAutocomplete?.()) {
      const autoCmd = client.slashCommands?.get(interaction.commandName);
      if (typeof autoCmd?.autocomplete === "function") {
        try {
          await autoCmd.autocomplete(interaction, client);
        } catch (err) {
          console.error(`❌ Error in autocomplete ${interaction.commandName}:`, err);
        }
      }
      return;
    }

    const isContext = typeof interaction.isContextMenuCommand === "function" && interaction.isContextMenuCommand();
    if (!interaction.isChatInputCommand() && !isContext) return;

    const command = isContext
      ? client.contextCommands?.get(`${interaction.commandType}:${interaction.commandName}`) ||
        client.slashCommands?.get(interaction.commandName)
      : client.slashCommands?.get(interaction.commandName);
    if (!command) return;

    const devId = client.owner?.id || ownerId;

    if (command.ownerOnly) {
      const guildOwnerId =
        interaction.guild?.ownerId ||
        (interaction.guild ? (await interaction.guild.fetchOwner().catch(() => null))?.id : null);
      if (interaction.guild && interaction.user.id !== guildOwnerId)
        return interaction
          .reply({
            content: "`❌` This command is restricted to the server owner only!",
            flags: 64,
          })
          .catch(() => {});
    }

    if ((command.devOnly || command.owner) && interaction.user.id !== devId) {
      return interaction
        .reply({
          content: "`❌` This command is restricted to the bot owner only!",
          flags: 64,
        })
        .catch(() => {});
    }

    if (command.guildOnly && !interaction.guild) {
      return interaction
        .reply({
          content: "`❌` This command is restricted to servers only!",
          flags: 64,
        })
        .catch(() => {});
    }

    if (command.dmOnly && interaction.guild) {
      return interaction
        .reply({
          content: "`❌` This command is restricted to DMs only!",
          flags: 64,
        })
        .catch(() => {});
    }

    if (command.Permissions && Array.isArray(command.Permissions) && interaction.guild) {
      const memberPerms =
        interaction.memberPermissions ||
        (interaction.member?.permissions
          ? new PermissionsBitField(BigInt(interaction.member.permissions))
          : null);

      if (memberPerms) {
        const hasPermissions = command.Permissions.every((perm) => {
          try {
            return (
              memberPerms.has(perm) ||
              (PermissionsBitField.Flags[perm] &&
                memberPerms.has(PermissionsBitField.Flags[perm]))
            );
          } catch {
            return false;
          }
        });

        if (!hasPermissions) {
          return interaction
            .reply({
              content:
                "`❌` You do not have enough permissions to execute this command.",
              flags: 64,
            })
            .catch(() => {});
        }
      }
    }

    if (command.Blacklist) {
      const blocked = await checkCommandBlacklist(
        interaction.guild,
        interaction.user.id,
        interaction.member?.roles?.cache,
        interaction.channel?.id,
      );
      if (blocked) {
        if (blocked.type === "user") {
          return interaction
            .reply({
              content: "`❌` You are blacklisted from using bot commands.",
              flags: 64,
            })
            .catch(() => {});
        }
        if (blocked.type === "role") {
          const role = interaction.guild?.roles.cache.get(blocked.id);
          return interaction
            .reply({
              content: `\`❌\` The role **${role ? role.name : "Unknown"}** is blacklisted from using bot commands.`,
              flags: 64,
            })
            .catch(() => {});
        }
        if (blocked.type === "channel") {
          return interaction
            .reply({
              content: "`❌` This channel is blacklisted from using bot commands.",
              flags: 64,
            })
            .catch(() => {});
        }
      }
    }

    if (command.cooldown > 0) {
      const cooldown = await cooldowns(
        client,
        command.name || interaction.commandName,
        command.cooldown,
        interaction.user
      );
      if (cooldown.type) {
        return interaction.reply({ content: cooldown.text, flags: 64 }).catch(() => {});
      }
    }

    try {
      if (typeof command.run === "function") {
        await command.run(interaction, client);
      } else if (typeof command.execute === "function") {
        await command.execute(interaction, client);
      }
    } catch (error) {
      console.error(error);
      if (interaction.replied || interaction.deferred) {
        await interaction
          .followUp({
            content: "`❌` An error occurred while executing the command.",
            flags: 64,
          })
          .catch(() => {});
      } else {
        await interaction
          .reply({
            content: "`❌` An error occurred while executing the command.",
            flags: 64,
          })
          .catch(() => {});
      }
    }

    if (options.slash?.log) {
      cmd_log(
        client,
        interaction,
        interaction.commandName,
        options.slash.log
      ).catch(() => {});
    }
  });

  if (anticrash?.url) {
    await set_anticrash(anticrash);
  }

  let dbConnected = false;
  if (options.database?.url) {
    dbConnected = await data_conecter(options.database);
  }

  if (options.prefix?.prefix) {
    client.prefix = options.prefix.prefix;
  }

  client.once("clientReady", async () => {
    if (ownerId) {
      client.owner = await client.users.fetch(ownerId).catch(() => null);
    }
    if (client.slashData?.length) {
      try {
        await client.application.commands.set(client.slashData);
      } catch (err) {
        console.error("❌ Failed to register slash commands:", err.message || err);
      }
    }

    const counts = getCounts(client);
    client.files = counts;

    let dashboardStarted = false;
    if (options.dashboard) {
      try {
        const { dashboard } = lazyRequire("../function/dash", "dashboard");
        await dashboard(client, options.dashboard);
        dashboardStarted = true;
      } catch (err) {
        console.error("❌ Failed to start dashboard:", err.message || err);
      }
    }

    if (terminal) {
      await terminalInfo(client, options, counts, {
        dbConnected,
        dashboardStarted,
      });
    }
  });

  await client.login(token);

  const updateTimer = setInterval(() => {
    update(client, ownerId, anticrash?.url);
  }, 1000 * 60 * 60);
  if (typeof updateTimer.unref === "function") updateTimer.unref();
}

const {
  Wait,
  CreateBar,
  CreateRow,
  GetUser,
  CreateModal,
  CreateComponents,
} = require("../function/function");

const exportsObj = {
  starter,
  reload,
  Wait,
  CreateBar,
  CreateRow,
  CreateModal,
  CreateComponents,
  GetUser,
};

function defineLazyExports(target, modulePath, featureName, keys) {
  for (const key of keys) {
    Object.defineProperty(target, key, {
      enumerable: true,
      configurable: true,
      get() {
        const mod = lazyRequire(modulePath, featureName);
        return mod[key];
      },
    });
  }
}

defineLazyExports(exportsObj, "../function/level", "Level System", [
  "Level",
  "levelGuild",
  "addXP",
  "UserLevel",
  "leaderboard",
  "getUserRank",
  "resetUser",
  "resetGuild",
  "xpNeeded",
  "calculateLevel",
  "getLevelInfo",
  "getGuildConfig",
  "updateGuildConfig",
  "deleteGuildConfig",
  "clearConfigCache",
  "setLevel",
]);

defineLazyExports(exportsObj, "../function/log", "Log System", [
  "log",
  "Log",
  "getLogConfigData",
  "LOG_EVENT_TYPES",
]);

defineLazyExports(exportsObj, "../function/dash", "Dashboard", ["dashboard"]);

defineLazyExports(exportsObj, "../function/blacklist", "Blacklist System", [
  "Blacklist",
  "isBlacklisted",
  "addToBlacklist",
  "removeFromBlacklist",
  "getBlacklist",
  "checkMemberBlacklist",
]);

defineLazyExports(exportsObj, "../function/giveaway", "Giveaway System", [
  "giveaway",
  "Gstart",
  "Gcheck",
  "Greroll",
  "Glist",
  "Gpause",
  "Gresume",
  "Gdelete",
  "GaddUser",
  "GremoveUser",
  "GaddTime",
  "GremoveTime",
  "Gdata",
]);

module.exports = exportsObj;
