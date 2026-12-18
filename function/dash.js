const http = require("node:http");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { URL } = require("node:url");

function tryLoad(modPath) {
  try {
    return require(modPath);
  } catch {
    return null;
  }
}

const FALLBACK_LOG_EVENT_TYPES = [
  { value: "messageDelete", ar: "حذف رسالة", en: "Message Delete", icon: "trash" },
  { value: "messageUpdate", ar: "تعديل رسالة", en: "Message Edit", icon: "edit" },
  { value: "messageDeleteBulk", ar: "حذف جماعي للرسائل", en: "Bulk Message Delete", icon: "layers" },
  { value: "channelCreate", ar: "إنشاء قناة", en: "Channel Create", icon: "plus" },
  { value: "channelDelete", ar: "حذف قناة", en: "Channel Delete", icon: "minus" },
  { value: "channelUpdate", ar: "تعديل قناة", en: "Channel Update", icon: "sliders" },
  { value: "threadCreate", ar: "إنشاء ثريد", en: "Thread Create", icon: "message-square" },
  { value: "threadDelete", ar: "حذف ثريد", en: "Thread Delete", icon: "trash" },
  { value: "threadUpdate", ar: "تعديل ثريد", en: "Thread Update", icon: "edit" },
  { value: "guildMemberAdd", ar: "انضمام عضو", en: "Member Join", icon: "user-plus" },
  { value: "guildMemberRemove", ar: "مغادرة/طرد عضو", en: "Member Leave/Kick", icon: "user-minus" },
  { value: "guildMemberUpdate", ar: "تحديث عضو (رتب/تايم أوت/لقب)", en: "Member Update (Roles/Timeout/Nick)", icon: "users" },
  { value: "guildBanAdd", ar: "حظر عضو", en: "Member Ban", icon: "ban" },
  { value: "guildBanRemove", ar: "رفع الحظر", en: "Member Unban", icon: "check" },
  { value: "roleCreate", ar: "إنشاء رتبة", en: "Role Create", icon: "shield" },
  { value: "roleDelete", ar: "حذف رتبة", en: "Role Delete", icon: "shield-off" },
  { value: "roleUpdate", ar: "تعديل رتبة", en: "Role Update", icon: "shield-edit" },
  { value: "guildUpdate", ar: "تعديل إعدادات السيرفر", en: "Server Update", icon: "settings" },
  { value: "voiceStateUpdate", ar: "نشاط صوتي", en: "Voice Activity", icon: "mic" },
  { value: "autoModerationActionExecution", ar: "تنفيذ AutoMod", en: "AutoMod Action", icon: "shield-alert" },
  { value: "autoModerationRule", ar: "قواعد AutoMod", en: "AutoMod Rules", icon: "shield" },
  { value: "webhooksUpdate", ar: "تحديث الويبهوكات", en: "Webhooks Update", icon: "webhook" },
  { value: "inviteCreate", ar: "إنشاء دعوة", en: "Invite Create", icon: "link" },
  { value: "inviteDelete", ar: "حذف دعوة", en: "Invite Delete", icon: "unlink" },
  { value: "scheduledEvent", ar: "فعاليات السيرفر", en: "Scheduled Events", icon: "calendar" },
  { value: "emojiCreate", ar: "إضافة إيموجي", en: "Emoji Create", icon: "smile" },
  { value: "emojiDelete", ar: "حذف إيموجي", en: "Emoji Delete", icon: "frown" },
  { value: "emojiUpdate", ar: "تعديل إيموجي", en: "Emoji Update", icon: "refresh" },
  { value: "stickerCreate", ar: "إضافة ستيكر", en: "Sticker Create", icon: "star" },
  { value: "stickerDelete", ar: "حذف ستيكر", en: "Sticker Delete", icon: "x" },
  { value: "stickerUpdate", ar: "تعديل ستيكر", en: "Sticker Update", icon: "edit" },
  { value: "soundboardUpdate", ar: "أصوات الساوندبورد", en: "Soundboard Sounds", icon: "volume-2" },
];

const LOG_EVENT_TYPES = tryLoad("./log")?.LOG_EVENT_TYPES || FALLBACK_LOG_EVENT_TYPES;

const ALLOWED_LOG_EVENTS = new Set(LOG_EVENT_TYPES.map((e) => e.value));
const ALLOWED_BL_TYPES = new Set(["user", "role", "channel"]);
const ALLOWED_LEVEL_CURVES = new Set(["line", "exponential", "balanced", "custom"]);
const SNOWFLAKE_RE = /^\d{17,22}$/;
const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;

const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days
const OAUTH_STATE_TTL_MS = 1000 * 60 * 10; // 10 minutes
const MAX_BODY_BYTES = 64 * 1024; // 64 KB

function isSnowflake(val) {
  return typeof val === "string" && SNOWFLAKE_RE.test(val);
}

function safeTimingEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string") return false;
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function parseCookies(cookieHeader) {
  const out = Object.create(null);
  if (!cookieHeader || typeof cookieHeader !== "string") return out;
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) {
      try {
        out[key] = decodeURIComponent(val);
      } catch {
        out[key] = val;
      }
    }
  }
  return out;
}

