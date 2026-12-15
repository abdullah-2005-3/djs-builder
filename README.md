![DJS-Builder](https://ik.imagekit.io/041image/discord/djs-builder)

## [![Typing SVG](https://readme-typing-svg.herokuapp.com?font=Fira+Code&pause=1000&color=00EDFF&repeat=false&width=500&lines=👋+WELCOME+TO+DJS-BUILDER)](#)

<p align="left">
  <a href="https://www.npmjs.com/package/djs-builder"><img src="https://img.shields.io/npm/v/djs-builder?style=for-the-badge&color=5865F2&logo=npm" alt="npm version" /></a>
  <a href="https://www.npmjs.com/package/djs-builder"><img src="https://img.shields.io/npm/dw/djs-builder?style=for-the-badge&color=9b59b6&logo=npm" alt="weekly downloads" /></a>
  <img src="https://img.shields.io/badge/node-%3E%3D18.0.0-10b981?style=for-the-badge&logo=node.js&logoColor=white" alt="Node >= 18" />
  <img src="https://img.shields.io/badge/discord.js-v14-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Discord.js v14" />
  <img src="https://img.shields.io/badge/Dashboard-Zero--Dep%20%7C%20AR%2FEN-e91e63?style=for-the-badge" alt="Zero-Dep Dashboard" />
</p>

**Welcome to the ultimate, ultra-lightweight Discord.js v14 toolkit! 🥏**
Build complete Discord bots faster with a unified command/event handler, Components v2 builders, modals, leveling, logging, giveaways, blacklist, and a **Zero-Dependency, Admin-Only Bilingual (AR/EN) Web Dashboard**.

[![Discord Banner](https://api.weblutions.com/discord/invite/myRzt9XCh2/)](https://discord.gg/myRzt9XCh2)

---

## 📦 Installation & Requirements

- **Node.js `>= 18.0.0`** and **`discord.js ^14.0.0`**

```bash
npm install djs-builder
```

> 🪶 **True Lazy Loading:** `djs-builder` only loads optional modules when you actually use them!
> - **Starter, UI Builders (`CreateRow`, `CreateBar`, `CreateModal`, `CreateComponents`, `Wait`, `GetUser`), Code-Mode Logging & Web Dashboard** require **ZERO** database or web framework packages!
> - **MongoDB-backed systems** (Levels, Giveaways, Blacklist, Database Logging) only require installing `mongoose`:
>   ```bash
>   npm install mongoose
>   ```

---

## 📑 Table of Contents

1. 🎯 [Starter](#-starter) — One-line bot bootstrap (Commands, Events, Status, Anti-Crash, MongoDB & Dashboard)
2. ⚙️ [UI Utilities & Functions](#%EF%B8%8F-ui-utilities--functions) — `CreateRow`, `CreateBar`, `CreateModal`, `CreateComponents`, `Wait`, `GetUser`
3. 🏆 [Level System](#-level-system) — `setLevel`, XP curves, role rewards, leaderboards & O(log N) rank lookup
4. 🛡️ [Logging System](#%EF%B8%8F-logging-system) — 21 server events (Code Mode or MongoDB Mode, Multi-Bot safe)
5. 🎉 [Giveaway System](#-giveaway-system) — Reactions & buttons, pause/resume, fair Fisher-Yates draws & rerolls
6. 🚫 [Blacklist System](#-blacklist-system) — Single-query user, role & channel blocking (Guild & Global)
7. 🔄 [Hot Reloading](#-hot-reloading) — Reload commands & events without restarting
8. ⚡ [Commands & Events Options](#-commands--events-options) — All supported Slash, Prefix & Event properties
9. 🌐 [Dashboard (Zero-Dep & Bilingual AR/EN)](#-dashboard) — Cosmic admin-only web panel with `<1ms` response
10. 💌 [Support](#-support) — Community & Discord Server

---

## 🎯 STARTER

The **`starter`** function initializes your entire Discord bot in one clean configuration object 🤖 — loading slash/prefix commands and events, connecting MongoDB, launching the web dashboard, rotating presence statuses, catching crashes, and checking for updates.

**Key Highlights:**
- 🛠️ **One-line loader** for Slash Commands, Prefix Commands & Events (with nested folder support)
- 💾 **Independent MongoDB & Dashboard startup** — works even when `terminal: false`
- 🎭 **Multi-Status rotation** across all Discord activity types (including Twitch streaming)
- ⚠️ **Multi-Bot safe Anti-Crash** webhook reporter with automatic error truncation
- 📑 **Non-blocking Command Logger** for both Slash & Prefix commands
- 🔼 **Automatic Update Checker** via built-in `fetch` (no `axios` dependency)

> 💡 **Tip:** Every block in `starterOptions` is optional — simply omit anything you don't need 🗑️.

<details>
<summary>⚙️ Starter Usage & Full Example</summary>

```js
const { starter } = require("djs-builder");
const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: Object.keys(GatewayIntentBits).map((a) => GatewayIntentBits[a]),
});

const starterOptions = {
  bot: {
    token: "YOUR_BOT_TOKEN", // 🔑 Discord bot token
    ownerId: "YOUR_USER_ID", // 👤 Bot owner ID (used for devOnly & Dashboard owner access)
  },
  terminal: true, // 🖥️ Display formatted startup tables in console

  Status: {
    status: "online", // ✅ online | dnd | idle | invisible
    activities: ["Playing with djs-builder", "Prefix: -"], // 🎮 Single string or rotating array
    type: 0, // 🎭 0=Playing, 1=Streaming, 2=Listening, 3=Watching, 5=Competing
    time: 60000, // ⏱️ Rotation interval in ms
    // url: "https://twitch.tv/example", // Optional (required only when type === 1)
  },

  prefix: {
    path: "./src/commands/prefix", // 📁 Folder containing prefix commands
    prefix: "-", // 🔤 Default prefix
    custom_prefix: { "GUILD_ID": "!" }, // Optional per-guild prefix overrides
    log: "LOG_CHANNEL_ID", // Optional command usage log channel
  },

  slash: {
    path: "./src/commands/slash", // 📁 Folder containing slash commands
    log: "LOG_CHANNEL_ID", // Optional command usage log channel
  },

  events: {
    path: "./src/events", // 📁 Folder containing event handlers
  },

  database: {
    url: "mongodb+srv://user:pass@cluster.mongodb.net/", // 💾 MongoDB URI (works even with terminal: false)
    dbName: "myBotDB", // Optional database name (default: "test")
  },

  anticrash: {
    url: "https://discord.com/api/webhooks/...", // 🚨 Discord webhook URL for crash reports
    mention_id: "YOUR_USER_ID", // Optional user ID to ping on crash
  },

  // 🌐 Zero-Dependency Admin Dashboard (see full docs below)
  dashboard: {
    clientSecret: "YOUR_DISCORD_CLIENT_SECRET",
    callbackURL: "http://localhost:3000/auth/discord/callback", // Optional
    port: 3000, // Optional (default: 3000)
    defaultLang: "ar", // Optional: "ar" or "en"
    admins: ["EXTRA_ADMIN_USER_ID"], // Optional extra bot admins
  },
};

starter(client, starterOptions);
```

### 📌 What `starter` Sets Up Automatically
- **`client.files`** — Object with loaded counts: `{ prefix, slash, events }`.
- **`client.owner`** — Fetched Discord `User` object for `ownerId`.
- **`client.djsOptions`** — Stored config used by `reload()` and internal helpers.
- **Anti-Crash Listeners** — Catches `unhandledRejection`, `uncaughtException`, `uncaughtExceptionMonitor`, and `warning` (deduplicated safely for multi-bot processes).

</details>

---

## ⚙️ UI Utilities & Functions

Clean, fast, zero-boilerplate builders on top of `discord.js` v14 — **no database required**.

```js
const {
  CreateRow,
  CreateBar,
  CreateModal,
  CreateComponents,
  Wait,
  GetUser,
} = require("djs-builder");
```

<details>
<summary>🔵 CreateRow — Build Buttons & Select Menus in Seconds</summary>

Create up to 5 rows of buttons or any Discord select menu (`string`, `user`, `role`, `channel`) from simple JS arrays/objects:

```js
const { CreateRow } = require("djs-builder");

const rows = CreateRow([
  // Row 1: Buttons
  [
    { id: "btn_ok", label: "Confirm", style: 3, emoji: "✅" },
    { id: "btn_cancel", label: "Cancel", style: 4, emoji: "❌" },
    { label: "Website", style: 5, url: "https://npmjs.com/package/djs-builder" },
  ],
  // Row 2: String Select Menu
  {
    type: "string", // "string" | "user" | "role" | "channel"
    options: {
      id: "pick_role",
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

> **Styles:** `1` = Primary (Blurple) · `2` = Secondary (Gray) · `3` = Success (Green) · `4` = Danger (Red) · `5` = Link (`url` required, no `id`).

</details>

<details>
<summary>🧾 CreateBar — Customizable Progress Bars</summary>

```js
const { CreateBar } = require("djs-builder");

CreateBar(75, 100);
// => [███████████████░░░░░] 75%

CreateBar(3, 5, { length: 10, fill: "🟩", empty: "⬜", showPercent: true });
// => [🟩🟩🟩🟩🟩🟩⬜⬜⬜⬜] 60%

CreateBar(45, 100, { length: 12, fill: "━", empty: "─", left: "", right: "", showPercent: false });
// => ━━━━━───────
```

| Option | Type | Default | Description |
| :--- | :--- | :---: | :--- |
| `length` | `number` | `20` | Total bar segments |
| `fill` | `string` | `"█"` | Filled segment character |
| `empty` | `string` | `"░"` | Empty segment character |
| `partialChar` | `string` | auto (`▒`/`▓`) | Character for partial progress |
| `left` / `right` | `string` | `"["` / `"]"` | Wrapper characters |
| `showPercent` | `boolean` | `true` | Append percentage at the end |

</details>

<details>
<summary>🔳 CreateModal — Modern Modals (Text Inputs, Select Menus, File Uploads & Text)</summary>

Supports Discord's latest modal components: `textInput`, `menu` (`string`, `user`, `role`, `channel`), `file` (File Upload), and `text` (Text Display):

```js
const { CreateModal } = require("djs-builder");

const modal = await CreateModal({
  id: "submit_report",
  title: "Submit Application",
  components: [
    {
      type: "text",
      components: { content: "Please fill in the fields below carefully." },
    },
    {
      type: "textInput",
      components: [
        {
          id: "username",
          label: "Your Name",
          placeholder: "Enter your name...",
          style: 1, // 1 = Short, 2 = Paragraph
          required: true,
        },
        {
          id: "bio",
          label: "About You",
          style: 2,
          minLength: 10,
          maxLength: 500,
        },
      ],
    },
    {
      type: "menu",
      components: {
        type: "string",
        options: {
          id: "category",
          mine_label: "Category",
          placeholder: "Select a category",
          data: [
            { title: "Support", id: "support" },
            { title: "Suggestion", id: "suggestion" },
          ],
          label: "title",
          value: "id",
        },
      },
    },
    {
      type: "file",
      components: {
        id: "screenshot",
        label: "Attach Screenshot (Optional)",
        required: false,
      },
    },
  ],
});

await interaction.showModal(modal);
```

</details>

<details>
<summary>🧩 CreateComponents — Full Discord Components v2 Builder</summary>

Build rich Components v2 messages (`Container`, `Text`, `Section` with `thumbnail` or `button`, `Separator`, `Media Gallery`, `File`, `Buttons`, `Select Menus`, and `Accent Color` — including 6-digit & 8-digit hex colors!):

```js
const { CreateComponents } = require("djs-builder");

// Pass `true` for Container Mode, or `false` for Array Mode
const components = await CreateComponents(true, [
  { type: "color", color: "#5865F2" },
  {
    type: "section",
    content: "## 🎉 Welcome to the Server!\nEnjoy our community and events.",
    accessory: {
      type: "thumbnail",
      url: client.user.displayAvatarURL({ size: 256, extension: "png" }),
      description: "Bot Avatar",
    },
  },
  { type: "separator", divider: true, spacing: 1 },
  {
    type: "media",
    links: ["https://ik.imagekit.io/041image/discord/djs-builder"],
  },
  {
    type: "button",
    components: [
      [
        { id: "rules_btn", label: "Read Rules", style: 1, emoji: "📜" },
        { label: "Support", style: 5, url: "https://discord.gg/myRzt9XCh2" },
      ],
    ],
  },
]);

// ⚠️ Components v2 messages MUST include flags: [32768] (MessageFlags.IsComponentsV2)
await channel.send({ components, flags: [32768] });
```

> 📚 **Need all 8 component types & advanced examples?** Read the full encyclopedia in [docs/components-guide.md](https://github.com/abdullah-2005-3/djs-builder/blob/main/docs/components-guide.md).

</details>

<details>
<summary>⏰ Wait & 👤 GetUser — Input Collectors & Smart Member Resolver</summary>

**`Wait`** — Wait for a user's message, interaction (button/select), or both:
```js
const { Wait } = require("djs-builder");

const reply = await Wait({
  context: message,
  userId: message.author.id, // null to accept anyone
  type: "both", // "message" | "interaction" | "both"
  time: 30000, // ms
});

if (!reply) return message.reply("⏰ Timed out!");
```

**`GetUser`** — Resolves a `GuildMember` automatically from mention, user ID argument, or replied message:
```js
const { GetUser } = require("djs-builder");

const found = await GetUser(message);
if (!found) return message.reply("❌ Please mention a user, pass an ID, or reply to their message.");

const { user: member, args } = found;
// `member` is a GuildMember; `args` contains the remaining arguments
```

</details>

---

## 🏆 Level System

A complete, MongoDB-backed XP & leveling engine with automatic role rewards, cooldowns, 4 leveling curves (`line`, `balanced`, `exponential`, `custom`), indexed queries, and fast `countDocuments` rank calculation.

> 💾 **Requires:** `mongoose` + MongoDB connection.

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
  Level,
  levelGuild,
} = require("djs-builder");
```

<details>
<summary>🎮 Automatic Setup with setLevel (Recommended)</summary>

Call `setLevel` inside your `clientReady` event:

```js
const { setLevel } = require("djs-builder");

module.exports = {
  name: "clientReady",
  once: true,
  async run(client) {
    await setLevel(
      client,
      [
        {
          id: "YOUR_GUILD_ID",
          Dashboard: false, // true = manage settings from the Web Dashboard
          minXP: 5,
          maxXP: 12,
          xpMultiplier: 1,
          cooldown: 4, // seconds between XP messages
          maxLevel: null, // optional level cap
          blacklistedChannels: ["SPAM_CHANNEL_ID"],
          leveling: {
            type: "line", // "line" | "balanced" | "exponential" | "custom"
            amount: 300,
          },
          roleReward: {
            5: "ROLE_ID_LEVEL_5",
            10: "ROLE_ID_LEVEL_10",
            25: "ROLE_ID_LEVEL_25",
          },
        },
      ],
      {
        onXP: async (msg, result) => {
          // Fires whenever XP is awarded
        },
        onLevelUp: async (msg, result) => {
          await msg.channel.send(
            `🎉 Congrats ${msg.author}! You reached **Level ${result.newLevel}**!`
          );
        },
        onRoleReward: async (msg, result, role) => {
          await msg.channel.send(
            `🏅 ${msg.author} unlocked <@&${role.roleId}> at **Level ${role.level}**!`
          );
        },
      }
    );
  },
};
```

</details>

<details>
<summary>📊 Rank Card Example (UserLevel + getUserRank + CreateBar + CreateComponents)</summary>

```js
const {
  UserLevel,
  getUserRank,
  getGuildConfig,
  xpNeeded,
  CreateBar,
  CreateComponents,
} = require("djs-builder");

const target = message.mentions.users.first() || message.author;
const data = await UserLevel(target.id, message.guild.id);
const rank = await getUserRank(target.id, message.guild.id);
const config = (await getGuildConfig(message.guild.id)) || {};

const prevXP = data.level > 0 ? xpNeeded(data.level - 1, config) : 0;
const nextXP = xpNeeded(data.level, config);
const bar = CreateBar(Math.max(0, data.totalXP - prevXP), Math.max(1, nextXP - prevXP), {
  length: 14,
});

const card = await CreateComponents(true, [
  { type: "color", color: "#5865F2" },
  {
    type: "section",
    content: `### 📊 ${target}'s Rank\n> 🏆 **Rank:** \`#${rank || "-"}\`\n> ⭐ **Level:** \`${data.level}\`\n> ✨ **XP:** \`${data.totalXP} / ${nextXP}\``,
    accessory: {
      type: "thumbnail",
      url: target.displayAvatarURL({ size: 256, extension: "png" }),
    },
  },
  { type: "separator", divider: true, spacing: 1 },
  { type: "text", content: `\`${bar}\`` },
]);

await message.reply({ components: card, flags: [32768] });
```

</details>

<details>
<summary>🎲 Manual addXP & Helper Functions Reference</summary>

```js
const result = await addXP("USER_ID", "GUILD_ID", {
  xpType: "text", // "text" | "voice"
  minXP: 5,
  maxXP: 15,
  amount_add: 50, // Optional fixed XP override
  level_add: 1, // Optional direct level boost
  member: message.member, // Pass member to auto-assign roleReward
});

// Top 10 leaderboard ("totalXP" | "text" | "voice" | "level")
const top = await leaderboard("GUILD_ID", "totalXP", 10);

// Reset a user or entire guild
await resetUser("USER_ID", "GUILD_ID");
await resetGuild("GUILD_ID");
```

</details>

---

## 🛡️ Logging System

Track **21 Discord server events** with rich embeds, accurate Audit Log executor detection, invite tracking, and full **Multi-Bot isolation** (`WeakMap` per client).

> 🪶 **No MongoDB needed in Code Mode!** Only `database: true` requires `mongoose`.

```js
const { log, Log, getLogConfigData } = require("djs-builder");
```

<details>
<summary>⚡ Code Mode (Zero Database) vs Database Mode</summary>

**Mode 1 — Code Mode (No MongoDB required):**
```js
const { log } = require("djs-builder");

module.exports = {
  name: "clientReady",
  once: true,
  async run(client) {
    await log(client, {
      Data: [
        {
          guildId: "YOUR_GUILD_ID",
          channelId: "DEFAULT_LOG_CHANNEL_ID",
          channels: {
            messageDelete: "MSG_LOG_CHANNEL_ID",
            voiceStateUpdate: "VOICE_LOG_CHANNEL_ID",
          },
          colors: {
            messageDelete: "#ff0000",
            guildMemberAdd: "#10b981",
          },
          disable: ["emojiUpdate"],
        },
      ],
    });
  },
};
```

**Mode 2 — MongoDB Mode (Editable live from Web Dashboard & Slash Commands):**
```js
const { log } = require("djs-builder");

module.exports = {
  name: "clientReady",
  once: true,
  async run(client) {
    await log(client, { database: true });
  },
};
```

</details>

<details>
<summary>📋 Supported Events (21 Events)</summary>

| Category | Event Names |
| :--- | :--- |
| **Messages** | `messageDelete`, `messageUpdate` |
| **Channels** | `channelCreate`, `channelDelete`, `channelUpdate` |
| **Members** | `guildMemberAdd` (with invite tracker), `guildMemberRemove` (kick/leave), `guildMemberUpdate`, `guildBanAdd`, `guildBanRemove` |
| **Roles** | `roleCreate`, `roleDelete`, `roleUpdate` |
| **Voice & Invites** | `voiceStateUpdate`, `inviteCreate` |
| **Emojis & Stickers** | `emojiCreate`, `emojiDelete`, `emojiUpdate`, `stickerCreate`, `stickerDelete`, `stickerUpdate` |

</details>

> 🛠️ **Want the complete `/log` slash command & direct `Log` model examples?** See [docs/logging-command.md](https://github.com/abdullah-2005-3/djs-builder/blob/main/docs/logging-command.md).

---

## 🎉 Giveaway System

Full contest management supporting **Button** & **Reaction** entries, required roles, fair **Fisher-Yates** winner selection, pause/resume, time adjustments, rerolls, and Web Dashboard controls.

> 💾 **Requires:** `mongoose` + MongoDB connection.

```js
const {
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
  giveaway,
} = require("djs-builder");
```

<details>
<summary>🎬 Quick Usage (Start, Monitor & Controls)</summary>

**1. Start automatic checker in `clientReady`:**
```js
const { Gcheck } = require("djs-builder");

module.exports = {
  name: "clientReady",
  once: true,
  async run(client) {
    await Gcheck(client); // Safe single-interval monitor per client
  },
};
```

**2. Launch a giveaway (`Gstart`):**
```js
await Gstart({
  context: interaction,
  endTime: Date.now() + 60 * 60 * 1000, // 1 hour
  winers: 1,
  channelId: interaction.channel.id,
  prize: "Discord Nitro",
  reaction: {
    type: "button", // "button" | "reaction"
    emoji: "🎉",
    label: "Enter Giveaway",
    style: 1,
    id: "djs-builder-giveaway",
  },
  requirements: {
    requiredRoles: [], // Optional array of role IDs
  },
});
```

**3. Management helpers:**
```js
await Gpause(client, messageId);
await Gresume(client, messageId);
await Greroll(client, messageId);
await GaddTime(messageId, client, 10 * 60 * 1000);
await GremoveTime(messageId, client, 5 * 60 * 1000);
await GaddUser(messageId, userId, guild);
await GremoveUser(messageId, userId);
await Glist("active", guildId); // "all" | "active" | "paused" | "ended"
await Gdata(messageId);
await Gdelete(messageId);
```

</details>

> 🛠️ **Want the complete All-in-One `/giveaway` slash command & button handler?** Copy it directly from [docs/giveaway-command.md](https://github.com/abdullah-2005-3/djs-builder/blob/main/docs/giveaway-command.md).

---

## 🚫 Blacklist System

Block specific **users**, **roles**, or **channels** (per-server or `"global"`) from using commands marked with `Blacklist: true`.

> 💾 **Requires:** `mongoose` + MongoDB connection.

```js
const {
  addToBlacklist,
  removeFromBlacklist,
  isBlacklisted,
  checkMemberBlacklist,
  getBlacklist,
  Blacklist,
} = require("djs-builder");
```

<details>
<summary>🔍 Functions & Fast Single-Query Check</summary>

```js
// Add / remove (use guild.id or "global")
await addToBlacklist(guild.id, "user", "USER_ID");
await removeFromBlacklist(guild.id, "user", "USER_ID");

// Check single target (automatically checks guild + "global")
const blocked = await isBlacklisted(guild.id, "user", "USER_ID");

// ⚡ Fast single-query check across user + all roles + channel (used internally by starter)
const hit = await checkMemberBlacklist(guild.id, userId, roleIdsArray, channelId);

// List blacklisted entries
const list = await getBlacklist(guild.id); // optional 2nd arg: "user" | "role" | "channel"
```

</details>

> 🛠️ **Want the complete `/blacklist` slash command?** Copy it directly from [docs/blacklist-command.md](https://github.com/abdullah-2005-3/djs-builder/blob/main/docs/blacklist-command.md).

---

## 🔄 Hot Reloading

Reload prefix commands, slash commands, or events on the fly without restarting your bot:

<details>
<summary>🔄 /reload Example</summary>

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
        .setDescription("What to reload")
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

<details>
<summary>📋 Supported Command & Event Properties</summary>

### Command Options (Prefix & Slash)
| Option | Type | Applies To | Description |
| :--- | :--- | :---: | :--- |
| `name` | `string` | Prefix | Command name |
| `aliases` | `string[]` | Prefix | Alternative names |
| `fastUse` | `boolean` | Prefix | Allow running without prefix |
| `data` | `SlashCommandBuilder` | Slash | Slash command definition |
| `run` / `execute` | `Function` | Both | Prefix: `(client, message, args)` · Slash: `(interaction, client)` |
| `cooldown` | `number` | Both | Cooldown in seconds |
| `Permissions` | `string[]` | Both | Required Discord permissions (e.g., `["Administrator"]`) |
| `Blacklist` | `boolean` | Both | Enforce MongoDB blacklist check before running |
| `ownerOnly` | `boolean` | Both | Server owner only |
| `devOnly` | `boolean` | Both | Bot owner (`ownerId`) only |
| `guildOnly` / `dmOnly` | `boolean` | Both | Restrict to servers or DMs |

### Event Options
| Option | Type | Description |
| :--- | :--- | :--- |
| `name` | `string` | Discord.js event name (e.g., `"clientReady"`, `"messageCreate"`) |
| `once` | `boolean` | Listen only once (`client.once`) |
| `run` / `execute` | `Function` | Handler called with `(...eventArgs, client)` |

</details>

---

## 🌐 DASHBOARD

A **Zero-Dependency, Cosmic Dark, Bilingual (Arabic RTL ⇄ English LTR) Admin Control Panel** built directly on Node.js native `node:http`, `node:crypto`, and `fetch` — **no Express, no Passport, no EJS, and `<1ms` response time!**

**✨ Highlights in v0.8.0:**
- 🪶 **Zero Extra Dependencies** — runs out of the box with nothing extra to install
- 🌍 **Instant Bilingual Switcher** — Arabic (`RTL`) & English (`LTR`) with cosmic neon UI & responsive mobile drawer
- 🛡️ **Strict Admin-Only Security:**
  - Discord OAuth2 with anti-CSRF `state` verification
  - `HttpOnly; SameSite=Lax` cookies (`+ Secure` on HTTPS) & automatic session expiry cleanup
  - Mandatory `X-CSRF-Token` (`timingSafeEqual`) on every `POST` / `DELETE`
  - **64-bit `BigInt` Permission Check** (`Administrator` or `ManageGuild`) on every guild endpoint
  - **Global Blacklist & Bot Management** strictly restricted to `ownerId` and `admins`
  - Zero DOM XSS & strict Snowflake/input validation
- 🎛️ **Complete Management Modules:** Landing Page, Guild Picker, Overview & Quick Links, Commands Explorer, Levels & Leaderboard, Logs (21 events), Giveaways, Guild & Global Blacklist

<details>
<summary>⚙️ Setup with Starter or Standalone</summary>

**Option 1 — Inside `starterOptions`:**
```js
const starterOptions = {
  bot: {
    token: "YOUR_BOT_TOKEN",
    ownerId: "YOUR_USER_ID",
  },
  dashboard: {
    clientSecret: "YOUR_DISCORD_CLIENT_SECRET",
    callbackURL: "http://localhost:3000/auth/discord/callback", // Optional
    port: 3000, // Optional (default: 3000)
    defaultLang: "ar", // Optional: "ar" | "en"
    admins: ["EXTRA_ADMIN_ID"], // Optional
    Dashboard: true, // Optional: false = read-only mode
  },
};
```

**Option 2 — Standalone Usage:**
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

</details>

<details>
<summary>🔧 Dashboard Options & API Routes</summary>

### Configuration Options
| Option | Type | Required | Default | Description |
| :--- | :--- | :---: | :---: | :--- |
| `clientSecret` | `string` | ✅ | — | Discord Application Client Secret |
| `callbackURL` | `string` | ❌ | `http://localhost:3000/auth/discord/callback` | Must match Discord OAuth2 Redirects |
| `port` | `number` | ❌ | `3000` | HTTP server port |
| `defaultLang` | `"ar" \| "en"` | ❌ | `"ar"` | Default interface language |
| `admins` | `string[]` | ❌ | `[]` | Extra Discord user IDs with full bot-admin access |
| `Dashboard` | `boolean` | ❌ | `true` | Set `false` to disable all write actions (read-only) |

### Protected REST API Endpoints
- `GET /api/auth/me` — Session & public bot summary
- `POST /api/logout` — Destroy session *(CSRF protected)*
- `GET /api/guilds/:guildId/overview` · `/commands` · `/levels` · `/logs` · `/giveaways` · `/blacklist` · `/members/search?q=`
- `POST /api/guilds/:guildId/levels/user` · `/levels/config` · `/levels/role` · `/levels/blacklist-channel` · `/levels/reset-config`
- `POST /api/guilds/:guildId/logs/channel` · `/logs/toggle` · `/logs/event` · `/logs/reset`
- `POST /api/guilds/:guildId/giveaways/:action` (`pause` | `resume` | `end` | `reroll` | `delete`)
- `POST / DELETE /api/guilds/:guildId/blacklist`
- `GET / POST / DELETE /api/global/blacklist` *(Bot Owner & `admins` only)*

</details>

<details>
<summary>🛠️ Discord Developer Portal Setup</summary>

1. Open [Discord Developer Portal](https://discord.com/developers/applications) and select your bot application.
2. Go to **OAuth2 → General** and copy your **Client Secret**.
3. Under **Redirects**, add your exact `callbackURL` (e.g. `http://localhost:3000/auth/discord/callback`) and click **Save Changes**.
4. Start your bot and open `http://localhost:3000` in your browser!

</details>

---

## 💌 Support

Have suggestions, questions, or bug reports? Join our Discord server!

💬 **Author:** `<@679036538511687711>`

[![Discord Banner](https://api.weblutions.com/discord/invite/myRzt9XCh2/)](https://discord.gg/myRzt9XCh2)
