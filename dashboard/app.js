(() => {
  "use strict";

  const I18N = {
    ar: {
      adminDashboard: "لوحة تحكم الإداريين",
      loginSubtitle: "تحكم كامل وآمن في أنظمة البوت — محصورة بمديري السيرفرات ومالك البوت فقط.",
      loginWithDiscord: "تسجيل الدخول عبر Discord",
      badgeAdminOnly: "للإداريين فقط",
      badgeZeroDep: "خفيفة وسريعة",
      badgeSecure: "حماية CSRF و OAuth2",
      accessDeniedTitle: "غير مصرح لك بالدخول",
      accessDeniedDesc: "هذه اللوحة مخصصة لمديري السيرفرات التي يتواجد بها البوت أو لمالك البوت فقط.",
      logout: "تسجيل الخروج",
      selectServer: "اختر السيرفر",
      selectServerSub: "السيرفرات التي تملك فيها صلاحية الإدارة ويتواجد بها البوت.",
      searchServers: "ابحث عن سيرفر...",
      members: "عضو",
      owner: "مالك",
      admin: "إداري",
      botAdmin: "إدارة البوت",
      switchServer: "تبديل السيرفر",
      noServers: "لا توجد سيرفرات متاحة للإدارة حالياً.",
      navGeneral: "عام",
      navSystems: "الأنظمة",
      navOwner: "إدارة البوت",
      overview: "نظرة عامة",
      commands: "الأوامر",
      levels: "اللفلات",
      logs: "السجلات (Logs)",
      giveaways: "القيف أواي",
      blacklist: "البلاكليست",
      globalBlacklist: "البلاكليست العام",
      statMembers: "الأعضاء",
      statChannels: "القنوات",
      statRoles: "الرتب",
      statRanked: "المصنّفون (XP)",
      statGiveaways: "قيف أواي نشط",
      statBlacklisted: "محظورون بالبلاكليست",
      botStatus: "حالة البوت والاتصال",
      ping: "البينج",
      uptime: "وقت التشغيل",
      prefix: "البريفكس",
      mongoStatus: "قاعدة البيانات",
      connected: "متصل",
      disconnected: "غير متصل",
      slashCommands: "أوامر Slash",
      prefixCommands: "أوامر Prefix",
      all: "الكل",
      searchCommands: "ابحث في الأوامر...",
      noCommands: "لا توجد أوامر مسجلة.",
      leaderboard: "المتصدرون",
      levelSettings: "إعدادات اللفلات",
      searchMember: "ابحث عن عضو بالاسم أو الآيدي...",
      noResults: "لا توجد نتائج",
      rank: "الترتيب",
      member: "العضو",
      level: "المستوى",
      xp: "الخبرة (XP)",
      progress: "التقدم",
      actions: "إجراءات",
      edit: "تعديل",
      reset: "تصفير",
      save: "حفظ التغييرات",
      cancel: "إلغاء",
      confirm: "تأكيد",
      add: "إضافة",
      delete: "حذف",
      savedOk: "تم الحفظ بنجاح",
      actionOk: "تم تنفيذ الإجراء بنجاح",
      mongoWarning: "MongoDB غير متصل حالياً — الأنظمة التي تعتمد على قاعدة البيانات ستعمل فور الاتصال.",
      readOnlyWarn: "التعديل معطّل في إعدادات البوت (وضع العرض فقط).",
      logCodeWarn: "نظام اللوق يعمل حالياً بوضع الكود المباشر (Data) — للتعديل من اللوحة فعّل وضع database: true.",
      defaultLogChannel: "قناة اللوق الافتراضية",
      selectChannel: "— اختر قناة —",
      resetLogs: "إعادة ضبط اللوق",
      customize: "تخصيص",
      customColor: "لون مخصص",
      customChannel: "قناة مخصصة",
      active: "نشط",
      paused: "موقوف",
      ended: "منتهي",
      winners: "الفائزون",
      participants: "المشاركون",
      pause: "إيقاف",
      resume: "استئناف",
      endNow: "إنهاء الآن",
      reroll: "إعادة سحب",
      noGiveaways: "لا توجد مسابقات قيف أواي في هذا السيرفر.",
      addBlacklist: "إضافة إلى البلاكليست",
      typeUser: "مستخدم (User)",
      typeRole: "رتبة (Role)",
      typeChannel: "قناة (Channel)",
      discordIdPlaceholder: "أدخل Discord ID (17-22 رقم)",
      noBlacklist: "القائمة فارغة حالياً.",
      minXP: "أقل XP",
      maxXP: "أعلى XP",
      xpMultiplier: "مضاعف XP",
      cooldownSec: "الكولداون (ثواني)",
      maxLevel: "أقصى مستوى (اختياري)",
      levelCurve: "معادلة المستويات",
      levelAmount: "قيمة XP للمستوى",
      disableLevels: "تعطيل نظام اللفلات في السيرفر",
      roleRewards: "رتب المكافآت التلقائية",
      selectRole: "— اختر رتبة —",
      blacklistedChannels: "القنوات المستثناة من XP",
      editMemberTitle: "تعديل مستوى العضو",
      setLevel: "تعيين المستوى",
      setXP: "تعيين XP",
      addXP: "إضافة XP",
      valueLabel: "القيمة",
      authErrMsg: "فشل تسجيل الدخول عبر Discord. حاول مجدداً.",
      noLeaderboard: "لا يوجد أعضاء مصنّفون في هذا السيرفر بعد.",
      confirmResetUser: "هل تريد تصفير خبرة ومستوى هذا العضو؟",
      confirmDeleteGw: "هل تريد حذف بيانات هذا القيف أواي نهائياً؟",
      confirmResetLogs: "هل تريد إعادة ضبط جميع إعدادات اللوق؟",
      eventsCount: "الأحداث",
      guildsCount: "السيرفرات",
    },
    en: {
      adminDashboard: "Admin Control Panel",
      loginSubtitle: "Lightweight & secure bot management — strictly restricted to server admins and the bot owner.",
      loginWithDiscord: "Sign in with Discord",
      badgeAdminOnly: "Admin Only",
      badgeZeroDep: "Ultra-Lightweight",
      badgeSecure: "CSRF & OAuth2 Protected",
      accessDeniedTitle: "Access Restricted",
      accessDeniedDesc: "This dashboard is restricted to administrators of servers the bot is in, or the bot owner.",
      logout: "Sign Out",
      selectServer: "Select a Server",
      selectServerSub: "Servers where you have Manage Server / Administrator permissions.",
      searchServers: "Search servers...",
      members: "members",
      owner: "Owner",
      admin: "Admin",
      botAdmin: "Bot Admin",
      switchServer: "Switch Server",
      noServers: "No manageable servers found.",
      navGeneral: "General",
      navSystems: "Systems",
      navOwner: "Bot Owner",
      overview: "Overview",
      commands: "Commands",
      levels: "Levels",
      logs: "Logs",
      giveaways: "Giveaways",
      blacklist: "Blacklist",
      globalBlacklist: "Global Blacklist",
      statMembers: "Members",
      statChannels: "Channels",
      statRoles: "Roles",
      statRanked: "Ranked Users",
      statGiveaways: "Active Giveaways",
      statBlacklisted: "Blacklisted",
      botStatus: "Bot & Runtime Health",
      ping: "Latency",
      uptime: "Uptime",
      prefix: "Prefix",
      mongoStatus: "Database",
      connected: "Connected",
      disconnected: "Disconnected",
      slashCommands: "Slash Commands",
      prefixCommands: "Prefix Commands",
      all: "All",
      searchCommands: "Search commands...",
      noCommands: "No registered commands.",
      leaderboard: "Leaderboard",
      levelSettings: "Level Settings",
      searchMember: "Search member by name or ID...",
      noResults: "No matching members",
      rank: "Rank",
      member: "Member",
      level: "Level",
      xp: "XP",
      progress: "Progress",
      actions: "Actions",
      edit: "Edit",
      reset: "Reset",
      save: "Save Changes",
      cancel: "Cancel",
      confirm: "Confirm",
      add: "Add",
      delete: "Delete",
      savedOk: "Changes saved",
      actionOk: "Action completed",
      mongoWarning: "MongoDB is currently disconnected — database features will activate once connected.",
      readOnlyWarn: "Editing is disabled in the bot configuration (read-only mode).",
      logCodeWarn: "Logging is configured in Code Mode (Data) — switch to database: true to edit from the dashboard.",
      defaultLogChannel: "Default Log Channel",
      selectChannel: "— Select Channel —",
      resetLogs: "Reset Logs",
      customize: "Customize",
      customColor: "Custom Color",
      customChannel: "Custom Channel",
      active: "Active",
      paused: "Paused",
      ended: "Ended",
      winners: "Winners",
      participants: "Entries",
      pause: "Pause",
      resume: "Resume",
      endNow: "End Now",
      reroll: "Reroll",
      noGiveaways: "No giveaways found in this server.",
      addBlacklist: "Add to Blacklist",
      typeUser: "User",
      typeRole: "Role",
      typeChannel: "Channel",
      discordIdPlaceholder: "Enter Discord ID (17-22 digits)",
      noBlacklist: "Blacklist is currently empty.",
      minXP: "Min XP",
      maxXP: "Max XP",
      xpMultiplier: "XP Multiplier",
      cooldownSec: "Cooldown (sec)",
      maxLevel: "Max Level (optional)",
      levelCurve: "Level Curve",
      levelAmount: "XP Base Amount",
      disableLevels: "Disable leveling in this server",
      roleRewards: "Automatic Role Rewards",
      selectRole: "— Select Role —",
      blacklistedChannels: "XP Ignored Channels",
      editMemberTitle: "Edit Member Progress",
      setLevel: "Set Level",
      setXP: "Set XP",
      addXP: "Add XP",
      valueLabel: "Value",
      authErrMsg: "Discord authentication failed. Please try again.",
      noLeaderboard: "No ranked members in this server yet.",
      confirmResetUser: "Reset this member's level and XP?",
      confirmDeleteGw: "Permanently delete this giveaway record?",
      confirmResetLogs: "Reset all log settings for this server?",
      eventsCount: "Events",
      guildsCount: "Servers",
    },
  };

  const ICONS = {
    discord: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>`,
    overview: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></svg>`,
    commands: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
    levels: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-4"/></svg>`,
    logs: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
    giveaways: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>`,
    blacklist: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
    globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    logout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
    switch: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>`,
  };

  const state = {
    lang: localStorage.getItem("djs_dash_lang") || "ar",
    auth: null,
    activeGuildId: null,
    activeTab: "overview",
    levelSubTab: "leaderboard",
    cmdFilter: "all",
    cmdSearch: "",
    gwFilter: "all",
    guildSearch: "",
    drawerOpen: false,
    cache: {},
  };

  const t = (key) => (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function applyLangDir() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  }

  function toggleLang() {
    state.lang = state.lang === "ar" ? "en" : "ar";
    localStorage.setItem("djs_dash_lang", state.lang);
    applyLangDir();
    render();
  }

  function toast(msg, type = "success") {
    const stack = document.getElementById("toast-root");
    const el = document.createElement("div");
    el.className = `toast toast-${type}`;
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(() => el.remove(), 3400);
  }

  async function api(url, method = "GET", body = null) {
    const headers = {};
    if (method !== "GET") {
      headers["Content-Type"] = "application/json";
      if (state.auth?.csrfToken) headers["X-CSRF-Token"] = state.auth.csrfToken;
    }
    const res = await fetch(url, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
      credentials: "same-origin",
    });
    const data = await res.json().catch(() => ({ success: false, error: "Invalid server response" }));
    if (!res.ok || data.success === false) {
      throw new Error(data.error || `HTTP ${res.status}`);
    }
    return data;
  }

  function formatUptime(ms) {
    const sec = Math.floor((ms || 0) / 1000);
    const d = Math.floor(sec / 86400);
    const h = Math.floor((sec % 86400) / 3600);
    const m = Math.floor((sec % 3600) / 60);
    if (d > 0) return `${d}d ${h}h ${m}m`;
    if (h > 0) return `${h}h ${m}m`;
    return `${m}m ${sec % 60}s`;
  }

  function guildAvatarHtml(guild, cls = "guild-icon") {
    if (guild.icon) {
      return `<img class="${cls}" src="${esc(guild.icon)}" alt="${esc(guild.name)}" />`;
    }
    const initials = (guild.name || "S")
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase();
    return `<div class="${cls}">${esc(initials)}</div>`;
  }

  function langButtonHtml() {
    return `<button class="btn btn-ghost btn-sm" data-action="toggle-lang">${ICONS.globe}<span>${state.lang === "ar" ? "EN" : "العربية"}</span></button>`;
  }

  // Modal helpers
  function closeModal() {
    document.getElementById("modal-root").innerHTML = "";
  }

  function openModal(title, bodyHtml, onConfirm, confirmText = t("save"), confirmClass = "btn-primary") {
    const root = document.getElementById("modal-root");
    root.innerHTML = `
      <div class="modal-backdrop" data-action="close-modal-bg">
        <div class="modal-box" role="dialog" aria-modal="true">
          <div class="modal-head">
            <h3>${esc(title)}</h3>
            <button class="btn btn-ghost btn-icon" data-action="close-modal">✕</button>
          </div>
          <div class="modal-body">${bodyHtml}</div>
          <div class="modal-actions">
            <button class="btn btn-ghost" data-action="close-modal">${esc(t("cancel"))}</button>
            <button class="btn ${confirmClass}" id="modal-confirm-btn">${esc(confirmText)}</button>
          </div>
        </div>
      </div>
    `;
    root.querySelector("#modal-confirm-btn").addEventListener("click", async () => {
      const btn = root.querySelector("#modal-confirm-btn");
      btn.disabled = true;
      try {
        await onConfirm(root);
        closeModal();
      } catch (err) {
        toast(err.message, "error");
        btn.disabled = false;
      }
    });
  }

  // Data loading
  async function loadTabData(guildId, tab, force = false) {
    const key = tab === "global-blacklist" ? "global-blacklist" : `${guildId}:${tab}`;
    if (!force && state.cache[key]) return state.cache[key];

    let url;
    if (tab === "global-blacklist") url = "/api/global/blacklist";
    else url = `/api/guilds/${guildId}/${tab}`;

    const data = await api(url);
    state.cache[key] = data;
    return data;
  }

  async function selectGuild(guildId) {
    state.activeGuildId = guildId;
    state.activeTab = "overview";
    state.drawerOpen = false;
    render();
    try {
      await loadTabData(guildId, "overview", true);
      render();
    } catch (err) {
      toast(err.message, "error");
    }
  }

  async function selectTab(tab) {
    state.activeTab = tab;
    state.drawerOpen = false;
    render();
    try {
      await loadTabData(state.activeGuildId, tab, true);
      render();
    } catch (err) {
      toast(err.message, "error");
    }
  }

  // ==================== VIEWS ====================

  function renderLogin() {
    const params = new URLSearchParams(window.location.search);
    const hasErr = params.has("authError");
    const botName = state.auth?.botName || "DJS-Builder";
    const botAvatar = state.auth?.botAvatar;

    return `
      <div class="login-lang-corner">${langButtonHtml()}</div>
      <div class="center-screen">
        <div class="auth-card">
          ${
            botAvatar
              ? `<img class="auth-avatar" src="${esc(botAvatar)}" alt="${esc(botName)}" />`
              : `<div class="auth-avatar">${esc(botName[0] || "D")}</div>`
          }
          <h1>${esc(botName)}</h1>
          <p>${esc(t("loginSubtitle"))}</p>
          <div class="auth-features">
            <span class="badge badge-accent">${esc(t("badgeAdminOnly"))}</span>
            <span class="badge badge-success">${esc(t("badgeZeroDep"))}</span>
            <span class="badge">${esc(t("badgeSecure"))}</span>
          </div>
          ${hasErr ? `<div class="auth-error">${esc(t("authErrMsg"))}</div>` : ""}
          <a class="btn btn-discord" style="width:100%" href="/auth/discord">
            ${ICONS.discord}
            <span>${esc(t("loginWithDiscord"))}</span>
          </a>
        </div>
      </div>
    `;
  }

  function renderAccessDenied() {
    return `
      <div class="login-lang-corner">${langButtonHtml()}</div>
      <div class="center-screen">
        <div class="auth-card">
          <div class="auth-avatar" style="background:rgba(239,68,68,0.18);border-color:rgba(239,68,68,0.4);color:#fca5a5;">${ICONS.shield}</div>
          <h1>${esc(t("accessDeniedTitle"))}</h1>
          <p>${esc(t("accessDeniedDesc"))}</p>
          <button class="btn btn-danger" style="width:100%" data-action="logout">
            ${ICONS.logout}
            <span>${esc(t("logout"))}</span>
          </button>
        </div>
      </div>
    `;
  }

  function renderGuildPicker() {
    const { user, bot, guilds, isBotAdmin } = state.auth;
    const q = state.guildSearch.trim().toLowerCase();
    const filtered = (guilds || []).filter((g) => g.name.toLowerCase().includes(q) || g.id.includes(q));

    return `
      <div class="picker-shell">
        <header class="picker-header">
          <div class="brand-row">
            ${bot?.botAvatar ? `<img class="brand-avatar" src="${esc(bot.botAvatar)}" alt="" />` : ""}
            <div>
              <div class="brand-title">${esc(bot?.botName || "DJS-Builder")}</div>
              <div class="brand-sub">${esc(t("adminDashboard"))}</div>
            </div>
          </div>
          <div class="header-actions">
            ${langButtonHtml()}
            <div class="user-chip">
              <img src="${esc(user.avatar)}" alt="" />
              <span>${esc(user.globalName || user.username)}</span>
              ${isBotAdmin ? `<span class="badge badge-accent">${esc(t("botAdmin"))}</span>` : ""}
            </div>
            <button class="btn btn-danger btn-sm" data-action="logout">${ICONS.logout}<span>${esc(t("logout"))}</span></button>
          </div>
        </header>

        ${
          bot
            ? `<div class="stats-grid" style="margin-bottom:26px;">
                <div class="stat-card"><div class="stat-label">${esc(t("guildsCount"))}</div><div class="stat-value">${bot.guilds}</div></div>
                <div class="stat-card"><div class="stat-label">${esc(t("statMembers"))}</div><div class="stat-value">${bot.users.toLocaleString()}</div></div>
                <div class="stat-card"><div class="stat-label">${esc(t("slashCommands"))}</div><div class="stat-value">${bot.slashCommands}</div></div>
                <div class="stat-card"><div class="stat-label">${esc(t("ping"))}</div><div class="stat-value">${bot.ping} ms</div></div>
              </div>`
            : ""
        }

        <div class="picker-hero">
          <div>
            <h2>${esc(t("selectServer"))}</h2>
            <p>${esc(t("selectServerSub"))}</p>
          </div>
          <input class="input" id="guild-search-input" style="max-width:280px" placeholder="${esc(t("searchServers"))}" value="${esc(state.guildSearch)}" />
        </div>

        ${
          filtered.length === 0
            ? `<div class="card empty-state">${esc(t("noServers"))}</div>`
            : `<div class="guild-grid">
                ${filtered
                  .map(
                    (g) => `
                  <button class="guild-card" data-action="select-guild" data-id="${esc(g.id)}">
                    ${guildAvatarHtml(g)}
                    <div class="guild-meta">
                      <div class="guild-name">${esc(g.name)}</div>
                      <div class="guild-sub">
                        <span>${g.memberCount.toLocaleString()} ${esc(t("members"))}</span>
                        <span class="badge ${g.isOwner ? "badge-accent" : "badge-success"}">${esc(g.isOwner ? t("owner") : t("admin"))}</span>
                      </div>
                    </div>
                  </button>`,
                  )
                  .join("")}
              </div>`
        }
      </div>
    `;
  }

  function renderOverviewTab(data) {
    if (!data) return `<div class="card empty-state"><div class="spinner" style="margin:0 auto;"></div></div>`;
    const { guild, bot, mongoConnected } = data;
    return `
      ${!mongoConnected ? `<div class="banner banner-warn">⚠️ ${esc(t("mongoWarning"))}</div>` : ""}
      <div class="stats-grid">
        <div class="stat-card"><div class="stat-label">${esc(t("statMembers"))}</div><div class="stat-value">${guild.members.toLocaleString()}</div></div>
        <div class="stat-card"><div class="stat-label">${esc(t("statChannels"))}</div><div class="stat-value">${guild.channels}</div></div>
        <div class="stat-card"><div class="stat-label">${esc(t("statRoles"))}</div><div class="stat-value">${guild.roles}</div></div>
        <div class="stat-card"><div class="stat-label">${esc(t("statRanked"))}</div><div class="stat-value">${guild.levelUsers}</div></div>
        <div class="stat-card"><div class="stat-label">${esc(t("statGiveaways"))}</div><div class="stat-value">${guild.activeGiveaways}</div></div>
        <div class="stat-card"><div class="stat-label">${esc(t("statBlacklisted"))}</div><div class="stat-value">${guild.blacklisted}</div></div>
      </div>

      <div class="card">
        <div class="card-head">
          <div>
            <h3 class="card-title">${esc(t("botStatus"))}</h3>
            <p class="card-sub">${esc(bot.botName)} — ID: ${esc(bot.botId)}</p>
          </div>
          <span class="badge ${mongoConnected ? "badge-success" : "badge-danger"}">
            <span class="dot"></span>${esc(t("mongoStatus"))}: ${esc(mongoConnected ? t("connected") : t("disconnected"))}
          </span>
        </div>
        <div class="stats-grid">
          <div class="mini-card"><div class="stat-label">${esc(t("ping"))}</div><div style="font-size:20px;font-weight:800;">${bot.ping} ms</div></div>
          <div class="mini-card"><div class="stat-label">${esc(t("uptime"))}</div><div style="font-size:20px;font-weight:800;">${esc(formatUptime(bot.uptime))}</div></div>
          <div class="mini-card"><div class="stat-label">${esc(t("prefix"))}</div><div style="font-size:20px;font-weight:800;"><code>${esc(bot.prefix)}</code></div></div>
          <div class="mini-card"><div class="stat-label">${esc(t("eventsCount"))}</div><div style="font-size:20px;font-weight:800;">${bot.events}</div></div>
        </div>
      </div>
    `;
  }

  function renderCommandsTab(data) {
    if (!data) return `<div class="card empty-state"><div class="spinner" style="margin:0 auto;"></div></div>`;
    const allCmds = [
      ...(data.slash || []).map((c) => ({ ...c, kind: "slash" })),
      ...(data.prefix || []).map((c) => ({ ...c, kind: "prefix" })),
    ];
    const q = state.cmdSearch.trim().toLowerCase();
    const list = allCmds.filter((c) => {
      if (state.cmdFilter !== "all" && c.kind !== state.cmdFilter) return false;
      if (q && !c.name.toLowerCase().includes(q) && !(c.description || "").toLowerCase().includes(q)) return false;
      return true;
    });

    return `
      <div class="card">
        <div class="card-head">
          <div class="pill-tabs">
            <button class="pill-tab ${state.cmdFilter === "all" ? "active" : ""}" data-action="cmd-filter" data-val="all">${esc(t("all"))} (${allCmds.length})</button>
            <button class="pill-tab ${state.cmdFilter === "slash" ? "active" : ""}" data-action="cmd-filter" data-val="slash">Slash (${(data.slash || []).length})</button>
            <button class="pill-tab ${state.cmdFilter === "prefix" ? "active" : ""}" data-action="cmd-filter" data-val="prefix">Prefix (${(data.prefix || []).length})</button>
          </div>
          <input class="input" id="cmd-search-input" style="max-width:280px" placeholder="${esc(t("searchCommands"))}" value="${esc(state.cmdSearch)}" />
        </div>

        ${
          list.length === 0
            ? `<div class="empty-state">${esc(t("noCommands"))}</div>`
            : `<div class="cards-grid">
                ${list
                  .map(
                    (c) => `
                  <div class="mini-card">
                    <div class="mini-card-head">
                      <span class="mini-card-title">${c.kind === "slash" ? "/" : esc(data.prefixSymbol)}${esc(c.name)}</span>
                      <span class="badge ${c.kind === "slash" ? "badge-accent" : "badge-success"}">${c.kind === "slash" ? "Slash" : "Prefix"}</span>
                    </div>
                    ${c.description ? `<div class="mini-card-desc">${esc(c.description)}</div>` : ""}
                    <div class="inline-row" style="gap:6px;">
                      ${c.cooldown ? `<span class="badge">⏱ ${c.cooldown}s</span>` : ""}
                      ${c.ownerOnly ? `<span class="badge badge-warning">Owner</span>` : ""}
                      ${c.devOnly ? `<span class="badge badge-warning">Dev</span>` : ""}
                      ${c.blacklist ? `<span class="badge badge-danger">BL Check</span>` : ""}
                      ${(c.aliases || []).length ? `<span class="badge">${esc(c.aliases.join(", "))}</span>` : ""}
                    </div>
                  </div>`,
                  )
                  .join("")}
              </div>`
        }
      </div>
    `;
  }

  function renderLevelsTab(data) {
    if (!data) return `<div class="card empty-state"><div class="spinner" style="margin:0 auto;"></div></div>`;
    const cfg = data.config || {};
    const leveling = cfg.leveling || { type: "line", amount: 100 };
    const disabled = !data.canModify || !data.mongoConnected;

    const lbHtml = `
      <div class="card">
        <div class="card-head">
          <div>
            <h3 class="card-title">${esc(t("leaderboard"))}</h3>
            <p class="card-sub">${(data.leaderboard || []).length} ${esc(t("members"))}</p>
          </div>
          <div class="search-box">
            <input class="input" id="member-search-input" placeholder="${esc(t("searchMember"))}" ${disabled ? "disabled" : ""} />
            <div class="search-results" id="member-search-results"></div>
          </div>
        </div>

        ${
          !data.leaderboard || data.leaderboard.length === 0
            ? `<div class="empty-state">${esc(t("noLeaderboard"))}</div>`
            : `<div class="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>${esc(t("rank"))}</th>
                      <th>${esc(t("member"))}</th>
                      <th>${esc(t("level"))}</th>
                      <th>${esc(t("xp"))}</th>
                      <th>${esc(t("progress"))}</th>
                      <th>${esc(t("actions"))}</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${data.leaderboard
                      .map((u) => {
                        const pct = Math.min(100, Math.round((u.totalXP / Math.max(1, u.nextXP)) * 100));
                        const medal = u.rank === 1 ? "🥇" : u.rank === 2 ? "🥈" : u.rank === 3 ? "🥉" : `#${u.rank}`;
                        return `
                          <tr>
                            <td><strong>${medal}</strong></td>
                            <td>
                              <div class="member-cell">
                                <img src="${esc(u.avatar)}" alt="" />
                                <div>
                                  <div style="font-weight:700;">${esc(u.displayName)}</div>
                                  <div style="font-size:12px;color:var(--text-muted);">@${esc(u.username)}</div>
                                </div>
                              </div>
                            </td>
                            <td><span class="badge badge-accent">Lv. ${u.level}</span></td>
                            <td>${u.totalXP.toLocaleString()} / ${u.nextXP.toLocaleString()}</td>
                            <td>
                              <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
                            </td>
                            <td>
                              <div class="inline-row" style="gap:6px;">
                                <button class="btn btn-ghost btn-sm" data-action="edit-member" data-id="${esc(u.userId)}" data-name="${esc(u.displayName)}" data-level="${u.level}" data-xp="${u.totalXP}" ${disabled ? "disabled" : ""}>${esc(t("edit"))}</button>
                                <button class="btn btn-danger btn-sm" data-action="reset-member" data-id="${esc(u.userId)}" ${disabled ? "disabled" : ""}>${esc(t("reset"))}</button>
                              </div>
                            </td>
                          </tr>`;
                      })
                      .join("")}
                  </tbody>
                </table>
              </div>`
        }
      </div>
    `;

    const roleEntries = Object.entries(cfg.roleReward || {}).sort((a, b) => Number(a[0]) - Number(b[0]));
    const blChannels = Array.isArray(cfg.blacklistedChannels) ? cfg.blacklistedChannels : [];

    const settingsHtml = `
      <div class="card">
        <div class="card-head">
          <h3 class="card-title">${esc(t("levelSettings"))}</h3>
          <label class="inline-row" style="cursor:pointer;">
            <span style="font-size:13px;color:var(--text-dim);">${esc(t("disableLevels"))}</span>
            <span class="switch">
              <input type="checkbox" id="lvl-disabled" ${cfg.disabled ? "checked" : ""} ${disabled ? "disabled" : ""} />
              <span class="slider"></span>
            </span>
          </label>
        </div>

        <div class="form-grid">
          <div class="field"><label>${esc(t("minXP"))}</label><input class="input" type="number" id="lvl-minXP" value="${cfg.minXP ?? 5}" ${disabled ? "disabled" : ""} /></div>
          <div class="field"><label>${esc(t("maxXP"))}</label><input class="input" type="number" id="lvl-maxXP" value="${cfg.maxXP ?? 12}" ${disabled ? "disabled" : ""} /></div>
          <div class="field"><label>${esc(t("xpMultiplier"))}</label><input class="input" type="number" step="0.1" id="lvl-mult" value="${cfg.xpMultiplier ?? 1}" ${disabled ? "disabled" : ""} /></div>
          <div class="field"><label>${esc(t("cooldownSec"))}</label><input class="input" type="number" id="lvl-cooldown" value="${cfg.cooldown ?? 4}" ${disabled ? "disabled" : ""} /></div>
          <div class="field"><label>${esc(t("maxLevel"))}</label><input class="input" type="number" id="lvl-maxLevel" value="${cfg.maxLevel ?? ""}" ${disabled ? "disabled" : ""} /></div>
          <div class="field">
            <label>${esc(t("levelCurve"))}</label>
            <select class="select" id="lvl-curve" ${disabled ? "disabled" : ""}>
              <option value="line" ${leveling.type === "line" ? "selected" : ""}>Linear (line)</option>
              <option value="balanced" ${leveling.type === "balanced" ? "selected" : ""}>Balanced (quadratic)</option>
              <option value="exponential" ${leveling.type === "exponential" ? "selected" : ""}>Exponential</option>
              <option value="custom" ${leveling.type === "custom" ? "selected" : ""}>Custom</option>
            </select>
          </div>
          <div class="field"><label>${esc(t("levelAmount"))}</label><input class="input" type="number" id="lvl-amount" value="${leveling.amount ?? 100}" ${disabled ? "disabled" : ""} /></div>
        </div>

        <div class="inline-row" style="margin-top:16px;justify-content:flex-end;">
          <button class="btn btn-primary" data-action="save-level-config" ${disabled ? "disabled" : ""}>${esc(t("save"))}</button>
        </div>
      </div>

      <div class="cards-grid">
        <div class="card">
          <h3 class="card-title" style="margin-bottom:12px;">${esc(t("roleRewards"))}</h3>
          <div class="inline-row">
            <input class="input" type="number" min="1" id="reward-lvl-input" style="max-width:110px" placeholder="Lv." ${disabled ? "disabled" : ""} />
            <select class="select" id="reward-role-select" ${disabled ? "disabled" : ""}>
              <option value="">${esc(t("selectRole"))}</option>
              ${(data.roles || []).map((r) => `<option value="${esc(r.id)}">@${esc(r.name)}</option>`).join("")}
            </select>
            <button class="btn btn-primary btn-sm" data-action="add-role-reward" ${disabled ? "disabled" : ""}>${esc(t("add"))}</button>
          </div>
          <div class="chip-list">
            ${roleEntries
              .map(([lvl, rId]) => {
                const roleObj = (data.roles || []).find((r) => r.id === rId);
                return `<span class="chip">Lv.${esc(lvl)} → @${esc(roleObj ? roleObj.name : rId)} <button class="chip-del" data-action="del-role-reward" data-level="${esc(lvl)}" ${disabled ? "disabled" : ""}>✕</button></span>`;
              })
              .join("")}
          </div>
        </div>

        <div class="card">
          <h3 class="card-title" style="margin-bottom:12px;">${esc(t("blacklistedChannels"))}</h3>
          <div class="inline-row">
            <select class="select" id="lvl-bl-channel-select" ${disabled ? "disabled" : ""}>
              <option value="">${esc(t("selectChannel"))}</option>
              ${(data.channels || []).map((c) => `<option value="${esc(c.id)}">#${esc(c.name)}</option>`).join("")}
            </select>
            <button class="btn btn-primary btn-sm" data-action="add-lvl-bl-channel" ${disabled ? "disabled" : ""}>${esc(t("add"))}</button>
          </div>
          <div class="chip-list">
            ${blChannels
              .map((cId) => {
                const ch = (data.channels || []).find((c) => c.id === cId);
                return `<span class="chip">#${esc(ch ? ch.name : cId)} <button class="chip-del" data-action="del-lvl-bl-channel" data-id="${esc(cId)}" ${disabled ? "disabled" : ""}>✕</button></span>`;
              })
              .join("")}
          </div>
        </div>
      </div>
    `;

    return `
      ${!data.mongoConnected ? `<div class="banner banner-warn">⚠️ ${esc(t("mongoWarning"))}</div>` : ""}
      ${!data.canModify ? `<div class="banner banner-info">ℹ️ ${esc(t("readOnlyWarn"))}</div>` : ""}
      <div class="pill-tabs">
        <button class="pill-tab ${state.levelSubTab === "leaderboard" ? "active" : ""}" data-action="level-subtab" data-val="leaderboard">${esc(t("leaderboard"))}</button>
        <button class="pill-tab ${state.levelSubTab === "settings" ? "active" : ""}" data-action="level-subtab" data-val="settings">${esc(t("levelSettings"))}</button>
      </div>
      ${state.levelSubTab === "leaderboard" ? lbHtml : settingsHtml}
    `;
  }

  function renderLogsTab(data) {
    if (!data) return `<div class="card empty-state"><div class="spinner" style="margin:0 auto;"></div></div>`;
    const cfg = data.logConfig || {};
    const canEdit = Boolean(data.databaseEnabled && state.auth?.canModify);
    const disabledSet = new Set(cfg.disable || []);

    return `
      ${!data.databaseEnabled ? `<div class="banner banner-info">ℹ️ ${esc(t("logCodeWarn"))}</div>` : ""}
      <div class="card">
        <div class="card-head">
          <div>
            <h3 class="card-title">${esc(t("defaultLogChannel"))}</h3>
            <p class="card-sub">Mode: ${esc(data.configSource)}</p>
          </div>
          ${canEdit ? `<button class="btn btn-danger btn-sm" data-action="reset-logs">${esc(t("resetLogs"))}</button>` : ""}
        </div>
        <div class="inline-row">
          <select class="select" id="log-default-channel" ${!canEdit ? "disabled" : ""}>
            <option value="">${esc(t("selectChannel"))}</option>
            ${(data.channels || [])
              .map((c) => `<option value="${esc(c.id)}" ${cfg.channelId === c.id ? "selected" : ""}>#${esc(c.name)}</option>`)
              .join("")}
          </select>
          <button class="btn btn-primary" data-action="save-log-channel" ${!canEdit ? "disabled" : ""}>${esc(t("save"))}</button>
        </div>
      </div>

      <div class="cards-grid">
        ${(data.eventTypes || [])
          .map((ev) => {
            const isOn = !disabledSet.has(ev.value);
            const customCh = cfg.channels?.[ev.value] || "";
            const customCol = cfg.colors?.[ev.value] || "";
            const chObj = (data.channels || []).find((c) => c.id === customCh);
            return `
              <div class="mini-card">
                <div class="mini-card-head">
                  <div class="mini-card-title">${esc(state.lang === "ar" ? ev.ar : ev.en)}</div>
                  <label class="switch">
                    <input type="checkbox" data-action="toggle-log-event" data-event="${esc(ev.value)}" ${isOn ? "checked" : ""} ${!canEdit ? "disabled" : ""} />
                    <span class="slider"></span>
                  </label>
                </div>
                <div class="inline-row" style="justify-content:space-between;">
                  <div class="inline-row" style="gap:6px;">
                    <span class="badge">${esc(ev.value)}</span>
                    ${chObj ? `<span class="badge badge-accent">#${esc(chObj.name)}</span>` : ""}
                    ${customCol ? `<span class="badge" style="border-color:${esc(customCol)};color:${esc(customCol)}">${esc(customCol)}</span>` : ""}
                  </div>
                  ${canEdit ? `<button class="btn btn-ghost btn-sm" data-action="customize-log-event" data-event="${esc(ev.value)}" data-ch="${esc(customCh)}" data-col="${esc(customCol)}">${esc(t("customize"))}</button>` : ""}
                </div>
              </div>`;
          })
          .join("")}
      </div>
    `;
  }

  function renderGiveawaysTab(data) {
    if (!data) return `<div class="card empty-state"><div class="spinner" style="margin:0 auto;"></div></div>`;
    const list = (data.giveaways || []).filter((g) => {
      if (state.gwFilter === "active") return !g.ended && !g.paused;
      if (state.gwFilter === "paused") return !g.ended && g.paused;
      if (state.gwFilter === "ended") return g.ended;
      return true;
    });
    const canEdit = Boolean(data.mongoConnected && state.auth?.canModify);

    return `
      ${!data.mongoConnected ? `<div class="banner banner-warn">⚠️ ${esc(t("mongoWarning"))}</div>` : ""}
      <div class="card">
        <div class="card-head">
          <div class="pill-tabs">
            <button class="pill-tab ${state.gwFilter === "all" ? "active" : ""}" data-action="gw-filter" data-val="all">${esc(t("all"))}</button>
            <button class="pill-tab ${state.gwFilter === "active" ? "active" : ""}" data-action="gw-filter" data-val="active">${esc(t("active"))}</button>
            <button class="pill-tab ${state.gwFilter === "paused" ? "active" : ""}" data-action="gw-filter" data-val="paused">${esc(t("paused"))}</button>
            <button class="pill-tab ${state.gwFilter === "ended" ? "active" : ""}" data-action="gw-filter" data-val="ended">${esc(t("ended"))}</button>
          </div>
        </div>

        ${
          list.length === 0
            ? `<div class="empty-state">${esc(t("noGiveaways"))}</div>`
            : `<div class="cards-grid">
                ${list
                  .map((g) => {
                    const statusBadge = g.ended
                      ? `<span class="badge">${esc(t("ended"))}</span>`
                      : g.paused
                        ? `<span class="badge badge-warning">${esc(t("paused"))}</span>`
                        : `<span class="badge badge-success"><span class="dot"></span>${esc(t("active"))}</span>`;
                    const endDate = g.endTime ? new Date(Number(g.endTime)).toLocaleString(state.lang === "ar" ? "ar" : "en") : "-";
                    return `
                      <div class="mini-card">
                        <div class="mini-card-head">
                          <div class="mini-card-title">🎁 ${esc(g.prize || "Giveaway")}</div>
                          ${statusBadge}
                        </div>
                        <div class="mini-card-desc">
                          ${esc(t("winners"))}: <strong>${g.winnerCount || 1}</strong> ·
                          ${esc(t("participants"))}: <strong>${(g.users || []).length}</strong><br/>
                          ID: <code>${esc(g.messageId)}</code><br/>
                          ⏱ ${esc(endDate)}
                        </div>
                        <div class="inline-row" style="gap:6px;margin-top:4px;">
                          ${!g.ended && !g.paused ? `<button class="btn btn-ghost btn-sm" data-action="gw-act" data-op="pause" data-id="${esc(g.messageId)}" ${!canEdit ? "disabled" : ""}>${esc(t("pause"))}</button>` : ""}
                          ${!g.ended && g.paused ? `<button class="btn btn-success btn-sm" data-action="gw-act" data-op="resume" data-id="${esc(g.messageId)}" ${!canEdit ? "disabled" : ""}>${esc(t("resume"))}</button>` : ""}
                          ${!g.ended ? `<button class="btn btn-primary btn-sm" data-action="gw-act" data-op="end" data-id="${esc(g.messageId)}" ${!canEdit ? "disabled" : ""}>${esc(t("endNow"))}</button>` : ""}
                          ${g.ended ? `<button class="btn btn-ghost btn-sm" data-action="gw-act" data-op="reroll" data-id="${esc(g.messageId)}" ${!canEdit ? "disabled" : ""}>${esc(t("reroll"))}</button>` : ""}
                          <button class="btn btn-danger btn-sm" data-action="gw-act" data-op="delete" data-id="${esc(g.messageId)}" ${!canEdit ? "disabled" : ""}>${esc(t("delete"))}</button>
                        </div>
                      </div>`;
                  })
                  .join("")}
              </div>`
        }
      </div>
    `;
  }

  function renderBlacklistTab(data, isGlobal = false) {
    if (!data) return `<div class="card empty-state"><div class="spinner" style="margin:0 auto;"></div></div>`;
    const canEdit = Boolean(state.auth?.canModify && state.auth?.mongoConnected);
    const items = data.items || [];

    return `
      ${!state.auth?.mongoConnected ? `<div class="banner banner-warn">⚠️ ${esc(t("mongoWarning"))}</div>` : ""}
      <div class="card">
        <div class="card-head">
          <div>
            <h3 class="card-title">${esc(isGlobal ? t("globalBlacklist") : t("blacklist"))}</h3>
            <p class="card-sub">${esc(t("addBlacklist"))}</p>
          </div>
          ${isGlobal ? `<span class="badge badge-accent">${esc(t("botAdmin"))}</span>` : ""}
        </div>

        <div class="inline-row" style="margin-bottom:18px;">
          <select class="select" id="bl-type-select" style="max-width:190px" ${!canEdit ? "disabled" : ""}>
            <option value="user">${esc(t("typeUser"))}</option>
            <option value="role">${esc(t("typeRole"))}</option>
            <option value="channel">${esc(t("typeChannel"))}</option>
          </select>
          <input class="input" id="bl-id-input" placeholder="${esc(t("discordIdPlaceholder"))}" ${!canEdit ? "disabled" : ""} />
          <button class="btn btn-primary" data-action="${isGlobal ? "add-global-bl" : "add-guild-bl"}" ${!canEdit ? "disabled" : ""}>${esc(t("add"))}</button>
        </div>

        ${
          items.length === 0
            ? `<div class="empty-state">${esc(t("noBlacklist"))}</div>`
            : `<div class="chip-list">
                ${items
                  .map(
                    (it) => `
                  <span class="chip">
                    <span class="badge badge-danger">${esc(it.type)}</span>
                    <code>${esc(it.id)}</code>
                    <button class="chip-del" data-action="${isGlobal ? "del-global-bl" : "del-guild-bl"}" data-type="${esc(it.type)}" data-id="${esc(it.id)}" ${!canEdit ? "disabled" : ""}>✕</button>
                  </span>`,
                  )
                  .join("")}
              </div>`
        }
      </div>
    `;
  }

  function renderWorkspace() {
    const { user, bot, guilds, isBotAdmin } = state.auth;
    const guild = (guilds || []).find((g) => g.id === state.activeGuildId);
    if (!guild) {
      state.activeGuildId = null;
      return renderGuildPicker();
    }

    const tabKey =
      state.activeTab === "global-blacklist"
        ? "global-blacklist"
        : `${state.activeGuildId}:${state.activeTab}`;
    const tabData = state.cache[tabKey] || null;

    let bodyHtml = "";
    if (state.activeTab === "overview") bodyHtml = renderOverviewTab(tabData);
    else if (state.activeTab === "commands") bodyHtml = renderCommandsTab(tabData);
    else if (state.activeTab === "levels") bodyHtml = renderLevelsTab(tabData);
    else if (state.activeTab === "logs") bodyHtml = renderLogsTab(tabData);
    else if (state.activeTab === "giveaways") bodyHtml = renderGiveawaysTab(tabData);
    else if (state.activeTab === "blacklist") bodyHtml = renderBlacklistTab(tabData, false);
    else if (state.activeTab === "global-blacklist") bodyHtml = renderBlacklistTab(tabData, true);

    const tabTitles = {
      overview: t("overview"),
      commands: t("commands"),
      levels: t("levels"),
      logs: t("logs"),
      giveaways: t("giveaways"),
      blacklist: t("blacklist"),
      "global-blacklist": t("globalBlacklist"),
    };

    const navBtn = (id, icon, label) =>
      `<button class="nav-item ${state.activeTab === id ? "active" : ""}" data-action="select-tab" data-tab="${id}">${icon}<span>${esc(label)}</span></button>`;

    return `
      <div class="drawer-backdrop ${state.drawerOpen ? "open" : ""}" data-action="close-drawer"></div>
      <div class="workspace">
        <aside class="sidebar ${state.drawerOpen ? "open" : ""}">
          <div class="sidebar-brand">
            ${bot?.botAvatar ? `<img class="brand-avatar" style="width:36px;height:36px;" src="${esc(bot.botAvatar)}" alt="" />` : ""}
            <div style="min-width:0;">
              <div class="brand-title" style="font-size:15px;">${esc(bot?.botName || "DJS-Builder")}</div>
              <div class="brand-sub">v0.8.0 · Zero-Dep</div>
            </div>
          </div>

          <button class="sidebar-guild-box" data-action="go-picker" title="${esc(t("switchServer"))}">
            ${guildAvatarHtml(guild)}
            <div class="guild-meta">
              <div class="guild-name" style="font-size:13.5px;">${esc(guild.name)}</div>
              <div class="guild-sub" style="font-size:11.5px;">${esc(t("switchServer"))}</div>
            </div>
            ${ICONS.switch}
          </button>

          <nav class="sidebar-nav">
            <div class="nav-section-label">${esc(t("navGeneral"))}</div>
            ${navBtn("overview", ICONS.overview, t("overview"))}
            ${navBtn("commands", ICONS.commands, t("commands"))}

            <div class="nav-section-label">${esc(t("navSystems"))}</div>
            ${navBtn("levels", ICONS.levels, t("levels"))}
            ${navBtn("logs", ICONS.logs, t("logs"))}
            ${navBtn("giveaways", ICONS.giveaways, t("giveaways"))}
            ${navBtn("blacklist", ICONS.blacklist, t("blacklist"))}

            ${
              isBotAdmin
                ? `<div class="nav-section-label">${esc(t("navOwner"))}</div>
                   ${navBtn("global-blacklist", ICONS.shield, t("globalBlacklist"))}`
                : ""
            }
          </nav>

          <div class="sidebar-footer">
            <div class="user-chip" style="width:100%;justify-content:flex-start;">
              <img src="${esc(user.avatar)}" alt="" />
              <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(user.globalName || user.username)}</span>
            </div>
            <button class="btn btn-danger btn-sm" style="width:100%;" data-action="logout">${ICONS.logout}<span>${esc(t("logout"))}</span></button>
          </div>
        </aside>

        <div class="main-area">
          <header class="topbar">
            <div class="topbar-left">
              <button class="btn btn-ghost btn-icon mobile-menu-btn" data-action="open-drawer">${ICONS.menu}</button>
              <div class="page-heading">${esc(tabTitles[state.activeTab] || "")}</div>
            </div>
            <div class="header-actions">
              ${bot ? `<span class="badge badge-success"><span class="dot"></span>${bot.ping} ms</span>` : ""}
              ${langButtonHtml()}
            </div>
          </header>

          <main class="content-wrap">${bodyHtml}</main>
        </div>
      </div>
    `;
  }

  function render() {
    const root = document.getElementById("app");
    if (!state.auth) {
      root.innerHTML = `<div class="boot-loader"><div class="spinner"></div></div>`;
      return;
    }

    if (!state.auth.authenticated) {
      root.innerHTML = renderLogin();
    } else if (!state.auth.authorized) {
      root.innerHTML = renderAccessDenied();
    } else if (!state.activeGuildId) {
      root.innerHTML = renderGuildPicker();
    } else {
      root.innerHTML = renderWorkspace();
    }

    bindDynamicInputs();
  }

  let memberSearchTimer = null;

  function bindDynamicInputs() {
    const gSearch = document.getElementById("guild-search-input");
    if (gSearch) {
      gSearch.addEventListener("input", (e) => {
        state.guildSearch = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const next = document.getElementById("guild-search-input");
        if (next) {
          next.focus();
          next.setSelectionRange(pos, pos);
        }
      });
    }

    const cSearch = document.getElementById("cmd-search-input");
    if (cSearch) {
      cSearch.addEventListener("input", (e) => {
        state.cmdSearch = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const next = document.getElementById("cmd-search-input");
        if (next) {
          next.focus();
          next.setSelectionRange(pos, pos);
        }
      });
    }

    const mSearch = document.getElementById("member-search-input");
    const mBox = document.getElementById("member-search-results");
    if (mSearch && mBox) {
      mSearch.addEventListener("input", () => {
        clearTimeout(memberSearchTimer);
        const q = mSearch.value.trim();
        if (q.length < 2) {
          mBox.classList.remove("open");
          mBox.innerHTML = "";
          return;
        }
        memberSearchTimer = setTimeout(async () => {
          try {
            const data = await api(
              `/api/guilds/${state.activeGuildId}/members/search?q=${encodeURIComponent(q)}`,
            );
            mBox.innerHTML = "";
            if (!data.members || data.members.length === 0) {
              const empty = document.createElement("div");
              empty.style.padding = "12px";
              empty.style.color = "var(--text-muted)";
              empty.style.textAlign = "center";
              empty.textContent = t("noResults");
              mBox.appendChild(empty);
            } else {
              for (const m of data.members) {
                const btn = document.createElement("button");
                btn.className = "search-item";
                const img = document.createElement("img");
                img.src = m.avatar;
                img.alt = "";
                const info = document.createElement("div");
                const nameEl = document.createElement("div");
                nameEl.style.fontWeight = "700";
                nameEl.textContent = m.displayName || m.username;
                const tagEl = document.createElement("div");
                tagEl.style.fontSize = "12px";
                tagEl.style.color = "var(--text-muted)";
                tagEl.textContent = `@${m.username}`;
                info.appendChild(nameEl);
                info.appendChild(tagEl);
                btn.appendChild(img);
                btn.appendChild(info);
                btn.addEventListener("click", () => {
                  mBox.classList.remove("open");
                  openEditMemberModal(m.id, m.displayName || m.username, 0, 0);
                });
                mBox.appendChild(btn);
              }
            }
            mBox.classList.add("open");
          } catch {
            mBox.classList.remove("open");
          }
        }, 280);
      });
    }
  }

  function openEditMemberModal(userId, displayName, curLevel, curXP) {
    openModal(
      `${t("editMemberTitle")}: ${displayName}`,
      `
        <div class="field" style="margin-bottom:12px;">
          <label>${esc(t("actions"))}</label>
          <select class="select" id="modal-member-op">
            <option value="setLevel">${esc(t("setLevel"))}</option>
            <option value="setXP">${esc(t("setXP"))}</option>
            <option value="addXP">${esc(t("addXP"))}</option>
          </select>
        </div>
        <div class="field">
          <label>${esc(t("valueLabel"))}</label>
          <input class="input" type="number" min="0" id="modal-member-val" value="${Number(curLevel) || 0}" />
        </div>
      `,
      async (root) => {
        const action = root.querySelector("#modal-member-op").value;
        const value = Number(root.querySelector("#modal-member-val").value);
        await api(`/api/guilds/${state.activeGuildId}/levels/user`, "POST", {
          action,
          userId,
          value,
        });
        toast(t("savedOk"));
        await loadTabData(state.activeGuildId, "levels", true);
        render();
      },
    );
  }

  // Global Event Delegation (Zero inline onclick!)
  document.addEventListener("click", async (e) => {
    const el = e.target.closest("[data-action]");
    if (!el) return;
    const action = el.dataset.action;

    try {
      if (action === "toggle-lang") return toggleLang();
      if (action === "close-modal") return closeModal();
      if (action === "close-modal-bg" && e.target === el) return closeModal();
      if (action === "open-drawer") {
        state.drawerOpen = true;
        return render();
      }
      if (action === "close-drawer") {
        state.drawerOpen = false;
        return render();
      }
      if (action === "logout") {
        await api("/api/logout", "POST").catch(() => {});
        window.location.href = "/";
        return;
      }
      if (action === "go-picker") {
        state.activeGuildId = null;
        state.drawerOpen = false;
        return render();
      }
      if (action === "select-guild") return await selectGuild(el.dataset.id);
      if (action === "select-tab") return await selectTab(el.dataset.tab);
      if (action === "cmd-filter") {
        state.cmdFilter = el.dataset.val;
        return render();
      }
      if (action === "gw-filter") {
        state.gwFilter = el.dataset.val;
        return render();
      }
      if (action === "level-subtab") {
        state.levelSubTab = el.dataset.val;
        return render();
      }

      // Level actions
      if (action === "edit-member") {
        return openEditMemberModal(el.dataset.id, el.dataset.name, el.dataset.level, el.dataset.xp);
      }
      if (action === "reset-member") {
        const userId = el.dataset.id;
        return openModal(
          t("reset"),
          `<p style="margin:0;color:var(--text-dim);">${esc(t("confirmResetUser"))}</p>`,
          async () => {
            await api(`/api/guilds/${state.activeGuildId}/levels/user`, "POST", {
              action: "reset",
              userId,
            });
            toast(t("actionOk"));
            await loadTabData(state.activeGuildId, "levels", true);
            render();
          },
          t("confirm"),
          "btn-danger",
        );
      }
      if (action === "save-level-config") {
        const payload = {
          disabled: document.getElementById("lvl-disabled").checked,
          minXP: Number(document.getElementById("lvl-minXP").value),
          maxXP: Number(document.getElementById("lvl-maxXP").value),
          xpMultiplier: Number(document.getElementById("lvl-mult").value),
          cooldown: Number(document.getElementById("lvl-cooldown").value),
          maxLevel: document.getElementById("lvl-maxLevel").value || null,
          leveling: {
            type: document.getElementById("lvl-curve").value,
            amount: Number(document.getElementById("lvl-amount").value),
          },
        };
        await api(`/api/guilds/${state.activeGuildId}/levels/config`, "POST", payload);
        toast(t("savedOk"));
        await loadTabData(state.activeGuildId, "levels", true);
        return render();
      }
      if (action === "add-role-reward") {
        const level = Number(document.getElementById("reward-lvl-input").value);
        const roleId = document.getElementById("reward-role-select").value;
        if (!level || !roleId) return;
        await api(`/api/guilds/${state.activeGuildId}/levels/role`, "POST", { level, roleId });
        toast(t("savedOk"));
        await loadTabData(state.activeGuildId, "levels", true);
        return render();
      }
      if (action === "del-role-reward") {
        await api(`/api/guilds/${state.activeGuildId}/levels/role`, "POST", {
          level: Number(el.dataset.level),
          roleId: "",
        });
        toast(t("actionOk"));
        await loadTabData(state.activeGuildId, "levels", true);
        return render();
      }
      if (action === "add-lvl-bl-channel") {
        const channelId = document.getElementById("lvl-bl-channel-select").value;
        if (!channelId) return;
        await api(`/api/guilds/${state.activeGuildId}/levels/blacklist-channel`, "POST", {
          channelId,
          action: "add",
        });
        toast(t("savedOk"));
        await loadTabData(state.activeGuildId, "levels", true);
        return render();
      }
      if (action === "del-lvl-bl-channel") {
        await api(`/api/guilds/${state.activeGuildId}/levels/blacklist-channel`, "POST", {
          channelId: el.dataset.id,
          action: "remove",
        });
        toast(t("actionOk"));
        await loadTabData(state.activeGuildId, "levels", true);
        return render();
      }

      // Logs actions
      if (action === "save-log-channel") {
        const channelId = document.getElementById("log-default-channel").value;
        await api(`/api/guilds/${state.activeGuildId}/logs/channel`, "POST", { channelId });
        toast(t("savedOk"));
        await loadTabData(state.activeGuildId, "logs", true);
        return render();
      }
      if (action === "reset-logs") {
        return openModal(
          t("resetLogs"),
          `<p style="margin:0;color:var(--text-dim);">${esc(t("confirmResetLogs"))}</p>`,
          async () => {
            await api(`/api/guilds/${state.activeGuildId}/logs/reset`, "POST", {});
            toast(t("actionOk"));
            await loadTabData(state.activeGuildId, "logs", true);
            render();
          },
          t("confirm"),
          "btn-danger",
        );
      }
      if (action === "customize-log-event") {
        const ev = el.dataset.event;
        const logData = state.cache[`${state.activeGuildId}:logs`] || {};
        const chOpts = (logData.channels || [])
          .map(
            (c) =>
              `<option value="${esc(c.id)}" ${el.dataset.ch === c.id ? "selected" : ""}>#${esc(c.name)}</option>`,
          )
          .join("");
        return openModal(
          `${t("customize")}: ${ev}`,
          `
            <div class="field" style="margin-bottom:12px;">
              <label>${esc(t("customChannel"))}</label>
              <select class="select" id="modal-log-ch">
                <option value="">${esc(t("selectChannel"))}</option>
                ${chOpts}
              </select>
            </div>
            <div class="field">
              <label>${esc(t("customColor"))}</label>
              <input class="input" type="text" id="modal-log-col" placeholder="#6366f1" value="${esc(el.dataset.col || "")}" />
            </div>
          `,
          async (root) => {
            const channel = root.querySelector("#modal-log-ch").value;
            const color = root.querySelector("#modal-log-col").value.trim();
            await api(`/api/guilds/${state.activeGuildId}/logs/event`, "POST", {
              eventType: ev,
              channel,
              color,
            });
            toast(t("savedOk"));
            await loadTabData(state.activeGuildId, "logs", true);
            render();
          },
        );
      }

      // Giveaways actions
      if (action === "gw-act") {
        const op = el.dataset.op;
        const messageId = el.dataset.id;
        const exec = async () => {
          await api(`/api/guilds/${state.activeGuildId}/giveaways/${op}`, "POST", { messageId });
          toast(t("actionOk"));
          await loadTabData(state.activeGuildId, "giveaways", true);
          render();
        };
        if (op === "delete") {
          return openModal(
            t("delete"),
            `<p style="margin:0;color:var(--text-dim);">${esc(t("confirmDeleteGw"))}</p>`,
            exec,
            t("delete"),
            "btn-danger",
          );
        }
        return await exec();
      }

      // Blacklist actions
      if (action === "add-guild-bl" || action === "add-global-bl") {
        const isGlobal = action === "add-global-bl";
        const type = document.getElementById("bl-type-select").value;
        const id = document.getElementById("bl-id-input").value.trim();
        const url = isGlobal ? "/api/global/blacklist" : `/api/guilds/${state.activeGuildId}/blacklist`;
        await api(url, "POST", { type, id });
        toast(t("savedOk"));
        await loadTabData(state.activeGuildId, isGlobal ? "global-blacklist" : "blacklist", true);
        return render();
      }
      if (action === "del-guild-bl" || action === "del-global-bl") {
        const isGlobal = action === "del-global-bl";
        const url = isGlobal ? "/api/global/blacklist" : `/api/guilds/${state.activeGuildId}/blacklist`;
        await api(url, "DELETE", { type: el.dataset.type, id: el.dataset.id });
        toast(t("actionOk"));
        await loadTabData(state.activeGuildId, isGlobal ? "global-blacklist" : "blacklist", true);
        return render();
      }
    } catch (err) {
      toast(err.message, "error");
    }
  });

  // Checkbox toggle delegation for Logs
  document.addEventListener("change", async (e) => {
    const el = e.target.closest("[data-action='toggle-log-event']");
    if (!el) return;
    try {
      await api(`/api/guilds/${state.activeGuildId}/logs/toggle`, "POST", {
        eventType: el.dataset.event,
        enable: el.checked,
      });
      toast(t("savedOk"));
      await loadTabData(state.activeGuildId, "logs", true);
    } catch (err) {
      el.checked = !el.checked;
      toast(err.message, "error");
    }
  });

  // Bootstrap
  async function init() {
    applyLangDir();
    try {
      const me = await fetch("/api/auth/me", { credentials: "same-origin" }).then((r) => r.json());
      state.auth = me;
      if (!localStorage.getItem("djs_dash_lang") && me.defaultLang) {
        state.lang = me.defaultLang;
        applyLangDir();
      }
      if (me.authenticated && me.authorized && me.guilds?.length === 1) {
        await selectGuild(me.guilds[0].id);
        return;
      }
      render();
    } catch {
      state.auth = { authenticated: false, botName: "DJS-Builder" };
      render();
    }
  }

  init();
})();
