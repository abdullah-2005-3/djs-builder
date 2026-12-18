const {
  WebhookClient,
  MessageFlags,
  ButtonStyle,
  ContainerBuilder,
  SectionBuilder,
  ThumbnailBuilder,
  TextDisplayBuilder,
  SeparatorBuilder,
  ActionRowBuilder,
  ButtonBuilder,
} = require("discord.js");
const Table = require("cli-table3");
const chalk = require("chalk");
const path = require("path");
const fs = require("fs");

const V2_FLAG = MessageFlags?.IsComponentsV2 ?? 32768;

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

  const cooldownTimer = setTimeout(() => client.cooldowns.delete(cooldownKey), time * 1000);
  if (typeof cooldownTimer.unref === "function") cooldownTimer.unref();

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
    error: { title: "❌ Error", color: 0xef4444 },
    warn: { title: "⚠️ Warning", color: 0xf59e0b },
    info: { title: "ℹ️ Info", color: 0x3b82f6 },
  };

  const send = async (error, type = "info") => {
    const raw =
      error instanceof Error
        ? error.stack || error.message
        : typeof error === "object"
          ? JSON.stringify(error, null, 2)
          : String(error);
    const truncated = raw.length > 3500 ? raw.slice(0, 3500) + "\n... (truncated)" : raw;
    const meta = types[type] || types.info;

    const container = new ContainerBuilder()
      .setAccentColor(meta.color)
      .addTextDisplayComponents(
        new TextDisplayBuilder().setContent(
          `### ${meta.title}${id ? ` — <@${id}>` : ""}`,
        ),
      )
      .addSeparatorComponents(new SeparatorBuilder().setDivider(true).setSpacing(1))
      .addTextDisplayComponents(
        new TextDisplayBuilder().setContent(`\`\`\`js\n${truncated}\n\`\`\``),
      )
      .addSeparatorComponents(new SeparatorBuilder().setDivider(true).setSpacing(1))
      .addTextDisplayComponents(
        new TextDisplayBuilder().setContent(`-# <t:${Math.floor(Date.now() / 1000)}:R>`),
      );

    try {
      await crash.send({
        components: [container],
        flags: [V2_FLAG],
        withComponents: true,
        allowedMentions: { users: id ? [id] : [] },
      });
      console.error(error);
    } catch (e) {
      console.error(chalk.red("❌ Error sending message to webhook:"), e.message || e);
      console.error(error);
    }
  };

  process.on("unhandledRejection", (error) => send(error, "error"));
  process.on("uncaughtException", (error) => send(error, "error"));
  process.on("warning", (error) => send(error, "warn"));
}

