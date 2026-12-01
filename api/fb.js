// Kothabot - connect a client's Facebook Page (OAuth) and manage connections.
// One function, several actions (?action=...):
//   POST start       -> returns the Facebook login link (needs user login)
//   GET  callback    -> Facebook sends the user back here after approval
//   POST pages       -> lists pages found + pages already connected
//   POST select      -> connect one page (subscribes it to our Messenger bot)
//   POST disconnect  -> remove a connected page
//
// Env vars (Vercel): FB_APP_ID, FB_APP_SECRET, TOKEN_ENC_KEY, SUPABASE_SERVICE_ROLE_KEY
// Optional: GRAPH_VERSION, FB_CONFIG_ID (Facebook Login for Business configuration)

const crypto = require("crypto");

const SUPABASE_URL = "https://dnlpvyvnrxkgawlgjqxh.supabase.co";
const SUPABASE_PUBLIC_KEY = "sb_publishable_Z1cOeHPlK-8jF1X0V_o1hA_RXPcwnce"; // public key, safe here
const GRAPH = process.env.GRAPH_VERSION || "v26.0";
const SITE = "https://www.kothabot.com";
const REDIRECT_URI = SITE + "/api/fb?action=callback";
const SCOPES = "pages_show_list,pages_messaging,pages_manage_metadata";
const PAGE_ID_RE = /^[0-9]{5,20}$/;

// ---------- settings check ----------
function missingEnv() {
  const need = ["FB_APP_ID", "FB_APP_SECRET", "TOKEN_ENC_KEY", "SUPABASE_SERVICE_ROLE_KEY"];
  return need.filter((k) => !process.env[k]);
}
function encKey() {
  const k = Buffer.from(process.env.TOKEN_ENC_KEY || "", "base64");
  if (k.length !== 32) throw new Error("TOKEN_ENC_KEY must be 32 bytes in base64.");
  return k;
}

// ---------- encrypt / decrypt page tokens (AES-256-GCM) ----------
function encrypt(plain) {
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv("aes-256-gcm", encKey(), iv);
  const ct = Buffer.concat([c.update(String(plain), "utf8"), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), ct]).toString("base64");
}
function decrypt(b64) {
  const raw = Buffer.from(String(b64), "base64");
  const d = crypto.createDecipheriv("aes-256-gcm", encKey(), raw.subarray(0, 12));
  d.setAuthTag(raw.subarray(12, 28));
  return Buffer.concat([d.update(raw.subarray(28)), d.final()]).toString("utf8");
}

// ---------- signed state (stops forged / swapped logins) ----------
function stateKey() { return crypto.createHmac("sha256", encKey()).update("kothabot-fb-state").digest(); }
function makeState(uid, nonce) {
  const payload = uid + "." + (Date.now() + 10 * 60 * 1000) + "." + nonce;
  const sig = crypto.createHmac("sha256", stateKey()).update(payload).digest("hex");
  return Buffer.from(payload + "." + sig).toString("base64url");
}
function readState(state) {
  try {
    const txt = Buffer.from(String(state), "base64url").toString("utf8");
    const parts = txt.split(".");
    if (parts.length !== 4) return null;
    const payload = parts.slice(0, 3).join(".");
    const good = crypto.createHmac("sha256", stateKey()).update(payload).digest("hex");
    const a = Buffer.from(good), b = Buffer.from(parts[3]);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
    if (Number(parts[1]) < Date.now()) return null;
    return { uid: parts[0], nonce: parts[2] };
  } catch (e) { return null; }
}
function cookieValue(req, name) {
  const h = String(req.headers.cookie || "");
  for (const part of h.split(";")) {
    const i = part.indexOf("=");
    if (i > 0 && part.slice(0, i).trim() === name) return part.slice(i + 1).trim();
  }
  return "";
}

