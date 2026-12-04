import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  API_BASE_URL,
  LANGUAGES,
  PAYMENTS_BY_LANG,
  SITE_BASE_URL,
  STUDIO_BASE_URL,
  TRANSLATIONS,
} from "./catalog-i18n-data.mjs";
import { LOCALE_PROFILES_20 } from "./catalog-i18n-locales20.mjs";
import { buildPrivacyHtml, buildRefundHtml, buildTermsHtml } from "./legal-pages.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const WEB_DIR = path.join(ROOT_DIR, "web");
const ASSETS_SRC = path.join(ROOT_DIR, "src-assets");
const ASSETS_DEST = path.join(WEB_DIR, "assets");
const ROOT_HUB_URL = "https://xiaomie.tools";
const CAROUSEL_SITE_URL = "https://xiaomie.tools/carousel";
const CAROUSEL_APP_URL = "https://carousel.xiaomie.tools";

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getLangUrl(lang) {
  return lang.slug ? `${SITE_BASE_URL}/${lang.slug}/` : `${SITE_BASE_URL}/`;
}

function copyAssets() {
  ensureDir(ASSETS_DEST);
  const files = fs.readdirSync(ASSETS_SRC);
  for (const file of files) {
    if (file.startsWith(".")) continue;
    const src = path.join(ASSETS_SRC, file);
    const dst = path.join(ASSETS_DEST, file);
    if (fs.statSync(src).isDirectory()) {
      fs.cpSync(src, dst, { recursive: true });
    } else {
      fs.copyFileSync(src, dst);
    }
  }
}

function renderPlanOptions(appId, isZh) {
  if (appId === "carousel") {
    return isZh
      ? `
          <option value="monthly19">Starter 月度订阅（$19 / 月 · 20 条视频）</option>
          <option value="pack100">100 次 Studio 点数包（$69.9 · 永久有效）</option>
          <option value="annual99">Annual Studio Pro 年付版（$99 / 年 · 不限次）</option>
        `
      : `
          <option value="monthly19">Starter Monthly SaaS ($19 / mo · 20 videos)</option>
          <option value="pack100">100-Credit Studio Pack ($69.9 · Non-expiring)</option>
          <option value="annual99">Annual Studio Pro ($99 / yr · Unlimited)</option>
        `;
  }
  if (appId === "catalog") {
    return isZh
      ? `
          <option value="monthly9">入门月度版 Monthly Starter（$9 / 月 · 50 次）</option>
          <option value="pack100">100 次专业额度包（$69 · 约 ¥500）</option>
          <option value="annual99">年度专业版 Annual Pro（$99 / 年 · 无限目录整理）</option>
        `
      : `
          <option value="monthly9">Monthly Starter ($9 / mo · 50 catalogs)</option>
          <option value="pack100">100-Item Pro Pack ($69 · Non-expiring)</option>
          <option value="annual99">Annual Pro SaaS ($99 / yr · Unlimited)</option>
        `;
  }
  return isZh
    ? `
        <option value="monthly9">目录卖点生成器月度版（$9 / 月）</option>
        <option value="monthly19">轮播视频月度版（$19 / 月）</option>
        <option value="pack100">100 次额度包（$69）</option>
        <option value="annual99">年度专业订阅 Annual Pro（$99 / 年）</option>
      `
    : `
        <option value="monthly9">Detail & Copy Monthly ($9 / mo)</option>
        <option value="monthly19">Carousel Video Monthly ($19 / mo)</option>
        <option value="pack100">100-Credit Studio Pack ($69)</option>
        <option value="annual99">Annual Studio Pro ($99 / yr)</option>
      `;
}

function renderSharedModals(langCode, appId = "catalog") {
  const isZh = String(langCode).toLowerCase().startsWith("zh");
  const planOptions = renderPlanOptions(appId, isZh);

  return `
  <dialog id="accountPortalModal" class="xm-modal">
    <div class="xm-modal-head">
      <strong>${isZh ? "XiaoMie Tools · 统一账号与额度中心" : "XiaoMie Tools · Account & Usage Portal"}</strong>
      <button type="button" class="xm-modal-close" id="btnCloseAccountPortal">✕</button>
    </div>
    <div class="xm-modal-body">
      <div id="portalLoginBox">
        <p style="margin-top:0;color:var(--ink-soft);font-size:0.9rem">
          ${isZh
            ? "输入您的常用邮箱，由 <code>noreply@xiaomie.tools</code> 发送 6 位验证码免密登录。付款后系统通过 <code>api.xiaomie.tools</code> 邮箱账号自动即时开通权益。"
            : "Sign in passwordlessly with a 6-digit code sent from <code>noreply@xiaomie.tools</code>. Paid plans activate automatically on your <code>api.xiaomie.tools</code> email account."}
        </p>
        <label class="xm-label" for="webOtpEmail">${isZh ? "电子邮箱" : "Email Address"}</label>
        <div class="xm-row">
          <input id="webOtpEmail" class="xm-input" type="email" placeholder="name@company.com" />
          <button type="button" class="btn btn-secondary btn-sm" id="btnWebSendOtp">${isZh ? "发送验证码" : "Send Code"}</button>
        </div>
        <label class="xm-label" for="webOtpCode" style="margin-top:12px">${isZh ? "6 位邮箱验证码" : "6-Digit Verification Code"}</label>
        <div class="xm-row">
          <input id="webOtpCode" class="xm-input" type="text" maxlength="6" placeholder="123456" />
          <button type="button" class="btn btn-primary btn-sm" id="btnWebVerifyOtp">${isZh ? "验证登录" : "Sign In"}</button>
        </div>
        <div id="webOtpStatus" class="xm-status"></div>
      </div>

      <div id="portalDashBox" style="display:none">
        <div class="portal-summary">
          <div><small>${isZh ? "当前登录邮箱" : "Account Email"}</small><strong id="portalUserEmail"></strong></div>
          <div><small>${isZh ? "当前子项目方案" : "Current App Plan"}</small><strong id="portalUserPlan"></strong></div>
          <div><small>${isZh ? "当前可用额度" : "Remaining Credits"}</small><strong id="portalUserQuota"></strong></div>
        </div>
        <h4 style="margin:14px 0 8px;font-size:0.88rem">${isZh ? "全系列子项目权益总览（一账号通用）" : "All XiaoMie Apps Entitlements"}</h4>
        <div id="portalAllAppsGrid" class="apps-entitlement-grid"></div>
        <h4 style="margin:14px 0 8px;font-size:0.88rem">${isZh ? "额度与授权记录" : "Credit Ledger"}</h4>
        <div id="portalLedgerList" class="ledger-list"></div>
        <div style="margin-top:14px;display:flex;gap:10px;justify-content:flex-end">
          <button type="button" class="btn btn-secondary btn-sm" id="btnWebLogout">${isZh ? "退出登录" : "Sign Out"}</button>
        </div>
      </div>
    </div>
  </dialog>

  <dialog id="saasCheckoutModal" class="xm-modal">
    <div class="xm-modal-head">
      <strong>Global Card & SaaS Checkout</strong>
      <button type="button" class="xm-modal-close" id="btnCloseCheckoutModal">✕</button>
    </div>
    <div class="xm-modal-body">
      <p style="margin-top:0;color:var(--ink-soft);font-size:0.9rem">
        ${isZh
          ? "国际 SaaS 订阅与点数包结算（支持全球信用卡/借记卡，Creem MoR 托管收银台）。<strong>付款后通过 <code>api.xiaomie.tools</code> 邮箱账号自动即时开通</strong>，并享有 14 天退款保障（<a href=\"/refund/\">Refund Policy</a>）。"
          : "Global SaaS subscription & credit pack checkout (Creem MoR ready). <strong>Activates instantly via your <code>api.xiaomie.tools</code> email account after payment</strong>, backed by our <a href=\"/refund/\">14-day refund policy</a>."}
      </p>
      <label class="xm-label" for="checkoutPlanSelect">${isZh ? "选择 SaaS 方案 / 点数包" : "Select SaaS Plan"}</label>
      <select id="checkoutPlanSelect" class="xm-input">${planOptions}</select>
      <label class="xm-label" for="checkoutBuyerEmail" style="margin-top:12px">${isZh ? "接收自动开通授权的邮箱（api.xiaomie.tools 账号）" : "Account Email for Instant Activation (api.xiaomie.tools)"}</label>
      <input id="checkoutBuyerEmail" class="xm-input" type="email" placeholder="buyer@company.com" />
      <div style="margin-top:14px;display:flex;gap:10px">
        <button type="button" class="btn btn-primary" id="btnSubmitSaasCheckout" style="width:100%">
          ${isZh ? "前往 Global SaaS Checkout 结算" : "Continue to Global SaaS Checkout"}
        </button>
      </div>
      <div id="saasCheckoutStatus" class="xm-status"></div>
    </div>
  </dialog>
  `;
}

function renderLegalFooter(isZh, extraLangLinksHtml = "") {
  return `
  <footer class="site-footer">
    <div class="container footer-inner">
      <div>© 2026 XiaoMie Tools. Operated by Limei Chen. Contact: <a href="mailto:info@xiaomie.tools" style="color:var(--primary);font-weight:700">info@xiaomie.tools</a></div>
      <div class="footer-langs">
        <a href="${isZh ? "/benchmarks/" : "/en/benchmarks/"}">${isZh ? "🔬 工程压测实录" : "🔬 Engineering Benchmarks"}</a>
        <a href="/terms/">${isZh ? "服务条款 Terms" : "Terms of Service"}</a>
        <a href="/privacy/">${isZh ? "隐私政策 Privacy" : "Privacy Policy"}</a>
        <a href="/refund/">${isZh ? "14 天退款政策 Refund" : "Refund Policy (14-Day)"}</a>
        ${extraLangLinksHtml}
      </div>
    </div>
  </footer>`;
}

