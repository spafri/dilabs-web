// DiLabs Frontend Controller — Auto-Language, 10s Product Matcher & Social Config
// DiLabs social profiles (confirmed handles)
const DILABS_SOCIAL = {
  tiktokHandle: "@dilabs3",
  instagramHandle: "@dilabshop",
  tiktokUrl: "https://www.tiktok.com/@dilabs3",
  instagramUrl: "https://www.instagram.com/dilabshop/",
  whatsappUrl: "https://wa.me/41783342445",
  phoneDisplay: "+41 78 334 24 45"
};

const DILABS_MATCHER_LINKS = {
  m1: {
    cta1Url: "https://buy.stripe.com/bJe9AT04r3IRbK6exm3Je00",
    cta2Url: "https://dilabs.gumroad.com/l/website-audit",
    cta1External: true,
    cta2External: true
  },
  m2: {
    cta1Url: "https://clip.dilabs.ch",
    cta2Url: "#products",
    cta1External: true,
    cta2External: false
  },
  m3: {
    cta1Url: "https://autopilot.dilabs.ch",
    cta2Url: "https://buy.stripe.com/bJe9AT04r3IRbK6exm3Je00",
    cta1External: true,
    cta2External: true
  },
  m4: {
    cta1Url: "https://dilabs.gumroad.com",
    cta2Url: "#bundles",
    cta1External: true,
    cta2External: false
  }
};

(function () {
  const SUPPORTED = ["en", "de", "fr", "it", "es"];
  const STORAGE_KEY = "dilabs_lang";
  let currentLang = "en";
  let activeMatch = "m1";

  function detectBrowserLang() {
    try {
      const urlLang = new URLSearchParams(window.location.search).get("lang");
      if (urlLang && SUPPORTED.includes(urlLang.toLowerCase().slice(0, 2))) {
        return urlLang.toLowerCase().slice(0, 2);
      }
    } catch (_) {}
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED.includes(saved)) return saved;
    } catch (_) {}
    const langs = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language || "en"];
    for (const raw of langs) {
      const code = String(raw || "").toLowerCase().slice(0, 2);
      if (SUPPORTED.includes(code)) return code;
    }
    return "en";
  }

  function t(key) {
    const dict = (window.DILABS_I18N && window.DILABS_I18N[currentLang]) || (window.DILABS_I18N && window.DILABS_I18N.en) || {};
    return dict[key] !== undefined ? dict[key] : key;
  }

  function renderMatcher() {
    const box = document.getElementById("matcher-result");
    if (!box) return;
    const prefix = "matcher." + activeMatch + ".";
    const links = DILABS_MATCHER_LINKS[activeMatch];

    const setEl = (id, key) => {
      const el = document.getElementById(id);
      if (el) el.textContent = t(prefix + key);
    };

    setEl("mr-badge", "badge");
    setEl("mr-title", "title");
    setEl("mr-desc", "desc");
    setEl("mr-b1", "b1");
    setEl("mr-b2", "b2");
    setEl("mr-b3", "b3");
    setEl("mr-price", "price");
    setEl("mr-sub", "sub");

    const cta1 = document.getElementById("mr-cta1");
    const cta2 = document.getElementById("mr-cta2");
    if (cta1) {
      cta1.textContent = t(prefix + "cta1");
      cta1.href = links.cta1Url;
      if (links.cta1External) {
        cta1.target = "_blank";
        cta1.rel = "noopener noreferrer";
      } else {
        cta1.removeAttribute("target");
        cta1.removeAttribute("rel");
      }
    }
    if (cta2) {
      cta2.textContent = t(prefix + "cta2");
      cta2.href = links.cta2Url;
      if (links.cta2External) {
        cta2.target = "_blank";
        cta2.rel = "noopener noreferrer";
      } else {
        cta2.removeAttribute("target");
        cta2.removeAttribute("rel");
      }
    }

    document.querySelectorAll("[data-match]").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-match") === activeMatch ? "true" : "false");
    });
  }

  function applyLanguage(lang, persist) {
    if (!SUPPORTED.includes(lang)) lang = "en";
    currentLang = lang;
    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) {}
    }

    document.documentElement.lang = lang === "de" ? "de-CH" : lang;

    const page = document.body.getAttribute("data-page") || "home";
    const LEGAL_PAGES = ["impressum", "privacy", "terms", "refund"];
    const titleKey = LEGAL_PAGES.includes(page) ? "meta." + page + "Title" : "meta.title";
    const descKey = LEGAL_PAGES.includes(page) ? "meta." + page + "Desc" : "meta.desc";
    document.title = t(titleKey);
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t(descKey));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang-btn") === lang ? "true" : "false");
    });

    renderMatcher();
  }

  function applySocialLinks() {
    document.querySelectorAll("[data-social='tiktok']").forEach((el) => {
      el.href = DILABS_SOCIAL.tiktokUrl;
    });
    document.querySelectorAll("[data-social='instagram']").forEach((el) => {
      el.href = DILABS_SOCIAL.instagramUrl;
    });
    document.querySelectorAll("[data-social='whatsapp']").forEach((el) => {
      el.href = DILABS_SOCIAL.whatsappUrl;
    });
    document.querySelectorAll("[data-social-handle]").forEach((el) => {
      const card = el.closest("[data-social]");
      const kind = el.getAttribute("data-social-handle") || (card && card.getAttribute("data-social"));
      if (kind === "tiktok") el.textContent = DILABS_SOCIAL.tiktokHandle;
      else if (kind === "instagram") el.textContent = DILABS_SOCIAL.instagramHandle;
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    applySocialLinks();

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", function () {
        applyLanguage(btn.getAttribute("data-lang-btn"), true);
      });
    });

    document.querySelectorAll("[data-match]").forEach((btn) => {
      btn.addEventListener("click", function () {
        activeMatch = btn.getAttribute("data-match");
        renderMatcher();
      });
    });

    applyLanguage(detectBrowserLang(), false);
  });
})();