// ---------- database (service key, server only) ----------
async function db(path, opts) {
  opts = opts || {};
  const sr = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const headers = { apikey: sr, "Content-Type": "application/json" };
  if (sr.startsWith("eyJ")) headers.Authorization = "Bearer " + sr;
  if (opts.prefer) headers.Prefer = opts.prefer;
  const r = await fetch(SUPABASE_URL + "/rest/v1/" + path, {
    method: opts.method || "GET",
    headers,
    body: opts.body ? JSON.stringify(opts.body) : undefined
  });
  const t = await r.text();
  if (!r.ok) { const e = new Error("db " + r.status + " " + t.slice(0, 200)); e.status = r.status; throw e; }
  try { return t ? JSON.parse(t) : null; } catch (e) { return null; }
}

async function verifyUser(req) {
  const auth = String(req.headers.authorization || "");
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  if (!token) return null;
  try {
    const r = await fetch(SUPABASE_URL + "/auth/v1/user", {
      headers: { apikey: SUPABASE_PUBLIC_KEY, Authorization: "Bearer " + token }
    });
    if (!r.ok) return null;
    const u = await r.json();
    return u && u.id ? u.id : null;
  } catch (e) { return null; }
}

// ---------- Facebook Graph ----------
async function graph(path, params, method) {
  method = method || "GET";
  const qs = new URLSearchParams(params || {}).toString();
  const url = "https://graph.facebook.com/" + GRAPH + path + (method === "POST" ? "" : "?" + qs);
  const r = await fetch(url, method === "POST"
    ? { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: qs }
    : { method });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) {
    const e = new Error((j.error && j.error.message) || ("Facebook error " + r.status));
    e.fb = true;
    throw e;
  }
  return j;
}

function send(res, code, obj) { res.status(code).setHeader("Cache-Control", "no-store"); res.json(obj); }
function redirect(res, to) { res.writeHead(302, { Location: to, "Cache-Control": "no-store" }); res.end(); }

async function myBusiness(uid) {
  const rows = await db("businesses?owner_id=eq." + encodeURIComponent(uid) + "&select=id&limit=1");
  return rows && rows[0] ? rows[0] : null;
}

// ---------- actions ----------
async function actionStart(req, res) {
  const uid = await verifyUser(req);
  if (!uid) return send(res, 401, { error: "Please log in again." });
  const biz = await myBusiness(uid);
  if (!biz) return send(res, 400, { error: "Save your business information first." });
  const nonce = crypto.randomBytes(16).toString("hex");
  const params = {
    client_id: process.env.FB_APP_ID,
    redirect_uri: REDIRECT_URI,
    state: makeState(uid, nonce),
    response_type: "code"
  };
  if (process.env.FB_CONFIG_ID) {
    // Facebook Login for Business: permissions come from the saved Configuration
    params.config_id = process.env.FB_CONFIG_ID;
    params.override_default_response_type = "true";
  } else {
    params.scope = SCOPES;
  }
  const url = "https://www.facebook.com/" + GRAPH + "/dialog/oauth?" + new URLSearchParams(params).toString();
  res.setHeader("Set-Cookie", "kb_fb=" + nonce + "; Max-Age=600; Path=/api/fb; HttpOnly; Secure; SameSite=Lax");
  return send(res, 200, { url });
}