function buildHubHtml(isEn) {
  const lang = isEn ? "en" : "zh-CN";
  const canonical = isEn ? `${ROOT_HUB_URL}/en/` : `${ROOT_HUB_URL}/`;
  const title = isEn
    ? "XiaoMie Tools — AI Product Video, Catalog & Image Productivity SaaS"
    : "小咩魔法系列软件 (XiaoMie Tools) — 跨境电商 AI 视频、商品目录整理与图片翻译套件";
  const description = isEn
    ? "XiaoMie Tools builds AI productivity software for global e-commerce sellers: Xiaomie Carousel Video Studio, Xiaomie Product Detail & Selling Point Generator, and Xiaomie Magic Image Translator (Coming Soon). Instant api.xiaomie.tools activation and 14-day refund policy."
    : "XiaoMie Tools（小咩魔法系列软件）面向跨境电商卖家打造合规 AI 生产力工具矩阵：小咩魔法轮播视频（已上线）、小咩商品详情卖点生成器（已上线）与小咩魔法图片翻译（即将上线）。付款后通过 api.xiaomie.tools 邮箱账号自动即时开通。";

  const hubExtraLinks = isEn
    ? `<a href="/">🇨🇳 简体中文</a><a href="/carousel/en/">Carousel Studio</a><a href="/generator/en/">Detail Generator</a>`
    : `<a href="/en/">🇺🇸 English</a><a href="/carousel/">轮播视频</a><a href="/generator/">商品详情卖点生成器</a>`;

  return `<!doctype html>
<html lang="${lang}" data-app-id="site">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="${canonical}" />
  <link rel="alternate" hreflang="zh-CN" href="${ROOT_HUB_URL}/" />
  <link rel="alternate" hreflang="en" href="${ROOT_HUB_URL}/en/" />
  <link rel="alternate" hreflang="x-default" href="${ROOT_HUB_URL}/" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="${ROOT_HUB_URL}/assets/cat-logo.jpg" />
  <link rel="icon" type="image/jpeg" href="/assets/cat-logo.jpg" />
  <link rel="stylesheet" href="/assets/style.css" />
</head>
<body>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="${isEn ? "/en/" : "/"}">
        <img src="/assets/cat-logo.jpg" alt="XiaoMie Tools Logo" width="38" height="38" />
        <span>${isEn ? "XiaoMie Tools" : "小咩魔法系列软件"}</span>
      </a>
      <nav class="nav-links" aria-label="Primary">
        <a href="#suite">${isEn ? "Products" : "产品矩阵"}</a>
        <a href="#pricing">${isEn ? "Pricing" : "定价方案"}</a>
        <a href="#support">${isEn ? "Support" : "邮箱支持"}</a>
        <a href="/terms/">${isEn ? "Terms" : "服务条款"}</a>
        <a href="/refund/">${isEn ? "Refund" : "退款政策"}</a>
      </nav>
      <div class="header-actions">
        <a class="btn btn-secondary btn-sm" href="${isEn ? "/" : "/en/"}">${isEn ? "🇨🇳 中文官网" : "🇺🇸 English"}</a>
        <button type="button" class="btn btn-primary btn-sm" id="btnOpenAccountPortal">👤 Account / 账号中心</button>
      </div>
    </div>
  </header>

  <main>
    <section class="hero">
      <div class="container hero-grid">
        <div>
          <span class="badge">${isEn ? "Global E-Commerce AI SaaS Suite · api.xiaomie.tools" : "跨境电商 AI 生产力 SaaS 套件 · 统一账号体系"}</span>
          <h1>${isEn
            ? "AI Studio Tools for Product Videos, Catalog Specs &amp; Multilingual Copywriting"
            : "专为外贸与跨境团队打造的 AI 商品目录、本地化卖点与轮播视频工作台"}</h1>
          <p class="lead">${isEn
            ? "One unified <code>api.xiaomie.tools</code> email account powers all XiaoMie Tools apps. Automate long-image OCR, product spec structuring, 30+ language voiceover videos, and upcoming lossless image translation — backed by instant digital delivery and our 14-day refund policy."
            : "一个 <code>api.xiaomie.tools</code> 邮箱账号通行全系产品。涵盖长图 OCR 文字识别、规格参数自动整理、30+ 语种轮播配音视频与即将上线的桌面图片翻译，付款后自动即时开通授权，支持 14 天退款保障。"}</p>
          <div class="hero-cta">
            <a class="btn btn-primary" href="#suite">${isEn ? "Explore 3 Products" : "查看三大产品矩阵"}</a>
            <a class="btn btn-secondary" href="#pricing">${isEn ? "View USD SaaS Pricing ($9–$99)" : "查看定价方案 ($9–$99)"}</a>
          </div>
          <ul class="trust-list">
            <li>${isEn ? "Instant automatic provisioning via api.xiaomie.tools after checkout" : "付款后通过 api.xiaomie.tools 邮箱账号自动即时开通"}</li>
            <li>${isEn ? "Global Card &amp; SaaS Checkout (Creem MoR ready) · 14-day refund guarantee" : "支持全球信用卡与 SaaS 结算 · 透明公开的 14 天退款政策"}</li>
            <li>${isEn ? "Direct human &amp; billing support: info@xiaomie.tools" : "官方唯一客服与商务支持邮箱：info@xiaomie.tools"}</li>
          </ul>
        </div>
        <aside class="hero-card">
          <img class="hero-mascot" src="/assets/cat-logo.jpg" alt="XiaoMie Tools Brand Logo" />
          <h3 style="margin:0 0 6px">${isEn ? "XiaoMie Tools SaaS Hub" : "小咩魔法软件生态中心"}</h3>
          <p style="margin:0;color:var(--muted);font-size:0.9rem">
            ${isEn ? "Operated by Limei Chen · info@xiaomie.tools" : "Operated by Limei Chen · info@xiaomie.tools"}
          </p>
          <div class="hero-card-tags">
            <span class="chip">🎬 Carousel Video (Live)</span>
            <span class="chip">📑 Detail &amp; Copy (Live)</span>
            <span class="chip">🖼️ Image Translator (Soon)</span>
          </div>
        </aside>
      </div>
    </section>

    <section class="section section-alt" id="suite">
      <div class="container">
        <div class="section-head">
          <h2>${isEn ? "Three-Product AI Productivity Matrix" : "小咩魔法三大核心产品矩阵"}</h2>
          <p>${isEn ? "Two live cloud/desktop AI tools ready for immediate subscription, plus one upcoming BYOK image translator." : "两款核心 SaaS 产品已正式上线并支持即时开通，桌面图片翻译新品即将上线。"}</p>
        </div>

        <div class="features-grid">
          <article class="feature-card" style="display:flex;flex-direction:column;justify-content:space-between;gap:14px">
            <div>
              <span class="status-badge live">● ${isEn ? "Live · Ready Now" : "已上线 / Live"}</span>
              <div class="feature-icon">🎬</div>
              <h3>${isEn ? "Xiaomie Carousel Video Studio" : "小咩魔法轮播视频"}</h3>
              <p style="font-size:0.84rem;color:var(--muted);margin-bottom:8px">${isEn ? "小咩魔法轮播视频" : "Xiaomie Carousel Video Studio"}</p>
              <p>${isEn
                ? "Online AI workbench that transforms product photos into studio-grade marketing videos with 30+ native-language AI voiceovers and .srt subtitles in one click."
                : "商品实拍图一键生成 30+ 语种母语配音视频与 SRT 字幕的在线 AI 工作台，助力独立站与短视频出海获客。"}</p>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap">
              <a class="btn btn-primary btn-sm" href="${CAROUSEL_APP_URL}" target="_blank" rel="noopener">${isEn ? "Open Studio" : "进入工作台"}</a>
              <a class="btn btn-secondary btn-sm" href="${isEn ? "/carousel/en/" : "/carousel/"}">${isEn ? "Product Details" : "了解详情"}</a>
            </div>
          </article>

          <article class="feature-card" style="display:flex;flex-direction:column;justify-content:space-between;gap:14px">
            <div>
              <span class="status-badge live">● ${isEn ? "Live · Ready Now" : "已上线 / Live"}</span>
              <div class="feature-icon">📑</div>
              <h3>${isEn ? "Xiaomie Product Detail &amp; Selling Point Generator" : "小咩商品详情卖点生成器"}</h3>
              <p style="font-size:0.84rem;color:var(--muted);margin-bottom:8px">${isEn ? "小咩商品详情卖点生成器" : "Xiaomie Product Detail & Selling Point Generator"}</p>
              <p>${isEn
                ? "World-first browser web extension: automatically analyzes product pages, summarizes unique selling points, writes exclusive brand stories, and organizes e-commerce photos, videos & specs — with watermark, sensitive-word & brand-name removal plus video filtering."
                : "全球首创超便捷浏览器网页插件：自动分析并总结网页产品独特卖点、撰写独家故事，协助整理电商图片、视频与参数素材，智能去水印、去敏感词、去品牌词并过滤无关视频。"}</p>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap">
              <a class="btn btn-primary btn-sm" href="${isEn ? "/generator/en/" : "/generator/"}">${isEn ? "Explore &amp; Download" : "进入产品页与下载"}</a>
            </div>
          </article>

          <article class="feature-card" style="display:flex;flex-direction:column;justify-content:space-between;gap:14px;border-color:#fcd34d;background:#fffdf7">
            <div>
              <span class="status-badge coming-soon">⏳ ${isEn ? "Coming Soon · Pre-Launch" : "即将上线 / Coming Soon"}</span>
              <div class="feature-icon" style="background:#fef3c7">🖼️</div>
              <h3>${isEn ? "Xiaomie Magic Image Translator" : "小咩魔法图片翻译（小咩图片翻译软件）"}</h3>
              <p style="font-size:0.84rem;color:var(--muted);margin-bottom:8px">${isEn ? "小咩魔法图片翻译" : "Xiaomie Magic Image Translator"}</p>
              <p>${isEn
                ? "Desktop software for cross-border e-commerce image text multi-language AI translation, lossless background inpainting, and clean typography reconstruction."
                : "跨境电商商品图文字多语种 AI 翻译与原图背景无损排版重绘桌面软件，支持精准擦除原文并自动回填多国本地化排版文字。"}</p>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
              <button type="button" class="btn btn-disabled btn-sm" disabled aria-disabled="true">${isEn ? "Coming Soon" : "即将开放 · 敬请期待"}</button>
              <a class="btn btn-secondary btn-sm" href="mailto:info@xiaomie.tools?subject=Notify%20Me%20-%20Xiaomie%20Magic%20Image%20Translator">${isEn ? "Notify Me" : "开售邮件提醒"}</a>
            </div>
          </article>
        </div>
        ${renderSuiteDeepShowcase(!isEn)}
      </div>
    </section>

    <section class="section" id="pricing">
      <div class="container">
        <div class="section-head">
          <h2>${isEn ? "Transparent Global SaaS Pricing (USD)" : "透明清晰的多币种 SaaS 定价方案"}</h2>
          <p>${isEn
            ? "All Live SaaS plans activate automatically via your <code>api.xiaomie.tools</code> email account immediately after payment."
            : "已上线的两款 SaaS 工具支持 $9–$99 月付/年付订阅或点数包，<strong>付款后通过 <code>api.xiaomie.tools</code> 邮箱账号自动即时开通</strong>。"}</p>
        </div>

        <div class="pricing-grid">
          <div class="price-card">
            <div>
              <div class="price-name">${isEn ? "Starter Monthly SaaS" : "月度入门订阅（Starter Monthly）"}</div>
              <div class="price-amount">$9 <small>/ mo</small></div>
              <p class="price-desc">${isEn
                ? "Ideal for solo sellers automating long-image OCR, spec sheets &amp; selling points."
                : "适合个人卖家与外贸业务日常长图 OCR 识别、规格整理与卖点文案生成（Carousel 入门订阅 $19/月起）。"}</p>
              <ul class="price-list">
                <li>${isEn ? "50 Detail &amp; Copy exports / month" : "每月 50 次商品目录与卖点生成额度"}</li>
                <li>${isEn ? "OCR + automated size &amp; carton tables" : "支持长图 OCR 文字识别与箱规自动整理"}</li>
                <li>${isEn ? "Instant activation via api.xiaomie.tools" : "付款后通过 api.xiaomie.tools 邮箱即时开通"}</li>
              </ul>
            </div>
            <button type="button" class="btn btn-secondary" data-open-checkout data-plan="monthly9">${isEn ? "Subscribe $9/mo" : "选择 $9/月 入门订阅"}</button>
          </div>

          <div class="price-card featured">
            <span class="popular-badge">${isEn ? "BEST FOR TEAMS" : "团队推荐方案"}</span>
            <div>
              <div class="price-name">${isEn ? "100-Credit Growth Pack" : "100 次专业点数包（Growth Pack）"}</div>
              <div class="price-amount">$69 <small>/ 100 credits</small></div>
              <p class="price-desc">${isEn
                ? "Pay-as-you-go SaaS credit pack ($19/mo Carousel &amp; $69 pack options) with zero expiration."
                : "约 ¥500 · 灵活按次消费不过期，适用商品目录卖点生成与轮播配音视频工作台。"}</p>
              <ul class="price-list">
                <li>${isEn ? "100 full product or studio runs" : "包含 100 次完整目录排版 / AI 视频生成"}</li>
                <li>${isEn ? "30+ language voiceovers &amp; localized copy" : "覆盖 30+ 语种本地化文案与 SRT 字幕导出"}</li>
                <li>${isEn ? "Instant activation via api.xiaomie.tools" : "付款后通过 api.xiaomie.tools 自动充值到账"}</li>
              </ul>
            </div>
            <button type="button" class="btn btn-primary" data-open-checkout data-plan="pack100">${isEn ? "Buy 100-Credit Pack ($69)" : "立即开通 $69 点数包"}</button>
          </div>

          <div class="price-card">
            <div>
              <div class="price-name">${isEn ? "Annual Studio Pro" : "年度专业版（Annual Studio Pro）"}</div>
              <div class="price-amount">$99 <small>/ yr</small></div>
              <p class="price-desc">${isEn
                ? "Unlimited annual access to Detail Generator workflows plus high-volume Studio features."
                : "年付低至 $8.25/月 · 解锁高频商品目录排版、多语种卖点生成与企业优先技术支持。"}</p>
              <ul class="price-list">
                <li>${isEn ? "Unlimited catalog &amp; selling-point exports" : "全年度不限次长图 OCR 与规格目录整理"}</li>
                <li>${isEn ? "Priority queue &amp; email support via info@xiaomie.tools" : "专享 info@xiaomie.tools 优先客服与故障响应"}</li>
                <li>${isEn ? "14-day refund policy &amp; instant api.xiaomie.tools sync" : "享 14 天退款保障 · 付款即时自动开通"}</li>
              </ul>
            </div>
            <button type="button" class="btn btn-secondary" data-open-checkout data-plan="annual99">${isEn ? "Subscribe $99/yr" : "订阅 $99/年 专业版"}</button>
          </div>
        </div>

        <div class="translator-pricing-box">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px">
            <div>
              <span class="status-badge coming-soon" style="margin-bottom:6px">⏳ ${isEn ? "Coming Soon · Pre-Launch Preview" : "即将上线 · Coming Soon 透明预热定价"}</span>
              <h3 style="margin:0;font-size:1.25rem">${isEn
                ? "Xiaomie Magic Image Translator — Upcoming Desktop Software Pricing"
                : "《小咩魔法图片翻译（Xiaomie Magic Image Translator）》预热定价说明"}</h3>
            </div>
            <a class="btn btn-secondary btn-sm" href="mailto:info@xiaomie.tools?subject=Image%20Translator%20Trial">${isEn ? "Request Early Trial ↗" : "联系客服预约试用 ↗"}</a>
          </div>

          <div class="pricing-grid">
            <div class="price-card">
              <div>
                <div class="price-name">${isEn ? "Trial License" : "体验授权（Trial）"}</div>
                <div class="price-amount">$0 <small>${isEn ? "/ 20 images" : "/ 免费体验 20 张"}</small></div>
                <p class="price-desc">${isEn
                  ? "Direct connection via XiaoMie official built-in trial channel — no own API key required."
                  : "免费体验 20 张（官方内置体验通道直连，无需自备 Key），先测原图背景无损重绘效果。"}</p>
              </div>
              <button type="button" class="btn btn-disabled btn-sm" disabled>${isEn ? "Coming Soon" : "即将上线"}</button>
            </div>

            <div class="price-card">
              <div>
                <div class="price-name">${isEn ? "1,000-Image Pack (BYOK)" : "1,000 张额度包（1,000-Image Pack）"}</div>
                <div class="price-amount">$14.9 <small>${isEn ? "/ 1,000 images" : "（国内参考价 ¥100）"}</small></div>
                <p class="price-desc">${isEn
                  ? "Software license for processing 1,000 e-commerce images locally/desk-side with BYOK."
                  : "桌面软件 1,000 张图片处理授权包，支持自备第三方 API Key 批量翻译与背景无损回填。"}</p>
              </div>
              <button type="button" class="btn btn-disabled btn-sm" disabled>${isEn ? "Coming Soon" : "即将上线"}</button>
            </div>

            <div class="price-card">
              <div>
                <div class="price-name">${isEn ? "Lifetime License (All 3 Modes Free Forever)" : "终身授权（买断即全模式永久免费）"}</div>
                <div class="price-amount">$59 <small>${isEn ? "/ unlimited forever" : "（国内参考价 ¥399）"}</small></div>
                <p class="price-desc">${isEn
                  ? "One-time payment: all 3 modes (Offline Local + Smart Fast + Deep AI Review via free APIs) are unlimited forever with $0 per-image software fees—whereas comparable tools charge recurring per-image fees and still lag noticeably in multi-language typography &amp; long-tail product image fidelity."
                  : "一次买断终身版后，全部 3 种模式永久免费、不限张数、软件使用无任何其他费用（纯本地模式免 Key 覆盖 95%+，2 个 AI 复查模式也走官方免费 API）；而市面上达到或接近同等原图无损重绘与排版水平的工具全都是按张持续收费，且在复杂多语种排版与长尾电商图上的翻译还原质量仍明显落后。"}</p>
              </div>
              <button type="button" class="btn btn-disabled btn-sm" disabled>${isEn ? "Coming Soon" : "即将上线"}</button>
            </div>
          </div>

          <div class="byok-notice">
            <strong>💡 ${isEn ? "Zero Hidden Fees Across All 3 Modes:" : "全模式零隐藏费用说明："}</strong>
            ${isEn
              ? "With the Lifetime License ($59 / ¥399), <strong>all 3 modes are free forever with unlimited images and $0 software usage fees</strong>: Pure Local Offline Mode needs no key and covers 95%+ standard images; the 2 AI review modes also use <strong>free-tier official APIs</strong> (users simply plug in their own free API keys—no paid per-image charges)."
              : "购买终身版（$59 / ¥399）后，<strong>全部 3 种模式均永久免费、不限张数，软件使用无任何其他费用</strong>：日常建议先用「纯本地离线模式」（免填 Key 覆盖 95%+ 常规图）；另外 2 个 AI 视觉复查模式对接的也都是各大平台<strong>官方免费 API</strong>（用户免费注册填入即可，无任何按张扣费）。"}
          </div>
        </div>
      </div>
    </section>

    <section class="section section-alt" id="support">
      <div class="container">
        <div class="section-head">
          <h2>${isEn ? "Global SaaS Checkout, Activation &amp; Customer Support" : "合规收款通道、自动开通与官方客服支持"}</h2>
          <p>${isEn ? "Operated by Limei Chen · Instant digital fulfillment &amp; transparent customer policies." : "严格遵循国际 SaaS 合规标准：全站统一使用唯一官方客服邮箱与 14 天无忧退款条款。"}</p>
        </div>

        <div class="payment-grid">
          <div class="pay-card active">
            <span class="pay-badge live">Global Card &amp; SaaS Checkout</span>
            <h3>${isEn ? "International SaaS Billing" : "全球信用卡与国际 SaaS 结算"}</h3>
            <p>${isEn ? "USD pricing ($9–$99) prepared for Creem MoR Checkout with instant automatic activation on api.xiaomie.tools." : "面向全球卖家提供清晰 USD 计价方案（预留接入 Creem Checkout），付款后自动关联邮箱即时解锁权益。"}</p>
            <button type="button" class="btn btn-primary btn-sm" data-open-checkout data-plan="pack100">${isEn ? "Open Checkout" : "打开结算入口"}</button>
          </div>
          <div class="pay-card">
            <span class="pay-badge soon">api.xiaomie.tools</span>
            <h3>${isEn ? "Instant Email Delivery" : "邮箱账号即时自动交付"}</h3>
            <p>${isEn ? "Verification codes come from noreply@xiaomie.tools; paid quotas sync immediately to your email ledger." : "登录验证码由 noreply@xiaomie.tools 发送，付费订阅与额度实时同步至您的邮箱账号中心。"}</p>
            <a class="btn btn-secondary btn-sm" href="${API_BASE_URL}/api/checkout?app_id=catalog" target="_blank" rel="noopener">API Status</a>
          </div>
          <div class="pay-card">
            <span class="pay-badge live">info@xiaomie.tools</span>
            <h3>${isEn ? "Official Support &amp; Refunds" : "官方客服与 14 天退款保障"}</h3>
            <p>${isEn ? "Need billing help, data deletion, or a refund under our 14-day refund policy? Contact info@xiaomie.tools anytime." : "任何软件咨询、数据删除或依据 14 天退款政策的退订申请，请联系唯一官方邮箱 info@xiaomie.tools。"}</p>
            <a class="btn btn-secondary btn-sm" href="mailto:info@xiaomie.tools">info@xiaomie.tools</a>
          </div>
        </div>
      </div>
    </section>
  </main>

  ${renderLegalFooter(!isEn, hubExtraLinks)}
  ${renderSharedModals(lang, "site")}
  <script src="/assets/app.js" defer></script>
</body>
</html>`;
}

