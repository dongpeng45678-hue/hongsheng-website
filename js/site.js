/* ==========================================================================
   HONGSHENG (泓昇) — Multi-Page Corporate Website Engine
   Shared Header/Footer, Cross-Page Trilingual i18n (Default: zh-HK),
   Mobile Scroll Sticky WhatsApp Bar & Cookie-Free Event Telemetry
   ========================================================================== */

(function () {
  "use strict";

  const PAGE = document.body.getAttribute("data-page") || "home";
  let currentLang = "zh-HK";

  const WA_URLS = {
    "zh-HK": "https://wa.me/85253196902?text=%E4%BD%A0%E5%A5%BD%EF%BC%8C%E6%83%B3%E5%85%8D%E8%B2%BB%E9%A0%98%E5%8F%96%E9%A6%99%E6%B8%AF%E9%A4%90%E5%BB%B3%EF%BC%8F%E9%85%92%E5%90%A7%203%20%E9%A0%81%E5%90%8C%E5%95%86%E5%9C%88%E7%AB%B6%E5%93%81%E8%A8%BA%E6%96%B7%EF%BC%8C%E9%96%80%E5%BA%97%E5%90%8D%E7%A8%B1%EF%BC%9A",
    "zh-CN": "https://wa.me/85253196902?text=%E4%BD%A0%E5%A5%BD%EF%BC%8C%E6%83%B3%E5%85%8D%E8%B4%B9%E9%A2%86%E5%8F%96%E9%A6%99%E6%B8%AF%E9%A4%90%E5%8E%85%EF%BC%8F%E9%85%92%E5%90%A7%203%20%E9%A1%B5%E5%90%8C%E5%95%86%E5%9C%88%E7%AB%9E%E5%93%81%E8%AF%8A%E6%96%AD%EF%BC%8C%E9%97%A8%E5%BA%97%E5%90%8D%E7%A7%B0%EF%BC%9A",
    "en": "https://wa.me/85253196902?text=Hello%2C%20I%20would%20like%20to%20request%20a%20free%203-page%20Hong%20Kong%20dining%2Fbar%20district%20audit.%20Venue%20name%3A%20"
  };

  const COMMON = {
    "zh-HK": {
      nav_home: "首頁",
      nav_services: "核心服務",
      nav_sectors: "行業實踐",
      nav_insights: "研究洞察",
      nav_about: "公司簡介",
      brand_primary: "泓昇運營",
      brand_secondary: "AquaRise Ops",
      ft_brand: "泓昇運營 · AquaRise Ops",
      nav_contact: "聯絡我們",
      ft_headline: '幫香港餐廳與酒吧，<br>建立長期穩定客流<span class="dot">.</span>',
      ft_cta: "免費領取 3 頁同商圈診斷 →",
      ft_col_nav: "網站導覽",
      ft_col_srv: "核心能力",
      ft_col_off: "四城直營網絡",
      ft_s1: "小紅書系統營運",
      ft_s2: "抖音本地生活",
      ft_s3: "大眾點評精細營運",
      ft_s4: "Meta 及雙地圖整合",
      ft_hk_t: "香港 · 簽約及門店服務中心",
      ft_hk_d: "荔枝角 · 簽約、實勘拍攝與售後",
      ft_sz_t: "深圳 · 跨城協調調度中心",
      ft_sz_d: "羅湖 · 排期協調與跨城品控",
      ft_bj_t: "北京 · 核心營運中心",
      ft_bj_d: "十年一線平台實戰團隊主理",
      ft_gz_t: "廣州 · 技術與數據中心",
      ft_gz_d: "40,000+ 香港門店數據庫研發",
      ft_mail_t: "商務合作與諮詢",
      ft_mail_d: "WhatsApp 或電郵 · 1 個工作日內回覆",
      ft_wa: "WhatsApp 即時免費診斷 →",
      ft_privacy: "私隱政策",
      ft_copy: "© 2026 香港兩萬五科技有限公司 · 泓昇運營 AquaRise Ops",
      sticky_lbl: "提供門店名稱 · 免費領 3 頁診斷",
      sticky_cta: "WhatsApp 查詢 →"
    },
    "zh-CN": {
      nav_home: "首页",
      nav_services: "核心服务",
      nav_sectors: "行业实践",
      nav_insights: "研究洞察",
      nav_about: "公司简介",
      brand_primary: "泓昇运营",
      brand_secondary: "AquaRise Ops",
      ft_brand: "泓昇运营 · AquaRise Ops",
      nav_contact: "联系我们",
      ft_headline: '帮香港餐厅与酒吧，<br>建立长期稳定客流<span class="dot">.</span>',
      ft_cta: "免费领取 3 页同商圈诊断 →",
      ft_col_nav: "网站导览",
      ft_col_srv: "核心能力",
      ft_col_off: "四城直营网络",
      ft_s1: "小红书系统运营",
      ft_s2: "抖音本地生活",
      ft_s3: "大众点评精细运营",
      ft_s4: "Meta 及双地图整合",
      ft_hk_t: "香港 · 签约及门店服务中心",
      ft_hk_d: "荔枝角 · 签约、实勘拍摄与售后",
      ft_sz_t: "深圳 · 跨城协调调度中心",
      ft_sz_d: "罗湖 · 排期协调与跨城品控",
      ft_bj_t: "北京 · 核心运营中心",
      ft_bj_d: "十年一线平台实战团队主理",
      ft_gz_t: "广州 · 技术与数据中心",
      ft_gz_d: "40,000+ 香港门店数据库研发",
      ft_mail_t: "商务合作与咨询",
      ft_mail_d: "WhatsApp 或邮件 · 1 个工作日内回复",
      ft_wa: "WhatsApp 即时免费诊断 →",
      ft_privacy: "隐私政策",
      ft_copy: "© 2026 香港两万五科技有限公司 · 泓昇运营 AquaRise Ops",
      sticky_lbl: "提供门店名称 · 免费领 3 页诊断",
      sticky_cta: "WhatsApp 咨询 →"
    },
    "en": {
      nav_home: "Home",
      nav_services: "Services",
      nav_sectors: "Sectors",
      nav_insights: "Insights",
      nav_about: "Company",
      brand_primary: "AquaRise Ops",
      brand_secondary: "泓昇運營",
      ft_brand: "AquaRise Ops · 泓昇運營",
      nav_contact: "Contact Us",
      ft_headline: 'BUILD STEADY GUEST<br>FLOW FOR HK VENUES<span class="dot">.</span>',
      ft_cta: "Get Free 3-Page District Audit →",
      ft_col_nav: "Navigation",
      ft_col_srv: "Capabilities",
      ft_col_off: "Four-City Network",
      ft_s1: "Xiaohongshu Systems",
      ft_s2: "Douyin Local Life",
      ft_s3: "Dazhong Dianping",
      ft_s4: "Meta & Dual-Map Sync",
      ft_hk_t: "Hong Kong · Sales & Field",
      ft_hk_d: "Lai Chi Kok · Contracting & On-Site",
      ft_sz_t: "Shenzhen · Dispatch Hub",
      ft_sz_d: "Luohu · Cross-City QA & Scheduling",
      ft_bj_t: "Beijing · Core Ops Center",
      ft_bj_d: "10-Yr Platform Veteran Team",
      ft_gz_t: "Guangzhou · Tech & Data",
      ft_gz_d: "40,000+ HK Venue Database",
      ft_mail_t: "New Business & Inquiries",
      ft_mail_d: "WhatsApp or Email · Replies in 1 business day",
      ft_wa: "WhatsApp Free Audit →",
      ft_privacy: "Privacy Policy",
      ft_copy: "© 2026 香港兩萬五科技有限公司 · AQUARISE OPS",
      sticky_lbl: "Send venue name · Free 3-page audit",
      sticky_cta: "WhatsApp Us →"
    }
  };

  function detectLang() {
    const q = new URLSearchParams(window.location.search).get("lang");
    if (q && COMMON[q]) {
      try { sessionStorage.setItem("hs_lang", q); } catch (_) {}
      return q;
    }
    try {
      const saved = sessionStorage.getItem("hs_lang");
      if (saved && COMMON[saved]) return saved;
    } catch (_) {}
    return "zh-HK";
  }

  function withLang(href) {
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("http")) return href;
    const [baseHashSplit, hash] = href.split("#");
    const [path, qs] = baseHashSplit.split("?");
    const params = new URLSearchParams(qs || "");
    if (currentLang === "zh-HK") {
      params.delete("lang");
    } else {
      params.set("lang", currentLang);
    }
    const qStr = params.toString();
    return path + (qStr ? "?" + qStr : "") + (hash ? "#" + hash : "");
  }

  function renderChrome() {
    const t = COMMON[currentLang];
    const waUrl = WA_URLS[currentLang] || WA_URLS["zh-HK"];
    const header = document.getElementById("siteHeader");
    if (header) {
      header.innerHTML = `
        <header class="nav">
          <div class="wrap nav-inner">
            <a href="${withLang("index.html")}" class="brand" aria-label="泓昇運營 AquaRise Ops">
              <img src="assets/brand/hongsheng-mark-light.svg" alt="泓昇運營 AquaRise Ops">
              <span class="brand-text">
                <span class="brand-cn">${t.brand_primary}</span>
                <span class="brand-en">${t.brand_secondary}</span>
              </span>
            </a>

            <nav class="nav-mid" aria-label="主導航">
              <a href="${withLang("index.html")}" class="${PAGE === "home" ? "active" : ""}">${t.nav_home}</a>
              <a href="${withLang("services.html")}" class="${PAGE === "services" ? "active" : ""}">${t.nav_services}</a>
              <a href="${withLang("sectors.html")}" class="${PAGE === "sectors" ? "active" : ""}">${t.nav_sectors}</a>
              <a href="${withLang("insights.html")}" class="${PAGE === "insights" ? "active" : ""}">${t.nav_insights}</a>
              <a href="${withLang("about.html")}" class="${PAGE === "about" ? "active" : ""}">${t.nav_about}</a>
            </nav>

            <div class="nav-right">
              <div class="lang-pill" role="group" aria-label="語言切換">
                <button type="button" class="lang-btn ${currentLang === "zh-HK" ? "active" : ""}" data-lang="zh-HK">繁</button>
                <button type="button" class="lang-btn ${currentLang === "zh-CN" ? "active" : ""}" data-lang="zh-CN">简</button>
                <button type="button" class="lang-btn ${currentLang === "en" ? "active" : ""}" data-lang="en">EN</button>
              </div>
              <a href="${withLang("contact.html")}" class="nav-contact">${t.nav_contact}</a>
              <button type="button" class="menu-toggle" id="menuToggle" aria-label="選單">☰</button>
            </div>
          </div>
        </header>
        <div class="mobile-nav" id="mobileNav">
          <a href="${withLang("index.html")}" class="${PAGE === "home" ? "active" : ""}">${t.nav_home}</a>
          <a href="${withLang("services.html")}" class="${PAGE === "services" ? "active" : ""}">${t.nav_services}</a>
          <a href="${withLang("sectors.html")}" class="${PAGE === "sectors" ? "active" : ""}">${t.nav_sectors}</a>
          <a href="${withLang("insights.html")}" class="${PAGE === "insights" ? "active" : ""}">${t.nav_insights}</a>
          <a href="${withLang("about.html")}" class="${PAGE === "about" ? "active" : ""}">${t.nav_about}</a>
          <a href="${withLang("contact.html")}" class="${PAGE === "contact" ? "active" : ""}">${t.nav_contact}</a>
        </div>
      `;

      header.querySelectorAll(".lang-btn").forEach(btn => {
        btn.addEventListener("click", () => setLang(btn.getAttribute("data-lang")));
      });
      const mt = document.getElementById("menuToggle");
      const mn = document.getElementById("mobileNav");
      if (mt && mn) {
        mt.addEventListener("click", () => {
          const isOpen = mn.classList.toggle("open");
          mt.textContent = isOpen ? "×" : "☰";
          mt.setAttribute("aria-expanded", String(isOpen));
        });
      }
    }

    const footer = document.getElementById("siteFooter");
    if (footer) {
      footer.innerHTML = `
        <footer class="site-footer">
          <div class="wrap">
            <div class="ft-top">
              <div>
                <div class="ft-headline">${t.ft_headline}</div>
                <a href="${waUrl}" target="_blank" rel="noopener" class="btn-red" id="footerWaCta">${t.ft_cta}</a>
              </div>
              <div>
                <div class="ft-col-lbl">${t.ft_col_nav}</div>
                <ul class="ft-links">
                  <li><a href="${withLang("index.html")}">${t.nav_home}</a></li>
                  <li><a href="${withLang("services.html")}">${t.nav_services}</a></li>
                  <li><a href="${withLang("sectors.html")}">${t.nav_sectors}</a></li>
                  <li><a href="${withLang("insights.html")}">${t.nav_insights}</a></li>
                  <li><a href="${withLang("about.html")}">${t.nav_about}</a></li>
                  <li><a href="${withLang("contact.html")}">${t.nav_contact}</a></li>
                </ul>
              </div>
              <div>
                <div class="ft-col-lbl">${t.ft_col_srv}</div>
                <ul class="ft-links">
                  <li><a href="${withLang("services.html#xhs")}">${t.ft_s1}</a></li>
                  <li><a href="${withLang("services.html#douyin")}">${t.ft_s2}</a></li>
                  <li><a href="${withLang("services.html#dianping")}">${t.ft_s3}</a></li>
                  <li><a href="${withLang("services.html#metageo")}">${t.ft_s4}</a></li>
                </ul>
              </div>
              <div>
                <div class="ft-col-lbl">${t.ft_col_off}</div>
                <div class="ft-hubs">
                  <div class="ft-office"><b>${t.ft_hk_t}</b>${t.ft_hk_d}</div>
                  <div class="ft-office"><b>${t.ft_sz_t}</b>${t.ft_sz_d}</div>
                  <div class="ft-office"><b>${t.ft_bj_t}</b>${t.ft_bj_d}</div>
                  <div class="ft-office"><b>${t.ft_gz_t}</b>${t.ft_gz_d}</div>
                </div>
                <div class="ft-office">
                  <b>${t.ft_mail_t}</b>
                  <a href="mailto:partners@aquariseops.ai" class="mono" style="color:#FFFFFF;border-bottom:1px solid rgba(255,255,255,0.35);padding-bottom:2px;display:inline-block;margin:2px 0 6px;">partners@aquariseops.ai</a>
                  <div><a href="${waUrl}" target="_blank" rel="noopener" style="color:#6EE7A0;font-weight:600;font-size:13px;">${t.ft_wa}</a></div>
                  <div style="font-size:12px;margin-top:4px;">${t.ft_mail_d}</div>
                </div>
              </div>
            </div>
            <div class="ft-bottom">
              <a href="${withLang("index.html")}" class="ft-brand">
                <img src="assets/brand/hongsheng-mark-dark.svg" alt="泓昇運營">
                <span>${t.ft_brand}</span>
              </a>
              <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;">
                <a href="${withLang("privacy.html")}" style="color:#A2A8B5;border-bottom:1px solid rgba(255,255,255,0.22);padding-bottom:1px;">${t.ft_privacy}</a>
                <span>${t.ft_copy}</span>
              </div>
            </div>
          </div>
        </footer>
        ${PAGE !== "contact" ? `<div class="mobile-sticky-wa" id="mobileStickyWa" aria-label="WhatsApp 免費診斷"><span>${t.sticky_lbl}</span><a href="${waUrl}" target="_blank" rel="noopener" id="stickyWaBtn">${t.sticky_cta}</a></div>` : ""}
      `;
    }
    syncStickyWa();
  }

  function applyPageI18n() {
    document.documentElement.lang = currentLang;
    const dict = (window.PAGE_I18N && window.PAGE_I18N[currentLang]) || {};
    const waUrl = WA_URLS[currentLang] || WA_URLS["zh-HK"];
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.getAttribute("data-i18n");
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(el => {
      const k = el.getAttribute("data-i18n-html");
      if (dict[k] !== undefined) el.innerHTML = dict[k];
    });
    document.querySelectorAll("a[data-route]").forEach(a => {
      a.setAttribute("href", withLang(a.getAttribute("data-route")));
    });
    document.querySelectorAll("a[data-wa-audit]").forEach(a => {
      a.setAttribute("href", waUrl);
    });
    if (typeof window.onLangChange === "function") {
      window.onLangChange(currentLang, withLang);
    }
  }

  function setLang(lang) {
    if (!COMMON[lang]) lang = "zh-HK";
    currentLang = lang;
    try { sessionStorage.setItem("hs_lang", currentLang); } catch (_) {}
    try {
      const url = new URL(window.location.href);
      if (currentLang === "zh-HK") url.searchParams.delete("lang");
      else url.searchParams.set("lang", currentLang);
      window.history.replaceState({}, "", url.toString());
    } catch (_) {}
    renderChrome();
    applyPageI18n();
  }

  function syncStickyWa() {
    if (PAGE === "contact") return;
    const bar = document.getElementById("mobileStickyWa");
    if (!bar) return;
    bar.classList.toggle("show", window.scrollY > 360);
  }

  function initStickyWa() {
    if (PAGE === "contact") return;
    window.addEventListener("scroll", syncStickyWa, { passive: true });
    syncStickyWa();
  }

  // Expose helper
  window.HS = {
    getLang: () => currentLang,
    getWaUrl: () => WA_URLS[currentLang] || WA_URLS["zh-HK"],
    withLang
  };

  // Lightweight cookie-free click & conversion telemetry via Cloudflare Worker (/_event/<type>/<page>/<lang>/<target>)
  function trackEvent(type, target) {
    try {
      const clean = s => String(s || "none").replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 48);
      const url = `/_event/${clean(type)}/${clean(PAGE)}/${clean(currentLang)}/${clean(target)}?t=${Date.now()}`;
      if (navigator.sendBeacon) {
        navigator.sendBeacon(url);
      } else if (window.fetch) {
        fetch(url, { method: "POST", keepalive: true }).catch(() => {});
      }
    } catch (_) {}
  }

  function initEventTelemetry() {
    document.addEventListener("click", e => {
      const target = e.target && e.target.closest ? e.target.closest("a, button") : null;
      if (!target) return;
      const href = target.getAttribute("href") || "";
      const id = target.id || "";
      if (href.indexOf("wa.me") !== -1) {
        trackEvent("whatsapp", id || (target.closest("footer") ? "footer_wa" : "wa_link"));
      } else if (href.indexOf("mailto:") === 0) {
        trackEvent("mailto", id || (target.closest("footer") ? "footer_mail" : "mail_link"));
      } else if (id === "copyBriefBtn") {
        trackEvent("copy_brief", "contact_form");
      }
    }, true);

    document.addEventListener("submit", e => {
      if (e.target && e.target.id === "contactForm") {
        trackEvent("form_submit", "contact_form");
      }
    }, true);
  }

  // Boot
  currentLang = detectLang();
  renderChrome();
  applyPageI18n();
  initStickyWa();
  initEventTelemetry();
})();