async function cmd_log(client, data, commandName, channelId) {
  const isContext = Boolean(data.isContextMenuCommand?.());
  const isSlash = Boolean(data.user) && !isContext;
  const user = data.user || data.author;

  let logChannel = client.channels.cache.get(channelId);
  if (!logChannel && typeof client.channels.fetch === "function") {
    logChannel = await client.channels.fetch(channelId).catch(() => null);
  }
  if (!logChannel || typeof logChannel.send !== "function" || (typeof logChannel.isTextBased === "function" && !logChannel.isTextBased())) {
    return;
  }

  let messageLink = null;
  try {
    if ((isSlash || isContext) && data.guild?.id && data.channel?.id) {
      const reply = await data.fetchReply().catch(() => null);
      if (reply?.id) {
        messageLink = `https://discord.com/channels/${data.guild.id}/${data.channel.id}/${reply.id}`;
      }
    } else if (!isSlash && !isContext && data.guild?.id && data.channel?.id && data.id) {
      messageLink = `https://discord.com/channels/${data.guild.id}/${data.channel.id}/${data.id}`;
    }
  } catch {}

  const title = isContext
    ? "📕 Context Menu Command"
    : isSlash
      ? "📘 Slash Command Log"
      : "📗 Prefix Command Log";
  const accentColor = isContext ? 0x8b5cf6 : isSlash ? 0x3b82f6 : 0x22c55e;
  const prefixLabel = isSlash ? `/${commandName}` : commandName;

  const headerLines = [
    `### ${title}`,
    `> 📧 **Command:** \`${prefixLabel}\``,
    `> 👤 **User:** ${user ? `${user} (\`${user.username}\`)` : "Unknown"}`,
    ...(data.guild
      ? [
          `> 🏠 **Server:** \`${data.guild.name}\` (\`${data.guild.id}\`)`,
          `> 💬 **Channel:** ${data.channel || `<#${data.channel?.id}>`}`,
        ]
      : [`> 👀 **Context:** Direct Message (DM)`]),
  ];

  const container = new ContainerBuilder().setAccentColor(accentColor);
  const avatarUrl =
    user?.displayAvatarURL?.({ size: 256 }) ||
    client.user?.displayAvatarURL?.({ size: 256 }) ||
    null;

  if (avatarUrl && /^https?:\/\//i.test(avatarUrl)) {
    container.addSectionComponents(
      new SectionBuilder()
        .addTextDisplayComponents(new TextDisplayBuilder().setContent(headerLines.join("\n")))
        .setThumbnailAccessory(new ThumbnailBuilder().setURL(avatarUrl)),
    );
  } else {
    container.addTextDisplayComponents(new TextDisplayBuilder().setContent(headerLines.join("\n")));
  }

  if (!isSlash && !isContext && data.content) {
    const safeContent =
      data.content.length > 980 ? `${data.content.slice(0, 980)}...` : data.content;
    container.addSeparatorComponents(new SeparatorBuilder().setDivider(true).setSpacing(1));
    container.addTextDisplayComponents(
      new TextDisplayBuilder().setContent(`> 📝 **Content:**\n${safeContent}`),
    );
  }

  if (messageLink) {
    container.addActionRowComponents(
      new ActionRowBuilder().addComponents(
        new ButtonBuilder()
          .setLabel("Jump to Message")
          .setEmoji("🔗")
          .setStyle(ButtonStyle.Link)
          .setURL(messageLink),
      ),
    );
  }

  container.addSeparatorComponents(new SeparatorBuilder().setDivider(true).setSpacing(1));
  container.addTextDisplayComponents(
    new TextDisplayBuilder().setContent(
      `-# User ID: ${user?.id ?? "Unknown"} • <t:${Math.floor(Date.now() / 1000)}:R>`,
    ),
  );

  try {
    await logChannel.send({
      components: [container],
      flags: [V2_FLAG],
      allowedMentions: { parse: [] },
    });
  } catch (error) {
    console.error("[djs-builder/cmd_log] Error:", error.message || error);
  }
}

//////////////////////////////////* Check update 🔼

const NPM_EMOJI = "<:npm:1107014411375353968>";
const GITHUB_EMOJI = "<:GitHub:1583460648036077749>";
const DISCORD_EMOJI = "<:Discord:906936109114753024>";