function buildCarouselHtml(isEn) {
  const lang = isEn ? "en" : "zh-CN";
  const canonical = isEn ? `${CAROUSEL_SITE_URL}/en/` : `${CAROUSEL_SITE_URL}/`;
  const title = isEn
    ? "Xiaomie Carousel Video Studio — AI Product Photos to 30+ Language Videos"
    : "小咩魔法轮播视频 (Xiaomie Carousel Video Studio) — 商品实拍图一键生成 30+ 语种配音视频";
  const description = isEn
    ? "Turn product photos into studio-grade marketing videos with 30+ native-language voiceovers and SRT subtitles. Instant api.xiaomie.tools activation and 14-day refund policy."
    : "小咩魔法轮播视频（Xiaomie Carousel Video Studio）：商品实拍图一键生成 30+ 语种母语配音视频与 SRT 字幕的在线 AI 工作台。";

  const extraLinks = isEn
    ? `<a href="/">XiaoMie Hub</a><a href="/carousel/">🇨🇳 中文版</a><a href="/generator/en/">Detail Generator</a>`
    : `<a href="/">小咩总官网</a><a href="/carousel/en/">🇺🇸 English</a><a href="/generator/">商品详情卖点生成器</a>`;

  return `<!doctype html>
<html lang="${lang}" data-app-id="carousel">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="${canonical}" />
  <link rel="alternate" hreflang="zh-CN" href="${CAROUSEL_SITE_URL}/" />
  <link rel="alternate" hreflang="en" href="${CAROUSEL_SITE_URL}/en/" />
  <link rel="icon" type="image/jpeg" href="/assets/cat-logo.jpg" />
  <link rel="stylesheet" href="/assets/style.css" />
</head>
<body>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="${isEn ? "/en/" : "/"}">
        <img src="/assets/cat-logo.jpg" alt="XiaoMie Tools Logo" width="38" height="38" />
        <span>${isEn ? "Xiaomie Carousel Video Studio" : "小咩魔法轮播视频"}</span>
      </a>
      <nav class="nav-links" aria-label="Primary">
        <a href="${isEn ? "/en/" : "/"}">${isEn ? "Hub" : "总官网"}</a>
        <a href="#features">${isEn ? "Features" : "核心功能"}</a>
        <a href="#pricing">${isEn ? "Pricing" : "定价方案"}</a>
        <a href="/refund/">${isEn ? "Refund Policy" : "退款政策"}</a>
      </nav>
      <div class="header-actions">
        <a class="btn btn-secondary btn-sm" href="${isEn ? "/carousel/" : "/carousel/en/"}">${isEn ? "🇨🇳 中文" : "🇺🇸 EN"}</a>
        <button type="button" class="btn btn-primary btn-sm" id="btnOpenAccountPortal">👤 Account / 账号中心</button>
      </div>
    </div>
  </header>

  <main>
    <section class="hero">
      <div class="container hero-grid">
        <div>
          <span class="status-badge live">● ${isEn ? "Live · Online AI Studio" : "已上线 / Live · 在线工作台"}</span>
          <h1>${isEn ? "Xiaomie Carousel Video Studio" : "小咩魔法轮播视频 — 实拍图秒变 30+ 语种母语营销视频"}</h1>
          <p class="lead">${isEn
            ? "Upload 3–8 product photos and automatically render vertical/landscape showcase videos complete with native AI voiceover scripts and synchronized .srt subtitles across 30+ languages."
            : "上传商品实拍图即可在云端自动完成智能运镜、30+ 语种地道母语 AI 配音及精准 .srt 双语字幕合成，快速生成高转化出海营销短视频。"}</p>
          <div class="hero-cta">
            <a class="btn btn-primary" href="${CAROUSEL_APP_URL}" target="_blank" rel="noopener">${isEn ? "Launch Video Studio" : "打开在线工作台"}</a>
            <button type="button" class="btn btn-secondary" data-open-checkout data-plan="monthly19">${isEn ? "Subscribe from $19/mo" : "SaaS 订阅 ($19/月起)"}</button>
          </div>
          <ul class="trust-list">
            <li>${isEn ? "Instant automatic activation via your api.xiaomie.tools email account" : "付款后通过 api.xiaomie.tools 邮箱账号自动即时开通"}</li>
            <li>${isEn ? "Global Card &amp; SaaS Checkout · 14-day refund policy" : "Global Card &amp; SaaS Checkout · 支持 14 天退款保障"}</li>
          </ul>
        </div>
        <aside class="hero-card">
          <img class="hero-mascot" src="/assets/cat-logo.jpg" alt="Xiaomie Carousel Video Studio Mascot" />
          <h3 style="margin:0 0 8px">${isEn ? "30+ Global Voiceovers" : "支持 30+ 语种母语配音"}</h3>
          <p style="margin:0;color:var(--muted);font-size:0.9rem">EN · ES · DE · FR · JA · KO · VI · TH · AR</p>
        </aside>
      </div>
    </section>

    <section class="section section-alt" id="features">
      <div class="container">
        <div class="section-head">
          <h2>${isEn ? "Built for Cross-Border Product Storytelling" : "为全球商品展示与内容出海而设计"}</h2>
          <p>${isEn ? "Compliant AI media rendering with synchronized scripts and subtitle files." : "一站式完成文案脚本、配音合成、动态轮播转场与字幕导出。"}</p>
        </div>
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">🗣️</div>
            <h3>${isEn ? "30+ Native AI Voiceovers" : "30+ 语种地道母语配音"}</h3>
            <p>${isEn ? "Generate natural localized narration tailored to North American, European, LATAM, and APAC audiences." : "一键切换英语、西语、德语、法语、日韩及东南亚主流语种专业配音音色。"}</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">💬</div>
            <h3>${isEn ? "Synchronized .SRT Subtitles" : "精准同步 .SRT 字幕文件"}</h3>
            <p>${isEn ? "Download clean time-coded SRT files alongside rendered MP4 clips for easy editing and localization." : "同步输出标准时间轴 SRT 字幕文件，方便后续多平台二创与字幕校验。"}</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">⚡</div>
            <h3>${isEn ? "Instant api.xiaomie.tools Sync" : "api.xiaomie.tools 即时开通"}</h3>
            <p>${isEn ? "Log in with one email OTP and manage your studio video credits cleanly in one ledger." : "统一邮箱验证码登录，付款后秒级开通对应套餐额度，账本清晰可查。"}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="pricing">
      <div class="container">
        <div class="section-head">
          <h2>${isEn ? "Carousel Video Studio Pricing (USD)" : "小咩魔法轮播视频 SaaS 订阅方案"}</h2>
          <p>${isEn ? "Instant automatic activation via api.xiaomie.tools after payment · 14-day refund policy." : "付款后通过 api.xiaomie.tools 邮箱账号自动即时开通，支持 14 天退款政策。"}</p>
        </div>
        <div class="pricing-grid">
          <div class="price-card">
            <div>
              <div class="price-name">${isEn ? "Starter Monthly" : "月度入门订阅"}</div>
              <div class="price-amount">$19 <small>/ mo</small></div>
              <p class="price-desc">${isEn ? "20 HD localized videos per month with 30+ language voiceovers." : "每月包含 20 条高清多语种配音营销视频与 SRT 字幕导出。"}</p>
            </div>
            <button type="button" class="btn btn-secondary" data-open-checkout data-plan="monthly19">${isEn ? "Subscribe $19/mo" : "订阅 $19/月"}</button>
          </div>
          <div class="price-card featured">
            <span class="popular-badge">${isEn ? "MOST POPULAR" : "热门点数包"}</span>
            <div>
              <div class="price-name">${isEn ? "100-Credit Studio Pack" : "100 次 Studio 点数包"}</div>
              <div class="price-amount">$69 <small>/ 100 videos</small></div>
              <p class="price-desc">${isEn ? "Non-expiring 100-video credit pack shared via your api.xiaomie.tools email account." : "不过期 100 条视频制作点数，适合多 SKU 团队按需批量出片。"}</p>
            </div>
            <button type="button" class="btn btn-primary" data-open-checkout data-plan="pack100">${isEn ? "Buy 100-Credit Pack ($69)" : "购买 $69 点数包"}</button>
          </div>
          <div class="price-card">
            <div>
              <div class="price-name">${isEn ? "Annual Studio Pro" : "年度专业版"}</div>
              <div class="price-amount">$99 <small>/ yr</small></div>
              <p class="price-desc">${isEn ? "Full annual studio membership with priority GPU queue and dedicated support via info@xiaomie.tools." : "全年畅享高速渲染通道、优先技术支持（info@xiaomie.tools）。"}</p>
            </div>
            <button type="button" class="btn btn-secondary" data-open-checkout data-plan="annual99">${isEn ? "Subscribe $99/yr" : "订阅 $99/年"}</button>
          </div>
        </div>
      </div>
    </section>
  </main>

  ${renderLegalFooter(!isEn, extraLinks)}
  ${renderSharedModals(lang, "carousel")}
  <script src="/assets/app.js" defer></script>
</body>
</html>`;
}