async function actionCallback(req, res) {
  const q = req.query || {};
  if (q.error || !q.code) return redirect(res, "/dashboard?fb=cancel");
  const st = readState(q.state);
  const cookieNonce = cookieValue(req, "kb_fb");
  if (!st || !cookieNonce || cookieNonce !== st.nonce) return redirect(res, "/dashboard?fb=err");
  try {
    const short = await graph("/oauth/access_token", {
      client_id: process.env.FB_APP_ID,
      redirect_uri: REDIRECT_URI,
      client_secret: process.env.FB_APP_SECRET,
      code: String(q.code)
    });
    let userToken = short.access_token;
    try {
      const long = await graph("/oauth/access_token", {
        grant_type: "fb_exchange_token",
        client_id: process.env.FB_APP_ID,
        client_secret: process.env.FB_APP_SECRET,
        fb_exchange_token: userToken
      });
      if (long.access_token) userToken = long.access_token;
    } catch (e) { /* the short token is enough to read the page list */ }

    const acc = await graph("/me/accounts", { fields: "id,name,access_token", limit: "100", access_token: userToken });
    let pages = (acc.data || []).filter((p) => p && PAGE_ID_RE.test(String(p.id)) && p.access_token);
        if (!pages.length) {
      // Facebook Login for Business: the pages the user ticked are listed in the token's granular scopes.
      try {
        const dbg = await graph("/debug_token", { input_token: userToken, access_token: process.env.FB_APP_ID + "|" + process.env.FB_APP_SECRET });
        const ids = new Set();
        ((dbg.data && dbg.data.granular_scopes) || []).forEach((g) => {
          if (/^pages_/.test(g.scope)) (g.target_ids || []).forEach((id) => ids.add(String(id)));
        });
        for (const id of ids) {
          if (!PAGE_ID_RE.test(id)) continue;
          try {
                        const p = await graph("/" + id, { fields: "access_token", access_token: userToken });
            if (p && p.access_token) {
              let nm = "Facebook Page " + id;
              try { const n = await graph("/" + id, { fields: "name", access_token: p.access_token }); if (n && n.name) nm = n.name; } catch (e) { /* keep the default name */ }
              pages.push({ id: id, name: nm, access_token: p.access_token });
            }
          } catch (e) { console.error("fb page lookup failed", id, e && e.message); }
        }
        console.error("fb callback fallback: granted page ids=" + Array.from(ids).join(",") + " usable=" + pages.length);
      } catch (e) { console.error("fb debug_token failed", e && e.message); }
    }
    if (!pages.length) {
      let granted = "unknown";
      try {
        const perm = await graph("/me/permissions", { access_token: userToken });
        granted = (perm.data || []).map((x) => x.permission + ":" + x.status).join(",");
      } catch (e) { /* only for the log */ }
      console.error("fb callback: no pages. accounts=" + (acc.data || []).length + " permissions=" + granted);
    }

    await db("pending_fb_pages?user_id=eq." + encodeURIComponent(st.uid), { method: "DELETE" });
    if (pages.length) {
      await db("pending_fb_pages", {
        method: "POST",
        body: pages.map((p) => ({ user_id: st.uid, page_id: String(p.id), page_name: String(p.name || "").slice(0, 200), token_enc: encrypt(p.access_token) }))
      });
    }
    res.setHeader("Set-Cookie", "kb_fb=; Max-Age=0; Path=/api/fb; HttpOnly; Secure; SameSite=Lax");
    return redirect(res, "/dashboard?fb=ok");
  } catch (e) {
    console.error("fb callback error", e && e.message);
    return redirect(res, "/dashboard?fb=err");
  }
}

async function actionPages(req, res) {
  const uid = await verifyUser(req);
  if (!uid) return send(res, 401, { error: "Please log in again." });
  const now = encodeURIComponent(new Date().toISOString());
  const pending = await db("pending_fb_pages?user_id=eq." + encodeURIComponent(uid) + "&expires_at=gt." + now + "&select=page_id,page_name&order=page_name.asc");
  const biz = await myBusiness(uid);
  let connected = [];
  if (biz) connected = await db("channel_connections?business_id=eq." + biz.id + "&select=page_id,page_name&order=created_at.asc");
  return send(res, 200, { pending: pending || [], connected: connected || [] });
}

