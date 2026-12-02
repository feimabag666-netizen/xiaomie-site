(function () {
  "use strict";

  const APP_ID = document.documentElement.getAttribute("data-app-id") || "catalog";

  const langSelect = document.getElementById("langSwitcher");
  if (langSelect) {
    langSelect.addEventListener("change", function () {
      if (this.value) window.location.href = this.value;
    });
  }

  // User state (localStorage backed per app_id + unified email + API verified)
  const STORAGE_KEY = `xm_web_account_${APP_ID}_v1`;
  const UNIFIED_EMAIL_KEY = "xm_web_unified_email_v1";
  const SSO_TOKEN_KEY = "xm_sso_token_v1";
  let otpToken = "";

  async function apiPost(path, payload) {
    const body = JSON.stringify({ app_id: APP_ID, ...payload });
    try {
      const r = await fetch(`https://api.xiaomie.tools${path}`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body,
      });
      return await r.json();
    } catch {
      const r2 = await fetch(path, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body,
      });
      return await r2.json();
    }
  }

  function defaultQuotaForApp() {
    if (APP_ID === "carousel") return 1;
    if (APP_ID === "catalog") return 20;
    return 0;
  }

  function loadAccount() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    const q = defaultQuotaForApp();
    return {
      loggedIn: false,
      email: "",
      app_id: APP_ID,
      plan: "trial",
      quotaLimit: q,
      usedCount: 0,
      ledger: q > 0
        ? [{ time: new Date().toISOString().slice(0, 10), desc: "Free Trial / 免费试用额度", delta: `+${q}`, balance: String(q) }]
        : [],
    };
  }

  function saveAccount(acc) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(acc));
      if (acc.loggedIn && acc.email) {
        localStorage.setItem(UNIFIED_EMAIL_KEY, acc.email);
      } else if (!acc.loggedIn) {
        localStorage.removeItem(UNIFIED_EMAIL_KEY);
      }
    } catch {}
  }

  function formatPlanLabel(plan) {
    if (plan === "free_vip") return "💎 终身免费 VIP";
    if (plan === "lifetime") return "👑 Lifetime Pro / 终身版";
    if (plan === "annual" || plan === "annual99") return "👑 Annual Pro / 年费版";
    if (plan === "pack_1000") return "⭐ 1000-Image Pack";
    if (plan === "pack100") return "⭐ Growth Pack (100)";
    if (plan === "pack50") return "⭐ Studio Pack (50)";
    if (plan === "starter" || plan === "monthly" || plan === "monthly9" || plan === "monthly19") return "⭐ Monthly SaaS";
    return "🎁 Free Trial / 免费体验";
  }

  function formatQuotaLabel(acc) {
    if (!acc) return "—";
    if (acc.remaining === -1 || ["lifetime", "annual", "annual99", "free_vip"].includes(acc.plan)) {
      return "♾️ 无限 / Unlimited";
    }
    const rem = Math.max(0, (acc.quotaLimit || 0) - (acc.usedCount || 0));
    return `${rem} / ${acc.quotaLimit || 0}`;
  }

  async function refreshAllAppsOverview(email) {
    const grid = document.getElementById("portalAllAppsGrid");
    if (!grid || !email) return;
    grid.innerHTML = `<div style="font-size:0.84rem;color:var(--ink-soft)">正在同步全系列子项目权益...</div>`;
    try {
      const res = await apiPost("/api/account", { action: "overview", email });
      if (!res || !res.ok || !Array.isArray(res.apps)) {
        grid.innerHTML = `<div style="font-size:0.84rem;color:var(--ink-soft)">暂未获取到子项目权益汇总</div>`;
        return;
      }
      const isZh = (document.documentElement.lang || "").toLowerCase().startsWith("zh");
      grid.innerHTML = res.apps
        .map((item) => {
          const name = isZh ? item.nameZh : item.nameEn;
          const planText = formatPlanLabel(item.account?.plan);
          const quotaText = formatQuotaLabel(item.account);
          return `
            <div class="app-entitlement-card">
              <div class="app-entitlement-title">${name}</div>
              <div class="app-entitlement-meta">${planText}</div>
              <div class="app-entitlement-quota">${isZh ? "剩余额度" : "Credits"}: <strong>${quotaText}</strong></div>
              <a class="app-entitlement-link" href="${item.homeUrl}" target="_blank" rel="noopener">${isZh ? "打开 / 管理 ↗" : "Open ↗"}</a>
            </div>
          `;
        })
        .join("");
    } catch {
      grid.innerHTML = `<div style="font-size:0.84rem;color:var(--ink-soft)">网络波动，请稍后刷新</div>`;
    }
  }

  function renderAccountUI() {
    const acc = loadAccount();
    const btnOpen = document.getElementById("btnOpenAccountPortal");
    const emailEl = document.getElementById("portalUserEmail");
    const planEl = document.getElementById("portalUserPlan");
    const quotaEl = document.getElementById("portalUserQuota");
    const ledgerEl = document.getElementById("portalLedgerList");
    const loginBox = document.getElementById("portalLoginBox");
    const dashBox = document.getElementById("portalDashBox");

    if (btnOpen) {
      btnOpen.textContent = acc.loggedIn ? `👤 ${acc.email}` : "👤 Account / 账号中心";
    }
    if (!loginBox || !dashBox) return;

    if (acc.loggedIn) {
      loginBox.style.display = "none";
      dashBox.style.display = "block";
      if (emailEl) emailEl.textContent = `${acc.email} (${APP_ID})`;
      if (planEl) {
        planEl.textContent = formatPlanLabel(acc.plan);
      }
      if (quotaEl) {
        quotaEl.textContent = formatQuotaLabel(acc);
      }
      if (ledgerEl) {
        ledgerEl.innerHTML = (acc.ledger || [])
          .map(
            (item) =>
              `<div class="ledger-item"><span>${item.time} · ${item.desc}</span><strong>${item.delta} (bal: ${item.balance})</strong></div>`
          )
          .join("");
      }
      refreshAllAppsOverview(acc.email);
    } else {
      loginBox.style.display = "block";
      dashBox.style.display = "none";
    }
  }

  const accountModal = document.getElementById("accountPortalModal");
  const btnOpenPortal = document.getElementById("btnOpenAccountPortal");
  const btnClosePortal = document.getElementById("btnCloseAccountPortal");
  if (btnOpenPortal && accountModal) {
    btnOpenPortal.addEventListener("click", () => {
      renderAccountUI();
      accountModal.showModal();
    });
  }
  if (btnClosePortal && accountModal) {
    btnClosePortal.addEventListener("click", () => accountModal.close());
  }

  const btnSendOtp = document.getElementById("btnWebSendOtp");
  const btnVerifyOtp = document.getElementById("btnWebVerifyOtp");
  const btnLogout = document.getElementById("btnWebLogout");
  const otpStatus = document.getElementById("webOtpStatus");

  if (btnSendOtp) {
    btnSendOtp.addEventListener("click", async () => {
      const email = (document.getElementById("webOtpEmail")?.value || "").trim();
      if (!email) {
        if (otpStatus) otpStatus.textContent = "Please enter your email address.";
        return;
      }
      btnSendOtp.disabled = true;
      if (otpStatus) otpStatus.textContent = "Sending verification code from noreply@xiaomie.tools...";
      try {
        const data = await apiPost("/api/send-otp", {
          email,
          lang: document.documentElement.lang || "en",
        });
        if (data.ok && data.token) {
          otpToken = data.token;
          if (otpStatus) otpStatus.textContent = "✅ Code sent from noreply@xiaomie.tools! Check your inbox.";
        } else {
          if (otpStatus) otpStatus.textContent = `⚠️ ${data.error || "Failed to send code"}`;
        }
      } catch (e) {
        if (otpStatus) otpStatus.textContent = `⚠️ Network error: ${e.message}`;
      } finally {
        btnSendOtp.disabled = false;
      }
    });
  }

  if (btnVerifyOtp) {
    btnVerifyOtp.addEventListener("click", async () => {
      const email = (document.getElementById("webOtpEmail")?.value || "").trim();
      const code = (document.getElementById("webOtpCode")?.value || "").trim();
      if (!email || !code || !otpToken) {
        if (otpStatus) otpStatus.textContent = "Please send & enter the 6-digit verification code.";
        return;
      }
      btnVerifyOtp.disabled = true;
      try {
        const data = await apiPost("/api/verify-otp", { email, code, token: otpToken });
        if (data.ok) {
          const acc = loadAccount();
          acc.loggedIn = true;
          acc.email = data.email;
          acc.app_id = data.app_id || APP_ID;
          if (data.account) {
            acc.plan = data.account.plan || acc.plan;
            acc.quotaLimit = data.account.quotaLimit ?? acc.quotaLimit;
            acc.usedCount = data.account.usedCount ?? acc.usedCount;
          }
          if (data.ssoToken) {
            try { localStorage.setItem(SSO_TOKEN_KEY, data.ssoToken); } catch {}
          }
          saveAccount(acc);
          if (otpStatus) otpStatus.textContent = "✅ Verified & Signed In!";
          renderAccountUI();
        } else {
          if (otpStatus) otpStatus.textContent = `❌ ${data.error || "Invalid code"}`;
        }
      } catch (e) {
        if (otpStatus) otpStatus.textContent = `❌ ${e.message}`;
      } finally {
        btnVerifyOtp.disabled = false;
      }
    });
  }

  if (btnLogout) {
    btnLogout.addEventListener("click", () => {
      const acc = loadAccount();
      acc.loggedIn = false;
      saveAccount(acc);
      try { localStorage.removeItem(SSO_TOKEN_KEY); } catch {}
      renderAccountUI();
    });
  }

  // Global Card & SaaS Checkout Modal (Creem MoR Ready)
  const checkoutModal = document.getElementById("saasCheckoutModal");
  const openCheckoutBtns = document.querySelectorAll("[data-open-checkout]");
  const btnCloseCheckout = document.getElementById("btnCloseCheckoutModal");
  const btnSubmitCheckout = document.getElementById("btnSubmitSaasCheckout");
  const checkoutStatus = document.getElementById("saasCheckoutStatus");

  openCheckoutBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      if (!checkoutModal) return;
      const plan = btn.getAttribute("data-plan") || "starter";
      const planSel = document.getElementById("checkoutPlanSelect");
      if (planSel) {
        const hasOpt = [...planSel.options].some((o) => o.value === plan);
        if (hasOpt) planSel.value = plan;
      }
      const acc = loadAccount();
      const emailInput = document.getElementById("checkoutBuyerEmail");
      if (emailInput && acc.email) emailInput.value = acc.email;
      if (checkoutStatus) checkoutStatus.textContent = "";
      checkoutModal.showModal();
    });
  });

  if (btnCloseCheckout && checkoutModal) {
    btnCloseCheckout.addEventListener("click", () => checkoutModal.close());
  }

  if (btnSubmitCheckout) {
    btnSubmitCheckout.addEventListener("click", async () => {
      const planId = document.getElementById("checkoutPlanSelect")?.value || "starter";
      const email = (document.getElementById("checkoutBuyerEmail")?.value || "").trim();
      if (!email) {
        if (checkoutStatus) checkoutStatus.textContent = "Please enter your email for instant account activation via api.xiaomie.tools.";
        return;
      }
      btnSubmitCheckout.disabled = true;
      if (checkoutStatus) checkoutStatus.textContent = "Preparing Global Card & SaaS Checkout session...";
      try {
        const data = await apiPost("/api/checkout", { planId, email });
        if (data.ok && data.checkoutUrl) {
          if (checkoutStatus) checkoutStatus.textContent = "✅ Redirecting to secure SaaS checkout...";
          window.open(data.checkoutUrl, "_blank", "noopener");
        } else {
          const isZh = (document.documentElement.lang || "").toLowerCase().startsWith("zh");
          const planLabel = document.getElementById("checkoutPlanSelect")?.selectedOptions?.[0]?.textContent || planId;
          const mailSubject = encodeURIComponent(`[XiaoMie Tools] Order & Activation - ${planLabel}`);
          const mailBody = encodeURIComponent(`Email: ${email}\nPlan: ${planLabel}\n\nPlease send payment instructions & activate my account.`);
          const mailtoHref = `mailto:info@xiaomie.tools?subject=${mailSubject}&body=${mailBody}`;
          if (checkoutStatus) {
            checkoutStatus.innerHTML = isZh
              ? `ℹ️ Creem 国际收款渠道审核接入中，正在为您跳转至「联系我们」快速开通：<br><a href="${mailtoHref}" style="color:var(--primary);font-weight:700;text-decoration:underline">📧 立即发送邮件给客服（info@xiaomie.tools）↗</a>`
              : `ℹ️ Creem global checkout is finalizing—redirecting to Contact Us for fast activation:<br><a href="${mailtoHref}" style="color:var(--primary);font-weight:700;text-decoration:underline">📧 Email Support (info@xiaomie.tools) ↗</a>`;
          }
          setTimeout(() => {
            try { checkoutModal?.close(); } catch {}
            const contactEl = document.getElementById("support") || document.getElementById("contact") || document.querySelector("footer");
            if (contactEl) contactEl.scrollIntoView({ behavior: "smooth" });
            else window.location.hash = "#support";
          }, 900);
        }
      } catch {
        if (checkoutStatus) {
          checkoutStatus.innerHTML = `ℹ️ <a href="mailto:info@xiaomie.tools" style="color:var(--primary);font-weight:700;text-decoration:underline">Contact info@xiaomie.tools</a> for immediate checkout & activation.`;
        }
        setTimeout(() => {
          try { checkoutModal?.close(); } catch {}
          const contactEl = document.getElementById("support") || document.getElementById("contact") || document.querySelector("footer");
          if (contactEl) contactEl.scrollIntoView({ behavior: "smooth" });
        }, 900);
      } finally {
        btnSubmitCheckout.disabled = false;
      }
    });
  }

  try {
    const unifiedEmail = localStorage.getItem(UNIFIED_EMAIL_KEY);
    const curAcc = loadAccount();
    if (unifiedEmail && !curAcc.loggedIn) {
      curAcc.loggedIn = true;
      curAcc.email = unifiedEmail;
      saveAccount(curAcc);
    }
  } catch {}

  // 全系列 SSO 自动核验（#xm_sso / localStorage / .xiaomie.tools Cookie），免重复登录并按当前软件加载独立权益
  (async function autoRestoreSso() {
    try {
      let hashToken = "";
      const hm = (window.location.hash || "").match(/xm_sso=([^&]+)/);
      if (hm) {
        hashToken = decodeURIComponent(hm[1]);
        try {
          const cleanHash = window.location.hash.replace(/(?:^#|&)xm_sso=[^&]+/g, "").replace(/^&/, "#");
          history.replaceState(null, "", window.location.pathname + window.location.search + (cleanHash === "#" ? "" : cleanHash));
        } catch {}
      }
      const token = hashToken || localStorage.getItem(SSO_TOKEN_KEY) || "";
      const data = await apiPost("/api/account", { action: "verify_sso", ssoToken: token });
      if (data && data.ok && data.email && data.account) {
        const acc = loadAccount();
        acc.loggedIn = true;
        acc.email = data.email;
        acc.app_id = data.app_id || APP_ID;
        acc.plan = data.account.plan || acc.plan;
        acc.quotaLimit = data.account.quotaLimit ?? acc.quotaLimit;
        acc.usedCount = data.account.usedCount ?? acc.usedCount;
        if (data.ssoToken) {
          try { localStorage.setItem(SSO_TOKEN_KEY, data.ssoToken); } catch {}
        }
        saveAccount(acc);
        renderAccountUI();
      }
    } catch {}
  })();

  renderAccountUI();

  if (
    accountModal &&
    (window.location.hash === "#member" || new URLSearchParams(window.location.search).get("member") === "1")
  ) {
    renderAccountUI();
    accountModal.showModal();
  }
})();