function buildCookie(name, value, { maxAge, httpOnly = true, sameSite = "Lax", secure = false, path: p = "/" } = {}) {
  const parts = [`${name}=${encodeURIComponent(value)}`, `Path=${p}`, `SameSite=${sameSite}`];
  if (httpOnly) parts.push("HttpOnly");
  if (secure) parts.push("Secure");
  if (typeof maxAge === "number") parts.push(`Max-Age=${maxAge}`);
  return parts.join("; ");
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error("BODY_TOO_LARGE"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      if (chunks.length === 0) return resolve({});
      try {
        const parsed = JSON.parse(Buffer.concat(chunks).toString("utf8"));
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          resolve(parsed);
        } else {
          reject(new Error("INVALID_JSON"));
        }
      } catch {
        reject(new Error("INVALID_JSON"));
      }
    });
    req.on("error", () => reject(new Error("READ_ERROR")));
  });
}

function sendJson(res, statusCode, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "same-origin",
    ...extraHeaders,
  });
  res.end(body);
}

function sendRedirect(res, location, extraHeaders = {}) {
  res.writeHead(302, {
    Location: location,
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    ...extraHeaders,
  });
  res.end();
}

function hasManageOrAdminPerm(permStr) {
  try {
    const bits = BigInt(permStr || "0");
    return (bits & 0x20n) === 0x20n || (bits & 0x8n) === 0x8n;
  } catch {
    return false;
  }
}