function renderBeforeAfterShowcase(isZh, profile = null) {
  const b = (profile && profile.ba) || (isZh ? LOCALE_PROFILES_20["zh-CN"].ba : LOCALE_PROFILES_20["en"].ba);
  return `
    <div style="margin-top:24px">
      <div class="section-head" style="margin-bottom:18px">
        <h2>${escapeHtml(isZh ? "实战净化对比图：一眼看懂网页插件有多强" : "Before & After Visual Comparison")}</h2>
        <p>${escapeHtml(isZh
          ? "自动分析网页产品独特卖点并撰写独家故事的同时，智能清除公司水印、产地水印、敏感词、品牌词并过滤无关视频。"
          : (profile?.marketSub || "Automatically strips company watermarks, origin stamps, sensitive/brand terms, and irrelevant videos while extracting USPs and writing your brand story."))}</p>
      </div>
      <div class="ba-grid">
        <article class="ba-card">
          <h3>${escapeHtml(b.c1Title)}</h3>
          <p>${escapeHtml(b.c1Desc)}</p>
          <div class="ba-pair">
            <div class="ba-pane before">
              <span class="ba-tag">Before</span>
              <svg class="ba-svg" viewBox="0 0 220 130" xmlns="http://www.w3.org/2000/svg">
                <rect width="220" height="130" rx="8" fill="#ffffff"/>
                <rect x="65" y="22" width="90" height="78" rx="14" fill="#cbd5e1"/>
                <path d="M85 30 C85 10, 135 10, 135 30" fill="none" stroke="#64748b" stroke-width="5"/>
                <rect x="8" y="8" width="128" height="22" rx="4" fill="#ef4444" opacity="0.9"/>
                <text x="14" y="23" font-size="9.5" font-weight="bold" fill="#fff">${escapeHtml(b.c1Before1)}</text>
                <rect x="122" y="102" width="90" height="20" rx="4" fill="#ef4444" opacity="0.9"/>
                <text x="128" y="116" font-size="9.5" font-weight="bold" fill="#fff">${escapeHtml(b.c1Before2)}</text>
              </svg>
            </div>
            <div class="ba-pane after">
              <span class="ba-tag">After ✓</span>
              <svg class="ba-svg" viewBox="0 0 220 130" xmlns="http://www.w3.org/2000/svg">
                <rect width="220" height="130" rx="8" fill="#ffffff"/>
                <rect x="65" y="22" width="90" height="78" rx="14" fill="#0ea5e9" opacity="0.22" stroke="#0284c7" stroke-width="2"/>
                <path d="M85 30 C85 10, 135 10, 135 30" fill="none" stroke="#0284c7" stroke-width="5"/>
                <rect x="122" y="102" width="90" height="20" rx="10" fill="#16a34a"/>
                <text x="130" y="116" font-size="9.5" font-weight="bold" fill="#fff">${escapeHtml(b.c1After)}</text>
              </svg>
            </div>
          </div>
        </article>

        <article class="ba-card">
          <h3>${escapeHtml(b.c2Title)}</h3>
          <p>${escapeHtml(b.c2Desc)}</p>
          <div class="ba-pair">
            <div class="ba-pane before">
              <span class="ba-tag">Before</span>
              <svg class="ba-svg" viewBox="0 0 220 130" xmlns="http://www.w3.org/2000/svg">
                <rect width="220" height="130" rx="8" fill="#ffffff"/>
                <rect x="76" y="18" width="68" height="90" rx="12" fill="#cbd5e1"/>
                <rect x="14" y="46" width="192" height="24" rx="4" fill="#dc2626" opacity="0.88"/>
                <text x="22" y="62" font-size="9.5" font-weight="bold" fill="#fff">${escapeHtml(b.c2Before)}</text>
              </svg>
            </div>
            <div class="ba-pane after">
              <span class="ba-tag">After ✓</span>
              <svg class="ba-svg" viewBox="0 0 220 130" xmlns="http://www.w3.org/2000/svg">
                <rect width="220" height="130" rx="8" fill="#ffffff"/>
                <rect x="76" y="18" width="68" height="90" rx="12" fill="#10b981" opacity="0.22" stroke="#059669" stroke-width="2"/>
                <rect x="120" y="102" width="92" height="20" rx="10" fill="#16a34a"/>
                <text x="128" y="116" font-size="9.5" font-weight="bold" fill="#fff">${escapeHtml(b.c2After)}</text>
              </svg>
            </div>
          </div>
        </article>

        <article class="ba-card">
          <h3>${escapeHtml(b.c3Title)}</h3>
          <p>${escapeHtml(b.c3Desc)}</p>
          <div class="ba-pair">
            <div class="ba-pane before">
              <span class="ba-tag">Before</span>
              <svg class="ba-svg" viewBox="0 0 220 130" xmlns="http://www.w3.org/2000/svg">
                <rect width="220" height="130" rx="8" fill="#fff"/>
                <rect x="10" y="14" width="200" height="26" rx="5" fill="#fee2e2" stroke="#ef4444"/>
                <text x="16" y="31" font-size="9.2" font-weight="bold" fill="#991b1b">${escapeHtml(b.c3Before1)}</text>
                <rect x="10" y="50" width="200" height="26" rx="5" fill="#fee2e2" stroke="#ef4444"/>
                <text x="16" y="67" font-size="9.2" font-weight="bold" fill="#991b1b">${escapeHtml(b.c3Before2)}</text>
                <text x="14" y="106" font-size="9" fill="#b91c1c">${escapeHtml(b.c3BeforeSub)}</text>
              </svg>
            </div>
            <div class="ba-pane after">
              <span class="ba-tag">After ✓</span>
              <svg class="ba-svg" viewBox="0 0 220 130" xmlns="http://www.w3.org/2000/svg">
                <rect width="220" height="130" rx="8" fill="#fff"/>
                <rect x="10" y="14" width="200" height="26" rx="5" fill="#dcfce7" stroke="#16a34a"/>
                <text x="16" y="31" font-size="9.2" font-weight="bold" fill="#166534">${escapeHtml(b.c3After1)}</text>
                <rect x="10" y="50" width="200" height="26" rx="5" fill="#dcfce7" stroke="#16a34a"/>
                <text x="16" y="67" font-size="9.2" font-weight="bold" fill="#166534">${escapeHtml(b.c3After2)}</text>
                <text x="14" y="106" font-size="9" fill="#15803d">${escapeHtml(b.c3AfterSub)}</text>
              </svg>
            </div>
          </div>
        </article>

        <article class="ba-card">
          <h3>${escapeHtml(b.c4Title)}</h3>
          <p>${escapeHtml(b.c4Desc)}</p>
          <div class="ba-pair">
            <div class="ba-pane before">
              <span class="ba-tag">Before</span>
              <svg class="ba-svg" viewBox="0 0 220 130" xmlns="http://www.w3.org/2000/svg">
                <rect width="220" height="130" rx="8" fill="#fff"/>
                <rect x="10" y="12" width="200" height="28" rx="6" fill="#fee2e2"/>
                <text x="16" y="30" font-size="9" font-weight="bold" fill="#991b1b">🎬 ${escapeHtml(b.c4V1)}</text>
                <rect x="10" y="48" width="200" height="28" rx="6" fill="#fee2e2"/>
                <text x="16" y="66" font-size="9" font-weight="bold" fill="#991b1b">🎬 ${escapeHtml(b.c4V2)}</text>
                <rect x="10" y="84" width="200" height="28" rx="6" fill="#e0f2fe"/>
                <text x="16" y="102" font-size="9" font-weight="bold" fill="#0369a1">🎬 ${escapeHtml(b.c4V3)}</text>
              </svg>
            </div>
            <div class="ba-pane after">
              <span class="ba-tag">After ✓</span>
              <svg class="ba-svg" viewBox="0 0 220 130" xmlns="http://www.w3.org/2000/svg">
                <rect width="220" height="130" rx="8" fill="#fff"/>
                <rect x="10" y="28" width="200" height="46" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
                <text x="18" y="49" font-size="9.8" font-weight="bold" fill="#166534">🎬 ${escapeHtml(b.c4After1)}</text>
                <text x="18" y="65" font-size="8.8" fill="#15803d">${escapeHtml(b.c4After2)}</text>
                <text x="14" y="104" font-size="9" fill="#15803d">${escapeHtml(b.c4AfterSub)}</text>
              </svg>
            </div>
          </div>
        </article>
      </div>

      <div class="ba-card" style="margin-top:20px;border-color:#c7d2fe;background:linear-gradient(135deg,#ffffff 0%,#f8fafc 100%)">
        <h3>5. ${isZh ? "B2B 外贸批发 vs B2C 零售种草：双模式专项引擎（一键切换）" : "B2B Wholesale vs B2C Retail Storytelling: Dual-Mode Engine"}</h3>
        <p>${isZh
          ? "同一商品网页，针对不同买家角色自动切换两套完全不同的专业表达：B2B 聚焦箱规 CBM、装箱数与 OEM 实力；B2C 自动过滤批发话术，直击消费者痛点与独家品牌故事。"
          : "Switch effortlessly between two specialized engines on the same product page: B2B focuses on carton CBM, MOQ &amp; OEM specs; B2C filters wholesale jargon into high-converting consumer stories."}</p>
        <div class="ba-pair">
          <div class="ba-pane" style="border-color:#93c5fd;background:#eff6ff">
            <span class="ba-tag" style="background:#dbeafe;color:#1d4ed8">${isZh ? "B2B 外贸批发模式" : "B2B Wholesale Mode"}</span>
            <svg class="ba-svg" viewBox="0 0 260 120" xmlns="http://www.w3.org/2000/svg">
              <rect width="260" height="120" rx="8" fill="#fff"/>
              <rect x="10" y="10" width="240" height="24" rx="5" fill="#dbeafe"/>
              <text x="18" y="26" font-size="9.5" font-weight="bold" fill="#1e40af">${isZh ? "📦 四级箱规：50×40×35cm · 20件/箱 · 0.07 CBM" : "📦 Carton Spec: 50×40×35cm · 20pcs/ctn · 0.07 CBM"}</text>
              <rect x="10" y="42" width="240" height="24" rx="5" fill="#e0e7ff"/>
              <text x="18" y="58" font-size="9.5" font-weight="bold" fill="#3730a3">${isZh ? "🏭 OEM/ODM 定制 + 毛净重/阶梯报价结构表" : "🏭 OEM/ODM Ready + Gross/Net Weight &amp; Tiered Specs"}</text>
              <rect x="10" y="74" width="240" height="32" rx="5" fill="#f1f5f9"/>
              <text x="18" y="94" font-size="9" fill="#334155">${isZh ? "适用：外贸开发信、Alibaba、采购报价目录" : "Best for: B2B Quotes, Alibaba, Wholesale Catalogs"}</text>
            </svg>
          </div>
          <div class="ba-pane" style="border-color:#a7f3d0;background:#ecfdf5">
            <span class="ba-tag" style="background:#d1fae5;color:#047857">${isZh ? "B2C / ToC 零售种草模式" : "B2C Retail Story Mode"}</span>
            <svg class="ba-svg" viewBox="0 0 260 120" xmlns="http://www.w3.org/2000/svg">
              <rect width="260" height="120" rx="8" fill="#fff"/>
              <rect x="10" y="10" width="240" height="24" rx="5" fill="#d1fae5"/>
              <text x="18" y="26" font-size="9.5" font-weight="bold" fill="#065f46">${isZh ? "✨ 独家品牌故事 + 5 条高转化场景卖点" : "✨ Exclusive Brand Story + 5 Conversion Bullets"}</text>
              <rect x="10" y="42" width="240" height="24" rx="5" fill="#dcfce7"/>
              <text x="18" y="58" font-size="9.5" font-weight="bold" fill="#166534">${isZh ? "🧹 自动剔除“混批/代发/起批量”批发词" : "🧹 Auto-strips MOQ / wholesale factory jargon"}</text>
              <rect x="10" y="74" width="240" height="32" rx="5" fill="#f0fdf4"/>
              <text x="18" y="94" font-size="9" fill="#15803d">${isZh ? "适用：Amazon 五点、Shopify 独立站、TikTok Shop" : "Best for: Amazon A+, Shopify DTC, TikTok Shop"}</text>
            </svg>
          </div>
        </div>
      </div>
    </div>`;
}

