![DJS-Builder](https://ik.imagekit.io/041image/discord/djs-builder)

## [![Typing SVG](https://readme-typing-svg.herokuapp.com?font=Fira+Code&pause=1000&color=00EDFF&repeat=false&width=500&lines=👋+WELCOME+TO+DJS-BUILDER)](#)

<p align="left">
  <a href="https://www.npmjs.com/package/djs-builder"><img src="https://img.shields.io/npm/v/djs-builder?style=for-the-badge&color=5865F2&logo=npm" alt="npm version" /></a>
  <a href="https://www.npmjs.com/package/djs-builder"><img src="https://img.shields.io/npm/dw/djs-builder?style=for-the-badge&color=9b59b6&logo=npm" alt="weekly downloads" /></a>
  <img src="https://img.shields.io/badge/node-%3E%3D18.0.0-10b981?style=for-the-badge&logo=node.js&logoColor=white" alt="Node >= 18" />
  <img src="https://img.shields.io/badge/discord.js-v14-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Discord.js v14" />
  <img src="https://img.shields.io/badge/Dashboard-Zero--Dep%20%7C%20AR%2FEN-e91e63?style=for-the-badge" alt="Zero-Dep Dashboard" />
</p>

**Welcome to the ultimate Discord Bot Utilities package! 🥏**
Boost your Discord bot development with ease, speed, and all-in-one features — powered by **True Lazy Loading** and a **Zero-Dependency Admin Dashboard**.

[![Discord Banner](https://api.weblutions.com/discord/invite/myRzt9XCh2/)](https://discord.gg/myRzt9XCh2)


## 📑 Table of Contents

1. 🎯 [Starter](#-starter) – Initialize your bot with commands, events, presence, anti-crash, DB & dashboard.
2. ⚙️ [UI Utilities & Functions](#%EF%B8%8F-ui-utilities--functions) – `CreateRow`, `CreateBar`, `CreateModal`, `CreateComponents`, `Wait`, and `GetUser`.
3. 🏆 [Level System](#-level-system) – Automatic XP, curves, role rewards, leaderboards & fast rank lookup.
4. 🛡️ [Logging System](#%EF%B8%8F-logging-system) – Track 32 Discord.js v14.28.1 events with Components v2 cards, Gateway Audit Cache & Built-in Invite Tracker.
5. 🎉 [Giveaway System](#-giveaway-system) – Buttons & reactions, pause/resume, fair Fisher-Yates draws & rerolls.
6. 🚫 [Blacklist System](#-blacklist-system) – Block users, roles & channels in one fast query.
7. 🔄 [Hot Reloading](#-hot-reloading) – Reload commands & events without restarting your bot.
8. ⚡ [Commands & Events Options](#-commands--events-options) – Easy setup with cooldowns, permissions & flags.
9. 🌐 [Dashboard](#-dashboard) – Zero-Dependency, Admin-Only Bilingual (AR/EN) Web Control Panel.
10. 💌 [Support](#-support) – Community & Discord Server.

---

## 🎯 STARTER

The **`starter`** function is the ultimate initializer for your Discord bot 🤖. It handles logging in, loading commands/events, setting bot presence, anti-crash protection, MongoDB connection, web dashboard, command logging, and update checks.

**Features:**
- **🛠️ One-line loader for both Slash & Prefix commands 🔩**
- **📜 Comprehensive terminal info display (commands, events, bot stats) 📊**
- **🧰 Event handler loader in one line 🎉**
- **⚠️ Anti-crash system with automatic webhook reporting 📃**
- **🔋 MongoDB connection support (works even when `terminal: false`) 📥**
- **📑 Non-blocking Components v2 command logger for Slash, Context Menu, and Prefix commands 🧭**
- **💡 Supports custom prefixes per guild and cooldowns ⏳**
- **🔼 Automatic update checker for `djs-builder` 📦**

### ⚡ Fast Setup

```js
const { starter } = require("djs-builder");
const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: Object.keys(GatewayIntentBits).map((a) => GatewayIntentBits[a]), // 🔓 Enable all intents
});

starter(client, {
  bot: { token: "YOUR_BOT_TOKEN", ownerId: "YOUR_USER_ID" }, // 🔑 Token + Bot owner ID
  prefix: { path: "./src/commands/prefix", prefix: "-" }, // 🔤 Prefix commands folder
  slash: { path: "./src/commands/slash" }, // ⚔️ Slash commands folder
  events: { path: "./src/events" }, // 🧰 Events folder
});
```

> 💡 **Tip:** Any option you don't want, just remove it 🗑️.

<details>
<summary><kbd><strong>🔽 CLICK TO EXPAND</strong></kbd> &nbsp;<strong>⚙️ Starter Full Configuration &amp; All Options</strong></summary>

```js
const { starter } = require("djs-builder");
const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: Object.keys(GatewayIntentBits).map((a) => GatewayIntentBits[a]),
});

const starterOptions = {
  bot: {
    token: "YOUR_BOT_TOKEN", // 🔑 Discord bot token
    ownerId: "YOUR_USER_ID", // 👤 Bot owner ID
  },
  terminal: true, // 🖥️ Show colorful bot info tables in terminal

  Status: {
    status: "online", // ✅ online | dnd | idle | invisible
    activities: ["Game 1", "Game 2"], // 🎮 Multiple rotating activities
    type: 0, // 🎭 0=PLAYING, 1=STREAMING, 2=LISTENING, 3=WATCHING, 5=COMPETING
    time: 60000, // ⏱️ Rotate activities every X ms
    // url: "https://twitch.tv/example", // 🌐 Twitch URL (only when type === 1)
  },

  prefix: {
    path: "./src/commands/prefix", // 📁 Prefix commands directory
    prefix: "-", // 🔤 Default prefix
    custom_prefix: { GUILD_ID: "!" }, // 🏠 Optional per-guild prefix overrides
    log: "LOG_CHANNEL_ID", // 📑 Optional command usage log channel
  },

  slash: {
    path: "./src/commands/slash", // 📁 Slash commands directory
    log: "LOG_CHANNEL_ID", // 📑 Optional command usage log channel
  },

  events: {
    path: "./src/events", // 📁 Events directory
  },

  database: {
    url: "mongodb+srv://user:pass@cluster.mongodb.net/", // 💾 MongoDB connection URI
    dbName: "yourDatabaseName", // 📁 Optional database name (default: "test")
  },

  anticrash: {
    url: "https://discord.com/api/webhooks/...", // 🚨 Webhook URL for crash reports
    mention_id: "YOUR_USER_ID", // 📣 Optional user ID to ping on crash
  },

  // 🌐 Zero-Dependency Admin Dashboard (full docs in Dashboard section)
  dashboard: {
    clientSecret: "YOUR_DISCORD_CLIENT_SECRET", // 🔐 Discord Application Client Secret
    callbackURL: "http://localhost:3000/auth/discord/callback", // 🔗 OAuth2 Redirect URL (Optional)
    port: 3000, // 🌍 Dashboard port (Optional / default: 3000)
    defaultLang: "ar", // 🌐 Default UI language: "ar" | "en" (Optional)
    admins: ["EXTRA_ADMIN_USER_ID"], // 🛡️ Optional extra bot admins
  },
};

starter(client, starterOptions);
```

### 📌 What `starter` Provides on `client`
- **`client.files`** — Loaded counts: `{ prefix, slash, context, events }` 📊.
- **`client.contextCommands`** — Loaded User & Message Context Menu commands (`"2:name"` / `"3:name"`) 🖱️.
- **`client.owner`** — Fetched `User` object for `ownerId` 👤.
- **`client.djsOptions`** — Stored config used by `reload()` and internal helpers 🛠️.
- **Anti-Crash** — Safely catches `unhandledRejection`, `uncaughtException`, and `warning` and posts sleek **Components v2** reports to your webhook (deduplicated for multi-bot setups) 🛡️.

</details>

---

## ⚙️ UI Utilities & Functions

- **Easiest ✨** / **Fastest ⚡** / **Clear 🧵** — **Than raw discord.js**

```js
const { CreateRow, CreateBar, CreateModal, CreateComponents, Wait, GetUser } = require("djs-builder");
```

### ⚡ Fast Setup

```js
const { CreateComponents } = require("djs-builder");

const components = await CreateComponents(true, [
  { type: "color", color: "#5865F2" }, // 🎨 Left accent bar color
  { type: "text", content: "## 👋 Hello from DJS-Builder!" }, // 📝 Markdown text block
  { type: "button", components: [[{ id: "hi", label: "Click Me", style: 1, emoji: "🔥" }]] }, // 🔘 Button row
]);

await channel.send({ components, flags: [32768] }); // ⚠️ flags: [32768] is required for Components v2
```

### 📚 Full Utilities Reference *(Click any item below to expand)*

<details>
<summary><kbd><strong>🔽 CLICK TO EXPAND</strong></kbd> &nbsp;<strong>🔵 CreateRow — Buttons &amp; Select Menus</strong></summary>

```js
const { CreateRow } = require("djs-builder");

const rows = CreateRow([
  // Row 1: Buttons (styles: 1=Primary, 2=Secondary, 3=Success, 4=Danger, 5=Link)
  [
    { id: "btn_ok", label: "Confirm", style: 3, emoji: "✅" },
    { id: "btn_cancel", label: "Cancel", style: 4, emoji: "❌" },
    { label: "NPM", style: 5, url: "https://www.npmjs.com/package/djs-builder" },
  ],
  // Row 2: Select Menu ("string" | "user" | "role" | "channel" | "mentionable")
  {
    type: "string",
    options: {
      id: "pick_opt",
      placeholder: "Choose an option...",
      min: 1,
      max: 1,
      data: [
        { name: "Option 1", desc: "First choice", val: "opt_1", emoji: "⭐" },
        { name: "Option 2", desc: "Second choice", val: "opt_2", emoji: "🔥" },
      ],
      label: "name",
      description: "desc",
      value: "val",
      emoji: "emoji",
    },
  },
]);

await interaction.reply({ content: "Pick an action:", components: rows });
```

</details>

<details>
<summary><kbd><strong>🔽 CLICK TO EXPAND</strong></kbd> &nbsp;<strong>🧾 CreateBar — Progress Bars</strong></summary>

```js
const { CreateBar } = require("djs-builder");

CreateBar(75, 100);
// => [███████████████░░░░░] 75%

CreateBar(3, 5, { length: 10, fill: "🟩", empty: "⬜", showPercent: true });
// => [🟩🟩🟩🟩🟩🟩⬜⬜⬜⬜] 60%
```

| Option | Type | Default | Description |
| :--- | :--- | :---: | :--- |
| `length` | `number` | `20` | Total bar segments |
| `fill` / `empty` | `string` | `"█"` / `"░"` | Filled & empty characters |
| `partialChar` | `string` | auto (`▒`/`▓`) | Partial segment character |
| `left` / `right` | `string` | `"["` / `"]"` | Wrapper characters |
| `showPercent` | `boolean` | `true` | Append percentage label |

</details>

<details>
<summary><kbd><strong>🔽 CLICK TO EXPAND</strong></kbd> &nbsp;<strong>🔳 CreateModal — Inputs, Radio, Checkboxes, Menus &amp; Multi-File Uploads</strong></summary>

Supports `textInput`, `radio` (`RadioGroup`), `checkboxGroup`, `checkbox`, `menu` (`string` | `user` | `role` | `channel` | `mentionable`), `file` (with `min` / `max` / `fileTypes`), and `text`:

```js
const { CreateModal } = require("djs-builder");

const modal = await CreateModal({
  id: "submit_report",
  title: "Submit Application",
  components: [
    {
      type: "textInput",
      components: [
        { id: "name", label: "Your Name", placeholder: "Type here...", style: 1, required: true },
      ],
    },
    {
      type: "radio",
      components: {
        id: "priority",
        label: "Priority",
        required: true,
        options: [
          { label: "Normal", value: "normal", description: "Standard request", default: true },
          { label: "Urgent", value: "urgent", description: "High priority" },
        ],
      },
    },
    {
      type: "checkboxGroup",
      components: {
        id: "tags",
        label: "Topics",
        min: 0,
        max: 2,
        options: [
          { label: "Bug", value: "bug", default: true },
          { label: "Feature", value: "feature" },
        ],
      },
    },
    {
      type: "checkbox",
      components: { id: "anonymous", label: "Hide my name?", default: false },
    },
    {
      type: "file",
      components: {
        id: "screenshots",
        label: "Screenshots (1–3)",
        required: false,
        max: 3,
        fileTypes: [".png", ".jpg", ".webp"], // optional extension filter
      },
    },
  ],
});

await interaction.showModal(modal);
```

> 💡 **Reading values in `ModalSubmitInteraction`:** `getTextInputValue(id)`, `getRadioGroup(id)`, `getCheckboxGroup(id)`, `getCheckbox(id)`, `getUploadedFiles(id)`, `getSelectedMentionables(id)`.

</details>

<details>
<summary><kbd><strong>🔽 CLICK TO EXPAND</strong></kbd> &nbsp;<strong>🧩 CreateComponents — Full Components v2 &amp; Multi-Container Builder</strong></summary>

Supports `container` (multi-container in array mode), `color` (hex + `spoiler: true`), `spoiler`, `text`, `section` (string or array of up to 3 texts + `thumbnail` with `spoiler` or `button` with `disabled`), `separator`, `media`, `file`, `button`, and `menu` (`string` | `user` | `role` | `channel` | `mentionable`):

```js
const { CreateComponents } = require("djs-builder");

// Multi-Container mode (container = false) — or pass true for a single container
const components = await CreateComponents(false, [
  {
    type: "container",
    color: "#5865F2",
    components: [
      {
        type: "section",
        content: [
          "## 🎉 Welcome!",
          "- Enjoy our community and events.",
        ],
        accessory: {
          type: "thumbnail",
          url: client.user.displayAvatarURL({ size: 256, extension: "png" }),
          description: "Bot Avatar",
          spoiler: false, // set true to blur thumbnail
        },
      },
      { type: "separator", divider: true, spacing: 1 },
      { type: "media", links: ["https://ik.imagekit.io/041image/discord/djs-builder"] },
    ],
  },
  {
    type: "container",
    color: "#22c55e",
    spoiler: true, // hides the entire second container behind a spoiler
    components: [{ type: "text", content: "### 👁️ Spoiler Container Content" }],
  },
]);

await channel.send({ components, flags: [32768] });
```

> 📚 **Full Components v2 Encyclopedia & Examples:** [docs/components-guide.md](https://github.com/abdullah-2005-3/djs-builder/blob/main/docs/components-guide.md)

</details>

<details>
<summary><kbd><strong>🔽 CLICK TO EXPAND</strong></kbd> &nbsp;<strong>⏰ Wait &amp; 👤 GetUser — Input Collectors &amp; Smart Member Resolver</strong></summary>

```js
const { Wait, GetUser } = require("djs-builder");

// ⏰ Wait for message, interaction, or a specific modal submit
const reply = await Wait({
  context: message,
  userId: message.author.id, // null to accept anyone
  type: "both", // "message" | "interaction" | "both"
  modalId: "my_modal_id", // optional: only capture this modal customId
  time: 30000, // timeout in ms
});

// 👤 Auto-resolve GuildMember from mention, ID argument, or replied message
const found = await GetUser(message);
if (!found) return message.reply("❌ Mention a user, pass an ID, or reply to a message.");
const { user: member, args } = found;
```

</details>

---

## 🏆 Level System

Track XP, handle automatic level-ups & role rewards, and render fast leaderboards 🎮✨.

**Features:**
- **🎲 4 XP curves: `line`, `balanced`, `exponential`, and `custom` 📈**
- **🏅 Automatic multi-level `roleReward` assignment & customizable `cooldown` ⏱️**
- **⚡ Indexed MongoDB queries & fast `countDocuments` rank lookup 🚀**
- **🌐 Live Web Dashboard integration when `Dashboard: true` 🎛️**

> 💾 **Requires:** `mongoose` + MongoDB connection.

### ⚡ Fast Setup

```js
const { setLevel } = require("djs-builder");

client.once("clientReady", async () => {
  await setLevel(
    client,
    [
      {
        id: "YOUR_GUILD_ID", // 🏠 Target server ID
        cooldown: 4, // ⏱️ Seconds between XP messages
        roleReward: { 5: "ROLE_ID_5", 10: "ROLE_ID_10" }, // 🏅 Auto roles per level
      },
    ],
    {
      onLevelUp: (msg, res) => msg.channel.send(`🎉 ${msg.author} reached **Level ${res.newLevel}**!`), // ⬆️ Level-up alert
    }
  );
});
```

<details>
<summary><kbd><strong>🔽 CLICK TO EXPAND</strong></kbd> &nbsp;<strong>⚙️ Full <code>setLevel</code> Options, Callbacks &amp; Rank Card Example</strong></summary>

```js
const {
  setLevel,
  addXP,
  UserLevel,
  leaderboard,
  getUserRank,
  xpNeeded,
  calculateLevel,
  getLevelInfo,
  resetUser,
  resetGuild,
  getGuildConfig,
  updateGuildConfig,
  deleteGuildConfig,
  clearConfigCache,
} = require("djs-builder");

// Full setLevel configuration
await setLevel(
  client,
  [
    {
      id: "YOUR_GUILD_ID",
      Dashboard: false, // true = manage config from Web Dashboard
      minXP: 5,
      maxXP: 12,
      xpMultiplier: 1,
      cooldown: 4,
      maxLevel: null,
      blacklistedChannels: ["SPAM_CHANNEL_ID"],
      leveling: { type: "line", amount: 300 }, // "line" | "balanced" | "exponential" | "custom"
      roleReward: { 5: "ROLE_5", 10: "ROLE_10", 25: "ROLE_25" },
    },
  ],
  {
    onXP: async (msg, result) => {},
    onLevelUp: async (msg, result) => {
      await msg.channel.send(`🎉 Congrats ${msg.author}! **Level ${result.newLevel}** ⬆️`);
    },
    onRoleReward: async (msg, result, role) => {
      await msg.channel.send(`🏅 ${msg.author} unlocked <@&${role.roleId}> (Level ${role.level})!`);
    },
  }
);
```

### 📊 Rank Card Example (`UserLevel` + `getUserRank` + `CreateBar`)
```js
const { UserLevel, getUserRank, getGuildConfig, xpNeeded, CreateBar, CreateComponents } = require("djs-builder");

const target = message.mentions.users.first() || message.author;
const data = await UserLevel(target.id, message.guild.id);
const rank = await getUserRank(target.id, message.guild.id);
const config = (await getGuildConfig(message.guild.id)) || {};

const prevXP = data.level > 0 ? xpNeeded(data.level - 1, config) : 0;
const nextXP = xpNeeded(data.level, config);
const bar = CreateBar(Math.max(0, data.totalXP - prevXP), Math.max(1, nextXP - prevXP), { length: 14 });

const card = await CreateComponents(true, [
  { type: "color", color: "#5865F2" },
  {
    type: "section",
    content: `### 📊 ${target}'s Rank\n> 🏆 **Rank:** \`#${rank || "-"}\`\n> ⭐ **Level:** \`${data.level}\`\n> ✨ **XP:** \`${data.totalXP} / ${nextXP}\``,
    accessory: { type: "thumbnail", url: target.displayAvatarURL({ size: 256, extension: "png" }) },
  },
  { type: "separator", divider: true, spacing: 1 },
  { type: "text", content: `\`${bar}\`` },
]);

await message.reply({ components: card, flags: [32768] });
```

### 🎲 Manual `addXP` & Helpers
```js
await addXP("USER_ID", "GUILD_ID", {
  xpType: "text", // "text" | "voice"
  minXP: 5,
  maxXP: 15,
  amount_add: 50, // Optional fixed XP
  level_add: 1, // Optional direct level boost
  member: message.member, // Auto-assigns roleReward if passed
});

const top10 = await leaderboard("GUILD_ID", "totalXP", 10); // "totalXP" | "text" | "voice" | "level"
await resetUser("USER_ID", "GUILD_ID");
await resetGuild("GUILD_ID");
```

</details>

---

## 🛡️ Logging System

Track **32 Discord.js v14.28.1 server events** with modern **Components v2** cards, zero-REST Gateway Audit Log caching (`GuildAuditLogEntryCreate`), a built-in zero-dependency Invite Tracker, and isolated Multi-Bot config 🛡️.

**Features:**
- **🧩 Native Components v2 Cards — sleek containers, thumbnails, safe `allowedMentions`, & `File` transcripts for bulk deletes! ✨**
- **⚡ Hybrid Gateway Audit Log Engine — instant `GuildAuditLogEntryCreate` cache (0 REST calls) with smart fallback + `reason` support 🔍**
- **🎟️ Built-in Native Invite Tracker — supports normal, single-use, Vanity URL & Bot invites (zero external deps!) 🚀**
- **🪶 Zero-Database Code Mode OR MongoDB Mode — live editing from Web Dashboard & Slash Commands 🎛️**
- **🛡️ Smart Filters — `ignoreBots`, `ignoreChannels`, `ignoreRoles`, `trackInvites`, `archiveImages` (`80 MB` cap) & duplicate-init guard 🔒**

### ⚡ Fast Setup

```js
const { log } = require("djs-builder");

client.once("clientReady", () => {
  log(client, {
    Data: [
      {
        guildId: "YOUR_GUILD_ID", // 🏠 Target server ID
        channelId: "LOG_CHANNEL_ID", // 💬 Channel to send Components v2 logs to (No MongoDB needed!)
      },
    ],
  });
});
```

<details>
<summary><kbd><strong>🔽 CLICK TO EXPAND</strong></kbd> &nbsp;<strong>🛡️ Advanced Modes, Filters, Custom Channels/Colors &amp; All 32 Events</strong></summary>

**Custom Channels, Colors, Filters & Disabled Events (Code Mode):**
```js
const { log } = require("djs-builder");

client.once("clientReady", async () => {
  await log(client, {
    Data: [
      {
        guildId: "YOUR_GUILD_ID",
        channelId: "DEFAULT_LOG_CHANNEL_ID",
        channels: {
          messageDelete: "MSG_LOG_CHANNEL_ID",
          messageDeleteBulk: "MSG_LOG_CHANNEL_ID",
          voiceStateUpdate: "VOICE_LOG_CHANNEL_ID",
        },
        colors: {
          messageDelete: "#ef4444",
          guildMemberAdd: "#22c55e",
        },
        disable: ["emojiUpdate", "soundboardUpdate"],
        ignoreBots: true,
        ignoreChannels: ["SPAM_CHANNEL_ID"],
        ignoreRoles: ["IGNORED_ROLE_ID"],
        trackInvites: true,
        archiveImages: true, // Hybrid MediaGallery archiving (falls back to URL if RAM cap hit)
        maxImageMemoryMB: 80, // Strict 80 MB global in-flight RAM cap for deleted images
      },
    ],
  });
});
```

**Database Mode (Editable live from Dashboard / Slash Command):**
```js
await log(client, { database: true }); // Requires MongoDB connection
```

### 📋 Supported Event Types (32 Events — Discord.js v14.28.1)
| Category | Event Names |
| :--- | :--- |
| **Messages (3)** | `messageDelete` (attachments/stickers), `messageUpdate` (jump button), `messageDeleteBulk` (attached `.txt` File component) |
| **Channels & Threads (6)** | `channelCreate`, `channelDelete`, `channelUpdate` (role/member overwrites + topic/slowmode), `threadCreate`, `threadDelete`, `threadUpdate` |
| **Members & Moderation (5)** | `guildMemberAdd` (native invite tracker), `guildMemberRemove` (kick/leave, deduped from bans), `guildMemberUpdate` (roles + timeout + nickname), `guildBanAdd`, `guildBanRemove` |
| **Roles & Server (4)** | `roleCreate`, `roleDelete`, `roleUpdate` (Bitfield diff), `guildUpdate` |
| **Voice (1)** | `voiceStateUpdate` (join, leave, move, admin disconnect/move, server mute/deaf) |
| **AutoMod & Webhooks (3)** | `autoModerationActionExecution`, `autoModerationRule`, `webhooksUpdate` |
| **Invites & Events (3)** | `inviteCreate`, `inviteDelete`, `scheduledEvent` |
| **Emojis, Stickers & Soundboard (7)** | `emojiCreate`, `emojiDelete`, `emojiUpdate`, `stickerCreate`, `stickerDelete`, `stickerUpdate`, `soundboardUpdate` |

> 🛠️ **Complete `/log` Slash Command & Direct `Log` Model Guide:** [docs/logging-command.md](https://github.com/abdullah-2005-3/djs-builder/blob/main/docs/logging-command.md)

</details>

---

## 🎉 Giveaway System

All-in-one contest management supporting **Buttons** & **Reactions**, required roles, fair **Fisher-Yates** winner selection, pause/resume, time edits, and rerolls 🏆✨.

**Features:**
- **🔘 Supports both Button and Reaction entries 🎉**
- **🎲 Statistically fair Fisher-Yates winner shuffling 🎯**
- **⏸️ Full lifecycle controls: Pause, Resume, Add/Remove Time, Reroll & Delete 🔄**
- **🛡️ Safe single-interval `Gcheck` monitor & atomic user join/leave 🔒**

> 💾 **Requires:** `mongoose` + MongoDB connection.

### ⚡ Fast Setup

```js
const { Gcheck, Gstart } = require("djs-builder");

// 1️⃣ Start the automatic giveaway monitor once when the bot is ready
client.once("clientReady", () => Gcheck(client));

// 2️⃣ Launch a giveaway anywhere (e.g. inside a command)
await Gstart({
  context: interaction, // 📩 Interaction or Message object
  prize: "Discord Nitro", // 🎁 Giveaway prize
  winners: 1, // 🏆 Number of winners (also accepts legacy "winers")
  endTime: Date.now() + 60 * 60 * 1000, // ⏱️ End timestamp (1 hour from now)
  channelId: interaction.channel.id, // 💬 Channel to post in
  reaction: { type: "button", emoji: "🎉", label: "Enter", style: 1 }, // 🔘 Button or reaction entry
});
```

<details>
<summary><kbd><strong>🔽 CLICK TO EXPAND</strong></kbd> &nbsp;<strong>🎉 All Giveaway Management Functions &amp; Full <code>/giveaway</code> Command</strong></summary>

```js
const {
  Gstart, Gcheck, Greroll, Glist, Gpause, Gresume,
  Gdelete, GaddUser, GremoveUser, GaddTime, GremoveTime, Gdata,
} = require("djs-builder");

await Gpause(client, messageId);                   // ⏸️ Pause giveaway
await Gresume(client, messageId);                  // ▶️ Resume giveaway
await Greroll(client, messageId);                  // 🔄 Reroll winners
await GaddTime(messageId, client, 10 * 60 * 1000); // ➕ Add 10 minutes
await GremoveTime(messageId, client, 5 * 60 * 1000); // ➖ Remove 5 minutes
await GaddUser(messageId, userId, guild);          // 👤 Add participant (checks requiredRoles)
await GremoveUser(messageId, userId);              // ➖ Remove participant
await Glist("active", guildId);                    // 📜 "all" | "active" | "paused" | "ended"
await Gdata(messageId);                            // 📊 Fetch giveaway document
await Gdelete(messageId);                          // 🗑️ Delete giveaway record
```

> 🛠️ **Complete All-in-One `/giveaway` Slash Command & Button Handler:** [docs/giveaway-command.md](https://github.com/abdullah-2005-3/djs-builder/blob/main/docs/giveaway-command.md)

</details>

---

## 🚫 Blacklist System

Block **users**, **roles**, or **channels** (per-server or `"global"`) from running commands marked with `Blacklist: true` 🚫.

**Features:**
- **⚡ Single-query `checkMemberBlacklist` checks user, all roles & channel at once 🚀**
- **🌍 Supports both Server-specific and Global blacklists 🛡️**
- **🎛️ Live management from both Slash Commands and Web Dashboard 🌐**

> 💾 **Requires:** `mongoose` + MongoDB connection.

### ⚡ Fast Setup

```js
const { addToBlacklist, isBlacklisted } = require("djs-builder");

await addToBlacklist(guild.id, "user", "USER_ID"); // 🚫 Block user in this server (or pass "global")
const blocked = await isBlacklisted(guild.id, "user", "USER_ID"); // 🔍 Check if blocked (guild + global)
// Add `Blacklist: true` inside any command file to enforce automatically!
```

<details>
<summary><kbd><strong>🔽 CLICK TO EXPAND</strong></kbd> &nbsp;<strong>🚫 All Blacklist Functions &amp; Full <code>/blacklist</code> Command</strong></summary>

```js
const {
  addToBlacklist,
  removeFromBlacklist,
  isBlacklisted,
  checkMemberBlacklist,
  getBlacklist,
} = require("djs-builder");

await addToBlacklist(guild.id, "role", "ROLE_ID");        // ➕ Block role
await removeFromBlacklist(guild.id, "role", "ROLE_ID");   // ➖ Unblock role
const all = await getBlacklist(guild.id);                 // 📜 Optional 2nd arg: "user" | "role" | "channel"

// ⚡ Fast single MongoDB query for user + role IDs + channel (used internally by starter)
const hit = await checkMemberBlacklist(guild.id, userId, roleIdsArray, channelId);
```

> 🛠️ **Complete `/blacklist` Slash Command:** [docs/blacklist-command.md](https://github.com/abdullah-2005-3/djs-builder/blob/main/docs/blacklist-command.md)

</details>

---

## 🔄 Hot Reloading

Reload commands and events live without restarting your bot 🔄.

### ⚡ Fast Setup

```js
const { reload } = require("djs-builder");

await reload(client, "all"); // 🔄 Reload "prefix" | "slash" | "events" | "all"
```

<details>
<summary><kbd><strong>🔽 CLICK TO EXPAND</strong></kbd> &nbsp;<strong>🔄 Complete <code>/reload</code> Slash Command Example</strong></summary>

```js
const { SlashCommandBuilder } = require("discord.js");
const { reload } = require("djs-builder");

module.exports = {
  devOnly: true,
  data: new SlashCommandBuilder()
    .setName("reload")
    .setDescription("Reload bot commands or events")
    .addStringOption((opt) =>
      opt
        .setName("type")
        .setDescription("Target to reload")
        .setRequired(true)
        .addChoices(
          { name: "All", value: "all" },
          { name: "Prefix", value: "prefix" },
          { name: "Slash", value: "slash" },
          { name: "Events", value: "events" }
        )
    ),
  async run(interaction, client) {
    const type = interaction.options.getString("type");
    await reload(client, type);
    await interaction.reply({ content: `✅ Reloaded **${type}**!`, flags: 64 });
  },
};
```

</details>

---

## ⚡ Commands & Events Options

### ⚡ Fast Setup

```js
// 📁 Example Prefix Command (src/commands/prefix/ping.js)
module.exports = {
  name: "ping", // 🔤 Command name
  cooldown: 5, // ⏱️ Cooldown in seconds
  Permissions: ["SendMessages"], // 🛡️ Required user permissions
  async run(client, message, args) {
    message.reply(`🏓 Pong! \`${client.ws.ping}ms\``); // 💬 Reply with bot latency
  },
};

// 📁 Example Event (src/events/ready.js)
module.exports = {
  name: "clientReady", // 🧰 Discord.js event name
  once: true, // 1️⃣ Run only once on startup
  run(client) {
    console.log(`✅ Logged in as ${client.user.tag}`); // 🖥️ Startup log
  },
};
```

<details>
<summary><kbd><strong>🔽 CLICK TO EXPAND</strong></kbd> &nbsp;<strong>📋 All Supported Prefix, Slash &amp; Event Properties</strong></summary>

### ⚡ Command Options (Prefix & Slash)
| Option | Type | Applies To | Description |
| :--- | :--- | :---: | :--- |
| `name` | `string` | Prefix | Command trigger name |
| `aliases` | `string[]` | Prefix | Alternative trigger names |
| `fastUse` | `boolean` | Prefix | Allow running without prefix |
| `data` | `SlashCommandBuilder` / `ContextMenuCommandBuilder` | Slash / Context | Slash or Context Menu command definition |
| `run` / `execute` | `Function` | Both | Prefix: `(client, message, args)` · Slash/Context: `(interaction, client)` |
| `autocomplete` | `Function` | Slash | Optional `(interaction, client)` handler invoked automatically on autocomplete 🔍 |
| `cooldown` | `number` | Both | Cooldown in seconds ⏱️ |
| `Permissions` | `string[]` | Both | Required Discord permissions (e.g., `["Administrator"]`) 🛡️ |
| `Blacklist` | `boolean` | Both | Auto-check MongoDB blacklist before executing 🚫 |
| `ownerOnly` | `boolean` | Both | Server owner only (instant `guild.ownerId` check) 👑 |
| `devOnly` / `owner` | `boolean` | Both | Bot owner (`ownerId`) only 🔧 |
| `guildOnly` / `dmOnly` | `boolean` | Both | Restrict to guilds or DMs 🏠 |

### ⚡ Event Options
| Option | Type | Description |
| :--- | :--- | :--- |
| `name` | `string` | Discord.js event name (e.g., `"clientReady"`, `"messageCreate"`) |
| `once` | `boolean` | Run listener only once (`client.once`) |
| `run` / `execute` | `Function` | Event handler receiving `(...args, client)` |

</details>

---

## 🌐 DASHBOARD

A **Zero-Dependency, Cosmic Dark, Bilingual (Arabic RTL ⇄ English LTR) Admin Control Panel** built on pure `node:http`, `node:crypto`, and `fetch` — **zero Express, zero Passport, zero EJS, and `<1ms` response time!** 🎛️🚀

**Features:**
- **🪶 Zero Extra Dependencies — works out of the box with `<1ms` latency ⚡**
- **🌍 Instant Bilingual Switcher — Arabic (RTL) & English (LTR) with Cosmic UI 🎨**
- **🔐 Strict Admin-Only Security — 64-bit `BigInt` RBAC (`Administrator` / `ManageGuild`), CSRF tokens, OAuth2 `state` & Zero XSS 🛡️**
- **👑 Owner-Only Controls — Bot Management & Global Blacklist locked strictly to `ownerId` & `admins` 🔒**
- **📊 Complete Modules — Landing Page, Guild Picker, Overview, Commands Explorer, Levels, Logs (32 events), Giveaways & Blacklist 🎛️**

### ⚡ Fast Setup

```js
// Inside starterOptions (or call dashboard(client, { ... }) inside clientReady):
dashboard: {
  clientSecret: "YOUR_DISCORD_CLIENT_SECRET", // 🔐 From Discord Developer Portal → OAuth2
  callbackURL: "http://localhost:3000/auth/discord/callback", // 🔗 Must match OAuth2 Redirects
  port: 3000, // 🌍 Port to listen on (default: 3000)
  defaultLang: "ar", // 🌐 "ar" or "en"
}
```

<details>
<summary><kbd><strong>🔽 CLICK TO EXPAND</strong></kbd> &nbsp;<strong>🔧 Standalone Usage, Options Table, API Routes &amp; Portal Setup</strong></summary>

### 🔧 Standalone Usage (Without `starter`)
```js
const { dashboard } = require("djs-builder");
const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: Object.keys(GatewayIntentBits).map((a) => GatewayIntentBits[a]),
});

client.once("clientReady", () => {
  dashboard(client, {
    clientSecret: "YOUR_DISCORD_CLIENT_SECRET",
    callbackURL: "http://localhost:3000/auth/discord/callback",
    port: 3000,
    defaultLang: "en",
    admins: ["YOUR_USER_ID"],
  });
});

client.login("YOUR_BOT_TOKEN");
```

### ⚙️ Configuration Options
| Option | Type | Required | Default | Description |
| :--- | :--- | :---: | :---: | :--- |
| `clientSecret` | `string` | ✅ | — | 🔐 Discord Application Client Secret |
| `callbackURL` | `string` | ❌ | `http://localhost:3000/auth/discord/callback` | 🔗 OAuth2 redirect URL |
| `port` | `number` | ❌ | `3000` | 🌍 HTTP server port |
| `defaultLang` | `"ar" \| "en"` | ❌ | `"ar"` | 🌐 Default dashboard language |
| `admins` | `string[]` | ❌ | `[]` | 👑 Extra Discord user IDs with full bot-admin access |
| `Dashboard` | `boolean` | ❌ | `true` | 🔒 Set `false` for read-only mode |

### 📡 Protected REST API Endpoints
- `GET /api/auth/me` · `POST /api/logout` *(CSRF protected)*
- `GET /api/guilds/:guildId/overview` · `/commands` · `/levels` · `/logs` · `/giveaways` · `/blacklist` · `/members/search?q=`
- `POST /api/guilds/:guildId/levels/user` · `/levels/config` · `/levels/role` · `/levels/blacklist-channel` · `/levels/reset-config`
- `POST /api/guilds/:guildId/logs/channel` · `/logs/toggle` · `/logs/event` · `/logs/reset`
- `POST /api/guilds/:guildId/giveaways/:action` (`pause` | `resume` | `end` | `reroll` | `delete`)
- `POST / DELETE /api/guilds/:guildId/blacklist`
- `GET / POST / DELETE /api/global/blacklist` *(Bot Owner & `admins` only)*

### 🛠️ Discord Developer Portal Setup
1. Open [Discord Developer Portal](https://discord.com/developers/applications) and select your app 🌐.
2. Go to **OAuth2 → General** and copy your **Client Secret** 🔐.
3. Add your exact `callbackURL` (e.g., `http://localhost:3000/auth/discord/callback`) under **Redirects** and click **Save Changes** ✅.
4. Start your bot and visit `http://localhost:3000` 🚀.

</details>

---

## 💌 Support

Have suggestions, bug reports, or feature requests? Join our Discord community!

💬 **Contact Me:** `<@679036538511687711>`

🌐 **Join our Discord:**

[![Discord Banner](https://api.weblutions.com/discord/invite/myRzt9XCh2/)](https://discord.gg/myRzt9XCh2)