function parseReleaseNoteSections(note) {
  if (!note || typeof note !== "string") {
    return { features: "", links: [] };
  }
  const features = [];
  const links = [];
  for (const rawLine of note.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;
    if (/Learn more on \[NPM\]|DISCORD SERVER\s*:|GITHUB REPO\s*:/i.test(line)) {
      links.push(rawLine);
    } else {
      features.push(rawLine);
    }
  }
  return {
    features: features.join("\n").trim().slice(0, 1400),
    links,
  };
}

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
        const wh = new WebhookClient({ url: webhookURL });

        const buildUpdateContainer = (useCustomBtnEmojis = true) => {
          const container = new ContainerBuilder().setAccentColor(0x5865f2);

          const headerContent = [
            `## 🚀 New Release — \`djs-builder v${new_version}\``,
            `> 📣 ${id ? `<@${id}> ` : ""}A new package update is available on NPM!`,
            `- **Your version:** \`v${version}\`  ➔  **New version:** \`v${new_version}\` ✨`,
          ].join("\n");

          const botAvatar = client?.user?.displayAvatarURL?.({ size: 256, extension: "png" }) || null;
          if (botAvatar && /^https?:\/\//i.test(botAvatar)) {
            container.addSectionComponents(
              new SectionBuilder()
                .addTextDisplayComponents(new TextDisplayBuilder().setContent(headerContent))
                .setThumbnailAccessory(new ThumbnailBuilder().setURL(botAvatar)),
            );
          } else {
            container.addTextDisplayComponents(new TextDisplayBuilder().setContent(headerContent));
          }

          const { features, links } = parseReleaseNoteSections(note);
          if (features) {
            container.addSeparatorComponents(
              new SeparatorBuilder().setDivider(true).setSpacing(1),
            );
            container.addTextDisplayComponents(
              new TextDisplayBuilder().setContent(`> 📋 **What's New :**\n${features}`),
            );
          }

          // Dedicated separated Links section preserving original emojis + GitHub emoji
          const linkLines = [
            ...(links.length > 0
              ? links
              : [
                  `- ${NPM_EMOJI} Learn more on [NPM](https://www.npmjs.com/package/djs-builder)`,
                  `- ${DISCORD_EMOJI} DISCORD SERVER : [LINK](https://discord.gg/myRzt9XCh2)`,
                ]),
            ...(!links.some((l) => /github\.com/i.test(l))
              ? [`- ${GITHUB_EMOJI} GITHUB REPO : [LINK](https://github.com/abdullah-2005-3/djs-builder)`]
              : []),
          ];

          container.addSeparatorComponents(
            new SeparatorBuilder().setDivider(true).setSpacing(1),
          );
          container.addTextDisplayComponents(
            new TextDisplayBuilder().setContent(`> 🔗 **Links :**\n${linkLines.join("\n")}`),
          );

          container.addSeparatorComponents(
            new SeparatorBuilder().setDivider(true).setSpacing(1),
          );
          container.addTextDisplayComponents(
            new TextDisplayBuilder().setContent(
              `> ⚡ **Quick Update :**\n\`\`\`bash\nnpm i djs-builder@latest\n\`\`\``,
            ),
          );

          container.addActionRowComponents(
            new ActionRowBuilder().addComponents(
              new ButtonBuilder()
                .setLabel("NPM")
                .setEmoji(useCustomBtnEmojis ? NPM_EMOJI : "📦")
                .setStyle(ButtonStyle.Link)
                .setURL("https://www.npmjs.com/package/djs-builder"),
              new ButtonBuilder()
                .setLabel("GitHub")
                .setEmoji(useCustomBtnEmojis ? GITHUB_EMOJI : "🐙")
                .setStyle(ButtonStyle.Link)
                .setURL("https://github.com/abdullah-2005-3/djs-builder"),
              new ButtonBuilder()
                .setLabel("Discord")
                .setEmoji(useCustomBtnEmojis ? DISCORD_EMOJI : "💬")
                .setStyle(ButtonStyle.Link)
                .setURL("https://discord.gg/myRzt9XCh2"),
            ),
          );

          container.addSeparatorComponents(
            new SeparatorBuilder().setDivider(true).setSpacing(1),
          );
          container.addTextDisplayComponents(
            new TextDisplayBuilder().setContent(
              `-# djs-builder Update Notifier • <t:${Math.floor(Date.now() / 1000)}:R>`,
            ),
          );

          return container;
        };

        try {
          await wh.send({
            components: [buildUpdateContainer(true)],
            flags: [V2_FLAG],
            withComponents: true,
            allowedMentions: { users: id ? [id] : [] },
          });
        } catch (err) {
          // If webhook lacks access to custom emojis on buttons, retry cleanly with Unicode button emojis
          await wh
            .send({
              components: [buildUpdateContainer(false)],
              flags: [V2_FLAG],
              withComponents: true,
              allowedMentions: { users: id ? [id] : [] },
            })
            .catch((e) => {
              console.error("[djs-builder/update] Webhook error:", e.message || e);
            });
        }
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
