const { EmbedBuilder, WebhookClient } = require("discord.js");
const Table = require("cli-table3");
const chalk = require("chalk");
const path = require("path");
const fs = require("fs");

async function cooldowns(client, name, time, user) {
  const cooldownKey = `${name}_${user.id}`;
  const now = Date.now();

  if (!client.cooldowns) client.cooldowns = new Map();

  if (client.cooldowns.has(cooldownKey)) {
    const expirationTime = client.cooldowns.get(cooldownKey);
    if (now < expirationTime) {
      const remaining = ((expirationTime - now) / 1000).toFixed(1);
      return {
        text: `⏳ Wait ${remaining} seconds before using this command again.`,
        type: true,
      };
    }
  }

  client.cooldowns.set(cooldownKey, now + time * 1000);

  setTimeout(() => client.cooldowns.delete(cooldownKey), time * 1000);

  return {
    type: false,
  };
}

async function readFile(dir) {
  if (!path.isAbsolute(dir)) {
    dir = path.join(process.cwd(), dir);
  }

  if (!fs.existsSync(dir)) return [];

  let final_file_data = [];

  const files = fs.readdirSync(dir, { withFileTypes: true });

  for (const file of files) {
    const file_path = path.join(dir, file.name);

    if (file.isDirectory()) {
      const nested = await readFile(file_path);
      final_file_data = final_file_data.concat(nested);
    } else if (file.name.endsWith(".js") || file.name.endsWith(".cjs")) {
      final_file_data.push({
        name: file.name,
        path: file_path,
      });
    }
  }

  return final_file_data;
}

async function terminalInfo(client, options, data, runtimeState = {}) {
  const firstTable = new Table({
    head: [chalk.bold.blue("🧩 Info"), chalk.bold.green("📌 Value")],
    colWidths: [30, 50],
  });

  const secondTable = new Table({
    head: [chalk.bold.magenta("👤 Setting"), chalk.bold.cyan("🔧 Detail")],
    colWidths: [30, 50],
  });

  const rowColors = [
    chalk.cyanBright,
    chalk.greenBright,
    chalk.magentaBright,
    chalk.blueBright,
    chalk.yellowBright,
    chalk.redBright,
    chalk.whiteBright,
    chalk.gray,
    chalk.white,
    chalk.green,
  ];

  firstTable.push(
    [rowColors[0]("Name"), rowColors[0](client.user.username)],
    [rowColors[1]("Users"), rowColors[1](client.users.cache.size)],
    [rowColors[2]("Guilds"), rowColors[2](client.guilds.cache.size)],
    [rowColors[3]("Channels"), rowColors[3](client.channels.cache.size)],
    [rowColors[4]("Prefix Commands"), rowColors[4](data.prefix)],
    [rowColors[5]("Slash Commands"), rowColors[5](data.slash)],
    [rowColors[6]("Total Commands"), rowColors[6](data.slash + data.prefix)],
    [rowColors[7]("Events"), rowColors[7](data.events)],
    [rowColors[8]("Started At"), rowColors[8](new Date().toLocaleString())],
  );

  secondTable.push(
    [rowColors[0]("Bot Owner"), rowColors[0](client.owner?.id || "Not Defined")],
    [
      rowColors[1]("Bot Invite"),
      rowColors[1](
        `https://discord.com/oauth2/authorize?client_id=${client.user.id}&permissions=8&integration_type=0&scope=bot`,
      ),
    ],
    [
      rowColors[2]("Bot Status"),
      rowColors[2](options.Status?.status || "Not Defined"),
    ],
    [
      rowColors[5]("Bot Activity"),
      rowColors[5](
        options.Status?.activities
          ? Array.isArray(options.Status.activities)
            ? options.Status.activities[0] || "Not Defined"
            : options.Status.activities
          : "Not Defined",
      ),
    ],
  );

  if (options.database?.url) {
    if (runtimeState.dbConnected) {
      secondTable.push([chalk.cyan("Database"), rowColors[9]("Connected")]);
    } else {
      secondTable.push([chalk.cyan("Database"), chalk.red("Failed")]);
    }
  }

  let dashTable;
  if (options.dashboard && runtimeState.dashboardStarted) {
    const port = options.dashboard?.port || 3000;
    dashTable = new Table({
      head: [chalk.bold.cyan("🌐 Dashboard"), chalk.bold.green("📌 Value")],
      colWidths: [25, 45],
    });

    dashTable.push(
      [rowColors[0]("Status"), rowColors[0]("✅ Online")],
      [rowColors[1]("URL"), rowColors[1](`http://localhost:${port}`)],
      [rowColors[2]("Port"), rowColors[2](port)],
      [rowColors[3]("Version"), rowColors[3]("v3.0.0 (Zero-Dep)")],
    );
  }

  console.log(chalk.bold.green("\n✅ Bot Information:\n"));
  console.log(firstTable.toString());

  console.log(chalk.bold.blue("\n⚙️ Developer Settings:\n"));
  console.log(secondTable.toString());

  if (dashTable) {
    console.log(chalk.bold.cyan("\n🌐 Dashboard Information:\n"));
    console.log(dashTable.toString());
  }
}