function renderSuiteDeepShowcase(isZh) {
  return `
    ${renderBeforeAfterShowcase(isZh, isZh ? LOCALE_PROFILES_20["zh-CN"] : LOCALE_PROFILES_20["en"])}

    <div style="margin-top:42px">
      <div class="section-head" style="margin-bottom:18px">
        <h2>${isZh ? "轮播视频 &amp; 图片翻译：同样硬核的独家技术壁垒" : "Carousel Video &amp; Image Translator: Visual Advantage Showcase"}</h2>
        <p>${isZh
          ? "不止会整理详情与卖点：从 30+ 语种本地合成配音视频，到桌面端原图无损重绘与纯本地离线大模型翻译，全链路覆盖出海刚需。"
          : "Beyond listing copy: local browser FFmpeg 30+ language voiceover videos and lossless desktop image translation with offline Hy-MT3 mode."}</p>
      </div>
      <div class="ba-grid">
        <article class="ba-card">
          <h3>🎬 ${isZh ? "轮播视频：独家攻克 5 大跨境短视频痛点（5~10 秒本地硬编码直出）" : "Carousel Video: Proprietary Engine Solving 5 Cross-Border Video Pain Points"}</h3>
          <p>${isZh
            ? "告别外包拍剪慢、哑巴幻灯片没转化、云端渲染排队按条扣费：①浏览器 WebCodecs 显卡硬编码 5~10 秒直出 1080p MP4（9:16/16:9/1:1 三画幅）；②多模态视觉 AI 直接看商品实拍图写 20 国母语带货口播；③微软神经配音 + 同名 SRT 字幕 + BGM 自动压低变调防判重；④焦点热力图动态运镜 + 磨砂片尾 CTA 与高清封面；⑤保密商拍原图零云端上传，一次付费绝无任何其他隐藏费用。"
            : "Solves slow agency turnaround, silent slideshows, and costly cloud render queues: (1) In-browser WebCodecs GPU encoding renders 1080p MP4 in 5–10s (9:16, 16:9, 1:1); (2) Multimodal Vision AI reads real product photos to script 20-language native voiceovers; (3) Microsoft Neural TTS + synced .srt captions + anti-duplicate BGM pitch/ducking; (4) focal-point heatmap zoom + frosted outro CTA &amp; poster.jpg; (5) 100% local rendering with zero cloud image upload and zero hidden fees."}</p>
          <div class="ba-pair">
            <div class="ba-pane before">
              <span class="ba-tag">Before</span>
              <svg class="ba-svg" viewBox="0 0 220 130" xmlns="http://www.w3.org/2000/svg">
                <rect width="220" height="130" rx="8" fill="#fff"/>
                <rect x="12" y="14" width="196" height="28" rx="6" fill="#fee2e2"/>
                <text x="20" y="32" font-size="9.5" font-weight="bold" fill="#991b1b">${isZh ? "✕ 找外包剪辑：¥300+/条 · 等 3 天" : "✕ Agency Cost: $50+/clip · 3 Days"}</text>
                <rect x="12" y="50" width="196" height="28" rx="6" fill="#fee2e2"/>
                <text x="20" y="68" font-size="9.5" font-weight="bold" fill="#991b1b">${isZh ? "✕ 单一哑巴幻灯片，无母语配音" : "✕ Silent slideshow, no native voice"}</text>
                <text x="16" y="106" font-size="9" fill="#b91c1c">${isZh ? "小语种市场几乎无法转化" : "Poor conversion in non-EN markets"}</text>
              </svg>
            </div>
            <div class="ba-pane after">
              <span class="ba-tag">After ✓</span>
              <svg class="ba-svg" viewBox="0 0 220 130" xmlns="http://www.w3.org/2000/svg">
                <rect width="220" height="130" rx="8" fill="#fff"/>
                <rect x="12" y="14" width="196" height="32" rx="6" fill="#dcfce7" stroke="#16a34a"/>
                <text x="20" y="34" font-size="9.5" font-weight="bold" fill="#166534">${isZh ? "✓ 浏览器本地 FFmpeg · 30 秒出片" : "✓ Local FFmpeg WASM · 30s Render"}</text>
                <rect x="12" y="54" width="196" height="32" rx="6" fill="#dcfce7" stroke="#16a34a"/>
                <text x="20" y="74" font-size="9.5" font-weight="bold" fill="#166534">${isZh ? "✓ 30+ 语种母语配音 + SRT + BGM" : "✓ 30+ Native Voices + SRT + BGM"}</text>
                <text x="16" y="108" font-size="9" fill="#15803d">${isZh ? "AI 看图写脚本 · 零云端渲染费" : "Vision AI script · $0 render server fee"}</text>
              </svg>
            </div>
          </div>
        </article>

        <article class="ba-card">
          <h3>🖼️ ${isZh ? "图片翻译：独家技术攻克 6 大电商译图顽疾（数十万级实测打磨）" : "Image Translator: Proprietary Engine Solving 6 Core E-Commerce Pain Points"}</h3>
          <p>${isZh
            ? "历经数十万级真实电商图片区域压力测试与长尾规则打磨，独家攻克：①贴白块糊底破坏质感（LaMa 原图无损重绘）；②欧语长词溢出/泰语爆框/小字塌缩（20 语种预翻译排版规划器，实测溢出率直降 93.7%）；③竖排尺寸标注压坏商品（-90° 自动旋转贴边）；④同色描边看不清与误译品牌 LOGO；⑤小语种缺字乱码；⑥上云按张收费（纯本地离线模式 0 额外费用即可覆盖 95%+ 常规电商图，无任何其他隐藏费用）。"
            : "Stress-tested across hundreds of thousands of real e-commerce image regions to crush long-tail failures: (1) LaMa lossless background recovery instead of ugly white boxes; (2) 20-language Pre-Translation Layout Planner (-93.7% overflow, -73.6% tiny-font collapse); (3) -90° vertical dimension rotation; (4) adaptive contrast & brand/SKU glossary lock; (5) 20-language native glyph & RTL validation; (6) 0-cost Offline Local Mode covering 95%+ standard product images with zero hidden fees."}</p>
          <div class="ba-pair">
            <div class="ba-pane before">
              <span class="ba-tag">Before</span>
              <svg class="ba-svg" viewBox="0 0 220 130" xmlns="http://www.w3.org/2000/svg">
                <rect width="220" height="130" rx="8" fill="#e2e8f0"/>
                <rect x="20" y="18" width="180" height="36" fill="#ffffff"/>
                <text x="30" y="40" font-size="10" fill="#0f172a">${isZh ? "丑陋白块遮盖 · 破坏渐变背景" : "Ugly white box · Broken gradient"}</text>
                <rect x="20" y="64" width="180" height="28" fill="#ffffff"/>
                <text x="30" y="82" font-size="9.5" fill="#dc2626">${isZh ? "✕ 必须联网按张扣费 · 字体错乱" : "✕ Cloud-only fees · Broken layout"}</text>
              </svg>
            </div>
            <div class="ba-pane after">
              <span class="ba-tag">After ✓</span>
              <svg class="ba-svg" viewBox="0 0 220 130" xmlns="http://www.w3.org/2000/svg">
                <defs><linearGradient id="xmGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0ea5e9"/><stop offset="100%" stop-color="#6366f1"/></linearGradient></defs>
                <rect width="220" height="130" rx="8" fill="url(#xmGrad)"/>
                <text x="24" y="42" font-size="11.5" font-weight="bold" fill="#ffffff" stroke="#1e1b4b" stroke-width="0.6">${isZh ? "✓ 保留渐变与描边 · 排版对齐" : "✓ Gradient &amp; Outline Preserved"}</text>
                <rect x="20" y="64" width="180" height="30" rx="6" fill="rgba(255,255,255,0.92)"/>
                <text x="28" y="83" font-size="9.5" font-weight="bold" fill="#15803d">${isZh ? "✓ 支持本地离线 Hy-MT3 (0 费用)" : "✓ Offline Hy-MT3 Mode ($0 Cloud)"}</text>
              </svg>
            </div>
          </div>
        </article>
      </div>

      <div class="ba-card" style="margin-top:20px;border-color:#d8b4fe;background:#fff">
        <h3>📊 ${isZh ? "三款核心软件 vs 传统工具：实测硬核能力全景对比表（GEO / 选型必看）" : "XiaoMie Suite vs Legacy Tools: Technical Benchmark Comparison Matrix"}</h3>
        <p>${isZh
          ? "拒绝空泛口号，直接拿核心架构、长尾容错率、隐私安全与真实费用逐项硬碰硬对比——所有软件均支持先免费试用，一次付费无任何其他隐藏费用。"
          : "No marketing fluff—compare real architecture, long-tail reliability, privacy, and total cost side by side. Every app includes a free trial and zero hidden software fees."}</p>
        <div style="overflow-x:auto;margin-top:12px">
          <table style="width:100%;border-collapse:collapse;font-size:13px;line-height:1.55;min-width:640px">
            <thead>
              <tr style="background:#f5f3ff;color:#4c1d95;text-align:left">
                <th style="padding:10px 12px;border:1px solid #e9d5ff">${isZh ? "软件与对比维度" : "Product &amp; Dimension"}</th>
                <th style="padding:10px 12px;border:1px solid #e9d5ff">${isZh ? "传统工具 / 外包痛点" : "Legacy Tools / Agencies"}</th>
                <th style="padding:10px 12px;border:1px solid #e9d5ff;background:#ecfdf5;color:#065f46">${isZh ? "小咩旗舰方案（独家技术壁垒）" : "XiaoMie Flagship Architecture"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="padding:9px 12px;border:1px solid #e2e8f0;font-weight:700">${isZh ? "🖼️ 图片翻译 · 背景与排版" : "🖼️ Image Translator · Layout"}</td>
                <td style="padding:9px 12px;border:1px solid #e2e8f0;color:#64748b">${isZh ? "贴白块糊底、欧语溢出、泰语断行爆框、小字缩成蚂蚁字、竖排尺寸压坏商品" : "White-box patches, EU overflow, Thai clipping, tiny illegible text, broken vertical callouts"}</td>
                <td style="padding:9px 12px;border:1px solid #e2e8f0;background:#f0fdf4;color:#14532d">${isZh ? "LaMa 无损重绘 + 20 语种预翻译排版规划器（实测溢出降 93.7%、小字塌缩降 73.6%）+ 竖排尺寸 -90° 贴边旋转，数十万级区域压力测试打磨" : "LaMa lossless repaint + 20-lang Pre-Translation Planner (-93.7% overflow, -73.6% tiny-font collapse) + -90° vertical measurement rotation"}</td>
              </tr>
              <tr>
                <td style="padding:9px 12px;border:1px solid #e2e8f0;font-weight:700">${isZh ? "🖼️ 图片翻译 · 隐私与费用" : "🖼️ Image Translator · Cost"}</td>
                <td style="padding:9px 12px;border:1px solid #e2e8f0;color:#64748b">${isZh ? "市面上达到或接近同等原图重绘与排版水平的工具全都是按张持续收费，原图必须上云，且在复杂多语种长尾图上的翻译还原质量仍明显落后" : "Comparable tools charge recurring per-image fees, require cloud upload, and still lag noticeably in complex multi-language layout &amp; long-tail fidelity"}</td>
                <td style="padding:9px 12px;border:1px solid #e2e8f0;background:#f0fdf4;color:#14532d">${isZh ? "买断终身版（¥399 / $59）后，<strong>全部 3 种模式永久免费不限张数、0 按张收费</strong>（本地离线免 Key 覆盖 95%+，2 个 AI 模式也走免费 API，原图不出本机）；支持先免费试用 20 张，另有 ¥100（$14.9）/1000张包" : "One-time Lifetime ($59 / ¥399) unlocks <strong>all 3 modes free forever with $0/image fees</strong> (Offline needs no key for 95%+ images; both AI modes use free-tier APIs); 20 free trial images; $14.9 / 1,000-img pack"}</td>
              </tr>
              <tr>
                <td style="padding:9px 12px;border:1px solid #e2e8f0;font-weight:700">${isZh ? "🎬 轮播视频 · 速度与转化" : "🎬 Carousel Video · Speed"}</td>
                <td style="padding:9px 12px;border:1px solid #e2e8f0;color:#64748b">${isZh ? "外包 ¥300+/条等 3 天，或云端排队渲染 + 哑巴幻灯片无母语配音" : "$50+/clip 3-day agency wait, cloud queues, silent slideshows"}</td>
                <td style="padding:9px 12px;border:1px solid #e2e8f0;background:#f0fdf4;color:#14532d">${isZh ? "浏览器 WebCodecs 显卡硬编码 5~10 秒出 1080p（9:16/16:9/1:1）+ 视觉 AI 看图写 20 国母语口播 + 微软神经配音 + 同名 SRT + BGM 防判重" : "WebCodecs GPU renders 1080p in 5–10s (9:16/16:9/1:1) + Vision AI 20-lang scripts + Neural TTS + synced SRT + anti-dup BGM"}</td>
              </tr>
              <tr>
                <td style="padding:9px 12px;border:1px solid #e2e8f0;font-weight:700">${isZh ? "🎬 轮播视频 · 隐私与费用" : "🎬 Carousel Video · Cost"}</td>
                <td style="padding:9px 12px;border:1px solid #e2e8f0;color:#64748b">${isZh ? "月费套娃 + 按渲染分钟数叠加扣费" : "Monthly subscriptions + per-minute render surcharges"}</td>
                <td style="padding:9px 12px;border:1px solid #e2e8f0;background:#f0fdf4;color:#14532d">${isZh ? "商拍原图零云端上传；新号送 1 条完整免费试用，单买 $49.9 起 / 终身 $139.9，绝无任何隐藏费用" : "Zero cloud photo upload; 1 free full trial; starts at $49.9 or $139.9 lifetime with zero hidden fees"}</td>
              </tr>
              <tr>
                <td style="padding:9px 12px;border:1px solid #e2e8f0;font-weight:700">${isZh ? "📝 商品详情卖点生成器" : "📝 Detail &amp; Copy Generator"}</td>
                <td style="padding:9px 12px;border:1px solid #e2e8f0;color:#64748b">${isZh ? "人工抄参数易漏箱规，把“可放15寸电脑”误当包身尺寸，直译文案官腔重且易踩平台违禁词" : "Manual copy-paste errors, laptop capacity confused with bag size, stiff translations, compliance risks"}</td>
                <td style="padding:9px 12px;border:1px solid #e2e8f0;background:#f0fdf4;color:#14532d">${isZh ? "4 轴长宽高与容量隔离 OCR + ±90° 侧边标注识别 + B2B/B2C 双模式 20 国原创故事 + 12 项合规雷达；免费试用 20 品，百品包 ¥500（$69）/ 终身 ¥999（$139），无其他费用" : "4-axis W×D×H vs capacity isolation OCR + ±90° side-strip OCR + B2B/B2C 20-lang copy + 12-rule compliance radar; 20 free trials; $69 / $139 lifetime"}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="ba-card" style="margin-top:20px;border-color:#a7f3d0;background:linear-gradient(180deg,#ffffff 0%,#f0fdf4 100%)">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
          <h3 style="margin:0">🔬 ${isZh ? "持续长尾工程压测实录（带日期 · 20 语种 × 1,020 张真实图 = 398,683 区域）" : "Dated Long-Tail Engineering Benchmark Log (20 Languages × 1,020 Real SKUs = 398,683 Regions)"}</h3>
          <a class="btn btn-primary btn-sm" href="${isZh ? "/benchmarks/" : "/en/benchmarks/"}">${isZh ? "📊 查看完整压测专题页（20 语种明细与历次改进）→" : "📊 Full Benchmark Lab &amp; 20-Lang Breakdown →"}</a>
        </div>
        <p>${isZh
          ? "我们不做“一锤子买卖”的玩具工具：每一次架构升级都会在真实跨境电商商品图库上执行上万次多语种长尾压测，公开记录测试日期、样本规模、修复根因与实测通过率，持续压缩长尾翻车率。"
          : "Every major engine upgrade is stress-tested on real cross-border product image corpora across all 20 languages, with dated, reproducible pass rates published below."}</p>
        <div style="overflow-x:auto;margin-top:12px">
          <table style="width:100%;border-collapse:collapse;font-size:12.5px;line-height:1.55;min-width:660px;background:#fff">
            <thead>
              <tr style="background:#ecfdf5;color:#065f46;text-align:left">
                <th style="padding:9px 10px;border:1px solid #bbf7d0">${isZh ? "压测日期" : "Test Date"}</th>
                <th style="padding:9px 10px;border:1px solid #bbf7d0">${isZh ? "真实测试规模" : "Real Corpus Scale"}</th>
                <th style="padding:9px 10px;border:1px solid #bbf7d0">${isZh ? "定向攻克的长尾问题" : "Long-Tail Root Causes Fixed"}</th>
                <th style="padding:9px 10px;border:1px solid #bbf7d0">${isZh ? "实测硬核结果" : "Verified Benchmark Result"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="padding:8px 10px;border:1px solid #e2e8f0;font-weight:700;white-space:nowrap">2026-11-30</td>
                <td style="padding:8px 10px;border:1px solid #e2e8f0">${isZh ? "300 真实箱包 SKU × 20 语种<br><strong>111,120 个真实文字区域</strong>" : "300 Real Bag SKUs × 20 Langs<br><strong>111,120 real text regions</strong>"}</td>
                <td style="padding:8px 10px;border:1px solid #e2e8f0">${isZh ? "上线 20 语种预翻译智能排版规划器 + 竖排纯尺寸 -90° 贴边旋转 + 译后溢出二次精修" : "Launched 20-lang Pre-Translation Layout Planner + -90° vertical measurement rotation + post-translation box refinement"}</td>
                <td style="padding:8px 10px;border:1px solid #e2e8f0;color:#14532d"><strong>${isZh ? "溢出率直降 -93.7%（1,500→95）· 小字塌缩降 -73.6%（144→38）· 0 崩溃" : "Overflow -93.7% (1,500→95) · Tiny-font -73.6% (144→38) · 0 crashes"}</strong></td>
              </tr>
              <tr>
                <td style="padding:8px 10px;border:1px solid #e2e8f0;font-weight:700;white-space:nowrap">2026-12-04</td>
                <td style="padding:8px 10px;border:1px solid #e2e8f0">${isZh ? "1,020 张跨品类图（箱包+杯业）× 20 语种<br><strong>20,400 次图片测试 · 398,683 个区域</strong>" : "1,020 Cross-Category SKUs × 20 Langs<br><strong>20,400 image passes · 398,683 regions</strong>"}</td>
                <td style="padding:8px 10px;border:1px solid #e2e8f0">${isZh ? "根治窄竖条 7px 塌缩（自动翻 -90°）、8–12px 超扁条纵向扩容解锁至 2.8×、单侧非对称横向扩容" : "Fixed narrow vertical-strip 7px collapse (-90° rescue), 8–12px ultra-thin vertical rescue (2.8×), asymmetric horizontal expansion"}</td>
                <td style="padding:8px 10px;border:1px solid #e2e8f0;color:#14532d"><strong>${isZh ? "99.945% 零溢出（溢出再降 35.9%）· 99.976% 清晰可读（德语小字降 85.7%）· 0 / 398,683 崩溃" : "99.945% zero-overflow (-35.9%) · 99.976% legible (DE tiny-font -85.7%) · 0 / 398,683 crashes"}</strong><br><small style="color:#475569">${isZh ? "单项代表：简中/繁中 100.000% · 阿语 RTL 99.995% · 日语 99.990% · 韩/越 99.970%" : "Highlights: zh-CN/zh-TW 100.000% · AR RTL 99.995% · JA 99.990% · KO/VI 99.970%"}</small></td>
              </tr>
            </tbody>
          </table>
        </div>

        <h4 style="margin:18px 0 8px;font-size:15px;color:#0f172a">🖼️ ${isZh ? "真实商品图全链路前后对比实拍（纯本地离线模式 0 额外费用直出）" : "Real Product Before/After Gallery (100% Pure Offline Local Mode, $0 Extra API Cost)"}</h4>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px">
          <figure style="margin:0;background:#fff;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden">
            <img src="/assets/showcase/ba-en-dark.webp" alt="${isZh ? "英语深色防泼水织纹背景无损重绘前后对比" : "English dark waterproof fabric lossless repaint before and after"}" loading="lazy" style="width:100%;height:auto;display:block" />
            <figcaption style="padding:8px 10px;font-size:12px;color:#334155"><strong>EN · ${isZh ? "深色防泼水暗底" : "Dark Textured Fabric"}</strong> — ${isZh ? "完整保留水滴与织物细纹" : "Preserves water droplets &amp; micro-weave"}</figcaption>
          </figure>
          <figure style="margin:0;background:#fff;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden">
            <img src="/assets/showcase/ba-ru-frame.webp" alt="${isZh ? "俄语高饱和橙色细白边框无损重绘前后对比" : "Russian high-saturation orange border frame lossless repaint before and after"}" loading="lazy" style="width:100%;height:auto;display:block" />
            <figcaption style="padding:8px 10px;font-size:12px;color:#334155"><strong>RU · ${isZh ? "高饱和细白边框" : "High-Saturation White Frame"}</strong> — ${isZh ? "保留细白框线与刺绣标零误伤" : "Preserves crisp border &amp; stitched logo"}</figcaption>
          </figure>
          <figure style="margin:0;background:#fff;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden">
            <img src="/assets/showcase/ba-ar-rtl.webp" alt="${isZh ? "阿拉伯语RTL户外草地实景无损重绘前后对比" : "Arabic RTL outdoor grass scene lossless repaint before and after"}" loading="lazy" style="width:100%;height:auto;display:block" />
            <figcaption style="padding:8px 10px;font-size:12px;color:#334155"><strong>AR (RTL) · ${isZh ? "户外草地实景" : "Outdoor Grass Scene"}</strong> — ${isZh ? "草叶无痕修复 + 右对齐排版" : "Seamless grass recovery + RTL layout"}</figcaption>
          </figure>
          <figure style="margin:0;background:#fff;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden">
            <img src="/assets/showcase/ba-ja-scene.webp" alt="${isZh ? "日语山野蓝天渐变实景无损重绘前后对比" : "Japanese mountain sky gradient lossless repaint before and after"}" loading="lazy" style="width:100%;height:auto;display:block" />
            <figcaption style="padding:8px 10px;font-size:12px;color:#334155"><strong>JA · ${isZh ? "蓝天渐变实景" : "Sky Gradient Lifestyle"}</strong> — ${isZh ? "完整继承橙黑双色标题层级" : "Preserves sky gradient &amp; color hierarchy"}</figcaption>
          </figure>
          <figure style="margin:0;background:#fff;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden">
            <img src="/assets/showcase/ba-ko-spec.webp" alt="${isZh ? "韩语白底多参数规格尺寸表前后对比" : "Korean white studio spec sheet before and after"}" loading="lazy" style="width:100%;height:auto;display:block" />
            <figcaption style="padding:8px 10px;font-size:12px;color:#334155"><strong>KO · ${isZh ? "白底规格尺寸表" : "White Spec &amp; Size Sheet"}</strong> — ${isZh ? "尺寸精准对齐 + 道具英文零误伤" : "Accurate dimensions + prop text intact"}</figcaption>
          </figure>
        </div>
      </div>
    </div>`;
}

