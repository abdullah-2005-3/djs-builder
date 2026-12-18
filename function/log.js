const {
  Events,
  ChannelType,
  AuditLogEvent,
  PermissionsBitField,
  OverwriteType,
  StickerFormatType,
  Colors,
  MessageFlags,
  ButtonStyle,
  AttachmentBuilder,
  ContainerBuilder,
  SectionBuilder,
  ThumbnailBuilder,
  TextDisplayBuilder,
  SeparatorBuilder,
  FileBuilder,
  MediaGalleryBuilder,
  MediaGalleryItemBuilder,
  ActionRowBuilder,
  ButtonBuilder,
} = require("discord.js");

const V2_FLAG = MessageFlags?.IsComponentsV2 ?? 32768;
const NO_MENTIONS = { parse: [] };
const DEFAULT_MAX_IMAGE_MEMORY_MB = 80;
const MAX_SINGLE_IMAGE_BYTES = 10 * 1024 * 1024;
const MAX_IMAGES_PER_LOG = 4;
const IMAGE_FETCH_TIMEOUT_MS = 4500;
const IMAGE_EXT_RE = /\.(png|jpe?g|webp|gif)(?:[?#]|$)/i;

// Global pool tracking live in-flight image buffers (download + Discord upload)
let activeImageBytes = 0;

const DEFAULT_COLORS = {
  green: 0x22c55e,
  red: 0xef4444,
  amber: 0xf59e0b,
  blue: 0x3b82f6,
  gold: 0xeab308,
  violet: 0x8b5cf6,
  darkRed: 0xb91c1c,
};

const LOG_EVENT_TYPES = [
  // Messages
  { value: "messageDelete", ar: "حذف رسالة", en: "Message Delete", icon: "trash" },
  { value: "messageUpdate", ar: "تعديل رسالة", en: "Message Edit", icon: "edit" },
  { value: "messageDeleteBulk", ar: "حذف جماعي للرسائل", en: "Bulk Message Delete", icon: "layers" },
  // Channels & Threads
  { value: "channelCreate", ar: "إنشاء قناة", en: "Channel Create", icon: "plus" },
  { value: "channelDelete", ar: "حذف قناة", en: "Channel Delete", icon: "minus" },
  { value: "channelUpdate", ar: "تعديل قناة", en: "Channel Update", icon: "sliders" },
  { value: "threadCreate", ar: "إنشاء ثريد", en: "Thread Create", icon: "message-square" },
  { value: "threadDelete", ar: "حذف ثريد", en: "Thread Delete", icon: "trash" },
  { value: "threadUpdate", ar: "تعديل ثريد", en: "Thread Update", icon: "edit" },
  // Members & Moderation
  { value: "guildMemberAdd", ar: "انضمام عضو", en: "Member Join", icon: "user-plus" },
  { value: "guildMemberRemove", ar: "مغادرة/طرد عضو", en: "Member Leave/Kick", icon: "user-minus" },
  { value: "guildMemberUpdate", ar: "تحديث عضو (رتب/تايم أوت/لقب)", en: "Member Update (Roles/Timeout/Nick)", icon: "users" },
  { value: "guildBanAdd", ar: "حظر عضو", en: "Member Ban", icon: "ban" },
  { value: "guildBanRemove", ar: "رفع الحظر", en: "Member Unban", icon: "check" },
  // Roles & Server
  { value: "roleCreate", ar: "إنشاء رتبة", en: "Role Create", icon: "shield" },
  { value: "roleDelete", ar: "حذف رتبة", en: "Role Delete", icon: "shield-off" },
  { value: "roleUpdate", ar: "تعديل رتبة", en: "Role Update", icon: "shield-edit" },
  { value: "guildUpdate", ar: "تعديل إعدادات السيرفر", en: "Server Update", icon: "settings" },
  // Voice
  { value: "voiceStateUpdate", ar: "نشاط صوتي", en: "Voice Activity", icon: "mic" },
  // Security & Webhooks
  { value: "autoModerationActionExecution", ar: "تنفيذ AutoMod", en: "AutoMod Action", icon: "shield-alert" },
  { value: "autoModerationRule", ar: "قواعد AutoMod", en: "AutoMod Rules", icon: "shield" },
  { value: "webhooksUpdate", ar: "تحديث الويبهوكات", en: "Webhooks Update", icon: "webhook" },
  // Invites & Events
  { value: "inviteCreate", ar: "إنشاء دعوة", en: "Invite Create", icon: "link" },
  { value: "inviteDelete", ar: "حذف دعوة", en: "Invite Delete", icon: "unlink" },
  { value: "scheduledEvent", ar: "فعاليات السيرفر", en: "Scheduled Events", icon: "calendar" },
  // Emojis, Stickers & Soundboard
  { value: "emojiCreate", ar: "إضافة إيموجي", en: "Emoji Create", icon: "smile" },
  { value: "emojiDelete", ar: "حذف إيموجي", en: "Emoji Delete", icon: "frown" },
  { value: "emojiUpdate", ar: "تعديل إيموجي", en: "Emoji Update", icon: "refresh" },
  { value: "stickerCreate", ar: "إضافة ستيكر", en: "Sticker Create", icon: "star" },
  { value: "stickerDelete", ar: "حذف ستيكر", en: "Sticker Delete", icon: "x" },
  { value: "stickerUpdate", ar: "تعديل ستيكر", en: "Sticker Update", icon: "edit" },
  { value: "soundboardUpdate", ar: "أصوات الساوندبورد", en: "Soundboard Sounds", icon: "volume-2" },
];

// ─── Mongoose Model (Lazy) ───
let _LogModel = null;
function getLogModel() {
  if (_LogModel) return _LogModel;
  const { Schema, model, models } = require("mongoose");
  const logschema = new Schema({
    guildId: { type: String, required: true, unique: true },
    channelId: String,
    channels: Object,
    colors: Object,
    disable: Array,
    ignoreBots: { type: Boolean, default: true },
    ignoreChannels: { type: Array, default: [] },
    ignoreRoles: { type: Array, default: [] },
    trackInvites: { type: Boolean, default: true },
    archiveImages: { type: Boolean, default: true },
    maxImageMemoryMB: { type: Number, default: DEFAULT_MAX_IMAGE_MEMORY_MB },
  });
  _LogModel = models.Log || model("Log", logschema);
  return _LogModel;
}

// ─── Per-Client Isolated State (Multi-bot safe) ───
const clientLogConfigMap = new WeakMap();
const initializedClients = new WeakSet();
let latestLogConfigData = {
  databaseEnabled: false,
  configs: [],
  clearCache: null,
};

function getLogConfigData(client) {
  if (client && clientLogConfigMap.has(client)) {
    return clientLogConfigMap.get(client);
  }
  return latestLogConfigData;
}

// ─── Pure Formatting & Utility Helpers ───
function resolveAccentColor(color, fallback = DEFAULT_COLORS.blue) {
  if (typeof color === "number" && Number.isInteger(color) && color >= 0 && color <= 0xffffff) {
    return color;
  }
  if (typeof color === "string") {
    const trimmed = color.trim();
    if (!trimmed) return fallback;
    if (Colors && typeof Colors[trimmed] === "number") return Colors[trimmed];
    const hexMatch = trimmed.match(/^#?([0-9a-fA-F]{6})$/);
    if (hexMatch) return parseInt(hexMatch[1], 16);
  }
  return fallback;
}

function clampText(str, max = 1000) {
  const s = String(str ?? "");
  if (s.length <= max) return s;
  return `${s.slice(0, Math.max(0, max - 3))}...`;
}

function isHttpUrl(url) {
  return typeof url === "string" && /^https?:\/\//i.test(url);
}

function getAvatar(entity) {
  if (!entity) return null;
  const target = entity.user || entity;
  if (typeof target.displayAvatarURL === "function") {
    return target.displayAvatarURL({ size: 256 });
  }
  return null;
}

function getGuildIcon(guild) {
  if (!guild || typeof guild.iconURL !== "function") return null;
  return guild.iconURL({ size: 256 }) || null;
}

function formatDuration(ms) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const d = Math.floor(totalSec / 86400);
  const h = Math.floor((totalSec % 86400) / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  const parts = [];
  if (d) parts.push(`${d}d`);
  if (h) parts.push(`${h}h`);
  if (m) parts.push(`${m}m`);
  if (s || parts.length === 0) parts.push(`${s}s`);
  return parts.join(" ");
}

function channelTypeName(type) {
  return ChannelType[type] ?? String(type);
}

function stickerFormatName(format) {
  return StickerFormatType[format] ?? String(format ?? "Unknown");
}

function overwriteMention(overwrite, id) {
  return overwrite?.type === OverwriteType.Member ? `<@${id}>` : `<@&${id}>`;
}

function unixNow() {
  return Math.floor(Date.now() / 1000);
}

function waitMs(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function isImageAttachment(att) {
  if (!att) return false;
  if (typeof att.contentType === "string" && att.contentType.toLowerCase().startsWith("image/")) {
    return true;
  }
  const target = att.name || att.url || "";
  return IMAGE_EXT_RE.test(target);
}

function inferImageExt(att, contentType = "") {
  const ct = String(contentType).toLowerCase();
  if (ct.includes("png")) return "png";
  if (ct.includes("jpeg") || ct.includes("jpg")) return "jpg";
  if (ct.includes("webp")) return "webp";
  if (ct.includes("gif")) return "gif";
  const match = String(att?.name || att?.url || "").match(/\.(png|jpe?g|webp|gif)(?:[?#]|$)/i);
  return match ? match[1].toLowerCase().replace("jpeg", "jpg") : "png";
}

async function fetchImageWithinBudget(url, estSize, budgetBytes, attMeta) {
  if (!isHttpUrl(url) || budgetBytes <= 0) {
    return { status: "budget", bytes: 0 };
  }
  if (estSize > MAX_SINGLE_IMAGE_BYTES || activeImageBytes + Math.max(0, estSize) > budgetBytes) {
    return { status: "budget", bytes: 0 };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), IMAGE_FETCH_TIMEOUT_MS);
  let reservedBytes = 0;

  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { "User-Agent": "djs-builder-log/0.8.2" },
    });

    if (!res.ok) return { status: "dead", bytes: 0 };

    const ct = String(res.headers.get("content-type") || "");
    if (ct && !ct.toLowerCase().startsWith("image/") && !ct.toLowerCase().includes("octet-stream")) {
      return { status: "dead", bytes: 0 };
    }

    const headerLen = Number(res.headers.get("content-length") || 0);
    if (headerLen > MAX_SINGLE_IMAGE_BYTES || (headerLen > 0 && activeImageBytes + headerLen > budgetBytes)) {
      controller.abort();
      return { status: "budget", bytes: 0 };
    }

    const chunks = [];
    if (res.body && typeof res.body.getReader === "function") {
      const reader = res.body.getReader();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const len = value.byteLength;
        if (reservedBytes + len > MAX_SINGLE_IMAGE_BYTES || activeImageBytes + len > budgetBytes) {
          await reader.cancel().catch(() => {});
          activeImageBytes = Math.max(0, activeImageBytes - reservedBytes);
          return { status: "budget", bytes: 0 };
        }
        activeImageBytes += len;
        reservedBytes += len;
        chunks.push(Buffer.from(value));
      }
    } else {
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.byteLength > MAX_SINGLE_IMAGE_BYTES || activeImageBytes + buf.byteLength > budgetBytes) {
        return { status: "budget", bytes: 0 };
      }
      activeImageBytes += buf.byteLength;
      reservedBytes = buf.byteLength;
      chunks.push(buf);
    }

    const buffer = chunks.length === 1 ? chunks[0] : Buffer.concat(chunks);
    if (buffer.byteLength === 0) {
      activeImageBytes = Math.max(0, activeImageBytes - reservedBytes);
      return { status: "dead", bytes: 0 };
    }

    return {
      status: "ok",
      buffer,
      ext: inferImageExt(attMeta, ct),
      bytes: reservedBytes,
    };
  } catch {
    if (reservedBytes > 0) {
      activeImageBytes = Math.max(0, activeImageBytes - reservedBytes);
    }
    return { status: "error", bytes: 0 };
  } finally {
    clearTimeout(timer);
  }
}

// ─── Components v2 Log Card Builder ───
function buildLogPayload({
  title,
  lines = [],
  sections = [],
  color = DEFAULT_COLORS.blue,
  thumbnail = null,
  footer = null,
  buttons = [],
  mediaItems = [],
  mediaFiles = [],
  fileAttachment = null,
}) {
  const container = new ContainerBuilder().setAccentColor(resolveAccentColor(color));

  const headerBody = [
    `### ${clampText(title, 200)}`,
    ...lines.filter(Boolean),
  ].join("\n");

  const safeHeader = clampText(headerBody, 1800);

  if (isHttpUrl(thumbnail)) {
    const section = new SectionBuilder()
      .addTextDisplayComponents(new TextDisplayBuilder().setContent(safeHeader))
      .setThumbnailAccessory(new ThumbnailBuilder().setURL(thumbnail));
    container.addSectionComponents(section);
  } else {
    container.addTextDisplayComponents(new TextDisplayBuilder().setContent(safeHeader));
  }

  for (const sec of sections) {
    if (!sec) continue;
    const text = clampText(sec, 1400);
    if (!text.trim()) continue;
    container.addSeparatorComponents(
      new SeparatorBuilder().setDivider(true).setSpacing(1),
    );
    container.addTextDisplayComponents(new TextDisplayBuilder().setContent(text));
  }

  const files = [];
  if (Array.isArray(mediaFiles)) {
    for (const mf of mediaFiles) {
      if (mf?.buffer && mf?.name) {
        files.push(new AttachmentBuilder(mf.buffer, { name: mf.name }));
      }
    }
  }

  if (Array.isArray(mediaItems) && mediaItems.length > 0 && MediaGalleryBuilder && MediaGalleryItemBuilder) {
    const gallery = new MediaGalleryBuilder();
    for (const m of mediaItems.slice(0, 10)) {
      if (typeof m === "string" && (isHttpUrl(m) || m.startsWith("attachment://"))) {
        gallery.addItems(new MediaGalleryItemBuilder().setURL(m));
      }
    }
    if (gallery.items?.length > 0) {
      container.addSeparatorComponents(
        new SeparatorBuilder().setDivider(true).setSpacing(1),
      );
      container.addMediaGalleryComponents(gallery);
    }
  }

  if (fileAttachment?.buffer && fileAttachment?.name) {
    files.push(new AttachmentBuilder(fileAttachment.buffer, { name: fileAttachment.name }));
    container.addSeparatorComponents(
      new SeparatorBuilder().setDivider(true).setSpacing(1),
    );
    container.addFileComponents(
      new FileBuilder().setURL(`attachment://${fileAttachment.name}`),
    );
  }

  if (Array.isArray(buttons) && buttons.length > 0) {
    const row = new ActionRowBuilder();
    for (const b of buttons.slice(0, 5)) {
      if (!b?.label || !isHttpUrl(b.url)) continue;
      const btn = new ButtonBuilder()
        .setLabel(clampText(b.label, 80))
        .setStyle(ButtonStyle.Link)
        .setURL(b.url);
      if (b.emoji) btn.setEmoji(b.emoji);
      row.addComponents(btn);
    }
    if (row.components.length > 0) {
      container.addActionRowComponents(row);
    }
  }

  const footerText = footer
    ? `-# ${clampText(footer, 200)} • <t:${unixNow()}:R>`
    : `-# <t:${unixNow()}:R>`;
  container.addSeparatorComponents(
    new SeparatorBuilder().setDivider(true).setSpacing(1),
  );
  container.addTextDisplayComponents(new TextDisplayBuilder().setContent(footerText));

  const payload = {
    components: [container],
    flags: [V2_FLAG],
    allowedMentions: NO_MENTIONS,
  };
  if (files.length > 0) payload.files = files;
  return payload;
}

// ─── Main Log System Entrypoint ───
async function log(client, mine_data) {
  if (!client || typeof client.on !== "function") {
    throw new Error("[djs-builder] log(client, options) requires a valid Discord.js Client.");
  }

  // Parse configuration into per-client state
  const state = clientLogConfigMap.get(client) || {
    databaseEnabled: false,
    configs: [],
    dataSource: [],
    dataCache: new Map(),
    clearCache: null,
    defaults: {},
  };

  const defaults = {};
  if (Array.isArray(mine_data)) {
    state.dataSource = mine_data;
    state.databaseEnabled = false;
    state.configs = mine_data;
  } else if (mine_data && mine_data.database) {
    state.dataSource = getLogModel();
    state.databaseEnabled = true;
    state.configs = [];
    if (typeof mine_data.ignoreBots === "boolean") defaults.ignoreBots = mine_data.ignoreBots;
    if (typeof mine_data.trackInvites === "boolean") defaults.trackInvites = mine_data.trackInvites;
    if (typeof mine_data.archiveImages === "boolean") defaults.archiveImages = mine_data.archiveImages;
    if (typeof mine_data.maxImageMemoryMB === "number") defaults.maxImageMemoryMB = mine_data.maxImageMemoryMB;
  } else if (mine_data && Array.isArray(mine_data.Data)) {
    state.dataSource = mine_data.Data;
    state.databaseEnabled = false;
    state.configs = mine_data.Data;
    if (typeof mine_data.ignoreBots === "boolean") defaults.ignoreBots = mine_data.ignoreBots;
    if (typeof mine_data.trackInvites === "boolean") defaults.trackInvites = mine_data.trackInvites;
    if (typeof mine_data.archiveImages === "boolean") defaults.archiveImages = mine_data.archiveImages;
    if (typeof mine_data.maxImageMemoryMB === "number") defaults.maxImageMemoryMB = mine_data.maxImageMemoryMB;
  } else {
    state.dataSource = [];
    state.databaseEnabled = false;
    state.configs = [];
  }
  state.defaults = defaults;

  state.clearCache = function clearCache(guildId) {
    if (guildId) state.dataCache.delete(guildId);
    else state.dataCache.clear();
  };
  state.clearCache();

  clientLogConfigMap.set(client, state);
  latestLogConfigData = state;

  // Prevent registering duplicate listeners if log() is invoked again on the same client
  if (initializedClients.has(client)) {
    return;
  }
  initializedClients.add(client);

  // ─── Config Cache Lookup ───
  async function getGuildConfig(guildId) {
    if (!guildId) return null;
    if (state.dataCache.has(guildId)) {
      return state.dataCache.get(guildId);
    }
    let cfg = null;
    if (state.databaseEnabled) {
      cfg = await state.dataSource.findOne({ guildId }).lean().catch(() => null);
    } else {
      cfg = state.dataSource.find((c) => c.guildId === guildId) || null;
    }
    if (cfg) state.dataCache.set(guildId, cfg);
    return cfg;
  }

  function isIgnoredContext(cfg, { channelId = null, member = null, user = null, botDefaultIgnore = false } = {}) {
    const ignoreBots = cfg.ignoreBots ?? state.defaults.ignoreBots ?? true;
    if (botDefaultIgnore && ignoreBots && (user?.bot || member?.user?.bot)) return true;

    if (channelId && Array.isArray(cfg.ignoreChannels) && cfg.ignoreChannels.includes(channelId)) {
      return true;
    }

    if (member?.roles?.cache && Array.isArray(cfg.ignoreRoles) && cfg.ignoreRoles.length > 0) {
      for (const rid of cfg.ignoreRoles) {
        if (member.roles.cache.has(rid)) return true;
      }
    }

    return false;
  }

  // ─── Hybrid Real-Time Audit Log Cache (Gateway first, REST fallback) ───
  const auditCache = new Map(); // guildId -> Array<{ entry, ts }>
  const AUDIT_TTL_MS = 15_000;
  const AUDIT_MAX_PER_GUILD = 40;

  client.on(Events.GuildAuditLogEntryCreate, (auditEntry, guild) => {
    try {
      if (!guild?.id || !auditEntry) return;
      let list = auditCache.get(guild.id);
      if (!list) {
        list = [];
        auditCache.set(guild.id, list);
      }
      list.unshift({ entry: auditEntry, ts: Date.now() });
      if (list.length > AUDIT_MAX_PER_GUILD) list.length = AUDIT_MAX_PER_GUILD;
    } catch {}
  });

  function findInAuditCache(guildId, allowedTypes, matcher, windowMs = 8000) {
    const list = auditCache.get(guildId);
    if (!list || list.length === 0) return null;
    const now = Date.now();
    // Prune stale entries lazily
    while (list.length > 0 && now - list[list.length - 1].ts > AUDIT_TTL_MS) {
      list.pop();
    }
    for (const item of list) {
      const e = item.entry;
      if (now - (e.createdTimestamp || item.ts) > windowMs) continue;
      if (allowedTypes && !allowedTypes.includes(e.action)) continue;
      if (!matcher || matcher(e)) return e;
    }
    return null;
  }

  async function findAuditEntry(guild, auditTypes, matcher = null, { windowMs = 8000, waitBeforeRest = 250 } = {}) {
    if (!guild) return null;
    const types = Array.isArray(auditTypes) ? auditTypes : auditTypes != null ? [auditTypes] : null;

    // 1) Instant Gateway cache lookup (0 REST calls)
    const cached = findInAuditCache(guild.id, types, matcher, windowMs);
    if (cached) return cached;

    // 2) Short wait to let Gateway GuildAuditLogEntryCreate arrive if slightly behind
    if (waitBeforeRest > 0) {
      await waitMs(waitBeforeRest);
      const afterWait = findInAuditCache(guild.id, types, matcher, windowMs);
      if (afterWait) return afterWait;
    }

    // 3) Graceful REST fallback (only if bot has ViewAuditLog)
    try {
      const me = guild.members?.me;
      if (me && !me.permissions?.has?.(PermissionsBitField.Flags.ViewAuditLog)) {
        return null;
      }
      const queryTypes = types && types.length > 0 ? types.slice(0, 3) : [undefined];
      for (const t of queryTypes) {
        const opts = t != null ? { limit: 5, type: t } : { limit: 5 };
        const fetched = await guild.fetchAuditLogs(opts);
        const now = Date.now();
        for (const entry of fetched.entries.values()) {
          if (now - entry.createdTimestamp > windowMs) continue;
          if (!matcher || matcher(entry)) return entry;
        }
      }
    } catch {
      // Missing ViewAuditLog or rate-limited
    }
    return null;
  }

  // ─── Recent Ban Tracker (avoids duplicate Member Left after Member Banned) ───
  const recentBans = new Map(); // `${guildId}:${userId}` -> timestamp
  function markRecentBan(guildId, userId) {
    recentBans.set(`${guildId}:${userId}`, Date.now());
    if (recentBans.size > 500) {
      const cutoff = Date.now() - 10_000;
      for (const [k, ts] of recentBans) {
        if (ts < cutoff) recentBans.delete(k);
      }
    }
  }
  function wasRecentlyBanned(guildId, userId) {
    const key = `${guildId}:${userId}`;
    const ts = recentBans.get(key);
    if (!ts) return false;
    if (Date.now() - ts < 6000) {
      recentBans.delete(key);
      return true;
    }
    recentBans.delete(key);
    return false;
  }

  // ─── Check & Resolve Log Target Channel ───
  async function resolveContext(eventType, guild, filterCtx = null) {
    if (!guild?.id) return null;
    const cfg = await getGuildConfig(guild.id);
    if (!cfg) return null;
    if (Array.isArray(cfg.disable) && cfg.disable.includes(eventType)) return null;
    if (filterCtx && isIgnoredContext(cfg, filterCtx)) return null;

    const channelId = cfg.channels?.[eventType] || cfg.channelId;
    if (!channelId) return null;

    // Never log actions happening inside the log channel itself for message events
    if (
      filterCtx?.channelId &&
      filterCtx.channelId === channelId &&
      (eventType === "messageDelete" || eventType === "messageUpdate" || eventType === "messageDeleteBulk")
    ) {
      return null;
    }

    let channel = guild.channels.cache.get(channelId);
    if (!channel && typeof guild.channels.fetch === "function") {
      channel = await guild.channels.fetch(channelId).catch(() => null);
    }
    if (!channel || typeof channel.send !== "function" || (typeof channel.isTextBased === "function" && !channel.isTextBased())) {
      return null;
    }

    // Check send permissions if guild.members.me is cached
    const me = guild.members?.me;
    if (me && typeof channel.permissionsFor === "function") {
      const perms = channel.permissionsFor(me);
      if (perms && (!perms.has(PermissionsBitField.Flags.ViewChannel) || !perms.has(PermissionsBitField.Flags.SendMessages))) {
        return null;
      }
    }

    const color = cfg.colors?.[eventType] || null;
    return { channel, color, cfg };
  }

  async function sendLog(ctx, cardOptions) {
    try {
      const payload = buildLogPayload({
        ...cardOptions,
        color: ctx.color || cardOptions.color,
      });
      await ctx.channel.send(payload);
    } catch (error) {
      console.error(`[djs-builder/log] Send error:`, error.message || error);
    }
  }

  // ─── Native Zero-Dependency Invite Tracker (Replaces discord-inviter) ───
  const inviteCache = new Map(); // guildId -> Map<code, { code, uses, maxUses, inviter }>
  const vanityCache = new Map(); // guildId -> { code, uses }

  async function shouldTrackGuildInvites(guild) {
    if (!guild?.id) return false;
    const cfg = await getGuildConfig(guild.id);
    if (!cfg) return false;
    if (Array.isArray(cfg.disable) && cfg.disable.includes("guildMemberAdd")) return false;
    if ((cfg.trackInvites ?? state.defaults.trackInvites ?? true) === false) return false;
    const me = guild.members?.me;
    if (me && !me.permissions?.has?.(PermissionsBitField.Flags.ManageGuild)) return false;
    return true;
  }

  async function syncGuildInvites(guild) {
    try {
      if (!(await shouldTrackGuildInvites(guild))) return;
      const fetched = await guild.invites.fetch();
      const map = new Map();
      for (const inv of fetched.values()) {
        map.set(inv.code, {
          code: inv.code,
          uses: inv.uses ?? 0,
          maxUses: inv.maxUses ?? 0,
          inviter: inv.inviter ? { id: inv.inviter.id, tag: inv.inviter.tag || inv.inviter.username } : null,
        });
      }
      inviteCache.set(guild.id, map);

      if (guild.features?.includes("VANITY_URL") && typeof guild.fetchVanityData === "function") {
        const vanity = await guild.fetchVanityData().catch(() => null);
        if (vanity?.code) {
          vanityCache.set(guild.id, { code: vanity.code, uses: vanity.uses ?? 0 });
        }
      }
    } catch {
      // Missing ManageGuild or invites disabled
    }
  }

  async function warmInviteCaches() {
    for (const guild of client.guilds.cache.values()) {
      await syncGuildInvites(guild);
    }
  }

  // Works whether log() is called BEFORE or INSIDE clientReady!
  if (typeof client.isReady === "function" && client.isReady()) {
    warmInviteCaches().catch(() => {});
  } else {
    client.once(Events.ClientReady, () => {
      warmInviteCaches().catch(() => {});
    });
  }

  client.on(Events.GuildCreate, (guild) => {
    syncGuildInvites(guild).catch(() => {});
  });

  client.on(Events.GuildDelete, (guild) => {
    if (!guild?.id) return;
    inviteCache.delete(guild.id);
    vanityCache.delete(guild.id);
    auditCache.delete(guild.id);
  });

  async function resolveJoinInvite(member) {
    const guild = member.guild;
    if (member.user?.bot) {
      const entry = await findAuditEntry(
        guild,
        AuditLogEvent.BotAdd,
        (e) => e.target?.id === member.id,
      );
      return { isBot: true, inviter: entry?.executor || null, code: null, uses: null, isVanity: false };
    }

    if (!(await shouldTrackGuildInvites(guild))) {
      return { isBot: false, inviter: null, code: null, uses: null, isVanity: false };
    }

    const oldMap = inviteCache.get(guild.id) || new Map();
    let newInvites;
    try {
      newInvites = await guild.invites.fetch();
    } catch {
      return { isBot: false, inviter: null, code: null, uses: null, isVanity: false };
    }

    let matched = null;
    const freshMap = new Map();

    for (const inv of newInvites.values()) {
      const prev = oldMap.get(inv.code);
      const entryObj = {
        code: inv.code,
        uses: inv.uses ?? 0,
        maxUses: inv.maxUses ?? 0,
        inviter: inv.inviter ? { id: inv.inviter.id, tag: inv.inviter.tag || inv.inviter.username } : null,
      };
      freshMap.set(inv.code, entryObj);

      if (!matched && prev && entryObj.uses > prev.uses) {
        matched = { inviter: inv.inviter || prev.inviter, code: inv.code, uses: entryObj.uses, isVanity: false };
      } else if (!matched && !prev && entryObj.uses === 1) {
        matched = { inviter: inv.inviter, code: inv.code, uses: 1, isVanity: false };
      }
    }

    // Detect single-use / max-use invites that vanished immediately after use
    if (!matched && oldMap.size > 0) {
      for (const [code, prev] of oldMap.entries()) {
        if (!freshMap.has(code) && prev.maxUses > 0 && prev.uses + 1 >= prev.maxUses) {
          matched = { inviter: prev.inviter, code, uses: prev.uses + 1, isVanity: false };
          break;
        }
      }
    }

    inviteCache.set(guild.id, freshMap);

    // Check Vanity URL if still unmatched
    if (!matched && guild.features?.includes("VANITY_URL") && typeof guild.fetchVanityData === "function") {
      const oldVanity = vanityCache.get(guild.id);
      const vanity = await guild.fetchVanityData().catch(() => null);
      if (vanity?.code) {
        if (oldVanity && (vanity.uses ?? 0) > oldVanity.uses) {
          matched = { inviter: null, code: vanity.code, uses: vanity.uses, isVanity: true };
        }
        vanityCache.set(guild.id, { code: vanity.code, uses: vanity.uses ?? 0 });
      }
    }

    return matched
      ? { isBot: false, ...matched }
      : { isBot: false, inviter: null, code: null, uses: null, isVanity: false };
  }

  // ═══════════════════════════════════════════════════════════════════
  // 1. MESSAGES (messageDelete, messageUpdate, messageDeleteBulk)
  // ═══════════════════════════════════════════════════════════════════
  client.on(Events.MessageDelete, async (message) => {
    try {
      if (!message?.guild) return;
      const ctx = await resolveContext("messageDelete", message.guild, {
        channelId: message.channelId,
        member: message.member,
        user: message.author,
        botDefaultIgnore: true,
      });
      if (!ctx) return;

      const entry = await findAuditEntry(
        message.guild,
        AuditLogEvent.MessageDelete,
        (e) =>
          (!message.author?.id || e.target?.id === message.author.id) &&
          (!e.extra?.channel?.id || e.extra.channel.id === message.channelId),
      );
      const executor = entry?.executor || message.author || null;

      const lines = [
        `> 👤 **Author:** ${message.author ? `${message.author}` : "Unknown (Uncached)"}`,
        `> 🗑️ **Deleted By:** ${executor ? `${executor}` : "Unknown"}`,
        `> 💬 **Channel:** ${message.channel || `<#${message.channelId}>`}`,
      ];

      const sections = [];
      const contentText = message.content?.trim();
      sections.push(
        `> 📝 **Content:**\n${contentText ? clampText(contentText, 1200) : "*[No text / Uncached]*"}`,
      );

      const extras = [];
      const mediaItems = [];
      const mediaFiles = [];
      let reservedTotalBytes = 0;

      if (message.attachments?.size > 0) {
        const allAtts = [...message.attachments.values()];
        const imageAtts = allAtts.filter(isImageAttachment);
        const nonImageAtts = allAtts.filter((a) => !isImageAttachment(a));
        const linkedImageItems = []; // { num, att, url }
        const failedImageAtts = [];

        const archiveEnabled = ctx.cfg.archiveImages ?? state.defaults.archiveImages ?? true;
        const maxRamMB = Math.max(0, Number(ctx.cfg.maxImageMemoryMB ?? state.defaults.maxImageMemoryMB ?? DEFAULT_MAX_IMAGE_MEMORY_MB) || 0);
        const budgetBytes = maxRamMB * 1024 * 1024;

        let archivedCount = 0;
        let idx = 0;
        for (const img of imageAtts.slice(0, 10)) {
          idx++;
          const imgUrl = img.proxyURL || img.url;
          const canTryArchive = archiveEnabled && idx <= MAX_IMAGES_PER_LOG;

          if (!canTryArchive) {
            if (isHttpUrl(imgUrl)) {
              mediaItems.push(imgUrl);
              linkedImageItems.push({ num: idx, att: img, url: imgUrl });
            } else {
              failedImageAtts.push(img);
            }
            continue;
          }

          const dl = await fetchImageWithinBudget(imgUrl, Number(img.size || 0), budgetBytes, img);
          if (dl.status === "ok" && dl.buffer) {
            const fname = `deleted-${idx}.${dl.ext}`;
            reservedTotalBytes += dl.bytes;
            archivedCount++;
            mediaFiles.push({ name: fname, buffer: dl.buffer });
            mediaItems.push(`attachment://${fname}`);
          } else if (isHttpUrl(imgUrl)) {
            // Hybrid fallback: RAM cap hit, >10MB file, or transient fetch issue -> show image link in MediaGallery + numbered note
            mediaItems.push(imgUrl);
            linkedImageItems.push({ num: idx, att: img, url: imgUrl });
          } else {
            failedImageAtts.push(img);
          }
        }

        if (archivedCount > 0 && linkedImageItems.length > 0) {
          extras.push(`- **Archived Images:** \`${archivedCount}\``);
        }

        if (linkedImageItems.length > 0) {
          const linkedList = linkedImageItems
            .map((item) => `\`${item.num}:\` [\`${clampText(item.att.name || `image-${item.num}`, 36)}\`](${item.att.url || item.url})`)
            .join(" • ");
          extras.push(`- **Links (${linkedImageItems.length}):** ${linkedList}`);
        }

        const otherAtts = [...nonImageAtts, ...failedImageAtts, ...imageAtts.slice(10)];
        if (otherAtts.length > 0) {
          const attList = otherAtts
            .slice(0, 5)
            .map((a) => `[\`${clampText(a.name || "file", 40)}\`](${a.url})`)
            .join(" • ");
          extras.push(`- **Files (${otherAtts.length}):** ${attList}`);
        }
      }

      if (message.embeds?.length > 0) extras.push(`- **Embeds:** \`${message.embeds.length}\``);
      if (message.stickers?.size > 0) {
        extras.push(
          `- **Stickers (${message.stickers.size}):** ${[...message.stickers.values()].map((s) => `\`${s.name}\``).join(", ")}`,
        );
      }
      if (extras.length > 0) {
        sections.push(`> 📎 **Message Data:**\n${extras.join("\n")}`);
      }

      try {
        await sendLog(ctx, {
          title: "🗑️ Message Deleted",
          lines,
          sections,
          mediaItems,
          mediaFiles,
          color: DEFAULT_COLORS.red,
          thumbnail: getAvatar(message.author),
          footer: `Msg ID: ${message.id}${message.author?.id ? ` • User ID: ${message.author.id}` : ""}`,
        });
      } finally {
        if (reservedTotalBytes > 0) {
          activeImageBytes = Math.max(0, activeImageBytes - reservedTotalBytes);
        }
      }
    } catch (e) {
      console.error("[djs-builder/log] messageDelete error:", e.message || e);
    }
  });

  client.on(Events.MessageUpdate, async (oldMessage, newMessage) => {
    try {
      if (!newMessage?.guild) return;
      if (oldMessage?.content === newMessage?.content) return;
      if (!oldMessage?.content && !newMessage?.content) return;

      const ctx = await resolveContext("messageUpdate", newMessage.guild, {
        channelId: newMessage.channelId,
        member: newMessage.member,
        user: newMessage.author,
        botDefaultIgnore: true,
      });
      if (!ctx) return;

      const lines = [
        `> 👤 **Author:** ${newMessage.author ? `${newMessage.author}` : "Unknown"}`,
        `> 💬 **Channel:** ${newMessage.channel || `<#${newMessage.channelId}>`}`,
      ];

      const sections = [
        `> 📤 **Before:**\n${clampText(oldMessage?.content || "*[Uncached]*", 900)}`,
        `> 📥 **After:**\n${clampText(newMessage?.content || "*[Empty]*", 900)}`,
      ];

      await sendLog(ctx, {
        title: "✏️ Message Edited",
        lines,
        sections,
        color: DEFAULT_COLORS.amber,
        thumbnail: getAvatar(newMessage.author),
        buttons: newMessage.url ? [{ label: "Jump to Message", emoji: "🔗", url: newMessage.url }] : [],
        footer: `Msg ID: ${newMessage.id}${newMessage.author?.id ? ` • User ID: ${newMessage.author.id}` : ""}`,
      });
    } catch (e) {
      console.error("[djs-builder/log] messageUpdate error:", e.message || e);
    }
  });

  client.on(Events.MessageBulkDelete, async (messages, channel) => {
    try {
      const guild = channel?.guild || messages?.first?.()?.guild;
      if (!guild) return;
      const channelId = channel?.id || messages?.first?.()?.channelId;

      const ctx = await resolveContext("messageDeleteBulk", guild, { channelId });
      if (!ctx) return;

      const entry = await findAuditEntry(
        guild,
        AuditLogEvent.MessageBulkDelete,
        (e) => !e.target?.id || e.target.id === channelId,
      );
      const executor = entry?.executor || null;

      const sorted = [...messages.values()].sort(
        (a, b) => (a.createdTimestamp || 0) - (b.createdTimestamp || 0),
      );

      const transcriptLines = sorted.map((m) => {
        const ts = m.createdAt ? m.createdAt.toISOString() : "unknown-time";
        const authorTag = m.author ? `${m.author.username} (${m.author.id})` : "Unknown";
        const body = m.content || (m.attachments?.size ? `[${m.attachments.size} attachment(s)]` : "[No text]");
        return `[${ts}] ${authorTag}: ${body}`;
      });

      const fileAttachment =
        transcriptLines.length > 0
          ? {
              name: "deleted-messages.txt",
              buffer: Buffer.from(transcriptLines.join("\n"), "utf8"),
            }
          : null;

      await sendLog(ctx, {
        title: "🧹 Bulk Messages Deleted",
        lines: [
          `> 💬 **Channel:** ${channel || `<#${channelId}>`}`,
          `> 🔢 **Messages Count:** \`${messages.size}\``,
          `> 🛠️ **Deleted By:** ${executor ? `${executor}` : "Unknown"}`,
        ],
        color: DEFAULT_COLORS.red,
        thumbnail: getAvatar(executor) || getGuildIcon(guild),
        fileAttachment,
        footer: `Channel ID: ${channelId}`,
      });
    } catch (e) {
      console.error("[djs-builder/log] messageDeleteBulk error:", e.message || e);
    }
  });

  // ═══════════════════════════════════════════════════════════════════
  // 2. CHANNELS & THREADS
  // ═══════════════════════════════════════════════════════════════════
  client.on(Events.ChannelCreate, async (channel) => {
    try {
      if (!channel?.guild) return;
      const ctx = await resolveContext("channelCreate", channel.guild, { channelId: channel.id });
      if (!ctx) return;

      const entry = await findAuditEntry(
        channel.guild,
        AuditLogEvent.ChannelCreate,
        (e) => e.target?.id === channel.id,
      );
      const executor = entry?.executor || null;
      if (isIgnoredContext(ctx.cfg, { user: executor, botDefaultIgnore: true })) return;

      await sendLog(ctx, {
        title: "📁 Channel Created",
        lines: [
          `> 🏷️ **Channel:** ${channel} (\`${channel.name}\`)`,
          `> 📌 **Type:** \`${channelTypeName(channel.type)}\``,
          `> 📂 **Category:** ${channel.parent ? `\`${channel.parent.name}\`` : "`None`"}`,
          `> 🛠️ **Created By:** ${executor ? `${executor}` : "Unknown"}`,
        ],
        color: DEFAULT_COLORS.green,
        thumbnail: getAvatar(executor) || getGuildIcon(channel.guild),
        footer: `Channel ID: ${channel.id}`,
      });
    } catch (e) {
      console.error("[djs-builder/log] channelCreate error:", e.message || e);
    }
  });

  client.on(Events.ChannelDelete, async (channel) => {
    try {
      if (!channel?.guild) return;
      const ctx = await resolveContext("channelDelete", channel.guild, { channelId: channel.id });
      if (!ctx) return;

      const entry = await findAuditEntry(
        channel.guild,
        AuditLogEvent.ChannelDelete,
        (e) => e.target?.id === channel.id,
      );
      const executor = entry?.executor || null;

      await sendLog(ctx, {
        title: "🗑️ Channel Deleted",
        lines: [
          `> 🏷️ **Name:** \`${channel.name}\``,
          `> 📌 **Type:** \`${channelTypeName(channel.type)}\``,
          `> 📂 **Category:** ${channel.parent ? `\`${channel.parent.name}\`` : "`None`"}`,
          `> 🛠️ **Deleted By:** ${executor ? `${executor}` : "Unknown"}`,
        ],
        color: DEFAULT_COLORS.red,
        thumbnail: getAvatar(executor) || getGuildIcon(channel.guild),
        footer: `Channel ID: ${channel.id}`,
      });
    } catch (e) {
      console.error("[djs-builder/log] channelDelete error:", e.message || e);
    }
  });

  client.on(Events.ChannelUpdate, async (oldChannel, newChannel) => {
    try {
      if (!newChannel?.guild) return;
      const ctx = await resolveContext("channelUpdate", newChannel.guild, { channelId: newChannel.id });
      if (!ctx) return;

      const propChanges = [];
      if (oldChannel.name !== newChannel.name) {
        propChanges.push(`- **Name:** \`${oldChannel.name}\` → \`${newChannel.name}\``);
      }
      if ("topic" in oldChannel && oldChannel.topic !== newChannel.topic) {
        propChanges.push(
          `- **Topic:** \`${clampText(oldChannel.topic || "None", 120)}\` → \`${clampText(newChannel.topic || "None", 120)}\``,
        );
      }
      if ("rateLimitPerUser" in oldChannel && oldChannel.rateLimitPerUser !== newChannel.rateLimitPerUser) {
        propChanges.push(`- **Slowmode:** \`${oldChannel.rateLimitPerUser || 0}s\` → \`${newChannel.rateLimitPerUser || 0}s\``);
      }
      if ("nsfw" in oldChannel && oldChannel.nsfw !== newChannel.nsfw) {
        propChanges.push(`- **NSFW:** \`${oldChannel.nsfw ? "Yes" : "No"}\` → \`${newChannel.nsfw ? "Yes" : "No"}\``);
      }
      if (oldChannel.parentId !== newChannel.parentId) {
        propChanges.push(
          `- **Category:** \`${oldChannel.parent?.name || "None"}\` → \`${newChannel.parent?.name || "None"}\``,
        );
      }

      const oldOverwrites = oldChannel.permissionOverwrites?.cache;
      const newOverwrites = newChannel.permissionOverwrites?.cache;
      const permChanges = [];

      if (oldOverwrites && newOverwrites) {
        // Added or updated overwrites
        newOverwrites.forEach((newOw, id) => {
          const oldOw = oldOverwrites.get(id);
          const target = overwriteMention(newOw, id);

          if (!oldOw) {
            if (newOw.allow.bitfield !== 0n) {
              permChanges.push(`- ✅ Allowed for ${target}: \`${newOw.allow.toArray().join("`, `")}\``);
            }
            if (newOw.deny.bitfield !== 0n) {
              permChanges.push(`- ⛔ Denied for ${target}: \`${newOw.deny.toArray().join("`, `")}\``);
            }
            if (newOw.allow.bitfield === 0n && newOw.deny.bitfield === 0n) {
              permChanges.push(`- ➕ Added overwrite for ${target}`);
            }
            return;
          }

          const addedAllow = newOw.allow.bitfield & ~oldOw.allow.bitfield;
          const removedAllow = oldOw.allow.bitfield & ~newOw.allow.bitfield;
          const addedDeny = newOw.deny.bitfield & ~oldOw.deny.bitfield;
          const removedDeny = oldOw.deny.bitfield & ~newOw.deny.bitfield;

          if (addedAllow) permChanges.push(`- ✅ Added allow (${target}): \`${new PermissionsBitField(addedAllow).toArray().join("`, `")}\``);
          if (removedAllow) permChanges.push(`- ❌ Removed allow (${target}): \`${new PermissionsBitField(removedAllow).toArray().join("`, `")}\``);
          if (addedDeny) permChanges.push(`- ⛔ Added deny (${target}): \`${new PermissionsBitField(addedDeny).toArray().join("`, `")}\``);
          if (removedDeny) permChanges.push(`- ❗ Removed deny (${target}): \`${new PermissionsBitField(removedDeny).toArray().join("`, `")}\``);
        });

        // Deleted overwrites
        oldOverwrites.forEach((oldOw, id) => {
          if (!newOverwrites.has(id)) {
            const target = overwriteMention(oldOw, id);
            permChanges.push(`- 🗑️ Removed all permission overrides for ${target}`);
          }
        });
      }

      if (propChanges.length === 0 && permChanges.length === 0) return;

      const auditTypes = permChanges.length > 0
        ? [
            AuditLogEvent.ChannelOverwriteUpdate,
            AuditLogEvent.ChannelOverwriteCreate,
            AuditLogEvent.ChannelOverwriteDelete,
            AuditLogEvent.ChannelUpdate,
          ]
        : [AuditLogEvent.ChannelUpdate];

      const entry = await findAuditEntry(
        newChannel.guild,
        auditTypes,
        (e) => e.target?.id === newChannel.id,
      );
      const executor = entry?.executor || null;

      const sections = [];
      if (propChanges.length > 0) sections.push(`> ⚙️ **Settings Changed:**\n${propChanges.join("\n")}`);
      if (permChanges.length > 0) sections.push(`> 🔐 **Permission Changes:**\n${permChanges.join("\n")}`);

      await sendLog(ctx, {
        title: `⚙️ Channel Updated — ${newChannel.name}`,
        lines: [
          `> 🏷️ **Channel:** ${newChannel}`,
          `> 🛠️ **Updated By:** ${executor ? `${executor}` : "Unknown"}`,
        ],
        sections,
        color: DEFAULT_COLORS.blue,
        thumbnail: getAvatar(executor) || getGuildIcon(newChannel.guild),
        footer: `Channel ID: ${newChannel.id}`,
      });
    } catch (e) {
      console.error("[djs-builder/log] channelUpdate error:", e.message || e);
    }
  });

  client.on(Events.ThreadCreate, async (thread, newlyCreated) => {
    try {
      if (!thread?.guild || newlyCreated === false) return;
      const ctx = await resolveContext("threadCreate", thread.guild, { channelId: thread.parentId });
      if (!ctx) return;

      const entry = await findAuditEntry(
        thread.guild,
        AuditLogEvent.ThreadCreate,
        (e) => e.target?.id === thread.id,
      );
      const creator = entry?.executor || (thread.ownerId ? `<@${thread.ownerId}>` : "Unknown");

      await sendLog(ctx, {
        title: "🧵 Thread Created",
        lines: [
          `> 🏷️ **Thread:** ${thread} (\`${thread.name}\`)`,
          `> 💬 **Parent Channel:** ${thread.parent || (thread.parentId ? `<#${thread.parentId}>` : "Unknown")}`,
          `> 👤 **Created By:** ${creator}`,
        ],
        color: DEFAULT_COLORS.green,
        thumbnail: getAvatar(entry?.executor) || getGuildIcon(thread.guild),
        footer: `Thread ID: ${thread.id}`,
      });
    } catch (e) {
      console.error("[djs-builder/log] threadCreate error:", e.message || e);
    }
  });

  client.on(Events.ThreadDelete, async (thread) => {
    try {
      if (!thread?.guild) return;
      const ctx = await resolveContext("threadDelete", thread.guild, { channelId: thread.parentId });
      if (!ctx) return;

      const entry = await findAuditEntry(
        thread.guild,
        AuditLogEvent.ThreadDelete,
        (e) => e.target?.id === thread.id,
      );
      const executor = entry?.executor || null;

      await sendLog(ctx, {
        title: "🗑️ Thread Deleted",
        lines: [
          `> 🏷️ **Name:** \`${thread.name}\``,
          `> 💬 **Parent Channel:** ${thread.parent || (thread.parentId ? `<#${thread.parentId}>` : "Unknown")}`,
          `> 🛠️ **Deleted By:** ${executor ? `${executor}` : "Unknown"}`,
        ],
        color: DEFAULT_COLORS.red,
        thumbnail: getAvatar(executor) || getGuildIcon(thread.guild),
        footer: `Thread ID: ${thread.id}`,
      });
    } catch (e) {
      console.error("[djs-builder/log] threadDelete error:", e.message || e);
    }
  });

  client.on(Events.ThreadUpdate, async (oldThread, newThread) => {
    try {
      if (!newThread?.guild) return;
      const changes = [];
      if (oldThread.name !== newThread.name) {
        changes.push(`- **Name:** \`${oldThread.name}\` → \`${newThread.name}\``);
      }
      if (oldThread.archived !== newThread.archived) {
        changes.push(`- **Archived:** \`${oldThread.archived ? "Yes" : "No"}\` → \`${newThread.archived ? "Yes" : "No"}\``);
      }
      if (oldThread.locked !== newThread.locked) {
        changes.push(`- **Locked:** \`${oldThread.locked ? "Yes" : "No"}\` → \`${newThread.locked ? "Yes" : "No"}\``);
      }
      if (changes.length === 0) return;

      const ctx = await resolveContext("threadUpdate", newThread.guild, { channelId: newThread.parentId });
      if (!ctx) return;

      const entry = await findAuditEntry(
        newThread.guild,
        AuditLogEvent.ThreadUpdate,
        (e) => e.target?.id === newThread.id,
      );
      const executor = entry?.executor || null;

      await sendLog(ctx, {
        title: `🧵 Thread Updated — ${newThread.name}`,
        lines: [
          `> 🏷️ **Thread:** ${newThread}`,
          `> 🛠️ **Updated By:** ${executor ? `${executor}` : "Unknown"}`,
        ],
        sections: [`> ⚙️ **Changes:**\n${changes.join("\n")}`],
        color: DEFAULT_COLORS.blue,
        thumbnail: getAvatar(executor) || getGuildIcon(newThread.guild),
        footer: `Thread ID: ${newThread.id}`,
      });
    } catch (e) {
      console.error("[djs-builder/log] threadUpdate error:", e.message || e);
    }
  });

  // ═══════════════════════════════════════════════════════════════════
  // 3. MEMBERS & MODERATION
  // ═══════════════════════════════════════════════════════════════════
  client.on(Events.GuildMemberAdd, async (member) => {
    try {
      if (!member?.guild) return;
      const ctx = await resolveContext("guildMemberAdd", member.guild);
      if (!ctx) return;

      const joinInfo = await resolveJoinInvite(member);
      const createdUnix = member.user?.createdTimestamp
        ? Math.floor(member.user.createdTimestamp / 1000)
        : null;

      const lines = [
        `> 👤 **Member:** ${member} (\`${member.user?.username || member.id}\`)`,
        ...(createdUnix ? [`> 📅 **Account Created:** <t:${createdUnix}:R>`] : []),
      ];

      if (joinInfo.isBot) {
        lines.push(`> 🤖 **Added By:** ${joinInfo.inviter ? `<@${joinInfo.inviter.id}>` : "Unknown"}`);
      } else if (joinInfo.isVanity) {
        lines.push(`> 🔗 **Joined Via:** Vanity URL \`discord.gg/${joinInfo.code}\` (\`${joinInfo.uses}\` uses)`);
      } else if (joinInfo.code) {
        lines.push(
          `> 🎟️ **Invited By:** ${joinInfo.inviter ? `<@${joinInfo.inviter.id}>` : "Unknown"}`,
          `> 🔗 **Invite:** \`discord.gg/${joinInfo.code}\`${joinInfo.uses != null ? ` (\`${joinInfo.uses}\` uses)` : ""}`,
        );
      } else {
        lines.push(`> 🎟️ **Invited By:** Unknown`);
      }

      await sendLog(ctx, {
        title: joinInfo.isBot ? "🤖 Bot Added to Server" : "🎉 Member Joined",
        lines,
        color: DEFAULT_COLORS.green,
        thumbnail: getAvatar(member),
        footer: `User ID: ${member.id} • Members: ${member.guild.memberCount ?? "?"}`,
      });
    } catch (e) {
      console.error("[djs-builder/log] guildMemberAdd error:", e.message || e);
    }
  });

  client.on(Events.GuildMemberRemove, async (member) => {
    try {
      if (!member?.guild) return;
      const ctx = await resolveContext("guildMemberRemove", member.guild, { member, user: member.user });
      if (!ctx) return;

      // Avoid duplicate "Member Left" right alongside "Member Banned"
      await waitMs(350);
      if (wasRecentlyBanned(member.guild.id, member.id)) return;

      const banEntry = await findAuditEntry(
        member.guild,
        AuditLogEvent.MemberBanAdd,
        (e) => e.target?.id === member.id,
        { windowMs: 5000, waitBeforeRest: 0 },
      );
      if (banEntry) return;

      const kickEntry = await findAuditEntry(
        member.guild,
        AuditLogEvent.MemberKick,
        (e) => e.target?.id === member.id,
        { windowMs: 6000, waitBeforeRest: 0 },
      );

      if (kickEntry) {
        const lines = [
          `> 👤 **Member:** <@${member.id}> (\`${member.user?.username || member.id}\`)`,
          `> 🛠️ **Kicked By:** ${kickEntry.executor || "Unknown"}`,
          ...(kickEntry.reason ? [`> 📝 **Reason:** ${clampText(kickEntry.reason, 400)}`] : []),
        ];
        await sendLog(ctx, {
          title: "👟 Member Kicked",
          lines,
          color: DEFAULT_COLORS.red,
          thumbnail: getAvatar(member),
          footer: `User ID: ${member.id}`,
        });
        return;
      }

      const stayedStr = member.joinedTimestamp
        ? formatDuration(Date.now() - member.joinedTimestamp)
        : "Unknown";

      await sendLog(ctx, {
        title: "🚪 Member Left",
        lines: [
          `> 👤 **Member:** <@${member.id}> (\`${member.user?.username || member.id}\`)`,
          `> ⏱️ **Time in Server:** \`${stayedStr}\``,
        ],
        color: DEFAULT_COLORS.darkRed,
        thumbnail: getAvatar(member),
        footer: `User ID: ${member.id} • Members: ${member.guild.memberCount ?? "?"}`,
      });
    } catch (e) {
      console.error("[djs-builder/log] guildMemberRemove error:", e.message || e);
    }
  });

  client.on(Events.GuildBanAdd, async (ban) => {
    try {
      if (!ban?.guild) return;
      markRecentBan(ban.guild.id, ban.user.id);

      const ctx = await resolveContext("guildBanAdd", ban.guild);
      if (!ctx) return;

      const entry = await findAuditEntry(
        ban.guild,
        AuditLogEvent.MemberBanAdd,
        (e) => e.target?.id === ban.user.id,
      );
      const reason = entry?.reason || ban.reason || null;

      await sendLog(ctx, {
        title: "🔨 Member Banned",
        lines: [
          `> 👤 **User:** <@${ban.user.id}> (\`${ban.user.username}\`)`,
          `> 🛠️ **Banned By:** ${entry?.executor || "Unknown"}`,
          ...(reason ? [`> 📝 **Reason:** ${clampText(reason, 400)}`] : []),
        ],
        color: DEFAULT_COLORS.red,
        thumbnail: getAvatar(ban.user),
        footer: `User ID: ${ban.user.id}`,
      });
    } catch (e) {
      console.error("[djs-builder/log] guildBanAdd error:", e.message || e);
    }
  });

  client.on(Events.GuildBanRemove, async (ban) => {
    try {
      if (!ban?.guild) return;
      const ctx = await resolveContext("guildBanRemove", ban.guild);
      if (!ctx) return;

      const entry = await findAuditEntry(
        ban.guild,
        AuditLogEvent.MemberBanRemove,
        (e) => e.target?.id === ban.user.id,
      );

      await sendLog(ctx, {
        title: "🤗 Member Unbanned",
        lines: [
          `> 👤 **User:** <@${ban.user.id}> (\`${ban.user.username}\`)`,
          `> 🛠️ **Unbanned By:** ${entry?.executor || "Unknown"}`,
          ...(entry?.reason ? [`> 📝 **Reason:** ${clampText(entry.reason, 400)}`] : []),
        ],
        color: DEFAULT_COLORS.green,
        thumbnail: getAvatar(ban.user),
        footer: `User ID: ${ban.user.id}`,
      });
    } catch (e) {
      console.error("[djs-builder/log] guildBanRemove error:", e.message || e);
    }
  });

  client.on(Events.GuildMemberUpdate, async (oldMember, newMember) => {
    try {
      if (!newMember?.guild) return;
      const removedRoles = oldMember.roles?.cache?.filter((r) => !newMember.roles.cache.has(r.id));
      const addedRoles = newMember.roles?.cache?.filter((r) => !oldMember.roles.cache.has(r.id));
      const nickChanged = oldMember.nickname !== newMember.nickname;
      const oldTimeout = oldMember.communicationDisabledUntilTimestamp || 0;
      const newTimeout = newMember.communicationDisabledUntilTimestamp || 0;
      const timeoutChanged = oldTimeout !== newTimeout && (newTimeout > Date.now() || oldTimeout > Date.now());

      if (
        (!removedRoles || removedRoles.size === 0) &&
        (!addedRoles || addedRoles.size === 0) &&
        !nickChanged &&
        !timeoutChanged
      ) {
        return;
      }

      const ctx = await resolveContext("guildMemberUpdate", newMember.guild, {
        member: newMember,
        user: newMember.user,
      });
      if (!ctx) return;

      // 1) Roles Update
      if ((addedRoles && addedRoles.size > 0) || (removedRoles && removedRoles.size > 0)) {
        const entry = await findAuditEntry(
          newMember.guild,
          AuditLogEvent.MemberRoleUpdate,
          (e) => e.target?.id === newMember.id,
        );
        const lines = [
          `> 👤 **Member:** ${newMember.user} (\`${newMember.user.username}\`)`,
          `> 🛠️ **Updated By:** ${entry?.executor || "Unknown"}`,
        ];
        const sections = [];
        if (addedRoles?.size > 0) {
          sections.push(`> ✅ **Roles Added:**\n${addedRoles.map((r) => `${r}`).join(", ")}`);
        }
        if (removedRoles?.size > 0) {
          sections.push(`> ❌ **Roles Removed:**\n${removedRoles.map((r) => `${r}`).join(", ")}`);
        }
        await sendLog(ctx, {
          title: "🏅 Member Roles Updated",
          lines,
          sections,
          color: addedRoles?.size > 0 && !removedRoles?.size ? DEFAULT_COLORS.gold : removedRoles?.size > 0 && !addedRoles?.size ? DEFAULT_COLORS.red : DEFAULT_COLORS.blue,
          thumbnail: getAvatar(newMember),
          footer: `User ID: ${newMember.id}`,
        });
      }

      // 2) Timeout Update
      if (timeoutChanged) {
        const isTimedOut = newTimeout > Date.now();
        const entry = await findAuditEntry(
          newMember.guild,
          AuditLogEvent.MemberUpdate,
          (e) =>
            e.target?.id === newMember.id &&
            e.changes?.some((c) => c.key === "communication_disabled_until"),
        );
        const lines = [
          `> 👤 **Member:** ${newMember.user} (\`${newMember.user.username}\`)`,
          `> 🛠️ **Moderator:** ${entry?.executor || "Unknown"}`,
          ...(isTimedOut
            ? [`> ⏳ **Until:** <t:${Math.floor(newTimeout / 1000)}:F> (<t:${Math.floor(newTimeout / 1000)}:R>)`]
            : []),
          ...(entry?.reason ? [`> 📝 **Reason:** ${clampText(entry.reason, 400)}`] : []),
        ];
        await sendLog(ctx, {
          title: isTimedOut ? "🔇 Member Timed Out" : "🔊 Member Timeout Removed",
          lines,
          color: isTimedOut ? DEFAULT_COLORS.red : DEFAULT_COLORS.green,
          thumbnail: getAvatar(newMember),
          footer: `User ID: ${newMember.id}`,
        });
      }

      // 3) Nickname Update
      if (nickChanged) {
        const entry = await findAuditEntry(
          newMember.guild,
          AuditLogEvent.MemberUpdate,
          (e) => e.target?.id === newMember.id && e.changes?.some((c) => c.key === "nick"),
        );
        await sendLog(ctx, {
          title: "🪪 Member Nickname Changed",
          lines: [
            `> 👤 **Member:** ${newMember.user} (\`${newMember.user.username}\`)`,
            `> 📤 **Old Nickname:** \`${oldMember.nickname || oldMember.user.username}\``,
            `> 📥 **New Nickname:** \`${newMember.nickname || newMember.user.username}\``,
            `> 🛠️ **Changed By:** ${entry?.executor || newMember.user}`,
          ],
          color: DEFAULT_COLORS.blue,
          thumbnail: getAvatar(newMember),
          footer: `User ID: ${newMember.id}`,
        });
      }
    } catch (e) {
      console.error("[djs-builder/log] guildMemberUpdate error:", e.message || e);
    }
  });

  // ═══════════════════════════════════════════════════════════════════
  // 4. ROLES & SERVER SETTINGS
  // ═══════════════════════════════════════════════════════════════════
  client.on(Events.GuildRoleCreate, async (role) => {
    try {
      if (!role?.guild) return;
      const ctx = await resolveContext("roleCreate", role.guild);
      if (!ctx) return;

      const entry = await findAuditEntry(
        role.guild,
        AuditLogEvent.RoleCreate,
        (e) => e.target?.id === role.id,
      );

      await sendLog(ctx, {
        title: "🏅 Role Created",
        lines: [
          `> 🏷️ **Role:** ${role} (\`${role.name}\`)`,
          `> 🎨 **Color:** \`${role.hexColor.toUpperCase()}\``,
          `> 🛠️ **Created By:** ${entry?.executor || "Unknown"}`,
        ],
        color: role.hexColor && role.hexColor !== "#000000" ? role.hexColor : DEFAULT_COLORS.green,
        thumbnail: getAvatar(entry?.executor) || getGuildIcon(role.guild),
        footer: `Role ID: ${role.id}`,
      });
    } catch (e) {
      console.error("[djs-builder/log] roleCreate error:", e.message || e);
    }
  });

  client.on(Events.GuildRoleDelete, async (role) => {
    try {
      if (!role?.guild) return;
      const ctx = await resolveContext("roleDelete", role.guild);
      if (!ctx) return;

      const entry = await findAuditEntry(
        role.guild,
        AuditLogEvent.RoleDelete,
        (e) => e.target?.id === role.id,
      );

      await sendLog(ctx, {
        title: "🗑️ Role Deleted",
        lines: [
          `> 🏷️ **Name:** \`${role.name}\``,
          `> 🎨 **Color:** \`${role.hexColor.toUpperCase()}\``,
          `> 🛠️ **Deleted By:** ${entry?.executor || "Unknown"}`,
        ],
        color: DEFAULT_COLORS.red,
        thumbnail: getAvatar(entry?.executor) || getGuildIcon(role.guild),
        footer: `Role ID: ${role.id}`,
      });
    } catch (e) {
      console.error("[djs-builder/log] roleDelete error:", e.message || e);
    }
  });

  client.on(Events.GuildRoleUpdate, async (oldRole, newRole) => {
    try {
      if (!newRole?.guild) return;
      const changes = [];
      if (oldRole.name !== newRole.name) {
        changes.push(`- **Name:** \`${oldRole.name}\` → \`${newRole.name}\``);
      }
      if (oldRole.hexColor !== newRole.hexColor) {
        changes.push(`- **Color:** \`${oldRole.hexColor.toUpperCase()}\` → \`${newRole.hexColor.toUpperCase()}\``);
      }
      if (oldRole.hoist !== newRole.hoist) {
        changes.push(`- **Hoisted:** \`${oldRole.hoist ? "Yes" : "No"}\` → \`${newRole.hoist ? "Yes" : "No"}\``);
      }
      if (oldRole.mentionable !== newRole.mentionable) {
        changes.push(`- **Mentionable:** \`${oldRole.mentionable ? "Yes" : "No"}\` → \`${newRole.mentionable ? "Yes" : "No"}\``);
      }

      const oldPerms = new PermissionsBitField(oldRole.permissions);
      const newPerms = new PermissionsBitField(newRole.permissions);
      const addedPerms = newPerms.bitfield & ~oldPerms.bitfield;
      const removedPerms = oldPerms.bitfield & ~newPerms.bitfield;

      const permLines = [];
      if (addedPerms) permLines.push(`- ✅ **Added:** \`${new PermissionsBitField(addedPerms).toArray().join("`, `")}\``);
      if (removedPerms) permLines.push(`- ⛔ **Removed:** \`${new PermissionsBitField(removedPerms).toArray().join("`, `")}\``);

      if (changes.length === 0 && permLines.length === 0) return;

      const ctx = await resolveContext("roleUpdate", newRole.guild);
      if (!ctx) return;

      const entry = await findAuditEntry(
        newRole.guild,
        AuditLogEvent.RoleUpdate,
        (e) => e.target?.id === newRole.id,
      );

      const sections = [];
      if (changes.length > 0) sections.push(`> ⚙️ **Properties:**\n${changes.join("\n")}`);
      if (permLines.length > 0) sections.push(`> 🔐 **Permissions:**\n${permLines.join("\n")}`);

      await sendLog(ctx, {
        title: `🏅 Role Updated — ${newRole.name}`,
        lines: [
          `> 🏷️ **Role:** ${newRole}`,
          `> 🛠️ **Updated By:** ${entry?.executor || "Unknown"}`,
        ],
        sections,
        color: newRole.hexColor && newRole.hexColor !== "#000000" ? newRole.hexColor : DEFAULT_COLORS.blue,
        thumbnail: newRole.iconURL?.({ size: 256 }) || getGuildIcon(newRole.guild),
        footer: `Role ID: ${newRole.id}`,
      });
    } catch (e) {
      console.error("[djs-builder/log] roleUpdate error:", e.message || e);
    }
  });

  client.on(Events.GuildUpdate, async (oldGuild, newGuild) => {
    try {
      const changes = [];
      if (oldGuild.name !== newGuild.name) changes.push(`- **Name:** \`${oldGuild.name}\` → \`${newGuild.name}\``);
      if (oldGuild.icon !== newGuild.icon) changes.push(`- **Icon:** Updated`);
      if (oldGuild.banner !== newGuild.banner) changes.push(`- **Banner:** Updated`);
      if (oldGuild.vanityURLCode !== newGuild.vanityURLCode) {
        changes.push(`- **Vanity URL:** \`${oldGuild.vanityURLCode || "None"}\` → \`${newGuild.vanityURLCode || "None"}\``);
      }
      if (oldGuild.verificationLevel !== newGuild.verificationLevel) {
        changes.push(`- **Verification Level:** \`${oldGuild.verificationLevel}\` → \`${newGuild.verificationLevel}\``);
      }
      if (oldGuild.ownerId !== newGuild.ownerId) {
        changes.push(`- **Owner:** <@${oldGuild.ownerId}> → <@${newGuild.ownerId}>`);
      }
      if (changes.length === 0) return;

      const ctx = await resolveContext("guildUpdate", newGuild);
      if (!ctx) return;

      const entry = await findAuditEntry(
        newGuild,
        AuditLogEvent.GuildUpdate,
        (e) => e.target?.id === newGuild.id,
      );

      await sendLog(ctx, {
        title: "🏛️ Server Settings Updated",
        lines: [`> 🛠️ **Updated By:** ${entry?.executor || "Unknown"}`],
        sections: [`> ⚙️ **Changes:**\n${changes.join("\n")}`],
        color: DEFAULT_COLORS.blue,
        thumbnail: getGuildIcon(newGuild),
        footer: `Guild ID: ${newGuild.id}`,
      });
    } catch (e) {
      console.error("[djs-builder/log] guildUpdate error:", e.message || e);
    }
  });

  // ═══════════════════════════════════════════════════════════════════
  // 5. VOICE ACTIVITY (Join / Leave / Move / Admin Disconnect & Move / Server Mute & Deaf)
  // ═══════════════════════════════════════════════════════════════════
  client.on(Events.VoiceStateUpdate, async (oldState, newState) => {
    try {
      const guild = newState.guild || oldState.guild;
      if (!guild) return;

      const member = newState.member || oldState.member;
      const user = member?.user;
      if (!user) return;

      const channelChanged = oldState.channelId !== newState.channelId;
      const serverMuteChanged = oldState.serverMute !== newState.serverMute;
      const serverDeafChanged = oldState.serverDeaf !== newState.serverDeaf;

      if (!channelChanged && !serverMuteChanged && !serverDeafChanged) return;

      const ctx = await resolveContext("voiceStateUpdate", guild, {
        channelId: newState.channelId || oldState.channelId,
        member,
        user,
        botDefaultIgnore: true,
      });
      if (!ctx) return;

      // Join voice
      if (!oldState.channelId && newState.channelId) {
        return await sendLog(ctx, {
          title: "🎤 Voice Connected",
          lines: [
            `> 👤 **Member:** ${user} (\`${user.username}\`)`,
            `> 🔊 **Channel:** ${newState.channel}`,
          ],
          color: DEFAULT_COLORS.green,
          thumbnail: getAvatar(user),
          footer: `User ID: ${user.id}`,
        });
      }

      // Leave or Admin Disconnect
      if (oldState.channelId && !newState.channelId) {
        const discEntry = await findAuditEntry(
          guild,
          AuditLogEvent.MemberDisconnect,
          (e) => e.executor?.id && e.executor.id !== user.id,
          { windowMs: 4500 },
        );
        const byAdmin = discEntry?.executor || null;

        return await sendLog(ctx, {
          title: byAdmin ? "🔇 Voice Disconnected by Admin" : "🎤 Voice Disconnected",
          lines: [
            `> 👤 **Member:** ${user} (\`${user.username}\`)`,
            `> 🔊 **Channel:** ${oldState.channel}`,
            ...(byAdmin ? [`> 🛠️ **Disconnected By:** ${byAdmin}`] : []),
          ],
          color: DEFAULT_COLORS.red,
          thumbnail: getAvatar(user),
          footer: `User ID: ${user.id}`,
        });
      }

      // Move or Admin Move
      if (channelChanged) {
        const moveEntry = await findAuditEntry(
          guild,
          AuditLogEvent.MemberMove,
          (e) =>
            e.executor?.id &&
            e.executor.id !== user.id &&
            (!e.extra?.channel?.id || e.extra.channel.id === newState.channelId),
          { windowMs: 4500 },
        );
        const byAdmin = moveEntry?.executor || null;

        return await sendLog(ctx, {
          title: byAdmin ? "🔁 Voice Moved by Admin" : "🔁 Voice Moved",
          lines: [
            `> 👤 **Member:** ${user} (\`${user.username}\`)`,
            `> 📤 **From:** ${oldState.channel}`,
            `> 📥 **To:** ${newState.channel}`,
            ...(byAdmin ? [`> 🛠️ **Moved By:** ${byAdmin}`] : []),
          ],
          color: DEFAULT_COLORS.blue,
          thumbnail: getAvatar(user),
          footer: `User ID: ${user.id}`,
        });
      }

      // Server Mute / Deafen
      const modEntry = await findAuditEntry(
        guild,
        AuditLogEvent.MemberUpdate,
        (e) =>
          e.target?.id === user.id &&
          e.changes?.some((c) => c.key === "mute" || c.key === "deaf"),
      );
      const changes = [];
      if (serverMuteChanged) changes.push(`- **Server Mute:** \`${newState.serverMute ? "Muted 🔇" : "Unmuted 🔊"}\``);
      if (serverDeafChanged) changes.push(`- **Server Deafen:** \`${newState.serverDeaf ? "Deafened 🔕" : "Undeafened 🔔"}\``);

      await sendLog(ctx, {
        title: "🎚️ Voice Moderation Updated",
        lines: [
          `> 👤 **Member:** ${user} (\`${user.username}\`)`,
          `> 🔊 **Channel:** ${newState.channel || oldState.channel || "Unknown"}`,
          `> 🛠️ **Moderator:** ${modEntry?.executor || "Unknown"}`,
        ],
        sections: [`> ⚙️ **Status:**\n${changes.join("\n")}`],
        color: DEFAULT_COLORS.amber,
        thumbnail: getAvatar(user),
        footer: `User ID: ${user.id}`,
      });
    } catch (e) {
      console.error("[djs-builder/log] voiceStateUpdate error:", e.message || e);
    }
  });

  // ═══════════════════════════════════════════════════════════════════
  // 6. AUTOMOD & WEBHOOKS (Discord.js v14.28.1)
  // ═══════════════════════════════════════════════════════════════════
  client.on(Events.AutoModerationActionExecution, async (execution) => {
    try {
      if (!execution?.guild) return;
      const ctx = await resolveContext("autoModerationActionExecution", execution.guild, {
        channelId: execution.channelId,
      });
      if (!ctx) return;

      const lines = [
        `> 👤 **Member:** <@${execution.userId}>`,
        ...(execution.channelId ? [`> 💬 **Channel:** <#${execution.channelId}>`] : []),
        `> 🛡️ **Rule ID:** \`${execution.ruleId}\``,
        ...(execution.matchedKeyword ? [`> 🔎 **Matched Keyword:** \`${clampText(execution.matchedKeyword, 100)}\``] : []),
      ];
      const sections = [];
      if (execution.content) {
        sections.push(`> 📝 **Message Content:**\n${clampText(execution.content, 1000)}`);
      }

      await sendLog(ctx, {
        title: "🛡️ AutoMod Action Executed",
        lines,
        sections,
        color: DEFAULT_COLORS.violet,
        thumbnail: getGuildIcon(execution.guild),
        footer: `User ID: ${execution.userId} • Rule ID: ${execution.ruleId}`,
      });
    } catch (e) {
      console.error("[djs-builder/log] autoModerationActionExecution error:", e.message || e);
    }
  });

  async function handleAutoModRule(actionLabel, color, rule, auditType) {
    try {
      if (!rule?.guild) return;
      const ctx = await resolveContext("autoModerationRule", rule.guild);
      if (!ctx) return;

      const entry = await findAuditEntry(
        rule.guild,
        auditType,
        (e) => e.target?.id === rule.id,
      );

      await sendLog(ctx, {
        title: `🛡️ AutoMod Rule ${actionLabel}`,
        lines: [
          `> 🏷️ **Rule Name:** \`${rule.name}\``,
          `> ⚡ **Enabled:** \`${rule.enabled ? "Yes" : "No"}\``,
          `> 🛠️ **By:** ${entry?.executor || (rule.creatorId ? `<@${rule.creatorId}>` : "Unknown")}`,
        ],
        color,
        thumbnail: getAvatar(entry?.executor) || getGuildIcon(rule.guild),
        footer: `Rule ID: ${rule.id}`,
      });
    } catch (e) {
      console.error(`[djs-builder/log] autoModerationRule (${actionLabel}) error:`, e.message || e);
    }
  }

  client.on(Events.AutoModerationRuleCreate, (rule) =>
    handleAutoModRule("Created", DEFAULT_COLORS.green, rule, AuditLogEvent.AutoModerationRuleCreate),
  );
  client.on(Events.AutoModerationRuleUpdate, (_oldRule, newRule) =>
    handleAutoModRule("Updated", DEFAULT_COLORS.amber, newRule, AuditLogEvent.AutoModerationRuleUpdate),
  );
  client.on(Events.AutoModerationRuleDelete, (rule) =>
    handleAutoModRule("Deleted", DEFAULT_COLORS.red, rule, AuditLogEvent.AutoModerationRuleDelete),
  );

  client.on(Events.WebhooksUpdate, async (channel) => {
    try {
      if (!channel?.guild) return;
      const ctx = await resolveContext("webhooksUpdate", channel.guild, { channelId: channel.id });
      if (!ctx) return;

      const entry = await findAuditEntry(
        channel.guild,
        [AuditLogEvent.WebhookCreate, AuditLogEvent.WebhookUpdate, AuditLogEvent.WebhookDelete],
        (e) => !e.target?.channelId || e.target.channelId === channel.id,
      );

      const actionName =
        entry?.action === AuditLogEvent.WebhookCreate
          ? "Created"
          : entry?.action === AuditLogEvent.WebhookDelete
            ? "Deleted"
            : "Updated";

      const color =
        actionName === "Created"
          ? DEFAULT_COLORS.green
          : actionName === "Deleted"
            ? DEFAULT_COLORS.red
            : DEFAULT_COLORS.blue;

      await sendLog(ctx, {
        title: `🪝 Webhook ${actionName}`,
        lines: [
          `> 💬 **Channel:** ${channel}`,
          ...(entry?.target?.name ? [`> 🏷️ **Webhook Name:** \`${entry.target.name}\``] : []),
          `> 🛠️ **By:** ${entry?.executor || "Unknown"}`,
        ],
        color,
        thumbnail: getAvatar(entry?.executor) || getGuildIcon(channel.guild),
        footer: `Channel ID: ${channel.id}`,
      });
    } catch (e) {
      console.error("[djs-builder/log] webhooksUpdate error:", e.message || e);
    }
  });

  // ═══════════════════════════════════════════════════════════════════
  // 7. INVITES & SCHEDULED EVENTS
  // ═══════════════════════════════════════════════════════════════════
  client.on(Events.InviteCreate, async (invite) => {
    try {
      if (!invite?.guild) return;
      // Keep native invite cache in sync
      const map = inviteCache.get(invite.guild.id);
      if (map) {
        map.set(invite.code, {
          code: invite.code,
          uses: invite.uses ?? 0,
          maxUses: invite.maxUses ?? 0,
          inviter: invite.inviter ? { id: invite.inviter.id, tag: invite.inviter.tag || invite.inviter.username } : null,
        });
      }

      const ctx = await resolveContext("inviteCreate", invite.guild, { channelId: invite.channelId });
      if (!ctx) return;

      const entry = await findAuditEntry(
        invite.guild,
        AuditLogEvent.InviteCreate,
        (e) => e.target?.code === invite.code,
      );
      const executor = entry?.executor || invite.inviter || null;

      await sendLog(ctx, {
        title: "🔗 Invite Created",
        lines: [
          `> 🌐 **Invite:** \`discord.gg/${invite.code}\``,
          `> 💬 **Channel:** ${invite.channel || (invite.channelId ? `<#${invite.channelId}>` : "Unknown")}`,
          `> 🔢 **Max Uses:** \`${invite.maxUses || "Unlimited"}\` • **Expires:** ${invite.expiresTimestamp ? `<t:${Math.floor(invite.expiresTimestamp / 1000)}:R>` : "`Never`"}`,
          `> 🛠️ **Created By:** ${executor ? `${executor}` : "Unknown"}`,
        ],
        color: DEFAULT_COLORS.gold,
        thumbnail: getAvatar(executor) || getGuildIcon(invite.guild),
        footer: `Code: ${invite.code}`,
      });
    } catch (e) {
      console.error("[djs-builder/log] inviteCreate error:", e.message || e);
    }
  });

  client.on(Events.InviteDelete, async (invite) => {
    try {
      if (!invite?.guild) return;
      // Note: delay removing from cache slightly so guildMemberAdd can still detect 1-use invites
      setTimeout(() => {
        const map = inviteCache.get(invite.guild.id);
        if (map) map.delete(invite.code);
      }, 2500);

      const ctx = await resolveContext("inviteDelete", invite.guild, { channelId: invite.channelId });
      if (!ctx) return;

      const entry = await findAuditEntry(
        invite.guild,
        AuditLogEvent.InviteDelete,
        (e) => e.target?.code === invite.code,
      );

      await sendLog(ctx, {
        title: "✂️ Invite Deleted",
        lines: [
          `> 🌐 **Code:** \`discord.gg/${invite.code}\``,
          `> 💬 **Channel:** ${invite.channel || (invite.channelId ? `<#${invite.channelId}>` : "Unknown")}`,
          `> 🛠️ **Deleted By:** ${entry?.executor || "Expired / Auto-deleted"}`,
        ],
        color: DEFAULT_COLORS.red,
        thumbnail: getAvatar(entry?.executor) || getGuildIcon(invite.guild),
        footer: `Code: ${invite.code}`,
      });
    } catch (e) {
      console.error("[djs-builder/log] inviteDelete error:", e.message || e);
    }
  });

  async function handleScheduledEvent(actionLabel, color, event, auditType) {
    try {
      if (!event?.guild) return;
      const ctx = await resolveContext("scheduledEvent", event.guild);
      if (!ctx) return;

      const entry = await findAuditEntry(
        event.guild,
        auditType,
        (e) => e.target?.id === event.id,
      );
      const startUnix = event.scheduledStartTimestamp
        ? Math.floor(event.scheduledStartTimestamp / 1000)
        : null;

      await sendLog(ctx, {
        title: `📅 Scheduled Event ${actionLabel}`,
        lines: [
          `> 🏷️ **Event:** \`${event.name}\``,
          ...(startUnix ? [`> 🕒 **Starts:** <t:${startUnix}:F> (<t:${startUnix}:R>)`] : []),
          `> 🛠️ **By:** ${entry?.executor || event.creator || "Unknown"}`,
        ],
        color,
        thumbnail: event.coverImageURL?.({ size: 256 }) || getAvatar(entry?.executor) || getGuildIcon(event.guild),
        footer: `Event ID: ${event.id}`,
      });
    } catch (e) {
      console.error(`[djs-builder/log] scheduledEvent (${actionLabel}) error:`, e.message || e);
    }
  }

  client.on(Events.GuildScheduledEventCreate, (ev) =>
    handleScheduledEvent("Created", DEFAULT_COLORS.green, ev, AuditLogEvent.GuildScheduledEventCreate),
  );
  client.on(Events.GuildScheduledEventUpdate, (_oldEv, newEv) =>
    handleScheduledEvent("Updated", DEFAULT_COLORS.amber, newEv, AuditLogEvent.GuildScheduledEventUpdate),
  );
  client.on(Events.GuildScheduledEventDelete, (ev) =>
    handleScheduledEvent("Deleted", DEFAULT_COLORS.red, ev, AuditLogEvent.GuildScheduledEventDelete),
  );

  // ═══════════════════════════════════════════════════════════════════
  // 8. EMOJIS, STICKERS & SOUNDBOARD
  // ═══════════════════════════════════════════════════════════════════
  client.on(Events.GuildEmojiCreate, async (emoji) => {
    try {
      if (!emoji?.guild) return;
      const ctx = await resolveContext("emojiCreate", emoji.guild);
      if (!ctx) return;

      const entry = await findAuditEntry(
        emoji.guild,
        AuditLogEvent.EmojiCreate,
        (e) => e.target?.id === emoji.id,
      );

      await sendLog(ctx, {
        title: "😀 Emoji Added",
        lines: [
          `> ✨ **Emoji:** ${emoji} (\`:${emoji.name}:\`)`,
          `> 🎞️ **Animated:** \`${emoji.animated ? "Yes" : "No"}\``,
          `> 🛠️ **Added By:** ${entry?.executor || "Unknown"}`,
        ],
        color: DEFAULT_COLORS.green,
        thumbnail: emoji.imageURL?.({ size: 256 }) || null,
        footer: `Emoji ID: ${emoji.id}`,
      });
    } catch (e) {
      console.error("[djs-builder/log] emojiCreate error:", e.message || e);
    }
  });

  client.on(Events.GuildEmojiDelete, async (emoji) => {
    try {
      if (!emoji?.guild) return;
      const ctx = await resolveContext("emojiDelete", emoji.guild);
      if (!ctx) return;

      const entry = await findAuditEntry(
        emoji.guild,
        AuditLogEvent.EmojiDelete,
        (e) => e.target?.id === emoji.id,
      );

      await sendLog(ctx, {
        title: "🚫 Emoji Deleted",
        lines: [
          `> 🏷️ **Name:** \`:${emoji.name}:\``,
          `> 🛠️ **Deleted By:** ${entry?.executor || "Unknown"}`,
        ],
        color: DEFAULT_COLORS.red,
        thumbnail: emoji.imageURL?.({ size: 256 }) || null,
        footer: `Emoji ID: ${emoji.id}`,
      });
    } catch (e) {
      console.error("[djs-builder/log] emojiDelete error:", e.message || e);
    }
  });

  client.on(Events.GuildEmojiUpdate, async (oldEmoji, newEmoji) => {
    try {
      if (!newEmoji?.guild || oldEmoji.name === newEmoji.name) return;
      const ctx = await resolveContext("emojiUpdate", newEmoji.guild);
      if (!ctx) return;

      const entry = await findAuditEntry(
        newEmoji.guild,
        AuditLogEvent.EmojiUpdate,
        (e) => e.target?.id === newEmoji.id,
      );

      await sendLog(ctx, {
        title: "🔄 Emoji Renamed",
        lines: [
          `> ✨ **Emoji:** ${newEmoji}`,
          `> 🏷️ **Name:** \`:${oldEmoji.name}:\` → \`:${newEmoji.name}:\``,
          `> 🛠️ **Updated By:** ${entry?.executor || "Unknown"}`,
        ],
        color: DEFAULT_COLORS.amber,
        thumbnail: newEmoji.imageURL?.({ size: 256 }) || null,
        footer: `Emoji ID: ${newEmoji.id}`,
      });
    } catch (e) {
      console.error("[djs-builder/log] emojiUpdate error:", e.message || e);
    }
  });

  client.on(Events.GuildStickerCreate, async (sticker) => {
    try {
      if (!sticker?.guild) return;
      const ctx = await resolveContext("stickerCreate", sticker.guild);
      if (!ctx) return;

      const entry = await findAuditEntry(
        sticker.guild,
        AuditLogEvent.StickerCreate,
        (e) => e.target?.id === sticker.id,
      );

      await sendLog(ctx, {
        title: "✨ Sticker Added",
        lines: [
          `> 🏷️ **Name:** \`${sticker.name}\``,
          `> 📦 **Format:** \`${stickerFormatName(sticker.format)}\``,
          `> 🛠️ **Added By:** ${entry?.executor || "Unknown"}`,
        ],
        color: DEFAULT_COLORS.green,
        thumbnail: sticker.url || null,
        footer: `Sticker ID: ${sticker.id}`,
      });
    } catch (e) {
      console.error("[djs-builder/log] stickerCreate error:", e.message || e);
    }
  });

  client.on(Events.GuildStickerDelete, async (sticker) => {
    try {
      if (!sticker?.guild) return;
      const ctx = await resolveContext("stickerDelete", sticker.guild);
      if (!ctx) return;

      const entry = await findAuditEntry(
        sticker.guild,
        AuditLogEvent.StickerDelete,
        (e) => e.target?.id === sticker.id,
      );

      await sendLog(ctx, {
        title: "🚫 Sticker Deleted",
        lines: [
          `> 🏷️ **Name:** \`${sticker.name}\``,
          `> 🛠️ **Deleted By:** ${entry?.executor || "Unknown"}`,
        ],
        color: DEFAULT_COLORS.red,
        thumbnail: sticker.url || null,
        footer: `Sticker ID: ${sticker.id}`,
      });
    } catch (e) {
      console.error("[djs-builder/log] stickerDelete error:", e.message || e);
    }
  });

  client.on(Events.GuildStickerUpdate, async (oldSticker, newSticker) => {
    try {
      if (!newSticker?.guild) return;
      const changes = [];
      if (oldSticker.name !== newSticker.name) {
        changes.push(`- **Name:** \`${oldSticker.name}\` → \`${newSticker.name}\``);
      }
      if (oldSticker.description !== newSticker.description) {
        changes.push(`- **Description:** \`${oldSticker.description || "None"}\` → \`${newSticker.description || "None"}\``);
      }
      if (oldSticker.tags !== newSticker.tags) {
        const os = oldSticker.tags?.length > 3 ? oldSticker.guild.emojis.cache.get(oldSticker.tags) || oldSticker.tags : oldSticker.tags;
        const ns = newSticker.tags?.length > 3 ? newSticker.guild.emojis.cache.get(newSticker.tags) || newSticker.tags : newSticker.tags;
        changes.push(`- **Tags:** ${os || "`None`"} → ${ns || "`None`"}`);
      }
      if (changes.length === 0) return;

      const ctx = await resolveContext("stickerUpdate", newSticker.guild);
      if (!ctx) return;

      const entry = await findAuditEntry(
        newSticker.guild,
        AuditLogEvent.StickerUpdate,
        (e) => e.target?.id === newSticker.id,
      );

      await sendLog(ctx, {
        title: "🌀 Sticker Updated",
        lines: [
          `> 🏷️ **Sticker:** \`${newSticker.name}\``,
          `> 🛠️ **Updated By:** ${entry?.executor || "Unknown"}`,
        ],
        sections: [`> ⚙️ **Changes:**\n${changes.join("\n")}`],
        color: DEFAULT_COLORS.amber,
        thumbnail: newSticker.url || null,
        footer: `Sticker ID: ${newSticker.id}`,
      });
    } catch (e) {
      console.error("[djs-builder/log] stickerUpdate error:", e.message || e);
    }
  });

  async function handleSoundboard(actionLabel, color, sound, auditType) {
    try {
      const guild = sound?.guild;
      if (!guild) return;
      const ctx = await resolveContext("soundboardUpdate", guild);
      if (!ctx) return;

      const entry = await findAuditEntry(
        guild,
        auditType,
        (e) => e.target?.id === sound.soundId,
      );

      await sendLog(ctx, {
        title: `🔊 Soundboard Sound ${actionLabel}`,
        lines: [
          `> 🎵 **Name:** \`${sound.name || "Unknown"}\`${sound.emojiName ? ` (${sound.emojiName})` : ""}`,
          ...(typeof sound.volume === "number" ? [`> 🎚️ **Volume:** \`${Math.round(sound.volume * 100)}%\``] : []),
          `> 🛠️ **By:** ${entry?.executor || sound.user || "Unknown"}`,
        ],
        color,
        thumbnail: getAvatar(entry?.executor || sound.user) || getGuildIcon(guild),
        footer: `Sound ID: ${sound.soundId || "Unknown"}`,
      });
    } catch (e) {
      console.error(`[djs-builder/log] soundboardUpdate (${actionLabel}) error:`, e.message || e);
    }
  }

  if (Events.GuildSoundboardSoundCreate) {
    client.on(Events.GuildSoundboardSoundCreate, (sound) =>
      handleSoundboard("Added", DEFAULT_COLORS.green, sound, AuditLogEvent.SoundboardSoundCreate),
    );
  }
  if (Events.GuildSoundboardSoundUpdate) {
    client.on(Events.GuildSoundboardSoundUpdate, (_oldSound, newSound) =>
      handleSoundboard("Updated", DEFAULT_COLORS.amber, newSound, AuditLogEvent.SoundboardSoundUpdate),
    );
  }
  if (Events.GuildSoundboardSoundDelete) {
    client.on(Events.GuildSoundboardSoundDelete, (sound) =>
      handleSoundboard("Deleted", DEFAULT_COLORS.red, sound, AuditLogEvent.SoundboardSoundDelete),
    );
  }
}

const logExports = {
  log,
  getLogConfigData,
  LOG_EVENT_TYPES,
  buildLogPayload,
};

Object.defineProperty(logExports, "Log", {
  enumerable: true,
  configurable: true,
  get() {
    return getLogModel();
  },
});

module.exports = logExports;