function dashboard(client, options = {}) {
  const {
    clientSecret,
    callbackURL = `http://localhost:${options.port || 3000}/auth/discord/callback`,
    port = 3000,
    admins = [],
    defaultLang = "ar",
  } = options;

  const clientID = client.user?.id || options.clientID || "";
  const isSecureCookie = String(callbackURL).startsWith("https://");
  const canModify = options.Dashboard !== false;
  const langDefault = defaultLang === "en" ? "en" : "ar";

  const adminSet = new Set(Array.isArray(admins) ? admins.map(String) : []);
  const sessions = new Map();
  const oauthStates = new Map();

  // Periodic cleanup of expired sessions & OAuth states
  const cleanupTimer = setInterval(() => {
    const now = Date.now();
    for (const [sid, s] of sessions) {
      if (s.expiresAt <= now) sessions.delete(sid);
    }
    for (const [st, exp] of oauthStates) {
      if (exp <= now) oauthStates.delete(st);
    }
  }, 15 * 60 * 1000);
  if (typeof cleanupTimer.unref === "function") cleanupTimer.unref();

  // Load SPA static assets once into memory
  const assetsDir = path.join(__dirname, "..", "dashboard");
  const loadAsset = (file) => {
    const full = path.join(assetsDir, file);
    return fs.existsSync(full) ? fs.readFileSync(full, "utf8") : "";
  };
  let htmlAsset = loadAsset("index.html");
  let cssAsset = loadAsset("style.css");
  let jsAsset = loadAsset("app.js");

  // Lazy getters for optional MongoDB-backed modules
  const getMongoose = () => tryLoad("mongoose");
  const getLevelMod = () => tryLoad("./level");
  const getBlacklistMod = () => tryLoad("./blacklist");
  const getGiveawayMod = () => tryLoad("./giveaway");
  const getLogMod = () => tryLoad("./log");

  function isMongoConnected() {
    const mongoose = getMongoose();
    return Boolean(mongoose && mongoose.connection?.readyState === 1);
  }

  function isBotAdmin(userId) {
    if (!userId) return false;
    const ownerId = client.owner?.id || client.djsOptions?.bot?.ownerId || null;
    return userId === ownerId || adminSet.has(userId);
  }

  function getManageableGuilds(session) {
    if (!session?.user) return [];
    const botAdmin = isBotAdmin(session.user.id);
    const result = [];

    if (botAdmin) {
      client.guilds.cache.forEach((g) => {
        result.push({
          id: g.id,
          name: g.name,
          icon: g.iconURL({ size: 128, extension: "png" }) || null,
          memberCount: g.memberCount || 0,
          isOwner: g.ownerId === session.user.id,
        });
      });
    } else {
      for (const ug of session.user.guilds || []) {
        if (!hasManageOrAdminPerm(ug.permissions)) continue;
        const g = client.guilds.cache.get(ug.id);
        if (!g) continue;
        result.push({
          id: g.id,
          name: g.name,
          icon: g.iconURL({ size: 128, extension: "png" }) || null,
          memberCount: g.memberCount || 0,
          isOwner: Boolean(ug.owner),
        });
      }
    }

    return result.sort((a, b) => b.memberCount - a.memberCount);
  }

  function canAccessGuild(session, guildId) {
    if (!session?.user || !isSnowflake(guildId)) return false;
    if (!client.guilds.cache.has(guildId)) return false;
    if (isBotAdmin(session.user.id)) return true;
    const ug = (session.user.guilds || []).find((g) => g.id === guildId);
    return Boolean(ug && hasManageOrAdminPerm(ug.permissions));
  }

  function getSession(req) {
    const cookies = parseCookies(req.headers.cookie);
    const sid = cookies.djs_sid;
    if (!sid || !sessions.has(sid)) return null;
    const sess = sessions.get(sid);
    if (sess.expiresAt <= Date.now()) {
      sessions.delete(sid);
      return null;
    }
    return { sid, ...sess };
  }

  function getBotStats() {
    const uniquePrefix = new Set();
    if (client.prefixCommands) {
      client.prefixCommands.forEach((cmd) => uniquePrefix.add(cmd.name));
    }
    let totalUsers = 0;
    if (client.guilds?.cache) {
      client.guilds.cache.forEach((g) => {
        totalUsers += g.memberCount || 0;
      });
    }
    const prefix = client.prefix || client.djsOptions?.prefix?.prefix || options.prefix || "-";
    return {
      guilds: client.guilds?.cache?.size || 0,
      users: totalUsers,
      channels: client.channels?.cache?.size || 0,
      slashCommands: client.slashCommands?.size || 0,
      prefixCommands: uniquePrefix.size,
      events: client.djsEventListeners?.size || 0,
      uptime: client.uptime || 0,
      ping: Math.max(0, Math.round(client.ws?.ping || 0)),
      botName: client.user?.username || "Discord Bot",
      botAvatar: client.user?.displayAvatarURL({ size: 256, extension: "png" }) || "",
      botId: client.user?.id || clientID,
      prefix,
      startedAt: Date.now() - (client.uptime || 0),
    };
  }

  function getBotCommandsSummary() {
    const slash = client.slashCommands
      ? Array.from(client.slashCommands.values()).map((c) => ({
          name: c.data?.name || c.name || "unknown",
          description: c.data?.description || c.description || "",
          cooldown: c.cooldown || 0,
          ownerOnly: Boolean(c.ownerOnly),
          devOnly: Boolean(c.devOnly),
          blacklist: Boolean(c.Blacklist),
        }))
      : [];
    const seen = new Set();
    const prefix = [];
    if (client.prefixCommands) {
      client.prefixCommands.forEach((c) => {
        if (!c?.name || seen.has(c.name)) return;
        seen.add(c.name);
        prefix.push({
          name: c.name,
          description: c.description || "",
          aliases: Array.isArray(c.aliases) ? c.aliases : [],
          cooldown: c.cooldown || 0,
          ownerOnly: Boolean(c.ownerOnly),
          devOnly: Boolean(c.devOnly),
          blacklist: Boolean(c.Blacklist),
        });
      });
    }
    return {
      prefixSymbol: client.prefix || client.djsOptions?.prefix?.prefix || "-",
      slash,
      prefix,
    };
  }

  function verifyCsrf(req, session) {
    const token = req.headers["x-csrf-token"];
    return safeTimingEqual(token, session?.csrfToken);
  }

  async function handleRequest(req, res) {
    const urlObj = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
    const pathname = urlObj.pathname;
    const method = (req.method || "GET").toUpperCase();

    // 1. Static SPA assets
    if (method === "GET" && pathname === "/assets/style.css") {
      if (!cssAsset) cssAsset = loadAsset("style.css");
      res.writeHead(200, {
        "Content-Type": "text/css; charset=utf-8",
        "Cache-Control": "public, max-age=300",
        "X-Content-Type-Options": "nosniff",
      });
      return res.end(cssAsset);
    }

    if (method === "GET" && pathname === "/assets/app.js") {
      if (!jsAsset) jsAsset = loadAsset("app.js");
      res.writeHead(200, {
        "Content-Type": "application/javascript; charset=utf-8",
        "Cache-Control": "public, max-age=300",
        "X-Content-Type-Options": "nosniff",
      });
      return res.end(jsAsset);
    }

    // 2. Discord OAuth2 Flow (Zero Passport!)
    if (method === "GET" && pathname === "/auth/discord") {
      if (!clientID || !clientSecret) {
        return sendJson(res, 500, {
          error: "Dashboard OAuth2 is not configured (missing clientID or clientSecret).",
        });
      }
      const state = crypto.randomBytes(24).toString("hex");
      oauthStates.set(state, Date.now() + OAUTH_STATE_TTL_MS);

      const authUrl = new URL("https://discord.com/oauth2/authorize");
      authUrl.searchParams.set("client_id", clientID);
      authUrl.searchParams.set("redirect_uri", callbackURL);
      authUrl.searchParams.set("response_type", "code");
      authUrl.searchParams.set("scope", "identify guilds");
      authUrl.searchParams.set("state", state);

      return sendRedirect(res, authUrl.toString(), {
        "Set-Cookie": buildCookie("djs_oauth_state", state, {
          maxAge: 600,
          secure: isSecureCookie,
        }),
      });
    }

    if (method === "GET" && pathname === "/auth/discord/callback") {
      const code = urlObj.searchParams.get("code");
      const state = urlObj.searchParams.get("state");
      const cookies = parseCookies(req.headers.cookie);

      if (
        !code ||
        !state ||
        !oauthStates.has(state) ||
        oauthStates.get(state) <= Date.now() ||
        !safeTimingEqual(state, cookies.djs_oauth_state)
      ) {
        oauthStates.delete(state);
        return sendRedirect(res, "/?authError=invalid_state");
      }
      oauthStates.delete(state);

      try {
        const tokenRes = await fetch("https://discord.com/api/v10/oauth2/token", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            client_id: clientID,
            client_secret: clientSecret,
            grant_type: "authorization_code",
            code,
            redirect_uri: callbackURL,
          }),
          signal: AbortSignal.timeout(10000),
        });

        if (!tokenRes.ok) {
          return sendRedirect(res, "/?authError=token_failed");
        }
        const tokenData = await tokenRes.json();
        const accessToken = tokenData.access_token;

        const [userRes, guildsRes] = await Promise.all([
          fetch("https://discord.com/api/v10/users/@me", {
            headers: { Authorization: `Bearer ${accessToken}` },
            signal: AbortSignal.timeout(10000),
          }),
          fetch("https://discord.com/api/v10/users/@me/guilds", {
            headers: { Authorization: `Bearer ${accessToken}` },
            signal: AbortSignal.timeout(10000),
          }),
        ]);

        if (!userRes.ok || !guildsRes.ok) {
          return sendRedirect(res, "/?authError=profile_failed");
        }

        const profile = await userRes.json();
        const rawGuilds = await guildsRes.json();
        const safeGuilds = Array.isArray(rawGuilds)
          ? rawGuilds.map((g) => ({
              id: String(g.id),
              permissions: String(g.permissions || "0"),
              owner: Boolean(g.owner),
            }))
          : [];

        const sid = crypto.randomBytes(32).toString("hex");
        const csrfToken = crypto.randomBytes(24).toString("hex");
        sessions.set(sid, {
          user: {
            id: String(profile.id),
            username: String(profile.username || "User"),
            globalName: profile.global_name ? String(profile.global_name) : null,
            avatar: profile.avatar
              ? `https://cdn.discordapp.com/avatars/${profile.id}/${profile.avatar}.png?size=128`
              : `https://cdn.discordapp.com/embed/avatars/${Number(BigInt(profile.id) % 6n)}.png`,
            guilds: safeGuilds,
          },
          csrfToken,
          expiresAt: Date.now() + SESSION_TTL_MS,
        });

        return sendRedirect(res, "/", {
          "Set-Cookie": [
            buildCookie("djs_sid", sid, {
              maxAge: Math.floor(SESSION_TTL_MS / 1000),
              secure: isSecureCookie,
            }),
            buildCookie("djs_oauth_state", "", { maxAge: 0, secure: isSecureCookie }),
          ],
        });
      } catch {
        return sendRedirect(res, "/?authError=oauth_error");
      }
    }

    // 3. API Routes
    if (pathname.startsWith("/api/")) {
      const session = getSession(req);

      // Auth bootstrap endpoint (public bot hero summary for Landing Page; zero private user/guild data)
      if (method === "GET" && pathname === "/api/auth/me") {
        const publicBot = getBotStats();
        if (!session) {
          return sendJson(res, 200, {
            authenticated: false,
            defaultLang: langDefault,
            botName: publicBot.botName,
            botAvatar: publicBot.botAvatar,
            bot: publicBot,
          });
        }

        const guilds = getManageableGuilds(session);
        const botAdmin = isBotAdmin(session.user.id);
        return sendJson(res, 200, {
          authenticated: true,
          authorized: botAdmin || guilds.length > 0,
          isBotAdmin: botAdmin,
          canModify,
          defaultLang: langDefault,
          csrfToken: session.csrfToken,
          mongoConnected: isMongoConnected(),
          user: {
            id: session.user.id,
            username: session.user.username,
            globalName: session.user.globalName,
            avatar: session.user.avatar,
          },
          bot: publicBot,
          botCommands: botAdmin ? getBotCommandsSummary() : null,
          guilds,
        });
      }

      // Every other API route requires authentication
      if (!session) {
        return sendJson(res, 401, { success: false, error: "Unauthorized" });
      }

      // Every mutating API route requires valid CSRF token
      if (method !== "GET" && method !== "HEAD") {
        if (!verifyCsrf(req, session)) {
          return sendJson(res, 403, { success: false, error: "Invalid CSRF token" });
        }
      }

      // Logout
      if (method === "POST" && pathname === "/api/logout") {
        sessions.delete(session.sid);
        return sendJson(
          res,
          200,
          { success: true },
          {
            "Set-Cookie": buildCookie("djs_sid", "", {
              maxAge: 0,
              secure: isSecureCookie,
            }),
          },
        );
      }

      // Global Blacklist (Bot Owner / Configured Admins ONLY)
      if (pathname === "/api/global/blacklist") {
        if (!isBotAdmin(session.user.id)) {
          return sendJson(res, 403, { success: false, error: "Bot admin access required" });
        }
        const blMod = getBlacklistMod();
        if (!blMod || !isMongoConnected()) {
          return sendJson(res, 503, { success: false, error: "MongoDB not connected" });
        }

        if (method === "GET") {
          const items = await blMod.Blacklist.find({ guild: "global" }).lean();
          return sendJson(res, 200, { success: true, items });
        }

        if (!canModify) {
          return sendJson(res, 403, { success: false, error: "Modifications are disabled in bot config" });
        }

        let body;
        try {
          body = await readJsonBody(req);
        } catch {
          return sendJson(res, 400, { success: false, error: "Invalid request body" });
        }

        const { type, id } = body;
        if (!ALLOWED_BL_TYPES.has(type) || !isSnowflake(id)) {
          return sendJson(res, 400, { success: false, error: "Invalid type or Discord ID" });
        }

        if (method === "POST") {
          const added = await blMod.addToBlacklist("global", type, id);
          return sendJson(res, 200, { success: true, added });
        }
        if (method === "DELETE") {
          const removed = await blMod.removeFromBlacklist("global", type, id);
          return sendJson(res, 200, { success: true, removed });
        }
      }

      // Guild-scoped routes: /api/guilds/:guildId/...
      const guildMatch = pathname.match(/^\/api\/guilds\/(\d{17,22})(\/.*)?$/);
      if (guildMatch) {
        const guildId = guildMatch[1];
        const subPath = guildMatch[2] || "/";

        if (!canAccessGuild(session, guildId)) {
          return sendJson(res, 403, { success: false, error: "Forbidden: Guild admin access required" });
        }

        const guild = client.guilds.cache.get(guildId);
        if (!guild) {
          return sendJson(res, 404, { success: false, error: "Guild not found" });
        }

        // Parse body once for non-GET
        let body = {};
        if (method !== "GET" && method !== "HEAD") {
          if (!canModify) {
            return sendJson(res, 403, { success: false, error: "Modifications are disabled in bot config" });
          }
          try {
            body = await readJsonBody(req);
          } catch {
            return sendJson(res, 400, { success: false, error: "Invalid JSON body" });
          }
        }

        // 3A. Overview
        if (method === "GET" && subPath === "/overview") {
          let levelUsers = 0;
          let activeGiveaways = 0;
          let blacklisted = 0;

          if (isMongoConnected()) {
            const levelMod = getLevelMod();
            const gwMod = getGiveawayMod();
            const blMod = getBlacklistMod();
            const [lc, gc, bc] = await Promise.all([
              levelMod ? levelMod.Level.countDocuments({ guildId }).catch(() => 0) : 0,
              gwMod ? gwMod.giveaway.countDocuments({ guildId, ended: false }).catch(() => 0) : 0,
              blMod ? blMod.Blacklist.countDocuments({ guild: guildId }).catch(() => 0) : 0,
            ]);
            levelUsers = lc;
            activeGiveaways = gc;
            blacklisted = bc;
          }

          return sendJson(res, 200, {
            success: true,
            mongoConnected: isMongoConnected(),
            guild: {
              id: guild.id,
              name: guild.name,
              icon: guild.iconURL({ size: 256, extension: "png" }) || null,
              members: guild.memberCount || 0,
              channels: guild.channels.cache.size,
              roles: guild.roles.cache.size,
              emojis: guild.emojis.cache.size,
              levelUsers,
              activeGiveaways,
              blacklisted,
            },
            bot: getBotStats(),
          });
        }

        // 3B. Commands
        if (method === "GET" && subPath === "/commands") {
          const slash = client.slashCommands
            ? Array.from(client.slashCommands.values()).map((c) => ({
                name: c.data?.name || "unknown",
                description: c.data?.description || "",
                cooldown: c.cooldown || 0,
                ownerOnly: Boolean(c.ownerOnly),
                devOnly: Boolean(c.devOnly),
                blacklist: Boolean(c.Blacklist),
                permissions: Array.isArray(c.Permissions) ? c.Permissions : [],
              }))
            : [];

          const seen = new Set();
          const prefix = [];
          if (client.prefixCommands) {
            client.prefixCommands.forEach((c) => {
              if (!c?.name || seen.has(c.name)) return;
              seen.add(c.name);
              prefix.push({
                name: c.name,
                description: c.description || "",
                aliases: Array.isArray(c.aliases) ? c.aliases : [],
                cooldown: c.cooldown || 0,
                fastUse: Boolean(c.fastUse),
                ownerOnly: Boolean(c.ownerOnly),
                devOnly: Boolean(c.devOnly),
                blacklist: Boolean(c.Blacklist),
                permissions: Array.isArray(c.Permissions) ? c.Permissions : [],
              });
            });
          }

          return sendJson(res, 200, {
            success: true,
            prefixSymbol: client.prefix || client.djsOptions?.prefix?.prefix || "-",
            slash,
            prefix,
          });
        }

        // 3C. Member Search
        if (method === "GET" && subPath === "/members/search") {
          const q = (urlObj.searchParams.get("q") || "").trim().toLowerCase();
          if (q.length < 2) return sendJson(res, 200, { success: true, members: [] });

          const members = guild.members.cache
            .filter(
              (m) =>
                !m.user.bot &&
                (m.user.username.toLowerCase().includes(q) ||
                  m.displayName.toLowerCase().includes(q) ||
                  m.user.id.includes(q)),
            )
            .first(20)
            .map((m) => ({
              id: m.user.id,
              username: m.user.username,
              displayName: m.displayName,
              avatar: m.user.displayAvatarURL({ size: 64, forceStatic: true }),
            }));

          return sendJson(res, 200, { success: true, members });
        }

        // 3D. Levels GET
        if (method === "GET" && subPath === "/levels") {
          const mongoConnected = isMongoConnected();
          const levelMod = getLevelMod();
          const usesDashboardMode = Boolean(client.levelDashboardGuilds?.has(guildId));

          let config = null;
          let leaderboard = [];

          if (mongoConnected && levelMod) {
            config = await levelMod.getGuildConfig(guildId).catch(() => null);
            const raw = await levelMod.Level.find({ guildId })
              .sort({ totalXP: -1 })
              .limit(100)
              .lean()
              .catch(() => []);

            const memberIds = raw.map((u) => u.userId);
            const fetched =
              memberIds.length > 0
                ? await guild.members.fetch({ user: memberIds }).catch(() => new Map())
                : new Map();

            leaderboard = raw.map((u, idx) => {
              const member = fetched.get(u.userId) || guild.members.cache.get(u.userId);
              const nextXP = levelMod.xpNeeded(u.level || 0, config || {});
              return {
                rank: idx + 1,
                userId: u.userId,
                username: member ? member.user.username : `User ${u.userId.slice(0, 6)}`,
                displayName: member ? member.displayName : `User ${u.userId.slice(0, 6)}`,
                avatar: member
                  ? member.user.displayAvatarURL({ size: 64, forceStatic: true })
                  : `https://cdn.discordapp.com/embed/avatars/${idx % 6}.png`,
                level: u.level || 0,
                totalXP: u.totalXP || 0,
                text: u.text || 0,
                voice: u.voice || 0,
                nextXP,
              };
            });
          }

          const roles = guild.roles.cache
            .filter((r) => r.id !== guild.id && !r.managed)
            .map((r) => ({ id: r.id, name: r.name, color: r.hexColor }))
            .sort((a, b) => a.name.localeCompare(b.name));

          const channels = guild.channels.cache
            .filter((c) => c.type === 0)
            .map((c) => ({ id: c.id, name: c.name }))
            .sort((a, b) => a.name.localeCompare(b.name));

          return sendJson(res, 200, {
            success: true,
            mongoConnected,
            databaseEnabled: mongoConnected && usesDashboardMode,
            canModify,
            config,
            leaderboard,
            roles,
            channels,
          });
        }

        // 3E. Levels Mutations
        if (method === "POST" && subPath === "/levels/user") {
          const levelMod = getLevelMod();
          if (!levelMod || !isMongoConnected()) {
            return sendJson(res, 503, { success: false, error: "MongoDB not connected" });
          }

          const { action, userId, value } = body;
          if (!isSnowflake(userId)) {
            return sendJson(res, 400, { success: false, error: "Invalid userId" });
          }

          const config = (await levelMod.getGuildConfig(guildId)) || {};

          if (action === "reset") {
            await levelMod.resetUser(userId, guildId);
            return sendJson(res, 200, { success: true });
          }

          const numVal = Number(value);
          if (!Number.isFinite(numVal) || numVal < 0 || numVal > 1_000_000_000) {
            return sendJson(res, 400, { success: false, error: "Invalid numeric value" });
          }

          if (action === "setLevel") {
            const lvl = Math.min(10000, Math.floor(numVal));
            const totalXP = lvl > 0 ? levelMod.xpNeeded(lvl - 1, config) : 0;
            await levelMod.Level.findOneAndUpdate(
              { userId, guildId },
              { $set: { userId, guildId, level: lvl, totalXP } },
              { upsert: true, new: true },
            );
            return sendJson(res, 200, { success: true });
          }

          if (action === "setXP") {
            const xp = Math.floor(numVal);
            const lvl = levelMod.calculateLevel(xp, config);
            await levelMod.Level.findOneAndUpdate(
              { userId, guildId },
              { $set: { userId, guildId, totalXP: xp, level: lvl } },
              { upsert: true, new: true },
            );
            return sendJson(res, 200, { success: true });
          }

          if (action === "addXP") {
            const addAmount = Math.floor(numVal);
            const existing = await levelMod.Level.findOne({ guildId, userId });
            const nextXP = (existing?.totalXP || 0) + addAmount;
            const nextLvl = levelMod.calculateLevel(nextXP, config);
            await levelMod.Level.findOneAndUpdate(
              { userId, guildId },
              { $set: { userId, guildId, totalXP: nextXP, level: nextLvl }, $inc: { text: addAmount } },
              { upsert: true, new: true },
            );
            return sendJson(res, 200, { success: true });
          }

          return sendJson(res, 400, { success: false, error: "Invalid action" });
        }

        if (method === "POST" && subPath === "/levels/config") {
          const levelMod = getLevelMod();
          if (!levelMod || !isMongoConnected()) {
            return sendJson(res, 503, { success: false, error: "MongoDB not connected" });
          }

          const updates = {};
          if (body.minXP !== undefined) {
            const v = Math.max(0, Math.min(10000, Math.floor(Number(body.minXP))));
            if (Number.isFinite(v)) updates.minXP = v;
          }
          if (body.maxXP !== undefined) {
            const v = Math.max(1, Math.min(10000, Math.floor(Number(body.maxXP))));
            if (Number.isFinite(v)) updates.maxXP = v;
          }
          if (body.xpMultiplier !== undefined) {
            const v = Math.max(0.1, Math.min(100, Number(body.xpMultiplier)));
            if (Number.isFinite(v)) updates.xpMultiplier = v;
          }
          if (body.maxLevel !== undefined) {
            updates.maxLevel =
              body.maxLevel === null || body.maxLevel === ""
                ? null
                : Math.max(1, Math.min(10000, Math.floor(Number(body.maxLevel))));
          }
          if (body.cooldown !== undefined) {
            const v = Math.max(0, Math.min(86400, Math.floor(Number(body.cooldown))));
            if (Number.isFinite(v)) updates.cooldown = v;
          }
          if (body.disabled !== undefined) {
            updates.disabled = Boolean(body.disabled);
          }
          if (body.leveling && typeof body.leveling === "object") {
            const curve = ALLOWED_LEVEL_CURVES.has(body.leveling.type)
              ? body.leveling.type
              : "line";
            updates.leveling = {
              type: curve,
              amount: Math.max(1, Math.min(1000000, Math.floor(Number(body.leveling.amount) || 100))),
              a: Math.max(0, Math.min(10000, Number(body.leveling.a) || 5)),
              b: Math.max(0, Math.min(10000, Number(body.leveling.b) || 50)),
              c: Math.max(1, Math.min(100000, Number(body.leveling.c) || 100)),
              customLevels: {},
            };
          }

          await levelMod.updateGuildConfig(guildId, updates);
          return sendJson(res, 200, { success: true });
        }

        if (method === "POST" && subPath === "/levels/role") {
          const levelMod = getLevelMod();
          if (!levelMod || !isMongoConnected()) {
            return sendJson(res, 503, { success: false, error: "MongoDB not connected" });
          }

          const lvlNum = Math.floor(Number(body.level));
          if (!Number.isInteger(lvlNum) || lvlNum < 1 || lvlNum > 10000) {
            return sendJson(res, 400, { success: false, error: "Invalid level number" });
          }
          if (body.roleId && !isSnowflake(body.roleId)) {
            return sendJson(res, 400, { success: false, error: "Invalid roleId" });
          }

          const cfg = (await levelMod.getGuildConfig(guildId)) || {};
          const roleReward = Object.assign(Object.create(null), cfg.roleReward || {});
          const key = String(lvlNum);
          if (body.roleId) roleReward[key] = body.roleId;
          else delete roleReward[key];

          await levelMod.updateGuildConfig(guildId, { roleReward: { ...roleReward } });
          return sendJson(res, 200, { success: true, roleReward: { ...roleReward } });
        }

        if (method === "POST" && subPath === "/levels/blacklist-channel") {
          const levelMod = getLevelMod();
          if (!levelMod || !isMongoConnected()) {
            return sendJson(res, 503, { success: false, error: "MongoDB not connected" });
          }
          const { channelId, action } = body;
          if (!isSnowflake(channelId) || (action !== "add" && action !== "remove")) {
            return sendJson(res, 400, { success: false, error: "Invalid channelId or action" });
          }
          const cfg = (await levelMod.getGuildConfig(guildId)) || {};
          let list = Array.isArray(cfg.blacklistedChannels) ? [...cfg.blacklistedChannels] : [];
          if (action === "add" && !list.includes(channelId)) list.push(channelId);
          if (action === "remove") list = list.filter((id) => id !== channelId);

          await levelMod.updateGuildConfig(guildId, { blacklistedChannels: list });
          return sendJson(res, 200, { success: true, blacklistedChannels: list });
        }

        if (method === "POST" && subPath === "/levels/reset-config") {
          const levelMod = getLevelMod();
          if (!levelMod || !isMongoConnected()) {
            return sendJson(res, 503, { success: false, error: "MongoDB not connected" });
          }
          await levelMod.deleteGuildConfig(guildId);
          return sendJson(res, 200, { success: true });
        }

        // 3F. Logs GET & Mutations
        if (method === "GET" && subPath === "/logs") {
          const logMod = getLogMod();
          const logData = logMod ? logMod.getLogConfigData(client) : { databaseEnabled: false, configs: [] };
          const databaseEnabled = Boolean(logData.databaseEnabled && isMongoConnected());

          let logConfig = null;
          let configSource = "none";

          if (databaseEnabled && logMod) {
            logConfig = await logMod.Log.findOne({ guildId }).lean().catch(() => null);
            if (logConfig) configSource = "database";
          } else {
            const codeCfg = (logData.configs || []).find((c) => c.guildId === guildId);
            if (codeCfg) {
              logConfig = codeCfg;
              configSource = "code";
            }
          }

          const channels = guild.channels.cache
            .filter((c) => c.type === 0)
            .map((c) => ({ id: c.id, name: c.name }))
            .sort((a, b) => a.name.localeCompare(b.name));

          return sendJson(res, 200, {
            success: true,
            databaseEnabled,
            configSource,
            logConfig,
            channels,
            eventTypes: LOG_EVENT_TYPES,
          });
        }

        if (method === "POST" && subPath.startsWith("/logs/")) {
          const logMod = getLogMod();
          const logData = logMod ? logMod.getLogConfigData(client) : null;
          if (!logMod || !logData?.databaseEnabled || !isMongoConnected()) {
            return sendJson(res, 400, {
              success: false,
              error: "Log database mode must be enabled to edit settings from the dashboard.",
            });
          }

          if (subPath === "/logs/channel") {
            const channelId = body.channelId;
            if (channelId && !isSnowflake(channelId)) {
              return sendJson(res, 400, { success: false, error: "Invalid channelId" });
            }
            await logMod.Log.findOneAndUpdate(
              { guildId },
              { $set: { guildId, channelId: channelId || "" } },
              { upsert: true, new: true },
            );
            logData.clearCache?.(guildId);
            return sendJson(res, 200, { success: true });
          }

          if (subPath === "/logs/toggle") {
            const { eventType, enable } = body;
            if (!ALLOWED_LOG_EVENTS.has(eventType)) {
              return sendJson(res, 400, { success: false, error: "Invalid eventType" });
            }
            const op = enable
              ? { $pull: { disable: eventType } }
              : { $addToSet: { disable: eventType } };
            await logMod.Log.findOneAndUpdate({ guildId }, op, { upsert: true });
            logData.clearCache?.(guildId);
            return sendJson(res, 200, { success: true });
          }

          if (subPath === "/logs/event") {
            const { eventType, channel, color } = body;
            if (!ALLOWED_LOG_EVENTS.has(eventType)) {
              return sendJson(res, 400, { success: false, error: "Invalid eventType" });
            }
            if (channel && !isSnowflake(channel)) {
              return sendJson(res, 400, { success: false, error: "Invalid channel" });
            }
            if (color && !HEX_COLOR_RE.test(color)) {
              return sendJson(res, 400, { success: false, error: "Invalid hex color" });
            }

            const setObj = {};
            const unsetObj = {};
            if (channel) setObj[`channels.${eventType}`] = channel;
            else unsetObj[`channels.${eventType}`] = "";

            if (color) setObj[`colors.${eventType}`] = color;
            else unsetObj[`colors.${eventType}`] = "";

            const updateDoc = {};
            if (Object.keys(setObj).length) updateDoc.$set = setObj;
            if (Object.keys(unsetObj).length) updateDoc.$unset = unsetObj;

            await logMod.Log.findOneAndUpdate({ guildId }, updateDoc, { upsert: true });
            logData.clearCache?.(guildId);
            return sendJson(res, 200, { success: true });
          }

          if (subPath === "/logs/reset") {
            await logMod.Log.findOneAndDelete({ guildId });
            logData.clearCache?.(guildId);
            return sendJson(res, 200, { success: true });
          }
        }

        // 3G. Giveaways GET & Mutations
        if (method === "GET" && subPath === "/giveaways") {
          const gwMod = getGiveawayMod();
          let giveaways = [];
          if (gwMod && isMongoConnected()) {
            giveaways = await gwMod.giveaway
              .find({ guildId })
              .sort({ endTime: -1 })
              .limit(100)
              .lean()
              .catch(() => []);
          }
          return sendJson(res, 200, {
            success: true,
            mongoConnected: isMongoConnected(),
            giveaways,
          });
        }

        const gwActionMatch = subPath.match(/^\/giveaways\/(pause|resume|end|reroll|delete)$/);
        if (method === "POST" && gwActionMatch) {
          const gwMod = getGiveawayMod();
          if (!gwMod || !isMongoConnected()) {
            return sendJson(res, 503, { success: false, error: "MongoDB not connected" });
          }
          const action = gwActionMatch[1];
          const { messageId } = body;
          if (!isSnowflake(messageId)) {
            return sendJson(res, 400, { success: false, error: "Invalid messageId" });
          }

          // Strict ownership check: giveaway MUST belong to this guildId!
          const g = await gwMod.giveaway.findOne({ messageId, guildId });
          if (!g) {
            return sendJson(res, 404, { success: false, error: "Giveaway not found in this server" });
          }

          let actionRes;
          if (action === "pause") actionRes = await gwMod.Gpause(client, messageId);
          else if (action === "resume") actionRes = await gwMod.Gresume(client, messageId);
          else if (action === "reroll") actionRes = await gwMod.Greroll(client, messageId);
          else if (action === "delete") actionRes = await gwMod.Gdelete(messageId);
          else if (action === "end") {
            if (!g.ended) {
              await gwMod.giveaway.findOneAndUpdate(
                { messageId, guildId },
                { $set: { paused: false, endTime: String(Date.now()) } },
              );
              if (typeof gwMod.runGiveawayCheckOnce === "function") {
                await gwMod.runGiveawayCheckOnce(client);
              }
            }
            actionRes = { success: true };
          }

          if (actionRes?.error) {
            return sendJson(res, 400, { success: false, error: actionRes.error });
          }
          return sendJson(res, 200, { success: true });
        }

        // 3H. Guild Blacklist
        if (subPath === "/blacklist") {
          const blMod = getBlacklistMod();
          if (!blMod || !isMongoConnected()) {
            return sendJson(res, 200, {
              success: true,
              mongoConnected: false,
              items: [],
            });
          }

          if (method === "GET") {
            const items = await blMod.Blacklist.find({ guild: guildId }).lean();
            return sendJson(res, 200, { success: true, mongoConnected: true, items });
          }

          const { type, id } = body;
          if (!ALLOWED_BL_TYPES.has(type) || !isSnowflake(id)) {
            return sendJson(res, 400, { success: false, error: "Invalid type or Discord ID" });
          }

          if (method === "POST") {
            const added = await blMod.addToBlacklist(guildId, type, id);
            return sendJson(res, 200, { success: true, added });
          }
          if (method === "DELETE") {
            const removed = await blMod.removeFromBlacklist(guildId, type, id);
            return sendJson(res, 200, { success: true, removed });
          }
        }

        return sendJson(res, 404, { success: false, error: "API route not found" });
      }

      return sendJson(res, 404, { success: false, error: "API route not found" });
    }

    // 4. SPA Shell fallback for all non-API GET routes
    if (method === "GET") {
      if (!htmlAsset) htmlAsset = loadAsset("index.html");
      res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-cache",
        "X-Content-Type-Options": "nosniff",
        "X-Frame-Options": "DENY",
        "Referrer-Policy": "same-origin",
      });
      return res.end(htmlAsset);
    }

    return sendJson(res, 405, { success: false, error: "Method not allowed" });
  }

  const server = http.createServer((req, res) => {
    handleRequest(req, res).catch((err) => {
      console.error("❌ [djs-builder Dashboard] Error:", err.message || err);
      if (!res.headersSent) {
        sendJson(res, 500, { success: false, error: "Internal server error" });
      }
    });
  });

  server.on("close", () => clearInterval(cleanupTimer));
  server.listen(port);

  return server;
}

module.exports = { dashboard };
