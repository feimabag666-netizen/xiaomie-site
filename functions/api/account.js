import {
  buildCredentialCorsHeaders,
  computeCrossAppPricing,
  getAllAppAccounts,
  getLedgerKey,
  getOrInitAccount,
  json,
  readSsoCookie,
  resolveApp,
  syncAppAccount,
  verifySsoToken,
} from "./_shared.js";

export async function onRequestOptions(context) {
  return new Response(null, { status: 204, headers: buildCredentialCorsHeaders(context.request) });
}

export async function onRequestGet(context) {
  try {
    const url = new URL(context.request.url);
    const email = String(url.searchParams.get("email") || "").trim().toLowerCase();
    const action = String(url.searchParams.get("action") || "pricing").trim().toLowerCase();
    if (action === "verify_sso") {
      const token = String(url.searchParams.get("ssoToken") || readSsoCookie(context.request) || "").trim();
      const session = await verifySsoToken(context.env, token);
      if (!session) {
        return new Response(JSON.stringify({ ok: false, error: "Invalid or expired SSO session" }), {
          status: 401,
          headers: { "Content-Type": "application/json; charset=utf-8", ...buildCredentialCorsHeaders(context.request) },
        });
      }
      const app = resolveApp(url.searchParams.get("app_id"), "catalog");
      const account = await getOrInitAccount(context.env, app, session.email);
      return new Response(
        JSON.stringify({ ok: true, email: session.email, isAdmin: session.isAdmin, app_id: app.appId, account, ssoToken: token }),
        {
          status: 200,
          headers: { "Content-Type": "application/json; charset=utf-8", ...buildCredentialCorsHeaders(context.request) },
        }
      );
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json({ ok: true, service: "xiaomie-account-api", methods: ["GET", "POST"], actions: ["get", "pricing", "overview", "sync", "consume", "verify_sso"] }, 200);
    }
    if (action === "overview") {
      const apps = await getAllAppAccounts(context.env, email);
      const bundle = await computeCrossAppPricing(context.env, email);
      return json({ ok: true, email, apps, bundle });
    }
    const bundle = await computeCrossAppPricing(context.env, email);
    return json({ ok: true, email, ...bundle });
  } catch (err) {
    return json({ ok: false, error: err?.message || "Account query failed" }, 500);
  }
}

export async function onRequestPost(context) {
  try {
    const body = await context.request.json().catch(() => ({}));
    const action = String(body.action || "get").trim().toLowerCase();
    const app = resolveApp(body.app_id, "catalog");

    if (action === "verify_sso") {
      const token = String(body.ssoToken || readSsoCookie(context.request) || "").trim();
      const session = await verifySsoToken(context.env, token);
      if (!session) {
        return new Response(JSON.stringify({ ok: false, error: "Invalid or expired SSO session" }), {
          status: 401,
          headers: { "Content-Type": "application/json; charset=utf-8", ...buildCredentialCorsHeaders(context.request) },
        });
      }
      const account = await getOrInitAccount(context.env, app, session.email);
      return new Response(
        JSON.stringify({ ok: true, email: session.email, isAdmin: session.isAdmin, app_id: app.appId, account, ssoToken: token }),
        {
          status: 200,
          headers: { "Content-Type": "application/json; charset=utf-8", ...buildCredentialCorsHeaders(context.request) },
        }
      );
    }

    const email = String(body.email || "").trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json({ ok: false, error: "Invalid email address" }, 400);
    }

    if (action === "overview") {
      const apps = await getAllAppAccounts(context.env, email);
      const bundle = await computeCrossAppPricing(context.env, email);
      return json({ ok: true, email, apps, bundle });
    }

    if (action === "pricing") {
      const bundle = await computeCrossAppPricing(context.env, email);
      return json({ ok: true, email, ...bundle });
    }

    if (action === "sync") {
      const account = await syncAppAccount(context.env, app, email, body);
      return json({ ok: true, app_id: app.appId, account });
    }

    const account = await getOrInitAccount(context.env, app, email);

    if (action === "get") {
      return json({ ok: true, app_id: app.appId, account });
    }

    if (action === "consume") {
      const count = Math.max(1, parseInt(body.count || 1, 10) || 1);
      if (["lifetime", "annual", "annual99", "free_vip"].includes(account.plan)) {
        return json({ ok: true, app_id: app.appId, account });
      }
      const remaining = Math.max(0, (account.quotaLimit || 0) - (account.usedCount || 0));
      if (remaining < count) {
        return json(
          {
            ok: false,
            error: "Insufficient quota",
            app_id: app.appId,
            account,
          },
          402
        );
      }

      account.usedCount = (account.usedCount || 0) + count;
      account.remaining = Math.max(0, (account.quotaLimit || 0) - account.usedCount);
      account.updatedAt = new Date().toISOString();

      if (context.env.XIAOMIE_KV) {
        await context.env.XIAOMIE_KV.put(getLedgerKey(app.appId, email), JSON.stringify(account));
      }

      return json({ ok: true, app_id: app.appId, account });
    }

    return json({ ok: false, error: "Unsupported action" }, 400);
  } catch (err) {
    return json({ ok: false, error: err?.message || "Account operation failed" }, 500);
  }
}
