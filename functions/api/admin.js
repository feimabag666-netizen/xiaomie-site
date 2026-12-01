import {
  APP_REGISTRY,
  computeCrossAppPricing,
  getAllAppAccounts,
  getLedgerKey,
  getOrInitAccount,
  json,
  optionsResponse,
  resolveApp,
} from "./_shared.js";

const OWNER_EMAILS = new Set(["feimabag666@gmail.com"]);

function isAuthorized(request, env, body) {
  const expected = String(env.ADMIN_SECRET || "").trim();
  const provided = String(
    request.headers.get("X-Admin-Secret") || body?.adminSecret || ""
  ).trim();
  const email = String(body?.adminEmail || request.headers.get("X-Admin-Email") || "")
    .trim()
    .toLowerCase();
  if (!expected) {
    // Fail closed if ADMIN_SECRET is not configured in Cloudflare Pages env
    return { ok: false, error: "Server ADMIN_SECRET is not configured" };
  }
  if (!provided || provided !== expected) {
    return { ok: false, error: "Invalid admin credentials" };
  }
  if (email && !OWNER_EMAILS.has(email)) {
    return { ok: false, error: "Email not in admin whitelist" };
  }
  return { ok: true };
}

export async function onRequestOptions() {
  return optionsResponse();
}

export async function onRequestPost(context) {
  const { request, env } = context;
  let body = {};
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid JSON" }, 400);
  }

  const auth = isAuthorized(request, env, body);
  if (!auth.ok) {
    return json({ ok: false, error: auth.error }, 401);
  }

  const action = String(body.action || "lookup").trim().toLowerCase();

  if (action === "ping") {
    return json({ ok: true, kvBound: Boolean(env.XIAOMIE_KV), apps: ["generator", "carousel", "translator"] });
  }

  const email = String(body.email || "").trim().toLowerCase();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ ok: false, error: "Please enter a valid user email" }, 400);
  }

  if (action === "lookup") {
    const apps = await getAllAppAccounts(env, email);
    const bundle = await computeCrossAppPricing(env, email);
    return json({ ok: true, email, apps, bundle });
  }

  if (action === "grant") {
    const appId = String(body.app_id || "generator").trim().toLowerCase();
    const app = resolveApp(appId, "generator");
    const plan = String(body.plan || "lifetime").trim().toLowerCase();
    const allowedPlans = new Set(["trial", "pack50", "pack100", "pack_1000", "monthly19", "annual99", "lifetime", "free_vip"]);
    if (!allowedPlans.has(plan)) {
      return json({ ok: false, error: "Unsupported plan: " + plan }, 400);
    }

    const acct = await getOrInitAccount(env, app, email);
    const quotaMap = {
      trial: app.defaultTrialQuota || 20,
      pack50: 50,
      pack100: 100,
      pack_1000: 1000,
      monthly19: 20,
      annual99: 999999,
      lifetime: 999999,
      free_vip: 999999,
    };

    acct.plan = plan;
    acct.quotaLimit = quotaMap[plan] ?? 20;
    if (body.resetUsed) acct.usedCount = 0;
    acct.remaining = Math.max(0, acct.quotaLimit - (acct.usedCount || 0));
    acct.note = String(body.note || acct.note || "").slice(0, 120);
    acct.updatedAt = new Date().toISOString();

    if (env.XIAOMIE_KV) {
      await env.XIAOMIE_KV.put(getLedgerKey(app.appId, email), JSON.stringify(acct));
    }

    const apps = await getAllAppAccounts(env, email);
    const bundle = await computeCrossAppPricing(env, email);
    return json({ ok: true, email, updatedApp: app.appId, apps, bundle });
  }

  return json({ ok: false, error: "Unsupported action" }, 400);
}