async function actionSelect(req, res) {
  const uid = await verifyUser(req);
  if (!uid) return send(res, 401, { error: "Please log in again." });
  const pid = String((req.body && req.body.page_id) || "");
  if (!PAGE_ID_RE.test(pid)) return send(res, 400, { error: "Bad page id." });
  const biz = await myBusiness(uid);
  if (!biz) return send(res, 400, { error: "Save your business information first." });

  const now = encodeURIComponent(new Date().toISOString());
  const rows = await db("pending_fb_pages?user_id=eq." + encodeURIComponent(uid) + "&page_id=eq." + pid + "&expires_at=gt." + now + "&select=page_name,token_enc&limit=1");
  const pend = rows && rows[0];
  if (!pend) return send(res, 404, { error: "Session expired. Press Connect Facebook again." });

  const ex = await db("channel_connections?page_id=eq." + pid + "&select=business_id&limit=1");
  if (ex && ex[0] && ex[0].business_id !== biz.id) return send(res, 409, { error: "This page is already connected to another account." });

  let token;
  try { token = decrypt(pend.token_enc); } catch (e) { return send(res, 500, { error: "Could not read the saved permission. Connect again." }); }

  try {
    const sub = await graph("/" + pid + "/subscribed_apps", { subscribed_fields: "messages", access_token: token }, "POST");
    if (!sub.success) throw new Error("Facebook did not accept the subscription.");
  } catch (e) {
    console.error("fb subscribe error", e && e.message);
    return send(res, 502, { error: "Facebook refused: " + (e && e.message ? e.message : "unknown") });
  }

  // Connecting through Facebook proves the user manages the page, so clear a typed-in claim by someone else.
  await db("businesses?fb_page_id=eq." + pid + "&id=neq." + biz.id, { method: "PATCH", body: { fb_page_id: null } });
  await db("channel_connections?on_conflict=page_id", {
    method: "POST",
    prefer: "resolution=merge-duplicates",
    body: { business_id: biz.id, platform: "messenger", page_id: pid, page_name: pend.page_name, token_enc: pend.token_enc }
  });
  await db("pending_fb_pages?user_id=eq." + encodeURIComponent(uid) + "&page_id=eq." + pid, { method: "DELETE" });
  return send(res, 200, { ok: true });
}

async function actionDisconnect(req, res) {
  const uid = await verifyUser(req);
  if (!uid) return send(res, 401, { error: "Please log in again." });
  const pid = String((req.body && req.body.page_id) || "");
  if (!PAGE_ID_RE.test(pid)) return send(res, 400, { error: "Bad page id." });
  const biz = await myBusiness(uid);
  if (!biz) return send(res, 400, { error: "No business found." });
  const rows = await db("channel_connections?page_id=eq." + pid + "&business_id=eq." + biz.id + "&select=token_enc&limit=1");
  if (!rows || !rows[0]) return send(res, 404, { error: "Page not found." });
  try { await graph("/" + pid + "/subscribed_apps", { access_token: decrypt(rows[0].token_enc) }, "DELETE"); } catch (e) { /* best effort */ }
  await db("channel_connections?page_id=eq." + pid + "&business_id=eq." + biz.id, { method: "DELETE" });
  await db("businesses?id=eq." + biz.id + "&fb_page_id=eq." + pid, { method: "PATCH", body: { fb_page_id: null } });
  return send(res, 200, { ok: true });
}

module.exports = async function handler(req, res) {
  try {
    const action = String((req.query && req.query.action) || "");
    const miss = missingEnv();
    if (miss.length) {
      if (action === "callback") return redirect(res, "/dashboard?fb=setup");
      return send(res, 503, { error: "Not set up yet (missing: " + miss.join(", ") + ")." });
    }
    if (action === "callback" && req.method === "GET") return await actionCallback(req, res);
    if (req.method !== "POST") return send(res, 405, { error: "Method not allowed." });
    if (action === "start") return await actionStart(req, res);
    if (action === "pages") return await actionPages(req, res);
    if (action === "select") return await actionSelect(req, res);
    if (action === "disconnect") return await actionDisconnect(req, res);
    return send(res, 400, { error: "Unknown action." });
  } catch (e) {
    console.error("fb error", e && e.message);
    return send(res, 500, { error: "Something went wrong. Try again." });
  }
};
