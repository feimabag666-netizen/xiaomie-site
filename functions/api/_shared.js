import { connect } from "cloudflare:sockets";

export const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

export const APP_REGISTRY = {
  catalog: {
    appId: "catalog",
    nameZh: "小咩商品详情卖点生成器",
    nameEn: "Xiaomie Product Detail & Selling Point Generator",
    fromName: "XiaoMie Tools",
    homeUrl: "https://xiaomie.tools/generator/",
    defaultTrialQuota: 20,
    plans: {
      monthly9: {
        amount: 9,
        currency: "USD",
        cny: 68,
        credits: 30,
        type: "subscription",
        title: "Detail Generator Starter ($9/mo)",
      },
      pack100: {
        amount: 69,
        currency: "USD",
        cny: 500,
        credits: 100,
        type: "pack",
        title: "Detail Generator 100-Item Pack ($69)",
      },
      annual99: {
        amount: 99,
        currency: "USD",
        cny: 699,
        credits: -1,
        type: "subscription",
        title: "Detail Generator Pro Annual ($99/yr)",
      },
    },
  },
  generator: {
    appId: "generator",
    nameZh: "小咩商品详情卖点生成器",
    nameEn: "Xiaomie Detail Generator",
    fromName: "XiaoMie Tools",
    homeUrl: "https://generator.xiaomie.tools/",
    defaultTrialQuota: 20,
    plans: {
      pack100: {
        amount: 69,
        currency: "USD",
        cny: 500,
        credits: 100,
        type: "pack",
        title: "Detail Generator 100-Product Pack ($69)",
      },
      lifetime: {
        amount: 139,
        currency: "USD",
        cny: 999,
        credits: -1,
        type: "lifetime",
        title: "Detail Generator Lifetime Pro ($139)",
      },
    },
  },
  translator: {
    appId: "translator",
    nameZh: "小咩魔法图片翻译",
    nameEn: "Xiaomie Magic Image Translator",
    fromName: "XiaoMie Tools",
    homeUrl: "https://xiaomie.tools/#suite",
    defaultTrialQuota: 20,
    plans: {
      pack_1000: {
        amount: 14.9,
        currency: "USD",
        cny: 100,
        credits: 1000,
        type: "pack",
        title: "Image Translator 1000-Image Pack ($14.9 / ¥100)",
      },
      lifetime: {
        amount: 59,
        currency: "USD",
        cny: 399,
        credits: -1,
        type: "lifetime",
        title: "Image Translator Lifetime Pro ($59 / ¥399)",
      },
    },
  },
  carousel: {
    appId: "carousel",
    nameZh: "小咩魔法轮播视频",
    nameEn: "Xiaomie Carousel Video Studio",
    fromName: "XiaoMie Tools",
    homeUrl: "https://carousel.xiaomie.tools/",
    defaultTrialQuota: 1,
    plans: {
      monthly19: {
        amount: 19,
        currency: "USD",
        cny: 138,
        credits: 20,
        type: "subscription",
        title: "Carousel Video Studio Monthly ($19/mo)",
      },
      pack50: {
        amount: 49.9,
        currency: "USD",
        cny: 360,
        credits: 50,
        type: "pack",
        title: "Carousel Video Studio (50 Videos)",
      },
      pack100: {
        amount: 69.9,
        currency: "USD",
        cny: 500,
        credits: 100,
        type: "pack",
        title: "Carousel Video Studio (100 Videos)",
      },
      lifetime: {
        amount: 139.9,
        currency: "USD",
        cny: 999,
        credits: -1,
        type: "lifetime",
        title: "Carousel Video Studio Lifetime Pro ($139.9)",
      },
      annual99: {
        amount: 99,
        currency: "USD",
        cny: 699,
        credits: -1,
        type: "subscription",
        title: "Carousel Video Studio Annual Pro ($99/yr)",
      },
    },
  },
  site: {
    appId: "site",
    nameZh: "小咩魔法系列软件",
    nameEn: "XiaoMie Tools",
    fromName: "XiaoMie Tools",
    homeUrl: "https://xiaomie.tools/",
    defaultTrialQuota: 0,
    plans: {
      monthly9: {
        amount: 9,
        currency: "USD",
        cny: 68,
        credits: 30,
        type: "subscription",
        title: "Detail & Copy Monthly ($9/mo)",
      },
      monthly19: {
        amount: 19,
        currency: "USD",
        cny: 138,
        credits: 50,
        type: "subscription",
        title: "Carousel Video Monthly ($19/mo)",
      },
      starter: {
        amount: 19,
        currency: "USD",
        cny: 138,
        credits: 50,
        type: "subscription",
        title: "XiaoMie Tools Starter SaaS ($19/mo)",
      },
      pack100: {
        amount: 69,
        currency: "USD",
        cny: 500,
        credits: 100,
        type: "pack",
        title: "XiaoMie Tools 100-Unit Pack ($69)",
      },
      annual99: {
        amount: 99,
        currency: "USD",
        cny: 699,
        credits: -1,
        type: "subscription",
        title: "XiaoMie Tools Studio Annual ($99/yr)",
      },
    },
  },
};

