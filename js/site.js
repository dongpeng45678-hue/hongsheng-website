/* ==========================================================================
   HONGSHENG (泓昇) — Multi-Page Corporate Website Engine
   Shared Header/Footer, Cross-Page Trilingual i18n (Default: zh-HK),
   Home Kinetic Stage, Insights Reader & Contact Routing Form
   ========================================================================== */

(function () {
  "use strict";

  const PAGE = document.body.getAttribute("data-page") || "home";
  let currentLang = "zh-HK";
  const WA_AUDIT_URL = "https://wa.me/85253196902?text=%E4%BD%A0%E5%A5%BD%EF%BC%8C%E6%83%B3%E5%85%8D%E8%B2%BB%E6%9F%A5%E4%B8%8B%E6%88%91%E9%96%93%E9%A6%99%E6%B8%AF%E9%A4%90%E5%BB%B3%EF%BC%8F%E9%85%92%E5%90%A7%20500%20%E7%B1%B3%E5%85%A7%E7%AB%B6%E5%93%81%E8%A8%BA%E6%96%B7%EF%BC%8C%E5%BA%97%E5%90%8D%E4%BF%82%EF%BC%9A";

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
      ft_headline: '把好門店，<br>交給懂增長的團隊<span class="dot">.</span>',
      ft_cta: "免費預約同商圈診斷 →",
      ft_col_nav: "網站導覽",
      ft_col_srv: "核心能力",
      ft_col_off: "四城直營網絡",
      ft_s1: "小紅書增長運營",
      ft_s2: "抖音本地生活",
      ft_s3: "大眾點評精細運營",
      ft_s4: "Meta 與 GEO 協同",
      ft_hk_t: "香港 · 銷售服務中心",
      ft_hk_d: "荔枝角 · 簽約與現場實勘",
      ft_sz_t: "深圳 · 集團總部",
      ft_sz_d: "羅湖大劇院 · 跨城調度中樞",
      ft_bj_t: "北京 · 核心運營中心",
      ft_bj_d: "10 年一線平台專家操盤",
      ft_gz_t: "廣州 · 技術與數據中心",
      ft_gz_d: "40,000+ 港店庫與 AI 監測",
      ft_mail_t: "商務合作與諮詢",
      ft_mail_d: "電郵或 WhatsApp · 1 個工作日內回覆",
      ft_wa: "WhatsApp 即時諮詢 →",
      ft_privacy: "私隱政策",
      ft_copy: "© 2026 香港兩萬五科技有限公司 · 泓昇運營 AquaRise Ops",
      sticky_lbl: "只需店名 · 1 日免費領 3 頁報告",
      sticky_cta: "WhatsApp 查競品 →"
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
      ft_headline: '把好门店，<br>交给懂增长的团队<span class="dot">.</span>',
      ft_cta: "免费预约同商圈诊断 →",
      ft_col_nav: "网站导览",
      ft_col_srv: "核心能力",
      ft_col_off: "四城直营网络",
      ft_s1: "小红书增长运营",
      ft_s2: "抖音本地生活",
      ft_s3: "大众点评精细运营",
      ft_s4: "Meta 与 GEO 协同",
      ft_hk_t: "香港 · 销售服务中心",
      ft_hk_d: "荔枝角 · 签约与现场实勘",
      ft_sz_t: "深圳 · 集团总部",
      ft_sz_d: "罗湖大剧院 · 跨城调度中枢",
      ft_bj_t: "北京 · 核心运营中心",
      ft_bj_d: "10 年一线平台专家操盘",
      ft_gz_t: "广州 · 技术与数据中心",
      ft_gz_d: "40,000+ 港店库与 AI 监测",
      ft_mail_t: "商务合作与咨询",
      ft_mail_d: "邮件或 WhatsApp · 1 个工作日内回复",
      ft_wa: "WhatsApp 即时咨询 →",
      ft_privacy: "隐私政策",
      ft_copy: "© 2026 香港两万五科技有限公司 · 泓昇运营 AquaRise Ops",
      sticky_lbl: "只需店名 · 1 日免费领 3 页报告",
      sticky_cta: "WhatsApp 查竞品 →"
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
      ft_headline: 'BUILD LASTING<br>LOCAL GROWTH<span class="dot">.</span>',
      ft_cta: "Request Free District Audit →",
      ft_col_nav: "Navigation",
      ft_col_srv: "Capabilities",
      ft_col_off: "Four-City Network",
      ft_s1: "Xiaohongshu Growth",
      ft_s2: "Douyin Local Life",
      ft_s3: "Dazhong Dianping",
      ft_s4: "Meta & GEO Systems",
      ft_hk_t: "Hong Kong · Sales & Field",
      ft_hk_d: "Lai Chi Kok · Contracting & On-Site",
      ft_sz_t: "Shenzhen · Group HQ",
      ft_sz_d: "Luohu · Cross-City Dispatch Hub",
      ft_bj_t: "Beijing · Core Ops Center",
      ft_bj_d: "10-Yr Platform Veteran Team",
      ft_gz_t: "Guangzhou · Tech & Data",
      ft_gz_d: "40,000+ HK Venue DB & AI Lab",
      ft_mail_t: "New Business & Inquiries",
      ft_mail_d: "Email or WhatsApp · Replies in 1 business day",
      ft_wa: "Chat on WhatsApp →",
      ft_privacy: "Privacy Policy",
      ft_copy: "© 2026 香港兩萬五科技有限公司 · AQUARISE OPS",
      sticky_lbl: "Send venue name · Free 3-page audit",
      sticky_cta: "WhatsApp Audit →"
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
              <a href="${withLang("sectors.html")}" class="${PAGE === "sectors" ? "active" : ""}">${t.nav_sectors}</a>
              <a href="${withLang("services.html")}" class="${PAGE === "services" ? "active" : ""}">${t.nav_services}</a>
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
              <button type="button" class="menu-toggle" id="menuToggle" aria-label="菜單">☰</button>
            </div>
          </div>
        </header>
        <div class="mobile-nav" id="mobileNav">
          <a href="${withLang("index.html")}" class="${PAGE === "home" ? "active" : ""}">${t.nav_home}</a>
          <a href="${withLang("sectors.html")}" class="${PAGE === "sectors" ? "active" : ""}">${t.nav_sectors}</a>
          <a href="${withLang("services.html")}" class="${PAGE === "services" ? "active" : ""}">${t.nav_services}</a>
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
                <a href="${withLang("contact.html")}" class="btn-red">${t.ft_cta}</a>
              </div>
              <div>
                <div class="ft-col-lbl">${t.ft_col_nav}</div>
                <ul class="ft-links">
                  <li><a href="${withLang("index.html")}">${t.nav_home}</a></li>
                  <li><a href="${withLang("sectors.html")}">${t.nav_sectors}</a></li>
                  <li><a href="${withLang("services.html")}">${t.nav_services}</a></li>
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
                  <div><a href="https://wa.me/85253196902?text=%E4%BD%A0%E5%A5%BD%EF%BC%8C%E6%83%B3%E9%A0%90%E7%B4%84%E6%B3%93%E6%98%87%E9%81%8B%E7%87%9F%E5%90%8C%E5%95%86%E5%9C%88%E5%85%8D%E8%B2%BB%E7%AB%B6%E5%93%81%E8%A8%BA%E6%96%B7%E3%80%82" target="_blank" rel="noopener" style="color:#6EE7A0;font-weight:600;font-size:13px;">${t.ft_wa}</a></div>
                  <div style="font-size:12px;margin-top:4px;">${t.ft_mail_d}</div>
                </div>
              </div>
            </div>
            <div class="ft-bottom">
              <a href="${withLang("index.html")}" class="ft-brand">
                <img src="assets/brand/hongsheng-mark-dark.svg" alt="泓昇">
                <span>${t.ft_brand}</span>
              </a>
              <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;">
                <a href="${withLang("privacy.html")}" style="color:#A2A8B5;border-bottom:1px solid rgba(255,255,255,0.22);padding-bottom:1px;">${t.ft_privacy}</a>
                <span>${t.ft_copy}</span>
              </div>
            </div>
          </div>
        </footer>
        ${PAGE !== "contact" ? `<div class="mobile-sticky-wa" id="mobileStickyWa"><span>${t.sticky_lbl}</span><a href="${WA_AUDIT_URL}" target="_blank" rel="noopener" id="stickyWaBtn">${t.sticky_cta}</a></div>` : ""}
      `;
    }
  }

  function applyPageI18n() {
    document.documentElement.lang = currentLang;
    const dict = (window.PAGE_I18N && window.PAGE_I18N[currentLang]) || {};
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

  // Expose helper
  window.HS = {
    getLang: () => currentLang,
    withLang
  };

  // ==================== HOME CANVAS (ONLY ON HOME PAGE) ====================
  function initHomeCanvas() {
    const canvas = document.getElementById("kineticCanvas");
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");
    const modeBtns = document.querySelectorAll("[data-stage-mode]");
    const kickerEl = document.getElementById("stageKicker");
    const bigEl = document.getElementById("stageBig");
    let mode = new URLSearchParams(window.location.search).get("stage") === "grid" ? "grid" : "flow";
    let mx = 0.5, my = 0.5;
    let w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    let tick = 80;

    function syncStageCopy() {
      const dict = (window.PAGE_I18N && window.PAGE_I18N[currentLang]) || {};
      if (kickerEl) kickerEl.textContent = mode === "flow" ? (dict.st_k || "") : (dict.st_k_grid || "");
      if (bigEl) bigEl.textContent = mode === "flow" ? (dict.st_b || "") : (dict.st_b_grid || "");
      modeBtns.forEach(b => {
        b.classList.toggle("active", b.getAttribute("data-stage-mode") === mode);
      });
    }

    modeBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        mode = btn.getAttribute("data-stage-mode") || "flow";
        syncStageCopy();
      });
    });

    // Re-sync stage copy whenever user switches language
    const prevLangHook = window.onLangChange;
    window.onLangChange = function (lang, wl) {
      if (typeof prevLangHook === "function") prevLangHook(lang, wl);
      syncStageCopy();
    };
    syncStageCopy();

    function resize() {
      const r = canvas.parentElement.getBoundingClientRect();
      w = Math.max(300, Math.floor(r.width));
      h = Math.max(260, Math.floor(r.height));
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);
    canvas.parentElement.addEventListener("mousemove", e => {
      const r = canvas.parentElement.getBoundingClientRect();
      mx = (e.clientX - r.left) / r.width;
      my = (e.clientY - r.top) / r.height;
    });

    const signals = Array.from({ length: 26 }, (_, i) => ({
      lane: (i % 7) - 3,
      phase: (i * 0.137) % 1,
      speed: 0.002 + (i % 4) * 0.0005,
      red: i % 3 === 0
    }));

    const hubs = [
      { x: 0.22, y: 0.34, label: "TSIM SHA TSUI · 尖沙咀" },
      { x: 0.42, y: 0.66, label: "CENTRAL · 中環" },
      { x: 0.66, y: 0.32, label: "CAUSEWAY BAY · 銅鑼灣" },
      { x: 0.80, y: 0.64, label: "MONG KOK · 旺角" }
    ];

    function draw() {
      tick += 0.014;
      ctx.fillStyle = "#0B0C0F";
      ctx.fillRect(0, 0, w, h);

      if (mode === "flow") {
        const cols = [0.12, 0.37, 0.63, 0.88];
        const lbls = ["01 SEARCH", "02 SEEDING", "03 TRUST", "04 FOOTFALL"];
        ctx.strokeStyle = "rgba(255,255,255,0.06)";
        ctx.lineWidth = 1;
        for (let i = 0; i < cols.length; i++) {
          const sx = w * cols[i];
          ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx, h); ctx.stroke();
          if (w > 560) {
            ctx.fillStyle = i === 3 ? "rgba(220,75,58,0.75)" : "rgba(255,255,255,0.28)";
            ctx.font = "600 10px 'SF Mono', Menlo, monospace";
            ctx.fillText(lbls[i], sx + 8, 66);
          }
        }

        const cy = h * 0.52 + (my - 0.5) * 14;
        for (let l = -3; l <= 3; l++) {
          ctx.beginPath();
          ctx.strokeStyle = (l === 0 || l === -2 || l === 2) ? "rgba(220,75,58,0.34)" : "rgba(255,255,255,0.09)";
          ctx.lineWidth = l === 0 ? 1.7 : 1;
          for (let x = 0; x <= w; x += 14) {
            const p = x / w;
            const spread = 1 - Math.pow(p, 1.35) * 0.86;
            const wave = Math.sin(p * 6 - tick * 1.35 + l * 0.7) * (9 * spread);
            const y = cy + l * (h * 0.115) * spread + wave;
            if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
        signals.forEach(s => {
          const p = (s.phase + tick * s.speed * 18) % 1;
          const x = p * w;
          const spread = 1 - Math.pow(p, 1.35) * 0.86;
          const wave = Math.sin(p * 6 - tick * 1.35 + s.lane * 0.7) * (9 * spread);
          const y = cy + s.lane * (h * 0.115) * spread + wave;
          ctx.fillStyle = s.red ? "#DC4B3A" : "rgba(255,255,255,0.72)";
          ctx.beginPath(); ctx.arc(x, y, s.red ? 3 : 2, 0, Math.PI * 2); ctx.fill();
        });
        const fx = w * 0.88;
        ctx.strokeStyle = "rgba(220,75,58,0.45)";
        ctx.beginPath(); ctx.arc(fx, cy, 18 + Math.sin(tick * 2.2) * 5, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = "#DC4B3A";
        ctx.beginPath(); ctx.arc(fx, cy, 4.2, 0, Math.PI * 2); ctx.fill();
      } else {
        // Live Hong Kong District Data Matrix with pulsing core commercial hubs
        const gx = 18, gy = 8;
        ctx.strokeStyle = "rgba(255,255,255,0.045)";
        ctx.lineWidth = 1;
        for (let c = 1; c <= gx; c++) {
          const x = (w / (gx + 1)) * c;
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        }
        for (let r = 1; r <= gy; r++) {
          const y = (h / (gy + 1)) * r;
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }
        for (let r = 1; r <= gy; r++) {
          for (let c = 1; c <= gx; c++) {
            const x = (w / (gx + 1)) * c;
            const y = (h / (gy + 1)) * r;
            const active = Math.hypot(x - mx * w, y - my * h) < 120 || ((r * 7 + c * 3) % 13 === 0);
            ctx.fillStyle = active ? "rgba(220,75,58,0.8)" : "rgba(255,255,255,0.18)";
            const sz = active ? 4.5 : 2;
            ctx.fillRect(x - sz / 2, y - sz / 2, sz, sz);
          }
        }
        // Connect the 4 core Hong Kong district hubs
        ctx.strokeStyle = "rgba(220,75,58,0.36)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        hubs.forEach((hb, idx) => {
          const hx = hb.x * w, hy = hb.y * h;
          if (idx === 0) ctx.moveTo(hx, hy); else ctx.lineTo(hx, hy);
        });
        ctx.stroke();

        hubs.forEach((hb, idx) => {
          const hx = hb.x * w, hy = hb.y * h;
          const pulse = 14 + Math.sin(tick * 2 + idx * 1.4) * 5;
          ctx.strokeStyle = "rgba(220,75,58,0.55)";
          ctx.beginPath(); ctx.arc(hx, hy, pulse, 0, Math.PI * 2); ctx.stroke();
          ctx.fillStyle = "#DC4B3A";
          ctx.beginPath(); ctx.arc(hx, hy, 4.5, 0, Math.PI * 2); ctx.fill();
          if (w > 460) {
            ctx.fillStyle = "rgba(255,255,255,0.72)";
            ctx.font = "600 10px 'SF Mono', Menlo, 'PingFang HK', sans-serif";
            ctx.fillText(hb.label, hx + 12, hy + 4);
          }
        });
      }
      requestAnimationFrame(draw);
    }
    draw();
  }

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

  function initStickyWa() {
    if (PAGE === "contact") return;
    const sync = () => {
      const bar = document.getElementById("mobileStickyWa");
      if (!bar) return;
      bar.classList.toggle("show", window.scrollY > 360);
    };
    window.addEventListener("scroll", sync, { passive: true });
    sync();
  }

  // Boot
  currentLang = detectLang();
  renderChrome();
  applyPageI18n();
  initHomeCanvas();
  initEventTelemetry();
  initStickyWa();
})();