async function data_conecter(options) {
  try {
    let mongoose;
    try {
      mongoose = require("mongoose");
    } catch {
      console.error(
        chalk.red(
          '❌ [djs-builder] "mongoose" is not installed. Run: npm install mongoose',
        ),
      );
      return false;
    }

    if (mongoose.connection.readyState === 1) {
      return true;
    }

    const connectOptions = {};
    if (options.dbName) {
      connectOptions.dbName = options.dbName;
    }
    await mongoose.connect(options.url, connectOptions);
    return true;
  } catch (error) {
    console.error("❌ Failed to connect to the database:", error.message || error);
    return false;
  }
}

async function set_anticrash(data) {
  const webhookURL = data?.url;
  const id = data?.mention_id;
  if (!webhookURL)
    return console.log(chalk.red("❌ Webhook URL is not defined."));

  if (process.__djsBuilderAnticrashRegistered) return;
  process.__djsBuilderAnticrashRegistered = true;

  const crash = new WebhookClient({ url: webhookURL });

  const types = {
    error: {
      title: "❌ Error",
      color: "Red",
    },
    warn: {
      title: "⚠️ Warning",
      color: "Yellow",
    },
    info: {
      title: "ℹ️ Info",
      color: "Blue",
    },
  };

  const send = async (error, type = "info") => {
    const raw =
      error instanceof Error
        ? error.stack || error.message
        : typeof error === "object"
          ? JSON.stringify(error, null, 2)
          : String(error);
    const truncated = raw.length > 3800 ? raw.slice(0, 3800) + "\n... (truncated)" : raw;

    const embed = new EmbedBuilder()
      .setTitle(types[type].title)
      .setDescription(`\`\`\`\n${truncated}\n\`\`\``)
      .setColor(types[type].color)
      .setTimestamp();

    try {
      await crash.send({
        content: id ? `<@${id}>` : "",
        embeds: [embed],
      });
      console.error(error);
    } catch (e) {
      console.error(chalk.red("❌ Error sending message to webhook:"), e.message || e);
      console.error(error);
    }
  };

  process.on("unhandledRejection", (error) => send(error, "error"));
  process.on("uncaughtException", (error) => send(error, "error"));
  process.on("uncaughtExceptionMonitor", (error) => send(error, "error"));
  process.on("warning", (error) => send(error, "warn"));
}