export const MEMBER_APP_IDS = ["generator", "carousel", "translator"];

const PLAN_RANK = {
  trial: 1,
  monthly: 2,
  monthly9: 2,
  monthly19: 2,
  starter: 2,
  pack50: 2,
  pack100: 3,
  pack_1000: 3,
  annual: 4,
  annual99: 4,
  lifetime: 5,
  free_vip: 6,
};

const OWNER_FREE_EMAILS = new Set(["feimabag666@gmail.com"]);

export function resolveApp(rawAppId, fallback = "catalog") {
  const key = String(rawAppId || fallback).trim().toLowerCase();
  return APP_REGISTRY[key] || APP_REGISTRY[fallback] || APP_REGISTRY.site;
}

export function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...CORS_HEADERS },
  });
}

export function optionsResponse() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function hmacSign(secret, payload) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(payload));
  return btoa(String.fromCharCode(...new Uint8Array(sig)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

export function getLedgerKey(appId, email) {
  return `acct:${appId}:${email.toLowerCase()}`;
}

function computeRemaining(acc) {
  if (["lifetime", "annual", "annual99", "free_vip"].includes(acc.plan)) return -1;
  return Math.max(0, (acc.quotaLimit || 0) - (acc.usedCount || 0));
}

export async function getOrInitAccount(env, app, email) {
  const isOwnerFree = OWNER_FREE_EMAILS.has(email.toLowerCase());
  const defaultAcc = {
    email,
    app_id: app.appId,
    plan: isOwnerFree ? "free_vip" : "trial",
    quotaLimit: isOwnerFree ? 999999 : app.defaultTrialQuota,
    usedCount: 0,
    remaining: isOwnerFree ? -1 : app.defaultTrialQuota,
    updatedAt: new Date().toISOString(),
  };

  if (!env.XIAOMIE_KV) {
    return { ...defaultAcc, persisted: false };
  }

  const key = getLedgerKey(app.appId, email);
  const existing = await env.XIAOMIE_KV.get(key, { type: "json" });
  if (existing) {
    if (isOwnerFree && existing.plan !== "free_vip") {
      existing.plan = "free_vip";
      existing.quotaLimit = 999999;
    }
    return { ...existing, remaining: computeRemaining(existing), persisted: true };
  }

  await env.XIAOMIE_KV.put(key, JSON.stringify(defaultAcc));
  return { ...defaultAcc, persisted: true };
}

export async function syncAppAccount(env, app, email, incoming = {}) {
  const current = await getOrInitAccount(env, app, email);
  const inPlan = String(incoming.plan || "trial").trim().toLowerCase();
  const curRank = PLAN_RANK[current.plan] || 1;
  const inRank = PLAN_RANK[inPlan] || 1;

  const mergedPlan = inRank > curRank ? inPlan : current.plan;
  const inLimit = Number.isFinite(Number(incoming.quotaLimit)) ? Math.max(0, Number(incoming.quotaLimit)) : current.quotaLimit;
  const inUsed = Number.isFinite(Number(incoming.usedCount)) ? Math.max(0, Number(incoming.usedCount)) : current.usedCount;

  const merged = {
    ...current,
    plan: mergedPlan,
    quotaLimit: Math.max(current.quotaLimit || 0, inLimit),
    usedCount: Math.max(current.usedCount || 0, inUsed),
    note: incoming.note ? String(incoming.note).slice(0, 120) : current.note,
    updatedAt: new Date().toISOString(),
  };
  merged.remaining = computeRemaining(merged);

  if (env.XIAOMIE_KV) {
    await env.XIAOMIE_KV.put(getLedgerKey(app.appId, email), JSON.stringify(merged));
    merged.persisted = true;
  }
  return merged;
}

export async function getAllAppAccounts(env, email) {
  return Promise.all(
    MEMBER_APP_IDS.map(async (id) => {
      const app = APP_REGISTRY[id];
      const account = await getOrInitAccount(env, app, email);
      return {
        app_id: app.appId,
        nameZh: app.nameZh,
        nameEn: app.nameEn,
        homeUrl: app.homeUrl,
        account,
      };
    })
  );
}

export async function sendSmtpEmail({ host, port, user, pass, fromName, replyTo, to, subject, textBody }) {
  const socket = connect({ hostname: host, port }, { secureTransport: "on" });
  const writer = socket.writable.getWriter();
  const reader = socket.readable.getReader();
  const enc = new TextEncoder();
  const dec = new TextDecoder();

  let buffer = "";
  async function readLine() {
    while (true) {
      const idx = buffer.indexOf("\n");
      if (idx !== -1) {
        const line = buffer.slice(0, idx + 1);
        buffer = buffer.slice(idx + 1);
        return line;
      }
      const { value, done } = await reader.read();
      if (done) throw new Error("SMTP connection closed unexpectedly");
      buffer += dec.decode(value, { stream: true });
    }
  }

  async function readResponse() {
    let full = "";
    while (true) {
      const line = await readLine();
      full += line;
      if (/^\d{3} /.test(line)) break;
    }
    const code = parseInt(full.slice(0, 3), 10);
    if (code >= 400) throw new Error(`SMTP error ${code}: ${full.trim()}`);
    return full;
  }

  async function cmd(line) {
    await writer.write(enc.encode(line + "\r\n"));
    return readResponse();
  }

  try {
    await readResponse();
    await cmd("EHLO xiaomie.tools");
    await cmd("AUTH LOGIN");
    await cmd(btoa(user));
    await cmd(btoa(pass));
    await cmd(`MAIL FROM:<${user}>`);
    await cmd(`RCPT TO:<${to}>`);
    await cmd("DATA");

    const headers = [
      `From: "${fromName || "Xiaomie Magic Tools"}" <${user}>`,
      `To: <${to}>`,
    ];
    if (replyTo) {
      headers.push(`Reply-To: <${replyTo}>`);
    }
    headers.push(
      `Subject: =?UTF-8?B?${btoa(unescape(encodeURIComponent(subject)))}?=`,
      `MIME-Version: 1.0`,
      `Content-Type: text/plain; charset=UTF-8`,
      ``,
      textBody,
      `.`
    );

    await writer.write(enc.encode(headers.join("\r\n") + "\r\n"));
    await readResponse();
    await cmd("QUIT");
  } finally {
    try { writer.releaseLock(); } catch {}
    try { reader.releaseLock(); } catch {}
    try { await socket.close(); } catch {}
  }
}

const PAID_PLANS = new Set(["pack50", "pack100", "pack_1000", "lifetime", "pro", "monthly9", "annual99", "free_vip"]);

export async function computeCrossAppPricing(env, email) {
  const apps = await getAllAppAccounts(env, email);
  const ownedPaidApps = apps
    .filter((item) => item && item.account && PAID_PLANS.has(item.account.plan))
    .map((item) => item.app_id);
  const pricing = apps.map((item) => {
    const appCfg = APP_REGISTRY[item.app_id];
    const hasOtherPaid = ownedPaidApps.some((id) => id !== item.app_id);
    const discountRate = hasOtherPaid ? 0.8 : 1.0;
    const plans = {};
    for (const [planId, p] of Object.entries((appCfg && appCfg.plans) || {})) {
      plans[planId] = {
        ...p,
        originalAmount: p.amount,
        finalAmount: Number((p.amount * discountRate).toFixed(2)),
        discountPercent: hasOtherPaid ? 20 : 0,
      };
    }
    return {
      app_id: item.app_id,
      nameZh: item.nameZh,
      nameEn: item.nameEn,
      crossAppDiscountEligible: hasOtherPaid,
      discountPercent: hasOtherPaid ? 20 : 0,
      plans,
    };
  });
  return {
    ownedPaidApps,
    bundleDiscountPercent: 20,
    pricing,
  };
}

export function isOwnerEmail(email) {
  return OWNER_FREE_EMAILS.has(String(email || "").trim().toLowerCase());
}

export function getSsoSecret(env) {
  return (
    (env && (env.SSO_SECRET || env.OTP_SECRET || env.PURELYMAIL_NOREPLY_PASSWORD || env.PURELYMAIL_PASSWORD)) ||
    "xiaomie-default-otp-secret-2026"
  );
}

export async function signSsoToken(env, email) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  const payloadObj = {
    email: cleanEmail,
    isAdmin: isOwnerEmail(cleanEmail),
    iat: Date.now(),
    exp: Date.now() + 30 * 24 * 60 * 60 * 1000,
  };
  const payload = btoa(JSON.stringify(payloadObj));
  const sig = await hmacSign(getSsoSecret(env), payload);
  return `${payload}.${sig}`;
}

export async function verifySsoToken(env, token) {
  try {
    const raw = String(token || "").trim();
    if (!raw || !raw.includes(".")) return null;
    const [payload, sig] = raw.split(".");
    if (!payload || !sig) return null;
    const expected = await hmacSign(getSsoSecret(env), payload);
    if (sig !== expected) return null;
    const data = JSON.parse(atob(payload));
    if (!data || !data.email || Date.now() > Number(data.exp || 0)) return null;
    const cleanEmail = String(data.email).trim().toLowerCase();
    return {
      email: cleanEmail,
      isAdmin: isOwnerEmail(cleanEmail),
      exp: Number(data.exp),
    };
  } catch {
    return null;
  }
}

export function readSsoCookie(request) {
  const cookieHeader = (request && request.headers && request.headers.get("Cookie")) || "";
  const m = cookieHeader.match(/(?:^|;\s*)xm_sso=([^;]+)/);
  return m ? decodeURIComponent(m[1]) : "";
}

export function buildSsoCookieHeader(token, maxAge = 2592000) {
  return `xm_sso=${encodeURIComponent(token)}; Domain=.xiaomie.tools; Path=/; Max-Age=${maxAge}; Secure; SameSite=Lax`;
}

export function buildCredentialCorsHeaders(request) {
  const origin = (request && request.headers && request.headers.get("Origin")) || "";
  const allowed =
    /^https:\/\/([a-z0-9-]+\.)?xiaomie\.tools$/i.test(origin) ||
    /^https:\/\/[a-z0-9-]+\.pages\.dev$/i.test(origin) ||
    /^chrome-extension:\/\/[a-p]{32}$/i.test(origin) ||
    /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin);
  if (allowed) {
    return {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Credentials": "true",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
      Vary: "Origin",
    };
  }
  return CORS_HEADERS;
}