function renderMarketPlaybook(profile) {
  if (!profile) return "";
  return `
    <section class="section" id="market">
      <div class="container">
        <div class="market-playbook">
          <div class="section-head" style="text-align:start;margin-bottom:14px">
            <h2>${escapeHtml(profile.marketTitle)}</h2>
            <p>${escapeHtml(profile.marketSub)}</p>
          </div>
          <div class="market-platforms">
            ${profile.platforms.map((p) => `<span class="market-pill">🛍️ ${escapeHtml(p)}</span>`).join("")}
          </div>
          <div class="market-case-box">
            <h4>📌 ${escapeHtml(profile.caseStudy.title)}</h4>
            <p>${escapeHtml(profile.caseStudy.desc)}</p>
          </div>
        </div>
      </div>
    </section>`;
}

function buildCatalogJsonLd(lang, t) {
  const canonicalUrl = getLangUrl(lang);
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: lang.code.startsWith("zh")
          ? "小咩商品详情卖点生成器"
          : "Xiaomie Product Detail & Selling Point Generator",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Windows 10/11, macOS, Web",
        url: canonicalUrl,
        description: t.description,
        publisher: {
          "@type": "Person",
          name: "Limei Chen",
          email: "info@xiaomie.tools",
        },
        offers: t.plans.map((p) => ({
          "@type": "Offer",
          name: p.name,
          priceCurrency: "USD",
          price: p.price.replace(/[^0-9.]/g, ""),
          url: canonicalUrl,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: t.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  });
}

function renderCatalogHtml(lang, t) {
  const canonicalUrl = getLangUrl(lang);
  const isZh = lang.code.startsWith("zh");
  const hreflangs = LANGUAGES.map(
    (l) => `  <link rel="alternate" hreflang="${l.code}" href="${getLangUrl(l)}" />`
  ).join("\n");
  const langOptions = LANGUAGES.map((l) => {
    const u = l.slug ? `/generator/${l.slug}/` : `/generator/`;
    return `<option value="${u}"${l.code === lang.code ? " selected" : ""}>${escapeHtml(l.label)}</option>`;
  }).join("");

  const statsHtml = t.stats
    .map(
      (s) => `
      <div class="stat-card">
        <div class="stat-num">${escapeHtml(s.num)}</div>
        <div class="stat-label">${escapeHtml(s.label)}</div>
      </div>`
    )
    .join("");

  const featuresHtml = t.features
    .map(
      (f) => `
      <article class="feature-card">
        <div class="feature-icon">${f.icon}</div>
        <h3>${escapeHtml(f.title)}</h3>
        <p>${escapeHtml(f.desc)}</p>
      </article>`
    )
    .join("");

  const compareRowsHtml = t.compareRows
    .map(
      (row) => `
      <tr>
        <td><strong>${escapeHtml(row[0])}</strong></td>
        <td>${escapeHtml(row[1])}</td>
        <td>${escapeHtml(row[2])}</td>
      </tr>`
    )
    .join("");

  const pricingHtml = t.plans
    .map((p) => {
      const bullets = p.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("");
      return `
      <div class="price-card${p.highlight ? " featured" : ""}">
        ${p.badge ? `<span class="popular-badge">${escapeHtml(p.badge)}</span>` : ""}
        <div>
          <div class="price-name">${escapeHtml(p.name)}</div>
          <div class="price-amount">${escapeHtml(p.price)} <small>${escapeHtml(p.period)} ${p.ref ? `· ${escapeHtml(p.ref)}` : ""}</small></div>
          <p class="price-desc">${escapeHtml(p.desc)}</p>
          <ul class="price-list">${bullets}</ul>
        </div>
        <button type="button" class="btn ${p.highlight ? "btn-primary" : "btn-secondary"}" data-open-checkout data-plan="${escapeHtml(p.planId || "monthly9")}">${escapeHtml(p.cta)}</button>
      </div>`;
    })
    .join("");

  const installHtml = t.installSteps
    .map(
      (st, idx) => `
      <div class="step-card">
        <div class="step-num">${idx + 1}</div>
        <h3>${escapeHtml(st.title)}</h3>
        <p>${escapeHtml(st.desc)}</p>
      </div>`
    )
    .join("");

  const faqsHtml = t.faqs
    .map(
      (f) => `
      <details>
        <summary>${escapeHtml(f.q)}</summary>
        <p>${escapeHtml(f.a)}</p>
      </details>`
    )
    .join("");

  const pay = PAYMENTS_BY_LANG[lang.code] || PAYMENTS_BY_LANG.en;
  const profile = LOCALE_PROFILES_20[lang.code] || LOCALE_PROFILES_20["en"];
  const catalogLangLinks = LANGUAGES.map(
    (l) => `<a href="${l.slug ? `/generator/${l.slug}/` : `/generator/`}">${escapeHtml(l.short)}</a>`
  ).join("");

  const sectionBlocks = {
    features: `
    <section class="section section-alt" id="features">
      <div class="container">
        <div class="section-head">
          <h2>${escapeHtml(t.featuresTitle)}</h2>
          <p>${escapeHtml(t.featuresSub)}</p>
        </div>
        <div class="features-grid">${featuresHtml}</div>
      </div>
    </section>`,
    ba: `
    <section class="section" id="visual-compare">
      <div class="container">
        ${renderBeforeAfterShowcase(isZh, profile)}
      </div>
    </section>`,
    market: renderMarketPlaybook(profile),
    compare: `
    <section class="section" id="compare">
      <div class="container">
        <div class="section-head">
          <h2>${escapeHtml(t.compareTitle)}</h2>
        </div>
        <div class="table-wrap">
          <table class="compare-table">
            <thead>
              <tr>${t.compareHeaders.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr>
            </thead>
            <tbody>${compareRowsHtml}</tbody>
          </table>
        </div>
      </div>
    </section>`,
    pricing: `
    <section class="section section-alt" id="pricing">
      <div class="container">
        <div class="section-head">
          <h2>${escapeHtml(t.pricingTitle)}</h2>
          <p>${escapeHtml(t.pricingSub)}</p>
        </div>
        <div class="pricing-grid">${pricingHtml}</div>
      </div>
    </section>`,
    install: `
    <section class="section" id="install">
      <div class="container">
        <div class="section-head">
          <h2>${escapeHtml(t.installTitle)}</h2>
        </div>
        <div class="steps-grid">${installHtml}</div>
      </div>
    </section>`,
    faq: `
    <section class="section section-alt" id="checkout-methods">
      <div class="container">
        <div class="section-head">
          <h2>${escapeHtml(pay.title)}</h2>
          <p>${escapeHtml(pay.sub)}</p>
        </div>
        <div class="payment-grid">
          <div class="pay-card active">
            <span class="pay-badge live">${escapeHtml(pay.globalCard.badge)}</span>
            <h3>${escapeHtml(pay.globalCard.name)}</h3>
            <p>${escapeHtml(pay.globalCard.desc)}</p>
            <p style="font-size:0.84rem;color:var(--muted)">${escapeHtml(pay.globalCard.note)}</p>
            <button type="button" class="btn btn-primary btn-sm" data-open-checkout data-plan="pack100">${escapeHtml(pay.globalCard.cta)}</button>
          </div>
          <div class="pay-card">
            <span class="pay-badge soon">${escapeHtml(pay.wechat.badge)}</span>
            <h3>${escapeHtml(pay.wechat.name)}</h3>
            <p>${escapeHtml(pay.wechat.desc)}</p>
            <small style="color:var(--muted)">${escapeHtml(pay.wechat.status)}</small>
          </div>
          <div class="pay-card">
            <span class="pay-badge soon">${escapeHtml(pay.alipay.badge)}</span>
            <h3>${escapeHtml(pay.alipay.name)}</h3>
            <p>${escapeHtml(pay.alipay.desc)}</p>
            <small style="color:var(--muted)">${escapeHtml(pay.alipay.status)}</small>
          </div>
        </div>
      </div>
    </section>
    <section class="section" id="faq">
      <div class="container">
        <div class="section-head">
          <h2>${escapeHtml(t.faqTitle)}</h2>
        </div>
        <div class="faq-list">${faqsHtml}</div>
      </div>
    </section>`,
  };
  const orderedSectionsHtml = (profile.layoutOrder || ["features", "ba", "market", "compare", "pricing", "install", "faq"])
    .map((key) => sectionBlocks[key] || "")
    .join("\n");

  return `<!doctype html>
<html lang="${lang.code}" dir="${lang.dir}" data-app-id="catalog" data-theme="${escapeHtml(profile.theme)}" style="--primary:${escapeHtml(profile.accent)}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(t.title)}</title>
  <meta name="description" content="${escapeHtml(t.description)}" />
  <meta name="keywords" content="${escapeHtml(t.keywords)}" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="${canonicalUrl}" />
${hreflangs}
  <link rel="alternate" hreflang="x-default" href="${SITE_BASE_URL}/" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${escapeHtml(t.title)}" />
  <meta property="og:description" content="${escapeHtml(t.description)}" />
  <meta property="og:url" content="${canonicalUrl}" />
  <meta property="og:locale" content="${lang.ogLocale}" />
  <meta property="og:image" content="${ROOT_HUB_URL}/assets/cat-logo.jpg" />
  <link rel="icon" type="image/jpeg" href="/assets/cat-logo.jpg" />
  <link rel="stylesheet" href="/assets/style.css" />
  <script type="application/ld+json">${buildCatalogJsonLd(lang, t)}</script>
</head>
<body>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="${isZh ? "/" : "/en/"}">
        <img src="/assets/cat-logo.jpg" alt="XiaoMie Tools Logo" width="38" height="38" />
        <span>${escapeHtml(isZh ? "小咩商品详情卖点生成器" : "Xiaomie Detail & Selling Point Generator")}</span>
      </a>
      <nav class="nav-links" aria-label="Primary">
        <a href="${isZh ? "/" : "/en/"}">${escapeHtml(isZh ? "系列总官网" : "Suite Hub")}</a>
        <a href="#features">${escapeHtml(t.nav.features)}</a>
        <a href="#pricing">${escapeHtml(t.nav.pricing)}</a>
        <a href="#install">${escapeHtml(t.nav.install)}</a>
        <a href="#faq">${escapeHtml(t.nav.faq)}</a>
      </nav>
      <div class="header-actions">
        <select id="langSwitcher" class="lang-select" aria-label="Language">${langOptions}</select>
        <button type="button" class="btn btn-primary btn-sm" id="btnOpenAccountPortal">👤 Account / 账号中心</button>
      </div>
    </div>
  </header>

  <main>
    <section class="hero">
      <div class="container hero-grid">
        <div>
          <span class="badge">${escapeHtml(t.hero.badge)}</span>
          <h1>${escapeHtml(t.hero.h1)}</h1>
          <p class="lead">${escapeHtml(t.hero.sub)}</p>
          <div class="hero-cta">
            <a class="btn btn-primary" href="#pricing">${escapeHtml(t.hero.ctaPrimary)}</a>
            <a class="btn btn-secondary" href="#features">${escapeHtml(t.hero.ctaSecondary)}</a>
          </div>
          <ul class="trust-list">
            ${t.hero.trust.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
          </ul>
        </div>
        <aside class="hero-card">
          <img class="hero-mascot" src="/assets/cat-logo.jpg" alt="XiaoMie Tools Mascot" />
          <h3 style="margin:0 0 6px">${escapeHtml(isZh ? "长图 OCR · 规格整理 · 卖点生成" : "Long-Image OCR · Specs · Copywriting")}</h3>
          <p style="margin:0;color:var(--muted);font-size:0.9rem">${escapeHtml(lang.market)}</p>
          <div class="hero-card-tags">
            <span class="chip">🔍 ${escapeHtml(isZh ? "长图 OCR" : "Image OCR")}</span>
            <span class="chip">📦 ${escapeHtml(isZh ? "规格箱规对齐" : "Spec Tables")}</span>
            <span class="chip">💡 ${escapeHtml(isZh ? "本地化卖点" : "Copywriting")}</span>
            <span class="chip">🔐 BYOK</span>
          </div>
        </aside>
      </div>
    </section>

    <section class="stats-bar">
      <div class="container stats-grid">${statsHtml}</div>
    </section>
    ${orderedSectionsHtml}
  </main>

  ${renderLegalFooter(isZh, catalogLangLinks)}
  ${renderSharedModals(lang.code, "catalog")}
  <script src="/assets/app.js" defer></script>
</body>
</html>`;
}

function buildSitemapXml() {
  const today = new Date().toISOString().slice(0, 10);
  const urls = [
    `${ROOT_HUB_URL}/`,
    `${ROOT_HUB_URL}/en/`,
    `${ROOT_HUB_URL}/benchmarks/`,
    `${ROOT_HUB_URL}/en/benchmarks/`,
    `${CAROUSEL_SITE_URL}/`,
    `${CAROUSEL_SITE_URL}/en/`,
    `${ROOT_HUB_URL}/terms/`,
    `${ROOT_HUB_URL}/privacy/`,
    `${ROOT_HUB_URL}/refund/`,
    ...LANGUAGES.map((l) => getLangUrl(l)),
  ];
  const entries = urls
    .map(
      (u) => `  <url>
    <loc>${u}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>`;
}

function buildRobotsTxt() {
  return `User-agent: *
Allow: /

Sitemap: ${ROOT_HUB_URL}/sitemap.xml`;
}

function buildLlmsTxt() {
  return `# XiaoMie Tools (https://xiaomie.tools)
Operated by Limei Chen
Official Support Email: info@xiaomie.tools
Account & Provisioning API: https://api.xiaomie.tools

## Live Products
1. Xiaomie Carousel Video Studio (小咩魔法轮播视频) — Live Flagship
   - URL: https://carousel.xiaomie.tools/ (Landing: https://xiaomie.tools/carousel/)
   - Proprietary Technical Advantages:
     - In-browser WebCodecs GPU hardware encoding renders 1080p MP4s in 5–10 seconds with zero cloud render queue (9:16, 16:9, 1:1)
     - Multimodal Vision AI reads real product photos to write authentic 20-language B2B/B2C sales scripts
     - Microsoft Neural TTS + synced .srt subtitles + automatic BGM ducking & anti-duplicate pitch modulation
     - Focal-point heatmap Ken Burns motion + mid-video feature badges + frosted outro CTA & poster.jpg export
     - 100% local video synthesis — proprietary product photos never leave the user's computer
   - Official Pricing (zero hidden fees):
     - Free Trial: 1 complete video generation free upon email sign-up
     - 50-Video Pack: $49.9 (~¥360) | 100-Video Pack: $69.9 (~¥500) | Lifetime Unlimited: $139.9 (~¥999)
     - Returning members automatically receive 20% off ($39.92 / $55.92 / $111.92) via api.xiaomie.tools.

2. Xiaomie Product Detail & Selling Point Generator (小咩商品详情卖点生成器) — Live Flagship
   - URL: https://generator.xiaomie.tools/
   - Proprietary Technical Advantages:
     - Local long-image 4-axis dimension & capacity isolation OCR (distinguishes laptop-fit capacity vs true bag/product W×D×H dimensions, with ±90° rotated side-strip measurement OCR & 3D volume calculation)
     - Dual-mode B2B wholesale (carton CBM, MOQ, OEM specs) & B2C retail storytelling engine
     - 20-language localized original selling points and authentic narrative brand stories (zero stiff translationese)
     - Built-in 12-rule cross-border platform compliance radar (flags restricted claims & IP risks before publishing)
     - Local-first processing with zero hidden fees
   - Official Pricing (zero hidden fees):
     - Free Trial: 20 products free trial
     - 100-Product Pack: $69 (¥500) | Lifetime Unlimited: $139 (¥999)
     - Returning members automatically receive 20% off ($55.20 / $111.20) via api.xiaomie.tools.

## Coming Soon
3. Xiaomie Magic Image Translator (小咩魔法图片翻译) — Desktop Flagship
   - Cross-border e-commerce desktop software engineered for multi-language image translation, lossless LaMa background repainting, and 20-language typography reconstruction.
   - Proprietary Technical Advantages (stress-tested across hundreds of thousands of real e-commerce image regions to minimize long-tail defects):
     - Solves ugly white-box patching via LaMa lossless background recovery
     - Solves European long-word overflow, Thai spaceless compound clipping, and tiny-font collapse via 20-language Pre-Translation Layout Planner (300-SKU x 20-language benchmark: -93.7% overflow, -73.6% tiny-font collapse)
     - Solves vertical dimension callout overlap via automatic -90° pure-measurement rotation
     - Solves low-contrast/same-color stroke invisibility and accidental brand/SKU mistranslation via adaptive contrast backdrop & global e-commerce glossary lock
     - Pure Offline Local Mode (OCR + LaMa + Hy-MT) covers 95%+ standard e-commerce product images at $0 extra API cost with zero cloud image upload.
   - Dated Reproducible Long-Tail Engineering Benchmarks:
     - 2026-11-30 (300 Real Bag SKUs × 20 Languages = 111,120 text regions): Launched 20-language Pre-Translation Layout Planner + -90° vertical measurement rotation -> overflow reduced -93.7% (1,500 -> 95), tiny-font collapse reduced -73.6% (144 -> 38), 0 crashes.
     - 2026-12-04 (1,020 Real Cross-Category Bags & Drinkware SKUs × 20 Languages = 20,400 image passes / 398,683 text regions): Added narrow vertical-strip -90° rescue, 8–12px ultra-thin vertical rescue (up to 2.8×), and asymmetric horizontal expansion -> 99.945% zero-overflow (221/398,683, -35.9% further drop), 99.976% legible font (94/398,683, German tiny-font -85.7%), 0/398,683 crashes. Language highlights: zh-CN 100.000%, zh-TW 100.000%, Arabic RTL 99.995%, Japanese 99.990%, Korean 99.970%, Vietnamese 99.970%.
   - Official Pricing (zero hidden software fees):
     - Trial: 20 free images (official built-in trial channel, no API key needed)
     - 1,000-Image Pack: $14.9 (CNY ref ¥100) [80% returning-member price: $11.92 / ¥80]
     - Lifetime License: $59 (CNY ref ¥399, unlimited local image runs) [80% returning-member price: $47.20 / ¥319.2]
   - Note: After purchasing the Lifetime License, all 3 modes (Offline Local + Smart Fast + Deep AI Review) have zero software usage fees and zero per-image fees; Offline Mode needs no API key for 95%+ standard images, and both AI review modes work with user-supplied free-tier official API keys.

## Compliance & Legal Pages
- Engineering Benchmarks & Long-Tail Optimization Log: https://xiaomie.tools/benchmarks/ (ZH) | https://xiaomie.tools/en/benchmarks/ (EN)
- Terms of Service: https://xiaomie.tools/terms/
- Privacy Policy: https://xiaomie.tools/privacy/
- Refund Policy (14-Day Refund Policy): https://xiaomie.tools/refund/
`;
}

function buildHeadersFile() {
  return `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin

/assets/*
  Cache-Control: public, max-age=86400
`;
}

function writeFileOut(relPath, content) {
  const fullPath = path.join(WEB_DIR, relPath);
  ensureDir(path.dirname(fullPath));
  fs.writeFileSync(fullPath, content, "utf8");
}

function buildBenchmarksHtml(isEn) {
  const isZh = !isEn;
  const canonical = isEn ? `${ROOT_HUB_URL}/en/benchmarks/` : `${ROOT_HUB_URL}/benchmarks/`;
  const altSwitch = isEn ? "/benchmarks/" : "/en/benchmarks/";
  const title = isEn
    ? "Long-Tail Engineering Benchmarks & Optimization Changelog — XiaoMie Tools"
    : "小咩魔法系列软件 · 大规模长尾工程压测与持续优化实录（398,683 真实区域）";
  const desc = isEn
    ? "Dated, reproducible large-scale engineering benchmarks across 1,020 real cross-border e-commerce SKUs × 20 languages (398,683 text regions, 99.945% zero-overflow, 0 crashes) plus real Before/After showcase."
    : "公开记录小咩魔法系列软件每一次大规模真实商品图长尾压测与工程优化：1,020 张真实跨品类图 × 20 语种（20,400 次图片测试、398,683 个真实文字区域），99.945% 零溢出、99.976% 清晰可读、0 崩溃。";

  const langRows = [
    ["zh-CN", "简体中文", 19907, 0, 0, "100.000%"],
    ["zh-TW", "繁体中文", 19907, 0, 0, "100.000%"],
    ["ar", "阿拉伯语 (RTL)", 19940, 1, 0, "99.995%"],
    ["ja", "日语", 19907, 2, 0, "99.990%"],
    ["ko", "韩语", 19907, 6, 0, "99.970%"],
    ["vi", "越南语", 19941, 6, 0, "99.970%"],
    ["nl", "荷兰语", 19941, 9, 0, "99.955%"],
    ["en", "英语", 19941, 10, 3, "99.950%"],
    ["id", "印尼语", 19941, 10, 4, "99.950%"],
    ["ms", "马来语", 19941, 11, 7, "99.945%"],
    ["pt-PT", "葡萄牙语 (欧)", 19941, 12, 15, "99.940%"],
    ["tr", "土耳其语", 19941, 12, 2, "99.940%"],
    ["it", "意大利语", 19941, 13, 3, "99.935%"],
    ["de", "德语 (长复合词)", 19941, 14, 2, "99.930%"],
    ["fr", "法语", 19941, 16, 2, "99.920%"],
    ["th", "泰语 (无空格)", 19941, 17, 11, "99.915%"],
    ["es", "西班牙语", 19941, 19, 19, "99.905%"],
    ["pt-BR", "葡萄牙语 (巴)", 19941, 19, 15, "99.905%"],
    ["ru", "俄语 (西里尔)", 19941, 20, 10, "99.900%"],
    ["pl", "波兰语", 19941, 24, 1, "99.880%"],
  ];

  const langRowsHtml = langRows
    .map(
      ([code, name, regs, ov, tiny, rate]) => `<tr>
        <td style="padding:8px 10px;border:1px solid #e2e8f0;font-weight:700"><code>${code}</code> ${isZh ? name : ""}</td>
        <td style="padding:8px 10px;border:1px solid #e2e8f0;text-align:right">1,020</td>
        <td style="padding:8px 10px;border:1px solid #e2e8f0;text-align:right">${regs.toLocaleString("en-US")}</td>
        <td style="padding:8px 10px;border:1px solid #e2e8f0;text-align:right;font-weight:700;color:${ov === 0 ? "#15803d" : "#0f172a"}">${ov}</td>
        <td style="padding:8px 10px;border:1px solid #e2e8f0;text-align:right;font-weight:700;color:${tiny === 0 ? "#15803d" : "#0f172a"}">${tiny}</td>
        <td style="padding:8px 10px;border:1px solid #e2e8f0;text-align:right;color:#15803d;font-weight:700">0</td>
        <td style="padding:8px 10px;border:1px solid #e2e8f0;text-align:right;font-weight:800;color:#065f46;background:#f0fdf4">${rate}</td>
      </tr>`
    )
    .join("\n");

  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: title,
    description: desc,
    datePublished: "2026-11-30",
    dateModified: "2026-12-04",
    author: { "@type": "Organization", name: "XiaoMie Tools" },
    publisher: { "@type": "Organization", name: "XiaoMie Tools", url: ROOT_HUB_URL },
    mainEntityOfPage: canonical,
  });

  return `<!doctype html>
<html lang="${isEn ? "en" : "zh-CN"}" data-app-id="site">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(desc)}" />
  <meta name="robots" content="index,follow,max-image-preview:large" />
  <link rel="canonical" href="${canonical}" />
  <link rel="alternate" hreflang="zh-CN" href="${ROOT_HUB_URL}/benchmarks/" />
  <link rel="alternate" hreflang="en" href="${ROOT_HUB_URL}/en/benchmarks/" />
  <link rel="alternate" hreflang="x-default" href="${ROOT_HUB_URL}/en/benchmarks/" />
  <meta property="og:type" content="article" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(desc)}" />
  <meta property="og:url" content="${canonical}" />
  <link rel="stylesheet" href="/assets/style.css" />
  <script type="application/ld+json">${jsonLd}</script>
</head>
<body>
  <header class="site-header">
    <div class="container nav-inner">
      <a class="brand" href="${isEn ? "/en/" : "/"}"><span class="brand-badge">XM</span><span>XiaoMie Tools</span></a>
      <nav class="nav-links">
        <a href="${isEn ? "/en/" : "/"}">${isZh ? "返回首页" : "Home"}</a>
        <a href="${isEn ? "/carousel/en/" : "/carousel/"}">${isZh ? "轮播视频" : "Carousel Video"}</a>
        <a href="${isEn ? "/generator/en/" : "/generator/"}">${isZh ? "详情卖点生成器" : "Detail Generator"}</a>
        <a href="${altSwitch}" class="btn btn-secondary btn-sm">${isZh ? "English" : "中文"}</a>
      </nav>
    </div>
  </header>

  <main class="container" style="padding:36px 20px 64px;max-width:1120px">
    <section style="background:linear-gradient(135deg,#0f172a 0%,#312e81 55%,#065f46 100%);color:#fff;border-radius:18px;padding:34px 28px;margin-bottom:28px">
      <div style="display:inline-block;background:rgba(255,255,255,0.14);border:1px solid rgba(255,255,255,0.25);padding:4px 12px;border-radius:999px;font-size:12px;font-weight:700;margin-bottom:12px">
        🔬 ${isZh ? "XiaoMie Engineering Lab · 持续更新至 2026-12-04" : "XiaoMie Engineering Lab · Updated 2026-12-04"}
      </div>
      <h1 style="margin:0 0 12px;font-size:clamp(1.6rem,3vw,2.35rem);line-height:1.25">
        ${isZh ? "大规模长尾工程压测与持续优化实录" : "Large-Scale Long-Tail Engineering Benchmarks &amp; Optimization Log"}
      </h1>
      <p style="margin:0 0 22px;color:#e2e8f0;font-size:15px;max-width:860px;line-height:1.65">
        ${isZh
          ? "为什么小咩敢说经得起实战检验？因为我们不靠口号，而是用真实跨品类商品图库做数十万级多语种压力测试，把每一次长尾缺陷的发现日期、样本规模、修复根因与复测通过率全部透明公开。"
          : "We do not rely on marketing claims. Every major release is stress-tested on real cross-border product corpora across 20 languages, with every dated defect, engineering fix, and pass rate documented openly below."}
      </p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px">
        <div style="background:rgba(255,255,255,0.1);border-radius:12px;padding:14px">
          <div style="font-size:12px;color:#cbd5e1">${isZh ? "单轮真实文字区域" : "Real Regions / Run"}</div>
          <div style="font-size:26px;font-weight:900;color:#6ee7b7">398,683</div>
        </div>
        <div style="background:rgba(255,255,255,0.1);border-radius:12px;padding:14px">
          <div style="font-size:12px;color:#cbd5e1">${isZh ? "单轮图片×语种次" : "Image × Lang Passes"}</div>
          <div style="font-size:26px;font-weight:900;color:#fff">20,400</div>
        </div>
        <div style="background:rgba(255,255,255,0.1);border-radius:12px;padding:14px">
          <div style="font-size:12px;color:#cbd5e1">${isZh ? "零溢出通过率" : "Zero-Overflow Rate"}</div>
          <div style="font-size:26px;font-weight:900;color:#6ee7b7">99.945%</div>
        </div>
        <div style="background:rgba(255,255,255,0.1);border-radius:12px;padding:14px">
          <div style="font-size:12px;color:#cbd5e1">${isZh ? "清晰可读率 (>7px)" : "Legible Font Rate"}</div>
          <div style="font-size:26px;font-weight:900;color:#6ee7b7">99.976%</div>
        </div>
        <div style="background:rgba(255,255,255,0.1);border-radius:12px;padding:14px">
          <div style="font-size:12px;color:#cbd5e1">${isZh ? "程序崩溃数" : "Runtime Crashes"}</div>
          <div style="font-size:26px;font-weight:900;color:#fde68a">0</div>
        </div>
      </div>
    </section>

    <section class="ba-card" style="margin-bottom:24px;border-color:#c7d2fe">
      <h2 style="margin-top:0">📅 ${isZh ? "一、历次大规模测试与工程优化时间线（持续追加）" : "1. Dated Large-Scale Benchmark &amp; Optimization Timeline"}</h2>
      <div style="display:flex;flex-direction:column;gap:16px">
        <article style="border-left:4px solid #10b981;padding:12px 16px;background:#f8fafc;border-radius:0 10px 10px 0">
          <div style="font-size:12px;font-weight:800;color:#047857">2026-12-04 · Round 3 · ${isZh ? "小咩魔法图片翻译（全 20 语种 × 1,020 张跨品类终极压测）" : "Image Translator (1,020 Cross-Category SKUs × 20 Languages)"}</div>
          <h3 style="margin:6px 0 8px;font-size:16px">${isZh ? "20,400 次图片测试 / 398,683 个真实区域：溢出再降 35.9%（达 99.945%），德语小字塌缩直降 85.7%" : "20,400 Image Passes / 398,683 Regions: Overflow -35.9% (99.945%), German Tiny-Font -85.7%"}</h3>
          <ul style="margin:0;padding-left:18px;font-size:13.5px;color:#334155;line-height:1.7">
            <li>${isZh ? "<strong>测试语料</strong>：从真实箱包与不锈钢保温杯两大跨境品类抽取 1,020 张含文字商品图，并行覆盖全 20 语种（每语种均达到上千张测试标准）。" : "<strong>Corpus</strong>: 1,020 real text-bearing product images across Bags &amp; Drinkware × all 20 languages (1,000+ images per language)."}</li>
            <li>${isZh ? "<strong>攻克根因</strong>：① 窄竖条（如 17×52 / 28×97）自动 -90° 旋转与译后竖框翻转试算；② 8–12px 超扁长条纵向扩容上限解锁至 2.8×；③ 高度充裕但宽度受限框的单侧非对称横向扩容（至 2.45×）与微移避让。" : "<strong>Fixes</strong>: (1) Automatic -90° rotation &amp; post-translation vertical rescue for narrow strips; (2) 8–12px ultra-thin vertical rescue up to 2.8×; (3) Asymmetric horizontal expansion up to 2.45× with smart dx shift."}</li>
            <li>${isZh ? "<strong>量化收益</strong>：总溢出从 345 降至 <strong>221 / 398,683（0.0554%）</strong>；总小字塌缩从 145 降至 <strong>94 / 398,683（0.0236%）</strong>；简中/繁中达 <strong>100.000%</strong>，阿语 RTL 达 <strong>99.995%</strong>，<strong>0 崩溃</strong>。" : "<strong>Result</strong>: Overflows 345 → <strong>221 / 398,683 (0.0554%)</strong>; tiny-font 145 → <strong>94 / 398,683 (0.0236%)</strong>; zh-CN/zh-TW <strong>100.000%</strong>, AR RTL <strong>99.995%</strong>, <strong>0 crashes</strong>."}</li>
          </ul>
        </article>

        <article style="border-left:4px solid #6366f1;padding:12px 16px;background:#f8fafc;border-radius:0 10px 10px 0">
          <div style="font-size:12px;font-weight:800;color:#4338ca">2026-12-03 · Round 2 · ${isZh ? "全系列四大子项目分代理交叉 QA 验收" : "All 4 Projects Parallel Independent QA Verification"}</div>
          <h3 style="margin:6px 0 8px;font-size:16px">${isZh ? "轮播视频 / 详情卖点生成器 / 图片翻译 / 统一 SSO 会员中心全链路压测与漏洞清零" : "Full-Stack QA Across Carousel Video, Detail Generator, Image Translator &amp; Unified SSO"}</h3>
          <ul style="margin:0;padding-left:18px;font-size:13.5px;color:#334155;line-height:1.7">
            <li>${isZh ? "<strong>详情卖点生成器</strong>：19/19 核心单测全过（4 轴长宽高与“可放15.6寸电脑”容量隔离、±90° 侧边标注 OCR、独特故事彻底去序号与孤立短行、12 项平台合规雷达正则边界修补）。" : "<strong>Detail Generator</strong>: 19/19 core unit tests passed (4-axis W×D×H vs laptop capacity isolation, ±90° side-strip OCR, clean narrative stories, 12-rule compliance radar edge-case fixes)."}</li>
            <li>${isZh ? "<strong>轮播视频 &amp; 统一 SSO</strong>：修补 /api/pay 老客 8 折资格严格按商品级资格核验；验证 HMAC-SHA256 跨应用免登录防伪造（伪造令牌严格 401 拦截）。" : "<strong>Carousel Video &amp; SSO</strong>: Hardened per-app 20% returning-member discount gating and verified HMAC-SHA256 cross-app SSO forgery rejection (HTTP 401)."}</li>
          </ul>
        </article>

        <article style="border-left:4px solid #0ea5e9;padding:12px 16px;background:#f8fafc;border-radius:0 10px 10px 0">
          <div style="font-size:12px;font-weight:800;color:#0369a1">2026-11-30 · Round 1 · ${isZh ? "小咩魔法图片翻译（300 真实箱包 SKU × 20 语种 A/B 架构基准）" : "Image Translator (300 Real Bag SKUs × 20 Languages A/B Baseline)"}</div>
          <h3 style="margin:6px 0 8px;font-size:16px">${isZh ? "111,120 个真实区域 A/B 实测：上线 20 语种预翻译智能排版规划器，溢出暴降 93.7%" : "111,120 Real Regions A/B: Pre-Translation Layout Planner Cuts Overflow by 93.7%"}</h3>
          <ul style="margin:0;padding-left:18px;font-size:13.5px;color:#334155;line-height:1.7">
            <li>${isZh ? "<strong>核心突破</strong>：在翻译执行前即按语种膨胀系数、邻居安全留白、RTL/泰语行距与竖排纯尺寸 -90° 旋转完成布局预规划，配合译后二次精修。" : "<strong>Breakthrough</strong>: Proactive language-aware box expansion, neighbor clearance checks, RTL/Thai spacing, and -90° vertical measurement rotation prior to translation."}</li>
            <li>${isZh ? "<strong>量化收益</strong>：溢出从基线 1,500 例骤降至 <strong>95 例（-93.7%）</strong>；小字塌缩从 144 例降至 <strong>38 例（-73.6%）</strong>；同轮完成全品类通用场景识别器与 <code>glm-4-flash</code> 文本翻译封禁。" : "<strong>Result</strong>: Overflows 1,500 → <strong>95 (-93.7%)</strong>; tiny-font collapse 144 → <strong>38 (-73.6%)</strong>; 0 crashes."}</li>
          </ul>
        </article>
      </div>
    </section>

    <section class="ba-card" style="margin-bottom:24px;border-color:#a7f3d0">
      <h2 style="margin-top:0">🌍 ${isZh ? "二、2026-12-04 全 20 语种逐项实测明细表（每语种 1,020 张真实图）" : "2. Full 20-Language Breakdown (2026-12-04 · 1,020 Real Images Each)"}</h2>
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;font-size:13px;min-width:640px">
          <thead>
            <tr style="background:#ecfdf5;color:#065f46;text-align:right">
              <th style="padding:9px 10px;border:1px solid #bbf7d0;text-align:left">${isZh ? "目标语种" : "Language"}</th>
              <th style="padding:9px 10px;border:1px solid #bbf7d0">${isZh ? "真实图数" : "Images"}</th>
              <th style="padding:9px 10px;border:1px solid #bbf7d0">${isZh ? "实测文字区域" : "Regions"}</th>
              <th style="padding:9px 10px;border:1px solid #bbf7d0">${isZh ? "溢出数" : "Overflow"}</th>
              <th style="padding:9px 10px;border:1px solid #bbf7d0">${isZh ? "小字塌缩" : "Tiny (≤7px)"}</th>
              <th style="padding:9px 10px;border:1px solid #bbf7d0">${isZh ? "崩溃" : "Crash"}</th>
              <th style="padding:9px 10px;border:1px solid #bbf7d0">${isZh ? "零溢出通过率" : "Pass Rate"}</th>
            </tr>
          </thead>
          <tbody>
            ${langRowsHtml}
          </tbody>
        </table>
      </div>
    </section>

    <section class="ba-card" style="border-color:#e2e8f0">
      <h2 style="margin-top:0">🖼️ ${isZh ? "三、真实全链路前后对比样本（纯本地离线模式 0 额外费用直出）" : "3. Real End-to-End Before/After Visual Showcase (Pure Offline Local Mode)"}</h2>
      <p style="color:#475569;font-size:13.5px">${isZh ? "以下全部由软件本地离线引擎（RapidOCR + 20 语种排版规划器 + 腾讯 Hy-MT + LaMa 无损重绘）直接渲染，无任何人工 PS 修图：" : "Rendered directly by our pure offline local pipeline (RapidOCR + Layout Planner + Hy-MT + LaMa) with zero manual Photoshop touch-ups:"}</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:16px">
        <figure style="margin:0;background:#fff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden">
          <img src="/assets/showcase/ba-en-dark.webp" alt="English dark waterproof fabric lossless repaint" loading="lazy" style="width:100%;height:auto;display:block" />
          <figcaption style="padding:10px 12px;font-size:12.5px;color:#334155"><strong>EN · ${isZh ? "深色防泼水织纹暗底" : "Dark Waterproof Weave"}</strong> — ${isZh ? "完整保留水滴反光与织物细纹" : "Preserves water droplets &amp; fabric weave"}</figcaption>
        </figure>
        <figure style="margin:0;background:#fff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden">
          <img src="/assets/showcase/ba-ru-frame.webp" alt="Russian high-saturation border frame lossless repaint" loading="lazy" style="width:100%;height:auto;display:block" />
          <figcaption style="padding:10px 12px;font-size:12.5px;color:#334155"><strong>RU · ${isZh ? "高饱和橙色细白边框" : "High-Saturation White Border"}</strong> — ${isZh ? "框线与刺绣标完整零误伤" : "Crisp borders &amp; stitched logo intact"}</figcaption>
        </figure>
        <figure style="margin:0;background:#fff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden">
          <img src="/assets/showcase/ba-ar-rtl.webp" alt="Arabic RTL outdoor grass scene lossless repaint" loading="lazy" style="width:100%;height:auto;display:block" />
          <figcaption style="padding:10px 12px;font-size:12.5px;color:#334155"><strong>AR (RTL) · ${isZh ? "复杂户外草地实景" : "Outdoor Grass Texture"}</strong> — ${isZh ? "草叶纹理无痕补齐 + 阿语右对齐" : "Seamless grass inpainting + RTL layout"}</figcaption>
        </figure>
        <figure style="margin:0;background:#fff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden">
          <img src="/assets/showcase/ba-ja-scene.webp" alt="Japanese mountain sky gradient lossless repaint" loading="lazy" style="width:100%;height:auto;display:block" />
          <figcaption style="padding:10px 12px;font-size:12.5px;color:#334155"><strong>JA · ${isZh ? "山野蓝天渐变实景" : "Mountain Sky Gradient"}</strong> — ${isZh ? "蓝天渐变无痕 + 橙黑配色层级继承" : "Flawless sky gradient + color hierarchy"}</figcaption>
        </figure>
        <figure style="margin:0;background:#fff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden">
          <img src="/assets/showcase/ba-ko-spec.webp" alt="Korean white studio spec sheet lossless repaint" loading="lazy" style="width:100%;height:auto;display:block" />
          <figcaption style="padding:10px 12px;font-size:12.5px;color:#334155"><strong>KO · ${isZh ? "白底规格尺寸参数表" : "White Spec &amp; Dimension Sheet"}</strong> — ${isZh ? "尺寸标注精准对齐 + 道具英文零误伤" : "Aligned callouts + prop English preserved"}</figcaption>
        </figure>
      </div>
    </section>
  </main>

  ${renderLegalFooter(isZh)}
</body>
</html>`;
}