async function cmd_log(client, data, commandName, channelId) {
  const isSlash = !!data.user;
  const user = isSlash ? data.user : data.author;

  const logChannel = client.channels.cache.get(channelId);
  if (!logChannel) return;

  let messageLink = "Unknown";
  try {
    if (isSlash) {
      const reply = await data.fetchReply();
      if (reply) {
        messageLink = `https://discord.com/channels/${data.guild.id}/${data.channel.id}/${reply.id}`;
      }
    } else {
      if (data.guild && data.channel) {
        messageLink = `https://discord.com/channels/${data.guild.id}/${data.channel.id}/${data.id}`;
      }
    }
  } catch (err) {}

  const fields = [
    {
      name: "📧 Cmd:",
      value: `- ${commandName}`,
      inline: true,
    },
    {
      name: "👤 User:",
      value: `- ${user?.tag ?? "Unknown user"} \n- (\`${user?.id ?? "Unknown ID"}\`)`,
      inline: true,
    },
    { name: "\u200B", value: "\u200B", inline: true },
  ];

  if (data.guild && data.channel) {
    fields.push(
      {
        name: "🏠 Server:",
        value: `- ${data.guild.name} \n- (\`${data.guild.id}\`)`,
        inline: true,
      },
      {
        name: "💬 Channel:",
        value: `- ${data.channel.name} \n- (\`${data.channel.id}\`)`,
        inline: true,
      },
      { name: "\u200B", value: "\u200B", inline: true },
      {
        name: "🔗 Message:",
        value:
          messageLink !== "Unknown" ? `- [Link](${messageLink})` : "Not found",
        inline: true,
      },
    );
  } else {
    fields.push({
      name: "👀 DM Message:",
      value: `${user?.tag ?? "Unknown user"}`,
      inline: true,
    });
  }

  if (!isSlash && data.content) {
    const safeContent =
      data.content.length > 980
        ? data.content.slice(0, 980) + "..."
        : data.content;
    fields.push({
      name: "📝 Content:",
      value: `- ${safeContent}`,
    });
  }

  fields.push({
    name: "⏳ Date:",
    value: `<t:${Math.floor(Date.now() / 1000)}:F>`,
  });

  const embed = new EmbedBuilder()
    .setTitle(isSlash ? "📘 Slash Command Log" : "📗 Prefix Command Log")
    .setColor(isSlash ? "Blue" : "Green")
    .addFields(...fields)
    .setThumbnail(client.user.displayAvatarURL({ dynamic: true }))
    .setAuthor({
      name: `${user?.tag ?? "Unknown user"} || ${user?.username ?? "Unknown"}`,
      iconURL: user?.displayAvatarURL({ dynamic: true }),
    })
    .setFooter({
      text: "Command Logger",
      iconURL: client.user.displayAvatarURL(),
    })
    .setTimestamp();

  try {
    await logChannel.send({ embeds: [embed] });
  } catch (error) {
    console.error("Error sending log embed:", error);
  }
}

//////////////////////////////////* Check update 🔼

async function update(client, id, webhookURL) {
  try {
    const { version, note: localNote } = require("../package.json");

    const response = await fetch("https://registry.npmjs.org/djs-builder/latest", {
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) return;
    const data = await response.json();
    const new_version = data.version;
    const note = data.note || "";

    if (
      client.djs_builder_version &&
      client.djs_builder_version === new_version
    ) {
      return;
    }

    if (new_version !== version) {
      console.log(
        chalk.yellow(
          `⚠️ New version available: ${new_version} (Your version: ${version})`,
        ),
      );

      if (webhookURL) {
        const crash = new WebhookClient({ url: webhookURL });

        const embed = new EmbedBuilder()
          .setTitle("🎉 New version available")
          .setDescription(
            `${note}\n\n**Your version:** ${version} ⏰\n**New version:** ${new_version} 🚀\n- Try running \`npm i djs-builder@latest\` to update. ❤`,
          )
          .setColor("Yellow")
          .setTimestamp();

        await crash
          .send({ content: id ? `<@${id}>` : "", embeds: [embed] })
          .catch(() => {});
      }
    } else if (note && note !== localNote) {
      console.log(chalk.cyan("📝 New note available without version change:"));
      console.log(note);
    }

    client.djs_builder_version = new_version;
  } catch {
    // Ignore transient network errors during update checks
  }
}

module.exports = {
  cooldowns,
  readFile,
  terminalInfo,
  data_conecter,
  set_anticrash,
  cmd_log,
  update,
};
