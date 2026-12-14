(() => {
  "use strict";

  const I18N = {
    ar: {
      brandSub: "لوحة تحكم DJS-Builder",
      heroBadge: "إصدار v0.8.0 · خفيف وآمن بدون تبعيات",
      heroTitlePre: "تحكم كامل في بوتك بـ",
      heroTitleHi: "DJS-Builder",
      heroDesc: "لوحة تحكم عصرية وسريعة لإدارة المستويات، المسابقات، السجلات، والأوامر — مصممة خصيصاً للإداريين ومالك البوت بأعلى معايير الأمان.",
      goDashboard: "لوحة التحكم",
      loginBtn: "تسجيل الدخول",
      loginWithDiscord: "تسجيل الدخول عبر Discord",
      backHome: "العودة للرئيسية",
      onlineNow: "متصل الآن",
      servers: "السيرفرات",
      server: "سيرفر",
      users: "مستخدم",
      commandsLabel: "أمر",
      eventsLabel: "حدث",
      uptimeLabel: "تشغيل",
      featuresBadge: "المميزات",
      featuresTitle: "كل ما تحتاجه في حزمة واحدة",
      featuresDesc: "أدوات متكاملة لبناء وإدارة بوت Discord احترافي بأقل حجم وأعلى سرعة وأمان.",
      f1Title: "نظام المستويات",
      f1Desc: "نظام XP متكامل مع لوحة متصدرين، بحث آمن في الأعضاء، ورتب مكافآت تلقائية.",
      f2Title: "نظام المسابقات",
      f2Desc: "إدارة مسابقات القيف أواي بسهولة مع الإيقاف والاستئناف والإنهاء وإعادة السحب.",
      f3Title: "أمان للإداريين فقط",
      f3Desc: "حماية صارمة بصلاحيات BigInt و CSRF و OAuth2 تمنع أي مستخدم غير مصرح له.",
      f4Title: "نظام السجلات (Logs)",
      f4Desc: "تتبع أكثر من 20 حدثاً في السيرفر مع تخصيص القناة واللون لكل حدث.",
      f5Title: "إدارة الأوامر",
      f5Desc: "استعراض وبحث فوري لجميع أوامر Slash و Prefix مع الصلاحيات والكولداون.",
      f6Title: "أداء فائق بدون تبعيات",
      f6Desc: "سيرفر HTTP نقي بدون Express أو EJS أو Passport — سريع وخفيف جداً.",
      ctaTitle: "جاهز لإدارة بوتك؟",
      ctaDesc: "حزمة DJS-Builder تمنحك لوحة تحكم احترافية تعمل بسطر واحد فقط.",
      npmInfo: "معلومات الحزمة",
      joinDiscord: "انضم للسيرفر",
      footerText: "DJS-Builder Dashboard — مبني بـ ❤️ لمجتمع Discord",
      loginTitle: "تسجيل الدخول للإداريين",
      loginDesc: "سجّل الدخول بحساب Discord للوصول إلى السيرفرات التي تملك فيها صلاحية الإدارة فقط.",
      badgeAdminOnly: "للإداريين فقط",
      badgeZeroDep: "Zero-Dependency",
      badgeSecure: "حماية CSRF و OAuth2",
      authErrMsg: "فشل تسجيل الدخول عبر Discord، يرجى المحاولة مجدداً.",
      accessDeniedTitle: "غير مصرح لك بالدخول",
      accessDeniedDesc: "هذه اللوحة مخصصة لمديري السيرفرات التي يتواجد بها البوت أو لمالك البوت فقط.",
      logout: "تسجيل الخروج",
      botManagement: "إدارة البوت",
      welcomeBack: "مرحباً،",
      pickServerSub: "اختر سيرفراً من القائمة لبدء الإدارة",
      searchServers: "ابحث عن سيرفر...",
      connected: "متصل",
      disconnected: "غير متصل",
      members: "عضو",
      noServers: "لا توجد سيرفرات متاحة للإدارة حالياً.",
      addBot: "أضف البوت لسيرفرك",
      botInfo: "معلومات البوت",
      prefixLabel: "البادئة",
      slashLabel: "سلاش",
      prefixCmdLabel: "بريفكس",
      botCommands: "أوامر البوت",
      globalBlacklist: "القائمة السوداء العامة",
      guildBlacklist: "القائمة السوداء",
      usersTab: "المستخدمون",
      rolesTab: "الأدوار",
      channelsTab: "القنوات",
      navGeneral: "عام",
      navSystems: "الأنظمة",
      navBack: "التنقل",
      overview: "نظرة عامة",
      commands: "الأوامر",
      levels: "المستويات",
      logs: "السجلات",
      giveaways: "المسابقات",
      backToServers: "العودة للسيرفرات",
      quickAccess: "الوصول السريع",
      qlLevelsDesc: "إدارة المتصدرين، تعديل الـ XP، وإعداد رتب المكافآت.",
      qlGiveawaysDesc: "متابعة المسابقات النشطة والمنتهية وإعادة السحب.",
      qlLogsDesc: "التحكم في قنوات وألوان السجلات والأحداث.",
      qlCmdsDesc: "استعراض وبحث جميع أوامر Slash و Prefix.",
      statMembers: "الأعضاء",
      statChannels: "القنوات",
      statRoles: "الأدوار",
      statRanked: "المصنّفون",
      statGiveaways: "مسابقات نشطة",
      statBlacklisted: "محظورون",
      mongoStatus: "قاعدة البيانات",
      all: "الكل",
      searchCommands: "ابحث في الأوامر...",
      noCommands: "لا توجد أوامر مسجلة.",
      leaderboard: "المتصدرون",
      levelSettings: "إعدادات المستويات",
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
      mongoWarning: "MongoDB غير متصل حالياً — الأنظمة المرتبطة بقاعدة البيانات ستعمل فور الاتصال.",
      readOnlyWarn: "التعديل معطّل في إعدادات البوت (وضع القراءة فقط).",
      logCodeWarn: "نظام السجلات يعمل بوضع الكود (Data) — للتعديل من اللوحة فعّل database: true.",
      defaultLogChannel: "قناة السجلات الافتراضية",
      selectChannel: "— اختر قناة —",
      resetLogs: "إعادة ضبط السجلات",
      customize: "تخصيص",
      customColor: "لون مخصص (Hex)",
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
      noGiveaways: "لا توجد مسابقات في هذا السيرفر.",
      addBlacklist: "إضافة للقائمة السوداء",
      chooseType: "اختر النوع",
      discordIdPlaceholder: "أدخل Discord ID (17-22 رقم)",
      noBlacklist: "لا توجد عناصر في القائمة",
      minXP: "أقل XP",
      maxXP: "أعلى XP",
      xpMultiplier: "مضاعف XP",
      cooldownSec: "الكولداون (ثواني)",
      maxLevel: "أقصى مستوى (اختياري)",
      levelCurve: "معادلة المستويات",
      levelAmount: "قيمة XP للمستوى",
      disableLevels: "تعطيل نظام المستويات",
      roleRewards: "رتب المكافآت التلقائية",
      selectRole: "— اختر رتبة —",
      blacklistedChannels: "القنوات المستثناة من XP",
      editMemberTitle: "تعديل مستوى العضو",
      setLevel: "تعيين المستوى",
      setXP: "تعيين XP",
      addXP: "إضافة XP",
      valueLabel: "القيمة",
      noLeaderboard: "لا يوجد أعضاء مصنّفون بعد.",
      confirmResetUser: "هل تريد تصفير خبرة ومستوى هذا العضو؟",
      confirmDeleteGw: "هل تريد حذف بيانات هذه المسابقة نهائياً؟",
      confirmResetLogs: "هل تريد إعادة ضبط جميع إعدادات السجلات؟",
    },
    en: {
      brandSub: "DJS-Builder Control Panel",
      heroBadge: "v0.8.0 · Ultra-Light Zero-Dep & Secure",
      heroTitlePre: "Full control of your bot with ",
      heroTitleHi: "DJS-Builder",
      heroDesc: "A sleek, blazing-fast admin panel to manage levels, giveaways, logs, and commands — built strictly for server admins and the bot owner.",
      goDashboard: "Open Dashboard",
      loginBtn: "Sign In",
      loginWithDiscord: "Sign in with Discord",
      backHome: "Back to Home",
      onlineNow: "Online Now",
      servers: "Servers",
      server: "Servers",
      users: "Users",
      commandsLabel: "Commands",
      eventsLabel: "Events",
      uptimeLabel: "Uptime",
      featuresBadge: "Features",
      featuresTitle: "Everything You Need in One Package",
      featuresDesc: "Complete tools to build and manage a professional Discord bot with minimal footprint.",
      f1Title: "Leveling System",
      f1Desc: "Full XP system with live leaderboards, safe member search, and automatic role rewards.",
      f2Title: "Giveaway System",
      f2Desc: "Manage active and ended giveaways with pause, resume, instant end, and fair rerolls.",
      f3Title: "Admin-Only Security",
      f3Desc: "Strict BigInt permission checks, CSRF tokens, and state-verified OAuth2 protection.",
      f4Title: "Logging System",
      f4Desc: "Track 20+ server events with custom channels and custom embed colors per event.",
      f5Title: "Command Explorer",
      f5Desc: "Browse and search all Slash & Prefix commands with cooldowns and permission flags.",
      f6Title: "Zero-Dep Speed",
      f6Desc: "Pure Node.js HTTP server — zero Express, Passport, or EJS overhead.",
      ctaTitle: "Ready to Power Your Bot?",
      ctaDesc: "DJS-Builder gives you a full-featured dashboard in a single line of config.",
      npmInfo: "NPM Package",
      joinDiscord: "Join Discord",
      footerText: "DJS-Builder Dashboard — Built with ❤️ for the Discord Community",
      loginTitle: "Admin Sign In",
      loginDesc: "Sign in with Discord to access servers where you have Manage Server or Administrator permissions.",
      badgeAdminOnly: "Admin Only",
      badgeZeroDep: "Zero-Dependency",
      badgeSecure: "CSRF & OAuth2",
      authErrMsg: "Discord authentication failed. Please try again.",
      accessDeniedTitle: "Access Restricted",
      accessDeniedDesc: "This dashboard is restricted to server administrators or the bot owner.",
      logout: "Sign Out",
      botManagement: "Bot Management",
      welcomeBack: "Welcome,",
      pickServerSub: "Choose a server from the list to start managing",
      searchServers: "Search servers...",
      connected: "Online",
      disconnected: "Offline",
      members: "members",
      noServers: "No manageable servers found.",
      addBot: "Add Bot to Server",
      botInfo: "Bot Information",
      prefixLabel: "Prefix",
      slashLabel: "Slash",
      prefixCmdLabel: "Prefix",
      botCommands: "Bot Commands",
      globalBlacklist: "Global Blacklist",
      guildBlacklist: "Server Blacklist",
      usersTab: "Users",
      rolesTab: "Roles",
      channelsTab: "Channels",
      navGeneral: "General",
      navSystems: "Systems",
      navBack: "Navigation",
      overview: "Overview",
      commands: "Commands",
      levels: "Levels",
      logs: "Logs",
      giveaways: "Giveaways",
      backToServers: "Back to Servers",
      quickAccess: "Quick Access",
      qlLevelsDesc: "Manage leaderboards, edit member XP, and configure role rewards.",
      qlGiveawaysDesc: "Track active/ended giveaways, pause, end, or reroll winners.",
      qlLogsDesc: "Configure log channels, event toggles, and custom embed colors.",
      qlCmdsDesc: "Browse and search all registered Slash & Prefix commands.",
      statMembers: "Members",
      statChannels: "Channels",
      statRoles: "Roles",
      statRanked: "Ranked Users",
      statGiveaways: "Active Giveaways",
      statBlacklisted: "Blacklisted",
      mongoStatus: "Database",
      all: "All",
      searchCommands: "Search commands...",
      noCommands: "No commands registered.",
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
      savedOk: "Changes saved successfully",
      actionOk: "Action completed successfully",
      mongoWarning: "MongoDB is currently disconnected — database features will activate once connected.",
      readOnlyWarn: "Editing is disabled in bot configuration (read-only mode).",
      logCodeWarn: "Logs are running in Code Mode (Data) — enable database: true to edit from the dashboard.",
      defaultLogChannel: "Default Log Channel",
      selectChannel: "— Select Channel —",
      resetLogs: "Reset Logs",
      customize: "Customize",
      customColor: "Custom Color (Hex)",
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
      chooseType: "Select Type",
      discordIdPlaceholder: "Enter Discord ID (17-22 digits)",
      noBlacklist: "No items in blacklist",
      minXP: "Min XP",
      maxXP: "Max XP",
      xpMultiplier: "XP Multiplier",
      cooldownSec: "Cooldown (sec)",
      maxLevel: "Max Level (optional)",
      levelCurve: "Level Curve",
      levelAmount: "XP Base Amount",
      disableLevels: "Disable Leveling",
      roleRewards: "Automatic Role Rewards",
      selectRole: "— Select Role —",
      blacklistedChannels: "XP Ignored Channels",
      editMemberTitle: "Edit Member Progress",
      setLevel: "Set Level",
      setXP: "Set XP",
      addXP: "Add XP",
      valueLabel: "Value",
      noLeaderboard: "No ranked members yet.",
      confirmResetUser: "Reset this member's level and XP?",
      confirmDeleteGw: "Permanently delete this giveaway record?",
      confirmResetLogs: "Reset all log settings for this server?",
    },
  };

  const state = {
    lang: localStorage.getItem("djs_dash_lang") || "ar",
    auth: null,
    view: "landing", // landing | login | hub | guild | denied
    hubTab: "servers", // servers | bot
    blFilter: "user", // user | role | channel
    activeGuildId: null,
    guildTab: "overview",
    levelSubTab: "leaderboard",
    cmdFilter: "all",
    cmdSearch: "",
    gwFilter: "all",
    guildSearch: "",
    drawerOpen: false,
    cache: {},
  };

  const t = (k) => (I18N[state.lang] && I18N[state.lang][k]) || I18N.en[k] || k;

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
    const icon = document.createElement("i");
    icon.className = type === "error" ? "ri-error-warning-line" : "ri-checkbox-circle-line";
    const span = document.createElement("span");
    span.textContent = msg;
    el.appendChild(icon);
    el.appendChild(span);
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
    if (d > 0) return `${d}d ${h}h`;
    if (h > 0) return `${h}h ${m}m`;
    return `${m}m`;
  }

  function langToggleBtn() {
    return `<button class="btn btn-ghost btn-sm" data-action="toggle-lang"><i class="ri-translate-2"></i><span>${state.lang === "ar" ? "EN" : "عربي"}</span></button>`;
  }

  function serverIconHtml(guild, cls = "server-icon") {
    if (guild.icon) return `<img class="${cls}" src="${esc(guild.icon)}" alt="${esc(guild.name)}" />`;
    return `<div class="${cls}-placeholder ${cls}">${esc((guild.name || "S").charAt(0).toUpperCase())}</div>`;
  }

  function arrowIconClass() {
    return state.lang === "ar" ? "ri-arrow-left-s-line" : "ri-arrow-right-s-line";
  }

  function closeModal() {
    document.getElementById("modal-root").innerHTML = "";
  }

  function openModal(title, bodyHtml, onConfirm, confirmText = t("save"), confirmClass = "btn-primary") {
    const root = document.getElementById("modal-root");
    root.innerHTML = `
      <div class="modal-backdrop" data-action="close-modal-bg">
        <div class="modal-box animate-in" role="dialog" aria-modal="true">
          <div class="modal-head">
            <h3>${esc(title)}</h3>
            <button class="modal-close" data-action="close-modal">&times;</button>
          </div>
          <div class="modal-body">${bodyHtml}</div>
          <div class="modal-actions">
            <button class="btn btn-ghost btn-sm" data-action="close-modal">${esc(t("cancel"))}</button>
            <button class="btn ${confirmClass} btn-sm" id="modal-confirm-btn">${esc(confirmText)}</button>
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

  async function loadTabData(guildId, tab, force = false) {
    const key = tab === "global-blacklist" ? "global-blacklist" : `${guildId}:${tab}`;
    if (!force && state.cache[key]) return state.cache[key];
    const url = tab === "global-blacklist" ? "/api/global/blacklist" : `/api/guilds/${guildId}/${tab}`;
    const data = await api(url);
    state.cache[key] = data;
    return data;
  }

  async function enterGuild(guildId) {
    state.activeGuildId = guildId;
    state.guildTab = "overview";
    state.view = "guild";
    state.drawerOpen = false;
    render();
    try {
      await loadTabData(guildId, "overview", true);
      render();
    } catch (err) {
      toast(err.message, "error");
    }
  }

  async function switchGuildTab(tab) {
    state.guildTab = tab;
    state.drawerOpen = false;
    render();
    try {
      await loadTabData(state.activeGuildId, tab, true);
      render();
    } catch (err) {
      toast(err.message, "error");
    }
  }

  async function switchHubTab(tab) {
    state.hubTab = tab;
    render();
    if (tab === "bot" && state.auth?.isBotAdmin) {
      try {
        await loadTabData(null, "global-blacklist", true);
        render();
      } catch {}
    }
  }

  // ==================== 1. LANDING PAGE ====================
  function renderLanding() {
    const bot = state.auth?.bot || {};
    const totalCmds = (bot.slashCommands || 0) + (bot.prefixCommands || 0);
    const isAuth = Boolean(state.auth?.authenticated);

    return `
      <nav class="nav">
        <button class="nav-brand" data-action="go-landing">
          ${bot.botAvatar ? `<img src="${esc(bot.botAvatar)}" alt="" />` : `<div class="nav-logo"><i class="ri-robot-fill"></i></div>`}
          <h1>DJS-Builder</h1>
        </button>
        <div class="nav-actions">
          ${langToggleBtn()}
          ${
            isAuth
              ? `<button class="btn btn-primary btn-sm" data-action="go-hub"><i class="ri-dashboard-line"></i><span>${esc(t("goDashboard"))}</span></button>`
              : `<button class="btn btn-primary btn-sm" data-action="go-login"><i class="ri-discord-fill"></i><span>${esc(t("loginBtn"))}</span></button>`
          }
        </div>
      </nav>

      <section class="hero">
        <div class="hero-container">
          <div class="hero-content animate-in">
            <div class="hero-badge"><i class="ri-sparkling-2-line"></i> ${esc(t("heroBadge"))}</div>
            <h2 class="hero-title">${esc(t("heroTitlePre"))} <span class="highlight">${esc(t("heroTitleHi"))}</span></h2>
            <p class="hero-description">${esc(t("heroDesc"))}</p>
            <div class="hero-buttons">
              ${
                isAuth
                  ? `<button class="btn btn-primary btn-lg" data-action="go-hub"><i class="ri-dashboard-3-line"></i><span>${esc(t("goDashboard"))}</span></button>`
                  : `<a class="btn btn-primary btn-lg" href="/auth/discord"><i class="ri-discord-fill"></i><span>${esc(t("loginWithDiscord"))}</span></a>`
              }
              <a class="btn btn-secondary btn-lg" href="https://www.npmjs.com/package/djs-builder" target="_blank" rel="noopener">
                <i class="ri-npmjs-line"></i><span>${esc(t("npmInfo"))}</span>
              </a>
            </div>
            <div class="hero-stats">
              <div class="hero-stat"><div class="stat-value">${bot.guilds || 0}</div><div class="stat-label">${esc(t("server"))}</div></div>
              <div class="hero-stat"><div class="stat-value">${(bot.users || 0).toLocaleString()}</div><div class="stat-label">${esc(t("users"))}</div></div>
              <div class="hero-stat"><div class="stat-value">${totalCmds}</div><div class="stat-label">${esc(t("commandsLabel"))}</div></div>
            </div>
          </div>

          <div class="hero-visual animate-in">
            <div class="floating-el el-1"><i class="ri-terminal-box-line"></i> Slash Commands</div>
            <div class="floating-el el-2"><i class="ri-shield-check-line"></i> Admin-Only RBAC</div>
            <div class="floating-el el-3"><i class="ri-database-2-line"></i> MongoDB</div>
            <div class="floating-el el-4"><i class="ri-flashlight-line"></i> Zero-Dep API</div>

            <div class="bot-card">
              <div class="bot-card-glow"></div>
              <div class="bot-header">
                <img class="bot-avatar" src="${esc(bot.botAvatar || "https://cdn.discordapp.com/embed/avatars/0.png")}" alt="" />
                <div class="bot-info">
                  <h3>${esc(bot.botName || "DJS-Builder Bot")}</h3>
                  <div class="bot-status"><span class="dot dot-pulse"></span> ${esc(t("onlineNow"))}</div>
                </div>
              </div>
              <div class="bot-stats-grid">
                <div class="bot-stat-item"><i class="ri-server-line"></i><span class="value">${bot.guilds || 0}</span><span class="label">${esc(t("server"))}</span></div>
                <div class="bot-stat-item"><i class="ri-group-line"></i><span class="value">${(bot.users || 0).toLocaleString()}</span><span class="label">${esc(t("users"))}</span></div>
                <div class="bot-stat-item"><i class="ri-terminal-box-line"></i><span class="value">${totalCmds}</span><span class="label">${esc(t("commandsLabel"))}</span></div>
                <div class="bot-stat-item"><i class="ri-calendar-event-line"></i><span class="value">${bot.events || 0}</span><span class="label">${esc(t("eventsLabel"))}</span></div>
                <div class="bot-stat-item"><i class="ri-flashlight-line"></i><span class="value">${bot.ping || 0}ms</span><span class="label">Ping</span></div>
                <div class="bot-stat-item"><i class="ri-time-line"></i><span class="value">${esc(formatUptime(bot.uptime))}</span><span class="label">${esc(t("uptimeLabel"))}</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="features">
        <div class="features-container">
          <div class="landing-section-header">
            <div class="section-label"><i class="ri-magic-line"></i> ${esc(t("featuresBadge"))}</div>
            <h2 class="landing-section-title">${esc(t("featuresTitle"))}</h2>
            <p class="landing-section-desc">${esc(t("featuresDesc"))}</p>
          </div>
          <div class="features-grid">
            <div class="feature-card"><div class="feature-icon"><i class="ri-trophy-line"></i></div><h4>${esc(t("f1Title"))}</h4><p>${esc(t("f1Desc"))}</p></div>
            <div class="feature-card"><div class="feature-icon"><i class="ri-gift-line"></i></div><h4>${esc(t("f2Title"))}</h4><p>${esc(t("f2Desc"))}</p></div>
            <div class="feature-card"><div class="feature-icon"><i class="ri-shield-check-line"></i></div><h4>${esc(t("f3Title"))}</h4><p>${esc(t("f3Desc"))}</p></div>
            <div class="feature-card"><div class="feature-icon"><i class="ri-file-list-3-line"></i></div><h4>${esc(t("f4Title"))}</h4><p>${esc(t("f4Desc"))}</p></div>
            <div class="feature-card"><div class="feature-icon"><i class="ri-terminal-box-line"></i></div><h4>${esc(t("f5Title"))}</h4><p>${esc(t("f5Desc"))}</p></div>
            <div class="feature-card"><div class="feature-icon"><i class="ri-speed-up-line"></i></div><h4>${esc(t("f6Title"))}</h4><p>${esc(t("f6Desc"))}</p></div>
          </div>
        </div>
      </section>

      <section class="cta">
        <div class="cta-container">
          <h3>${esc(t("ctaTitle"))}</h3>
          <p>${esc(t("ctaDesc"))}</p>
          <div class="cta-buttons">
            <a href="https://www.npmjs.com/package/djs-builder" target="_blank" rel="noopener" class="btn btn-primary btn-lg"><i class="ri-npmjs-line"></i><span>${esc(t("npmInfo"))}</span></a>
            <a href="https://discord.gg/myRzt9XCh2" target="_blank" rel="noopener" class="btn btn-secondary btn-lg"><i class="ri-discord-fill"></i><span>${esc(t("joinDiscord"))}</span></a>
          </div>
        </div>
      </section>

      <footer class="footer">
        <p>© ${new Date().getFullYear()} ${esc(t("footerText"))}</p>
      </footer>
    `;
  }

  // ==================== 2. COSMIC LOGIN / ACCESS DENIED ====================
  function renderLogin() {
    const params = new URLSearchParams(window.location.search);
    const hasErr = params.has("authError");
    const bot = state.auth?.bot || {};

    return `
      <div class="orb orb-1"></div>
      <div class="orb orb-2"></div>
      <div class="orb orb-3"></div>
      <div class="login-top-bar">
        <button class="btn btn-secondary btn-sm" data-action="go-landing"><i class="ri-home-4-line"></i><span>${esc(t("backHome"))}</span></button>
        ${langToggleBtn()}
      </div>
      <div class="login-page">
        <div class="login-card animate-in">
          <div class="login-card-top"></div>
          <div class="login-card-body">
            ${
              bot.botAvatar
                ? `<img class="login-avatar" src="${esc(bot.botAvatar)}" alt="" />`
                : `<div class="login-avatar"><i class="ri-robot-fill"></i></div>`
            }
            <h2>${esc(t("loginTitle"))}</h2>
            <p>${esc(t("loginDesc"))}</p>
            <div class="login-pills">
              <span class="badge badge-accent"><i class="ri-shield-user-line"></i> ${esc(t("badgeAdminOnly"))}</span>
              <span class="badge badge-success"><i class="ri-flashlight-line"></i> ${esc(t("badgeZeroDep"))}</span>
              <span class="badge badge-purple"><i class="ri-lock-line"></i> ${esc(t("badgeSecure"))}</span>
            </div>
            ${hasErr ? `<div class="auth-error"><i class="ri-error-warning-line"></i> ${esc(t("authErrMsg"))}</div>` : ""}
            <a class="btn btn-primary btn-lg" style="width:100%" href="/auth/discord">
              <i class="ri-discord-fill"></i>
              <span>${esc(t("loginWithDiscord"))}</span>
            </a>
          </div>
        </div>
      </div>
    `;
  }

  function renderAccessDenied() {
    return `
      <div class="orb orb-1"></div>
      <div class="orb orb-2"></div>
      <div class="login-top-bar">
        <button class="btn btn-secondary btn-sm" data-action="go-landing"><i class="ri-home-4-line"></i><span>${esc(t("backHome"))}</span></button>
        ${langToggleBtn()}
      </div>
      <div class="login-page">
        <div class="login-card animate-in">
          <div class="login-card-top" style="background:linear-gradient(90deg,var(--danger),var(--pink))"></div>
          <div class="login-card-body">
            <div class="login-avatar" style="background:rgba(239,68,68,0.16);border-color:var(--danger);color:#fca5a5;"><i class="ri-shield-cross-line"></i></div>
            <h2>${esc(t("accessDeniedTitle"))}</h2>
            <p>${esc(t("accessDeniedDesc"))}</p>
            <button class="btn btn-danger btn-lg" style="width:100%" data-action="logout">
              <i class="ri-logout-box-r-line"></i><span>${esc(t("logout"))}</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // ==================== 3. MAIN DASHBOARD HUB (SERVERS + BOT MANAGEMENT) ====================
  function renderHub() {
    const { user, bot, guilds, isBotAdmin, botCommands, mongoConnected } = state.auth;
    const q = state.guildSearch.trim().toLowerCase();
    const filteredGuilds = (guilds || []).filter((g) => g.name.toLowerCase().includes(q) || g.id.includes(q));
    const blData = state.cache["global-blacklist"];
    const blItems = (blData?.items || []).filter((i) => i.type === state.blFilter);
    const totalCmds = (bot?.slashCommands || 0) + (bot?.prefixCommands || 0);

    const serversBody = `
      <div class="page-header-row animate-in">
        <div class="page-header" style="margin-bottom:0;">
          <h2><i class="ri-hand-heart-line"></i> ${esc(t("welcomeBack"))} ${esc(user.globalName || user.username)}!</h2>
          <p>${esc(t("pickServerSub"))}</p>
        </div>
        <input class="input" id="guild-search-input" style="max-width:280px" placeholder="${esc(t("searchServers"))}" value="${esc(state.guildSearch)}" />
      </div>

      ${
        filteredGuilds.length > 0
          ? `<div class="servers-grid">
              ${filteredGuilds
                .map(
                  (g, i) => `
                <button class="server-card animate-in" style="animation-delay:${Math.min(i * 0.04, 0.3)}s" data-action="enter-guild" data-id="${esc(g.id)}">
                  ${serverIconHtml(g, "server-icon")}
                  <div class="server-info">
                    <div class="server-name">${esc(g.name)}</div>
                    <div class="server-meta">
                      <span class="server-status"><span class="dot"></span> ${esc(t("connected"))}</span>
                      <span>· ${g.memberCount.toLocaleString()} ${esc(t("members"))}</span>
                    </div>
                  </div>
                  <i class="${arrowIconClass()} server-arrow"></i>
                </button>`,
                )
                .join("")}
            </div>`
          : `<div class="section-card"><div class="empty-state">
              <i class="ri-server-line"></i>
              <p style="margin-bottom:18px;">${esc(t("noServers"))}</p>
              <a class="btn btn-primary" target="_blank" rel="noopener" href="https://discord.com/api/oauth2/authorize?client_id=${esc(bot?.botId || "")}&permissions=8&scope=bot%20applications.commands">
                <i class="ri-add-line"></i><span>${esc(t("addBot"))}</span>
              </a>
            </div></div>`
      }
    `;

    const botMgmtBody = `
      <div class="page-header animate-in">
        <h2><i class="ri-robot-line"></i> ${esc(t("botManagement"))}</h2>
        <p>${esc(t("botInfo"))}</p>
      </div>

      <div class="section-card animate-in">
        <div class="section-header">
          <h3><i class="ri-robot-line"></i> ${esc(t("botInfo"))}</h3>
          <span class="badge ${mongoConnected ? "badge-success" : "badge-danger"}">
            <span class="dot ${mongoConnected ? "dot-pulse" : ""}"></span>
            ${esc(t("mongoStatus"))}: ${esc(mongoConnected ? t("connected") : t("disconnected"))}
          </span>
        </div>
        <div class="section-content">
          <div class="bot-profile">
            <div class="bot-avatar-wrapper">
              <img class="bot-avatar" src="${esc(bot?.botAvatar || "https://cdn.discordapp.com/embed/avatars/0.png")}" alt="" />
              <div class="bot-status-indicator"><span class="dot dot-pulse"></span> Online</div>
            </div>
            <div>
              <div class="bot-name">${esc(bot?.botName || "Bot")}</div>
              <div class="bot-id">ID: ${esc(bot?.botId || "")}</div>
              <div class="bot-details">
                <div class="bot-detail"><div class="bot-detail-label">${esc(t("prefixLabel"))}</div><div class="bot-detail-value">${esc(bot?.prefix || "-")}</div></div>
                <div class="bot-detail"><div class="bot-detail-label">Ping</div><div class="bot-detail-value">${bot?.ping || 0}ms</div></div>
                <div class="bot-detail"><div class="bot-detail-label">${esc(t("uptimeLabel"))}</div><div class="bot-detail-value">${esc(formatUptime(bot?.uptime))}</div></div>
              </div>
            </div>
          </div>

          <div class="stats-grid" style="margin-bottom:0;">
            <div class="stat-card c-blue"><i class="ri-server-line"></i><div class="stat-value">${bot?.guilds || 0}</div><div class="stat-label">${esc(t("server"))}</div></div>
            <div class="stat-card c-purple"><i class="ri-group-line"></i><div class="stat-value">${(bot?.users || 0).toLocaleString()}</div><div class="stat-label">${esc(t("users"))}</div></div>
            <div class="stat-card c-pink"><i class="ri-terminal-box-line"></i><div class="stat-value">${bot?.slashCommands || 0}</div><div class="stat-label">${esc(t("slashLabel"))}</div></div>
            <div class="stat-card c-green"><i class="ri-text"></i><div class="stat-value">${bot?.prefixCommands || 0}</div><div class="stat-label">${esc(t("prefixCmdLabel"))}</div></div>
            <div class="stat-card c-amber"><i class="ri-calendar-event-line"></i><div class="stat-value">${bot?.events || 0}</div><div class="stat-label">${esc(t("eventsLabel"))}</div></div>
          </div>
        </div>
      </div>

      ${
        botCommands
          ? `<div class="section-card animate-in">
              <div class="section-header">
                <h3><i class="ri-terminal-line"></i> ${esc(t("botCommands"))}</h3>
                <span class="badge badge-warning">${totalCmds} ${esc(t("commandsLabel"))}</span>
              </div>
              <div class="section-content">
                <div class="commands-grid">
                  ${(botCommands.slash || [])
                    .map(
                      (c) => `<div class="command-item"><div class="command-icon"><i class="ri-slash-commands-2"></i></div><div><div class="command-name">/${esc(c.name)}</div><div class="command-type">Slash Command</div></div></div>`,
                    )
                    .join("")}
                  ${(botCommands.prefix || [])
                    .map(
                      (c) => `<div class="command-item"><div class="command-icon prefix"><i class="ri-text"></i></div><div><div class="command-name">${esc(botCommands.prefixSymbol)}${esc(c.name)}</div><div class="command-type">Prefix Command</div></div></div>`,
                    )
                    .join("")}
                </div>
              </div>
            </div>`
          : ""
      }

      <div class="section-card animate-in">
        <div class="section-header">
          <h3><i class="ri-shield-cross-line"></i> ${esc(t("globalBlacklist"))}</h3>
          <button class="btn btn-primary btn-sm" data-action="open-bl-modal" data-scope="global" ${!mongoConnected || !state.auth.canModify ? "disabled" : ""}>
            <i class="ri-add-line"></i><span>${esc(t("add"))}</span>
          </button>
        </div>
        <div class="section-content">
          <div class="pill-tabs" style="margin-bottom:18px;">
            <button class="pill-tab ${state.blFilter === "user" ? "active" : ""}" data-action="bl-filter" data-val="user"><i class="ri-user-line"></i> ${esc(t("usersTab"))}</button>
            <button class="pill-tab ${state.blFilter === "role" ? "active" : ""}" data-action="bl-filter" data-val="role"><i class="ri-shield-user-line"></i> ${esc(t("rolesTab"))}</button>
            <button class="pill-tab ${state.blFilter === "channel" ? "active" : ""}" data-action="bl-filter" data-val="channel"><i class="ri-hashtag"></i> ${esc(t("channelsTab"))}</button>
          </div>
          ${
            !blData
              ? `<div class="empty-state"><div class="spinner" style="margin:0 auto;"></div></div>`
              : blItems.length === 0
                ? `<div class="empty-state"><i class="ri-shield-line"></i>${esc(t("noBlacklist"))}</div>`
                : `<div class="chip-list">
                    ${blItems
                      .map(
                        (it) => `<span class="chip"><i class="ri-forbid-line" style="color:var(--danger)"></i><code>${esc(it.id)}</code><button class="chip-del" data-action="del-global-bl" data-type="${esc(it.type)}" data-id="${esc(it.id)}">✕</button></span>`,
                      )
                      .join("")}
                  </div>`
          }
        </div>
      </div>
    `;

    return `
      <nav class="nav">
        <button class="nav-brand" data-action="go-landing">
          ${bot?.botAvatar ? `<img src="${esc(bot.botAvatar)}" alt="" />` : `<div class="nav-logo"><i class="ri-robot-fill"></i></div>`}
          <h1>DJS-Builder</h1>
        </button>

        <div class="nav-tabs">
          <button class="nav-tab ${state.hubTab === "servers" ? "active" : ""}" data-action="hub-tab" data-tab="servers"><i class="ri-server-line"></i><span>${esc(t("servers"))}</span></button>
          ${isBotAdmin ? `<button class="nav-tab ${state.hubTab === "bot" ? "active" : ""}" data-action="hub-tab" data-tab="bot"><i class="ri-robot-line"></i><span>${esc(t("botManagement"))}</span></button>` : ""}
        </div>

        <div class="nav-actions">
          ${langToggleBtn()}
          <div class="user-menu">
            <img src="${esc(user.avatar)}" alt="" />
            <span>${esc(user.globalName || user.username)}</span>
          </div>
          <button class="btn btn-ghost btn-sm" data-action="logout" title="${esc(t("logout"))}"><i class="ri-logout-box-r-line"></i></button>
        </div>
      </nav>

      <main class="hub-main">
        ${state.hubTab === "bot" && isBotAdmin ? botMgmtBody : serversBody}
      </main>
    `;
  }

  // ==================== 4. GUILD WORKSPACE ====================
  function renderGuildOverview(data) {
    if (!data) return `<div class="section-card"><div class="empty-state"><div class="spinner" style="margin:0 auto;"></div></div></div>`;
    const { guild, bot, mongoConnected } = data;
    const arrow = arrowIconClass();

    return `
      ${!mongoConnected ? `<div class="banner banner-warn"><i class="ri-error-warning-line"></i> ${esc(t("mongoWarning"))}</div>` : ""}

      <div class="info-card animate-in">
        ${serverIconHtml(guild, "info-card-icon")}
        <div class="info-card-content">
          <h2>${esc(guild.name)}</h2>
          <div class="info-meta">
            <div class="info-meta-item"><i class="ri-fingerprint-line"></i> ID: ${esc(guild.id)}</div>
            <div class="info-meta-item"><i class="ri-flashlight-line"></i> Ping: ${bot.ping}ms</div>
            <div class="info-meta-item"><i class="ri-database-2-line"></i> ${esc(t("mongoStatus"))}: ${esc(mongoConnected ? t("connected") : t("disconnected"))}</div>
          </div>
        </div>
        <span class="badge badge-success"><span class="dot dot-pulse"></span> ${esc(t("connected"))}</span>
      </div>

      <div class="stats-grid animate-in">
        <div class="stat-card c-blue"><i class="ri-group-line"></i><div class="stat-value">${guild.members.toLocaleString()}</div><div class="stat-label">${esc(t("statMembers"))}</div></div>
        <div class="stat-card c-purple"><i class="ri-hashtag"></i><div class="stat-value">${guild.channels}</div><div class="stat-label">${esc(t("statChannels"))}</div></div>
        <div class="stat-card c-pink"><i class="ri-shield-star-line"></i><div class="stat-value">${guild.roles}</div><div class="stat-label">${esc(t("statRoles"))}</div></div>
        <div class="stat-card c-green"><i class="ri-trophy-line"></i><div class="stat-value">${guild.levelUsers}</div><div class="stat-label">${esc(t("statRanked"))}</div></div>
        <div class="stat-card c-amber"><i class="ri-gift-line"></i><div class="stat-value">${guild.activeGiveaways}</div><div class="stat-label">${esc(t("statGiveaways"))}</div></div>
        <div class="stat-card c-red"><i class="ri-forbid-line"></i><div class="stat-value">${guild.blacklisted}</div><div class="stat-label">${esc(t("statBlacklisted"))}</div></div>
      </div>

      <h3 class="section-heading"><i class="ri-compass-3-line"></i> ${esc(t("quickAccess"))}</h3>
      <div class="quick-links animate-in">
        <button class="quick-link" data-action="guild-tab" data-tab="levels">
          <div class="quick-link-icon"><i class="ri-trophy-line"></i></div>
          <div class="quick-link-content"><h3>${esc(t("levels"))}</h3><p>${esc(t("qlLevelsDesc"))}</p></div>
          <i class="${arrow} quick-link-arrow"></i>
        </button>
        <button class="quick-link" data-action="guild-tab" data-tab="giveaways">
          <div class="quick-link-icon amber"><i class="ri-gift-line"></i></div>
          <div class="quick-link-content"><h3>${esc(t("giveaways"))}</h3><p>${esc(t("qlGiveawaysDesc"))}</p></div>
          <i class="${arrow} quick-link-arrow"></i>
        </button>
        <button class="quick-link" data-action="guild-tab" data-tab="logs">
          <div class="quick-link-icon green"><i class="ri-file-list-3-line"></i></div>
          <div class="quick-link-content"><h3>${esc(t("logs"))}</h3><p>${esc(t("qlLogsDesc"))}</p></div>
          <i class="${arrow} quick-link-arrow"></i>
        </button>
        <button class="quick-link" data-action="guild-tab" data-tab="commands">
          <div class="quick-link-icon purple"><i class="ri-terminal-box-line"></i></div>
          <div class="quick-link-content"><h3>${esc(t("commands"))}</h3><p>${esc(t("qlCmdsDesc"))}</p></div>
          <i class="${arrow} quick-link-arrow"></i>
        </button>
      </div>
    `;
  }

  function renderGuildCommands(data) {
    if (!data) return `<div class="section-card"><div class="empty-state"><div class="spinner" style="margin:0 auto;"></div></div></div>`;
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
      <div class="section-card animate-in">
        <div class="section-header">
          <div class="pill-tabs">
            <button class="pill-tab ${state.cmdFilter === "all" ? "active" : ""}" data-action="cmd-filter" data-val="all">${esc(t("all"))} (${allCmds.length})</button>
            <button class="pill-tab ${state.cmdFilter === "slash" ? "active" : ""}" data-action="cmd-filter" data-val="slash">Slash (${(data.slash || []).length})</button>
            <button class="pill-tab ${state.cmdFilter === "prefix" ? "active" : ""}" data-action="cmd-filter" data-val="prefix">Prefix (${(data.prefix || []).length})</button>
          </div>
          <input class="input" id="cmd-search-input" style="max-width:280px" placeholder="${esc(t("searchCommands"))}" value="${esc(state.cmdSearch)}" />
        </div>
        <div class="section-content">
          ${
            list.length === 0
              ? `<div class="empty-state"><i class="ri-terminal-line"></i>${esc(t("noCommands"))}</div>`
              : `<div class="commands-grid">
                  ${list
                    .map(
                      (c) => `
                    <div class="command-item">
                      <div class="command-icon ${c.kind === "prefix" ? "prefix" : ""}"><i class="${c.kind === "slash" ? "ri-slash-commands-2" : "ri-text"}"></i></div>
                      <div style="min-width:0;flex:1;">
                        <div class="command-name">${c.kind === "slash" ? "/" : esc(data.prefixSymbol)}${esc(c.name)}</div>
                        ${c.description ? `<div class="command-type" style="margin-bottom:6px;">${esc(c.description)}</div>` : ""}
                        <div class="inline-row" style="gap:5px;">
                          ${c.cooldown ? `<span class="badge"><i class="ri-time-line"></i> ${c.cooldown}s</span>` : ""}
                          ${c.ownerOnly ? `<span class="badge badge-warning">Owner</span>` : ""}
                          ${c.devOnly ? `<span class="badge badge-purple">Dev</span>` : ""}
                          ${(c.aliases || []).length ? `<span class="badge">${esc(c.aliases.join(", "))}</span>` : ""}
                        </div>
                      </div>
                    </div>`,
                    )
                    .join("")}
                </div>`
          }
        </div>
      </div>
    `;
  }

  function renderGuildLevels(data) {
    if (!data) return `<div class="section-card"><div class="empty-state"><div class="spinner" style="margin:0 auto;"></div></div></div>`;
    const cfg = data.config || {};
    const leveling = cfg.leveling || { type: "line", amount: 100 };
    const disabled = !data.canModify || !data.mongoConnected;

    const lbHtml = `
      <div class="section-card animate-in">
        <div class="section-header">
          <h3><i class="ri-trophy-line"></i> ${esc(t("leaderboard"))} <span class="badge badge-accent">${(data.leaderboard || []).length}</span></h3>
          <div class="search-box">
            <input class="input" id="member-search-input" placeholder="${esc(t("searchMember"))}" ${disabled ? "disabled" : ""} />
            <div class="search-results" id="member-search-results"></div>
          </div>
        </div>
        <div class="section-content" style="padding:0;">
          ${
            !data.leaderboard || data.leaderboard.length === 0
              ? `<div class="empty-state"><i class="ri-trophy-line"></i>${esc(t("noLeaderboard"))}</div>`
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
                              <td><div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div></td>
                              <td>
                                <div class="inline-row" style="gap:6px;">
                                  <button class="btn btn-secondary btn-sm" data-action="edit-member" data-id="${esc(u.userId)}" data-name="${esc(u.displayName)}" data-level="${u.level}" ${disabled ? "disabled" : ""}><i class="ri-edit-line"></i> ${esc(t("edit"))}</button>
                                  <button class="btn btn-danger btn-sm" data-action="reset-member" data-id="${esc(u.userId)}" ${disabled ? "disabled" : ""}><i class="ri-refresh-line"></i> ${esc(t("reset"))}</button>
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
      </div>
    `;

    const roleEntries = Object.entries(cfg.roleReward || {}).sort((a, b) => Number(a[0]) - Number(b[0]));
    const blChannels = Array.isArray(cfg.blacklistedChannels) ? cfg.blacklistedChannels : [];

    const settingsHtml = `
      <div class="section-card animate-in">
        <div class="section-header">
          <h3><i class="ri-settings-3-line"></i> ${esc(t("levelSettings"))}</h3>
          <label class="inline-row" style="cursor:pointer;">
            <span style="font-size:13px;color:var(--text-secondary);">${esc(t("disableLevels"))}</span>
            <span class="switch"><input type="checkbox" id="lvl-disabled" ${cfg.disabled ? "checked" : ""} ${disabled ? "disabled" : ""} /><span class="slider"></span></span>
          </label>
        </div>
        <div class="section-content">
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
                <option value="balanced" ${leveling.type === "balanced" ? "selected" : ""}>Balanced</option>
                <option value="exponential" ${leveling.type === "exponential" ? "selected" : ""}>Exponential</option>
                <option value="custom" ${leveling.type === "custom" ? "selected" : ""}>Custom</option>
              </select>
            </div>
            <div class="field"><label>${esc(t("levelAmount"))}</label><input class="input" type="number" id="lvl-amount" value="${leveling.amount ?? 100}" ${disabled ? "disabled" : ""} /></div>
          </div>
          <div class="inline-row" style="margin-top:20px;justify-content:flex-end;">
            <button class="btn btn-primary" data-action="save-level-config" ${disabled ? "disabled" : ""}><i class="ri-save-line"></i> ${esc(t("save"))}</button>
          </div>
        </div>
      </div>

      <div class="cards-grid animate-in">
        <div class="section-card" style="margin-bottom:0;">
          <div class="section-header"><h3><i class="ri-award-line"></i> ${esc(t("roleRewards"))}</h3></div>
          <div class="section-content">
            <div class="inline-row">
              <input class="input" type="number" min="1" id="reward-lvl-input" style="max-width:100px" placeholder="Lv." ${disabled ? "disabled" : ""} />
              <select class="select" id="reward-role-select" ${disabled ? "disabled" : ""}>
                <option value="">${esc(t("selectRole"))}</option>
                ${(data.roles || []).map((r) => `<option value="${esc(r.id)}">@${esc(r.name)}</option>`).join("")}
              </select>
              <button class="btn btn-primary btn-sm" data-action="add-role-reward" ${disabled ? "disabled" : ""}><i class="ri-add-line"></i></button>
            </div>
            <div class="chip-list">
              ${roleEntries
                .map(([lvl, rId]) => {
                  const roleObj = (data.roles || []).find((r) => r.id === rId);
                  return `<span class="chip"><span class="badge badge-accent">Lv.${esc(lvl)}</span> @${esc(roleObj ? roleObj.name : rId)} <button class="chip-del" data-action="del-role-reward" data-level="${esc(lvl)}" ${disabled ? "disabled" : ""}>✕</button></span>`;
                })
                .join("")}
            </div>
          </div>
        </div>

        <div class="section-card" style="margin-bottom:0;">
          <div class="section-header"><h3><i class="ri-forbid-2-line"></i> ${esc(t("blacklistedChannels"))}</h3></div>
          <div class="section-content">
            <div class="inline-row">
              <select class="select" id="lvl-bl-channel-select" ${disabled ? "disabled" : ""}>
                <option value="">${esc(t("selectChannel"))}</option>
                ${(data.channels || []).map((c) => `<option value="${esc(c.id)}">#${esc(c.name)}</option>`).join("")}
              </select>
              <button class="btn btn-primary btn-sm" data-action="add-lvl-bl-channel" ${disabled ? "disabled" : ""}><i class="ri-add-line"></i></button>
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
      </div>
    `;

    return `
      ${!data.mongoConnected ? `<div class="banner banner-warn"><i class="ri-error-warning-line"></i> ${esc(t("mongoWarning"))}</div>` : ""}
      ${!data.canModify ? `<div class="banner banner-info"><i class="ri-information-line"></i> ${esc(t("readOnlyWarn"))}</div>` : ""}
      <div style="margin-bottom:20px;">
        <div class="pill-tabs">
          <button class="pill-tab ${state.levelSubTab === "leaderboard" ? "active" : ""}" data-action="level-subtab" data-val="leaderboard"><i class="ri-trophy-line"></i> ${esc(t("leaderboard"))}</button>
          <button class="pill-tab ${state.levelSubTab === "settings" ? "active" : ""}" data-action="level-subtab" data-val="settings"><i class="ri-settings-3-line"></i> ${esc(t("levelSettings"))}</button>
        </div>
      </div>
      ${state.levelSubTab === "leaderboard" ? lbHtml : settingsHtml}
    `;
  }

  function renderGuildLogs(data) {
    if (!data) return `<div class="section-card"><div class="empty-state"><div class="spinner" style="margin:0 auto;"></div></div></div>`;
    const cfg = data.logConfig || {};
    const canEdit = Boolean(data.databaseEnabled && state.auth?.canModify);
    const disabledSet = new Set(cfg.disable || []);

    return `
      ${!data.databaseEnabled ? `<div class="banner banner-info"><i class="ri-information-line"></i> ${esc(t("logCodeWarn"))}</div>` : ""}

      <div class="section-card animate-in">
        <div class="section-header">
          <h3><i class="ri-hashtag"></i> ${esc(t("defaultLogChannel"))} <span class="badge">${esc(data.configSource)}</span></h3>
          ${canEdit ? `<button class="btn btn-danger btn-sm" data-action="reset-logs"><i class="ri-delete-bin-line"></i> ${esc(t("resetLogs"))}</button>` : ""}
        </div>
        <div class="section-content">
          <div class="inline-row">
            <select class="select" id="log-default-channel" ${!canEdit ? "disabled" : ""}>
              <option value="">${esc(t("selectChannel"))}</option>
              ${(data.channels || []).map((c) => `<option value="${esc(c.id)}" ${cfg.channelId === c.id ? "selected" : ""}>#${esc(c.name)}</option>`).join("")}
            </select>
            <button class="btn btn-primary" data-action="save-log-channel" ${!canEdit ? "disabled" : ""}><i class="ri-save-line"></i> ${esc(t("save"))}</button>
          </div>
        </div>
      </div>

      <div class="cards-grid animate-in">
        ${(data.eventTypes || [])
          .map((ev) => {
            const isOn = !disabledSet.has(ev.value);
            const customCh = cfg.channels?.[ev.value] || "";
            const customCol = cfg.colors?.[ev.value] || "";
            const chObj = (data.channels || []).find((c) => c.id === customCh);
            return `
              <div class="mini-card">
                <div class="mini-card-head">
                  <div class="mini-card-title"><i class="ri-notification-3-line"></i> ${esc(state.lang === "ar" ? ev.ar : ev.en)}</div>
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
                  ${canEdit ? `<button class="btn btn-ghost btn-sm" data-action="customize-log-event" data-event="${esc(ev.value)}" data-ch="${esc(customCh)}" data-col="${esc(customCol)}"><i class="ri-palette-line"></i> ${esc(t("customize"))}</button>` : ""}
                </div>
              </div>`;
          })
          .join("")}
      </div>
    `;
  }

  function renderGuildGiveaways(data) {
    if (!data) return `<div class="section-card"><div class="empty-state"><div class="spinner" style="margin:0 auto;"></div></div></div>`;
    const list = (data.giveaways || []).filter((g) => {
      if (state.gwFilter === "active") return !g.ended && !g.paused;
      if (state.gwFilter === "paused") return !g.ended && g.paused;
      if (state.gwFilter === "ended") return g.ended;
      return true;
    });
    const canEdit = Boolean(data.mongoConnected && state.auth?.canModify);

    return `
      ${!data.mongoConnected ? `<div class="banner banner-warn"><i class="ri-error-warning-line"></i> ${esc(t("mongoWarning"))}</div>` : ""}
      <div class="section-card animate-in">
        <div class="section-header">
          <div class="pill-tabs">
            <button class="pill-tab ${state.gwFilter === "all" ? "active" : ""}" data-action="gw-filter" data-val="all">${esc(t("all"))}</button>
            <button class="pill-tab ${state.gwFilter === "active" ? "active" : ""}" data-action="gw-filter" data-val="active">${esc(t("active"))}</button>
            <button class="pill-tab ${state.gwFilter === "paused" ? "active" : ""}" data-action="gw-filter" data-val="paused">${esc(t("paused"))}</button>
            <button class="pill-tab ${state.gwFilter === "ended" ? "active" : ""}" data-action="gw-filter" data-val="ended">${esc(t("ended"))}</button>
          </div>
        </div>
        <div class="section-content">
          ${
            list.length === 0
              ? `<div class="empty-state"><i class="ri-gift-line"></i>${esc(t("noGiveaways"))}</div>`
              : `<div class="cards-grid">
                  ${list
                    .map((g) => {
                      const stBadge = g.ended
                        ? `<span class="badge">${esc(t("ended"))}</span>`
                        : g.paused
                          ? `<span class="badge badge-warning">${esc(t("paused"))}</span>`
                          : `<span class="badge badge-success"><span class="dot dot-pulse"></span>${esc(t("active"))}</span>`;
                      const endDate = g.endTime ? new Date(Number(g.endTime)).toLocaleString(state.lang === "ar" ? "ar" : "en") : "-";
                      return `
                        <div class="mini-card">
                          <div class="mini-card-head">
                            <div class="mini-card-title"><i class="ri-gift-2-line" style="color:var(--warning)"></i> ${esc(g.prize || "Giveaway")}</div>
                            ${stBadge}
                          </div>
                          <div class="mini-card-desc">
                            ${esc(t("winners"))}: <strong>${g.winnerCount || 1}</strong> · ${esc(t("participants"))}: <strong>${(g.users || []).length}</strong><br/>
                            ID: <code>${esc(g.messageId)}</code><br/>
                            <i class="ri-time-line"></i> ${esc(endDate)}
                          </div>
                          <div class="inline-row" style="gap:6px;margin-top:4px;">
                            ${!g.ended && !g.paused ? `<button class="btn btn-warning btn-sm" data-action="gw-act" data-op="pause" data-id="${esc(g.messageId)}" ${!canEdit ? "disabled" : ""}><i class="ri-pause-line"></i> ${esc(t("pause"))}</button>` : ""}
                            ${!g.ended && g.paused ? `<button class="btn btn-success btn-sm" data-action="gw-act" data-op="resume" data-id="${esc(g.messageId)}" ${!canEdit ? "disabled" : ""}><i class="ri-play-line"></i> ${esc(t("resume"))}</button>` : ""}
                            ${!g.ended ? `<button class="btn btn-primary btn-sm" data-action="gw-act" data-op="end" data-id="${esc(g.messageId)}" ${!canEdit ? "disabled" : ""}><i class="ri-stop-circle-line"></i> ${esc(t("endNow"))}</button>` : ""}
                            ${g.ended ? `<button class="btn btn-secondary btn-sm" data-action="gw-act" data-op="reroll" data-id="${esc(g.messageId)}" ${!canEdit ? "disabled" : ""}><i class="ri-refresh-line"></i> ${esc(t("reroll"))}</button>` : ""}
                            <button class="btn btn-danger btn-sm" data-action="gw-act" data-op="delete" data-id="${esc(g.messageId)}" ${!canEdit ? "disabled" : ""}><i class="ri-delete-bin-line"></i></button>
                          </div>
                        </div>`;
                    })
                    .join("")}
                </div>`
          }
        </div>
      </div>
    `;
  }

  function renderGuildBlacklist(data) {
    if (!data) return `<div class="section-card"><div class="empty-state"><div class="spinner" style="margin:0 auto;"></div></div></div>`;
    const canEdit = Boolean(state.auth?.canModify && state.auth?.mongoConnected);
    const items = (data.items || []).filter((i) => i.type === state.blFilter);

    return `
      ${!state.auth?.mongoConnected ? `<div class="banner banner-warn"><i class="ri-error-warning-line"></i> ${esc(t("mongoWarning"))}</div>` : ""}
      <div class="section-card animate-in">
        <div class="section-header">
          <h3><i class="ri-shield-cross-line"></i> ${esc(t("guildBlacklist"))}</h3>
          <button class="btn btn-primary btn-sm" data-action="open-bl-modal" data-scope="guild" ${!canEdit ? "disabled" : ""}>
            <i class="ri-add-line"></i><span>${esc(t("add"))}</span>
          </button>
        </div>
        <div class="section-content">
          <div class="pill-tabs" style="margin-bottom:18px;">
            <button class="pill-tab ${state.blFilter === "user" ? "active" : ""}" data-action="bl-filter" data-val="user"><i class="ri-user-line"></i> ${esc(t("usersTab"))}</button>
            <button class="pill-tab ${state.blFilter === "role" ? "active" : ""}" data-action="bl-filter" data-val="role"><i class="ri-shield-user-line"></i> ${esc(t("rolesTab"))}</button>
            <button class="pill-tab ${state.blFilter === "channel" ? "active" : ""}" data-action="bl-filter" data-val="channel"><i class="ri-hashtag"></i> ${esc(t("channelsTab"))}</button>
          </div>
          ${
            items.length === 0
              ? `<div class="empty-state"><i class="ri-shield-line"></i>${esc(t("noBlacklist"))}</div>`
              : `<div class="chip-list">
                  ${items
                    .map(
                      (it) => `<span class="chip"><i class="ri-forbid-line" style="color:var(--danger)"></i><code>${esc(it.id)}</code><button class="chip-del" data-action="del-guild-bl" data-type="${esc(it.type)}" data-id="${esc(it.id)}" ${!canEdit ? "disabled" : ""}>✕</button></span>`,
                    )
                    .join("")}
                </div>`
          }
        </div>
      </div>
    `;
  }

  function renderGuildWorkspace() {
    const guild = (state.auth?.guilds || []).find((g) => g.id === state.activeGuildId);
    if (!guild) {
      state.view = "hub";
      return renderHub();
    }

    const data = state.cache[`${state.activeGuildId}:${state.guildTab}`] || null;
    let content = "";
    if (state.guildTab === "overview") content = renderGuildOverview(data);
    else if (state.guildTab === "commands") content = renderGuildCommands(data);
    else if (state.guildTab === "levels") content = renderGuildLevels(data);
    else if (state.guildTab === "logs") content = renderGuildLogs(data);
    else if (state.guildTab === "giveaways") content = renderGuildGiveaways(data);
    else if (state.guildTab === "blacklist") content = renderGuildBlacklist(data);

    const titles = {
      overview: ["ri-dashboard-3-line", t("overview")],
      commands: ["ri-terminal-box-line", t("commands")],
      levels: ["ri-trophy-line", t("levels")],
      logs: ["ri-file-list-3-line", t("logs")],
      giveaways: ["ri-gift-line", t("giveaways")],
      blacklist: ["ri-shield-cross-line", t("guildBlacklist")],
    };
    const [headIcon, headTitle] = titles[state.guildTab] || ["ri-dashboard-line", ""];

    const link = (id, icon, label) =>
      `<button class="nav-link ${state.guildTab === id ? "active" : ""}" data-action="guild-tab" data-tab="${id}"><i class="${icon}"></i><span>${esc(label)}</span></button>`;

    return `
      <div class="drawer-backdrop ${state.drawerOpen ? "open" : ""}" data-action="close-drawer"></div>
      <div class="guild-layout">
        <aside class="sidebar ${state.drawerOpen ? "open" : ""}">
          <div class="sidebar-header">
            <div class="guild-card-mini">
              <div class="guild-icon-wrapper">
                ${serverIconHtml(guild, "server-icon")}
                <div class="guild-status-dot"></div>
              </div>
              <div class="server-info">
                <div class="server-name" style="font-size:15px;">${esc(guild.name)}</div>
                <div class="server-meta"><i class="ri-group-line"></i> ${guild.memberCount.toLocaleString()} ${esc(t("members"))}</div>
              </div>
            </div>
          </div>

          <nav class="sidebar-nav">
            <div class="nav-section-title">${esc(t("navGeneral"))}</div>
            ${link("overview", "ri-dashboard-3-line", t("overview"))}
            ${link("commands", "ri-terminal-box-line", t("commands"))}

            <div class="nav-section-title">${esc(t("navSystems"))}</div>
            ${link("levels", "ri-trophy-line", t("levels"))}
            ${link("logs", "ri-file-list-3-line", t("logs"))}
            ${link("giveaways", "ri-gift-line", t("giveaways"))}
            ${link("blacklist", "ri-shield-cross-line", t("guildBlacklist"))}

            <div class="nav-section-title">${esc(t("navBack"))}</div>
            <button class="nav-link" data-action="go-hub"><i class="ri-server-line"></i><span>${esc(t("backToServers"))}</span></button>
          </nav>

          <div class="sidebar-footer">
            <div class="inline-row" style="justify-content:space-between;">
              ${langToggleBtn()}
              <button class="btn btn-danger btn-sm" data-action="logout"><i class="ri-logout-box-r-line"></i> ${esc(t("logout"))}</button>
            </div>
          </div>
        </aside>

        <main class="guild-main">
          <div class="guild-topbar">
            <div class="inline-row">
              <button class="btn btn-secondary btn-sm mobile-menu-btn" data-action="open-drawer"><i class="ri-menu-line"></i></button>
              <h1><i class="${headIcon}"></i> ${esc(headTitle)}</h1>
            </div>
            <div class="inline-row">
              <span class="badge badge-success"><span class="dot dot-pulse"></span> ${state.auth?.bot?.ping || 0}ms</span>
              ${langToggleBtn()}
            </div>
          </div>
          ${content}
        </main>
      </div>
    `;
  }

  function render() {
    const root = document.getElementById("app");
    if (!state.auth) {
      root.innerHTML = `<div class="boot-loader"><div class="spinner"></div></div>`;
      return;
    }

    if (state.view === "landing") root.innerHTML = renderLanding();
    else if (state.view === "login") root.innerHTML = renderLogin();
    else if (state.view === "denied") root.innerHTML = renderAccessDenied();
    else if (state.view === "guild") root.innerHTML = renderGuildWorkspace();
    else root.innerHTML = renderHub();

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
        if (next) { next.focus(); next.setSelectionRange(pos, pos); }
      });
    }

    const cSearch = document.getElementById("cmd-search-input");
    if (cSearch) {
      cSearch.addEventListener("input", (e) => {
        state.cmdSearch = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const next = document.getElementById("cmd-search-input");
        if (next) { next.focus(); next.setSelectionRange(pos, pos); }
      });
    }

    const mSearch = document.getElementById("member-search-input");
    const mBox = document.getElementById("member-search-results");
    if (mSearch && mBox) {
      mSearch.addEventListener("input", () => {
        clearTimeout(memberSearchTimer);
        const q = mSearch.value.trim();
        if (q.length < 2) { mBox.classList.remove("open"); mBox.innerHTML = ""; return; }
        memberSearchTimer = setTimeout(async () => {
          try {
            const data = await api(`/api/guilds/${state.activeGuildId}/members/search?q=${encodeURIComponent(q)}`);
            mBox.innerHTML = "";
            if (!data.members || data.members.length === 0) {
              const empty = document.createElement("div");
              empty.style.padding = "14px";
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
                  openEditMemberModal(m.id, m.displayName || m.username, 0);
                });
                mBox.appendChild(btn);
              }
            }
            mBox.classList.add("open");
          } catch {
            mBox.classList.remove("open");
          }
        }, 260);
      });
    }
  }

  function openEditMemberModal(userId, displayName, curLevel) {
    openModal(
      `${t("editMemberTitle")}: ${displayName}`,
      `
        <div class="field" style="margin-bottom:14px;">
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
        await api(`/api/guilds/${state.activeGuildId}/levels/user`, "POST", { action, userId, value });
        toast(t("savedOk"));
        await loadTabData(state.activeGuildId, "levels", true);
        render();
      },
    );
  }

  function openBlacklistModal(scope) {
    let selectedType = state.blFilter || "user";
    openModal(
      scope === "global" ? t("globalBlacklist") : t("addBlacklist"),
      `
        <label style="display:block;font-size:13px;color:var(--text-secondary);margin-bottom:10px;">${esc(t("chooseType"))}</label>
        <div class="type-btns" id="modal-bl-types">
          <button type="button" class="type-btn ${selectedType === "user" ? "active" : ""}" data-bltype="user"><i class="ri-user-line"></i><span>${esc(t("usersTab"))}</span></button>
          <button type="button" class="type-btn ${selectedType === "role" ? "active" : ""}" data-bltype="role"><i class="ri-shield-user-line"></i><span>${esc(t("rolesTab"))}</span></button>
          <button type="button" class="type-btn ${selectedType === "channel" ? "active" : ""}" data-bltype="channel"><i class="ri-hashtag"></i><span>${esc(t("channelsTab"))}</span></button>
        </div>
        <div class="field">
          <label>Discord ID</label>
          <input class="input" id="modal-bl-id" placeholder="${esc(t("discordIdPlaceholder"))}" />
        </div>
      `,
      async (root) => {
        const id = root.querySelector("#modal-bl-id").value.trim();
        const url = scope === "global" ? "/api/global/blacklist" : `/api/guilds/${state.activeGuildId}/blacklist`;
        await api(url, "POST", { type: selectedType, id });
        state.blFilter = selectedType;
        toast(t("savedOk"));
        await loadTabData(state.activeGuildId, scope === "global" ? "global-blacklist" : "blacklist", true);
        render();
      },
      t("add"),
    );

    const wrap = document.getElementById("modal-bl-types");
    if (wrap) {
      wrap.addEventListener("click", (ev) => {
        const b = ev.target.closest("[data-bltype]");
        if (!b) return;
        selectedType = b.dataset.bltype;
        wrap.querySelectorAll(".type-btn").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
      });
    }
  }

  // Event Delegation (Zero inline onclick!)
  document.addEventListener("click", async (e) => {
    const el = e.target.closest("[data-action]");
    if (!el) return;
    const action = el.dataset.action;

    try {
      if (action === "toggle-lang") return toggleLang();
      if (action === "close-modal") return closeModal();
      if (action === "close-modal-bg" && e.target === el) return closeModal();
      if (action === "open-drawer") { state.drawerOpen = true; return render(); }
      if (action === "close-drawer") { state.drawerOpen = false; return render(); }
      if (action === "go-landing") { state.view = "landing"; return render(); }
      if (action === "go-login") { state.view = "login"; return render(); }
      if (action === "go-hub") {
        if (!state.auth?.authenticated) { state.view = "login"; return render(); }
        if (!state.auth?.authorized) { state.view = "denied"; return render(); }
        state.view = "hub";
        state.activeGuildId = null;
        state.drawerOpen = false;
        return render();
      }
      if (action === "logout") {
        await api("/api/logout", "POST").catch(() => {});
        window.location.href = "/";
        return;
      }
      if (action === "hub-tab") return await switchHubTab(el.dataset.tab);
      if (action === "enter-guild") return await enterGuild(el.dataset.id);
      if (action === "guild-tab") return await switchGuildTab(el.dataset.tab);
      if (action === "cmd-filter") { state.cmdFilter = el.dataset.val; return render(); }
      if (action === "gw-filter") { state.gwFilter = el.dataset.val; return render(); }
      if (action === "level-subtab") { state.levelSubTab = el.dataset.val; return render(); }
      if (action === "bl-filter") { state.blFilter = el.dataset.val; return render(); }
      if (action === "open-bl-modal") return openBlacklistModal(el.dataset.scope);

      if (action === "edit-member") return openEditMemberModal(el.dataset.id, el.dataset.name, el.dataset.level);
      if (action === "reset-member") {
        const userId = el.dataset.id;
        return openModal(
          t("reset"),
          `<p style="color:var(--text-secondary);">${esc(t("confirmResetUser"))}</p>`,
          async () => {
            await api(`/api/guilds/${state.activeGuildId}/levels/user`, "POST", { action: "reset", userId });
            toast(t("actionOk"));
            await loadTabData(state.activeGuildId, "levels", true);
            render();
          },
          t("confirm"),
          "btn-danger",
        );
      }
      if (action === "save-level-config") {
        await api(`/api/guilds/${state.activeGuildId}/levels/config`, "POST", {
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
        });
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
        await api(`/api/guilds/${state.activeGuildId}/levels/role`, "POST", { level: Number(el.dataset.level), roleId: "" });
        toast(t("actionOk"));
        await loadTabData(state.activeGuildId, "levels", true);
        return render();
      }
      if (action === "add-lvl-bl-channel") {
        const channelId = document.getElementById("lvl-bl-channel-select").value;
        if (!channelId) return;
        await api(`/api/guilds/${state.activeGuildId}/levels/blacklist-channel`, "POST", { channelId, action: "add" });
        toast(t("savedOk"));
        await loadTabData(state.activeGuildId, "levels", true);
        return render();
      }
      if (action === "del-lvl-bl-channel") {
        await api(`/api/guilds/${state.activeGuildId}/levels/blacklist-channel`, "POST", { channelId: el.dataset.id, action: "remove" });
        toast(t("actionOk"));
        await loadTabData(state.activeGuildId, "levels", true);
        return render();
      }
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
          `<p style="color:var(--text-secondary);">${esc(t("confirmResetLogs"))}</p>`,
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
          .map((c) => `<option value="${esc(c.id)}" ${el.dataset.ch === c.id ? "selected" : ""}>#${esc(c.name)}</option>`)
          .join("");
        return openModal(
          `${t("customize")}: ${ev}`,
          `
            <div class="field" style="margin-bottom:14px;">
              <label>${esc(t("customChannel"))}</label>
              <select class="select" id="modal-log-ch"><option value="">${esc(t("selectChannel"))}</option>${chOpts}</select>
            </div>
            <div class="field">
              <label>${esc(t("customColor"))}</label>
              <input class="input" type="text" id="modal-log-col" placeholder="#5865F2" value="${esc(el.dataset.col || "")}" />
            </div>
          `,
          async (root) => {
            await api(`/api/guilds/${state.activeGuildId}/logs/event`, "POST", {
              eventType: ev,
              channel: root.querySelector("#modal-log-ch").value,
              color: root.querySelector("#modal-log-col").value.trim(),
            });
            toast(t("savedOk"));
            await loadTabData(state.activeGuildId, "logs", true);
            render();
          },
        );
      }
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
          return openModal(t("delete"), `<p style="color:var(--text-secondary);">${esc(t("confirmDeleteGw"))}</p>`, exec, t("delete"), "btn-danger");
        }
        return await exec();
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

  async function init() {
    applyLangDir();
    try {
      const me = await fetch("/api/auth/me", { credentials: "same-origin" }).then((r) => r.json());
      state.auth = me;
      if (!localStorage.getItem("djs_dash_lang") && me.defaultLang) {
        state.lang = me.defaultLang;
        applyLangDir();
      }
      const params = new URLSearchParams(window.location.search);
      const pathname = window.location.pathname;
      if (params.has("authError") || pathname === "/login") {
        state.view = "login";
      } else if (me.authenticated) {
        state.view = me.authorized ? "hub" : "denied";
      } else {
        state.view = "landing";
      }
      render();
    } catch {
      state.auth = { authenticated: false, bot: { botName: "DJS-Builder" } };
      state.view = "landing";
      render();
    }
  }

  init();
})();