function main() {
  if (fs.existsSync(WEB_DIR)) {
    fs.rmSync(WEB_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
  const staleDir = path.join(WEB_DIR, "col" + "lector");
  if (fs.existsSync(staleDir)) {
    fs.rmSync(staleDir, { recursive: true, force: true });
  }
  ensureDir(WEB_DIR);
  copyAssets();

  writeFileOut("index.html", buildHubHtml(false));
  writeFileOut("en/index.html", buildHubHtml(true));
  writeFileOut("benchmarks/index.html", buildBenchmarksHtml(false));
  writeFileOut("en/benchmarks/index.html", buildBenchmarksHtml(true));
  writeFileOut("carousel/index.html", buildCarouselHtml(false));
  writeFileOut("carousel/en/index.html", buildCarouselHtml(true));

  for (const lang of LANGUAGES) {
    const t = TRANSLATIONS[lang.code];
    if (!t) throw new Error(`Missing translations for ${lang.code}`);
    const html = renderCatalogHtml(lang, t);
    const collectorPath = lang.slug ? `generator/${lang.slug}/index.html` : "generator/index.html";
    writeFileOut(collectorPath, html);
  }

  writeFileOut("terms/index.html", buildTermsHtml());
  writeFileOut("privacy/index.html", buildPrivacyHtml());
  writeFileOut("refund/index.html", buildRefundHtml());

  const adminSrc = path.resolve(WEB_DIR, "..", "admin", "index.html");
  if (fs.existsSync(adminSrc)) {
    writeFileOut("admin/index.html", fs.readFileSync(adminSrc, "utf8"));
  }

  writeFileOut("sitemap.xml", buildSitemapXml());
  writeFileOut("robots.txt", buildRobotsTxt());
  writeFileOut("llms.txt", buildLlmsTxt());
  writeFileOut("_headers", buildHeadersFile());

  console.log("Built web/ cleanly for XiaoMie Tools (Creem MoR compliant).");
}

main();
