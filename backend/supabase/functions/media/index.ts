// MotionInvite media function (Supabase Edge Function "media", free plan).
// Same API as the former Cloudflare Worker, with files in the private Supabase Storage bucket "media".
//
//   POST   /upload?inv=<invitation id>&kind=photo|video|mahal|music&cid=<app id>[&replace=1]
//          The couple's Supabase access token goes in Authorization. Only the invitation's owner can upload.
//          Limits per invitation: 3 photos, 1 video (25 MB), 1 Mahal photo, 1 music clip.
//   DELETE /media?inv=<invitation id>&cid=<app id>    owner removes one of their files (file and record)
//   GET    /m/<key>                                   serves an active file to guests; 410 once deleted or due
//   POST   /admin/run-deletion                        main admin only: runs the deletion job now
//   POST   /cron                                      hourly from pg_cron: deletes files whose time has come
//
// Deploy with "Verify JWT" OFF: guests load photos with a plain <img src>, and every route checks the caller itself.
// SUPABASE_URL, SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY are provided by Supabase automatically.

const ENV = {
  SUPABASE_URL: Deno.env.get('SUPABASE_URL'),
  SUPABASE_ANON_KEY: Deno.env.get('SUPABASE_ANON_KEY'),
  SUPABASE_SERVICE_KEY: Deno.env.get('SUPABASE_SERVICE_ROLE_KEY'),
  APP_ORIGIN: Deno.env.get('APP_ORIGIN') || 'https://warahgroup.github.io,https://motioninvite.in,https://www.motioninvite.in,https://motioninvite.com,https://www.motioninvite.com'
};
const BUCKET = 'media';
const PUBLIC_BASE = `${ENV.SUPABASE_URL}/functions/v1/media`;

async function storageDelete(env, key) {
  const r = await fetch(`${env.SUPABASE_URL}/storage/v1/object/${BUCKET}`, { method: 'DELETE', headers: { authorization: `Bearer ${env.SUPABASE_SERVICE_KEY}`, 'content-type': 'application/json' }, body: JSON.stringify({ prefixes: [key] }) });
  if (!r.ok) throw new Error('storage delete ' + r.status + ': ' + (await r.text()).slice(0, 200));
}

const LIMITS = {
  photo: { max: 8e6, types: /^image\/(webp|jpeg|png)$/, count: 3 },
  video: { max: 25e6, types: /^video\/(mp4|webm|quicktime)$/, count: 1 },
  mahal: { max: 8e6, types: /^image\/(webp|jpeg|png)$/, count: 1 },
  music: { max: 6e6, types: /^audio\/(wav|x-wav|mpeg|mp4|aac|ogg|webm)$/, count: 1 }
};

const json = (body, status = 200, headers = {}) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', ...headers } });

class HttpError extends Error { constructor(status, msg) { super(msg); this.status = status; } }

async function supa(env, path, init = {}, token) {
  const r = await fetch(`${env.SUPABASE_URL}${path}`, {
    ...init,
    headers: {
      apikey: token ? env.SUPABASE_ANON_KEY : env.SUPABASE_SERVICE_KEY,
      authorization: `Bearer ${token || env.SUPABASE_SERVICE_KEY}`,
      'content-type': 'application/json', ...(init.headers || {})
    }
  });
  const text = await r.text();
  if (!r.ok) throw new HttpError(r.status === 401 ? 401 : 502, `database ${r.status}: ${text.slice(0, 200)}`);
  return text ? JSON.parse(text) : null;
}

// who is calling: checked by Supabase Auth itself, so a forged token is rejected
async function caller(req, env) {
  const token = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  if (!token) throw new HttpError(401, 'sign in first');
  const r = await fetch(`${env.SUPABASE_URL}/auth/v1/user`, { headers: { apikey: env.SUPABASE_ANON_KEY, authorization: `Bearer ${token}` } });
  if (!r.ok) throw new HttpError(401, 'sign in again');
  const u = await r.json();
  return { id: u.id, token };
}

async function ownInvitation(env, user, inv) {
  if (!/^[0-9a-f-]{36}$/.test(inv || '')) throw new HttpError(400, 'bad invitation id');
  const rows = await supa(env, `/rest/v1/invitations?id=eq.${inv}&owner=eq.${user.id}&select=id,media_delete_at`);
  if (!rows.length) throw new HttpError(403, 'not your invitation');
  return rows[0];
}

async function removeFiles(env, rows, by) {
  let deleted = 0, failed = 0;
  for (const m of rows) {
    try {
      await storageDelete(env, m.r2_key);
      await supa(env, '/rest/v1/rpc/finish_media', { method: 'POST', body: JSON.stringify({ p_id: m.id, p_ok: true, p_error: null, p_by: by }) });
      deleted++;
    } catch (e) {
      failed++;
      try { await supa(env, '/rest/v1/rpc/finish_media', { method: 'POST', body: JSON.stringify({ p_id: m.id, p_ok: false, p_error: String(e.message || e), p_by: by }) }); } catch (_) { /* stays 'deleting'; reclaimed after 30 min */ }
    }
  }
  return { deleted, failed };
}

async function runDeletion(env, trigger) {
  const [run] = await supa(env, '/rest/v1/deletion_runs', { method: 'POST', body: JSON.stringify({ trigger }), headers: { prefer: 'return=representation' } });
  let found = 0, deleted = 0, failed = 0, note = null;
  try {
    for (let round = 0; round < 20; round++) {
      const due = await supa(env, '/rest/v1/rpc/claim_due_media', { method: 'POST', body: JSON.stringify({ p_limit: 200 }) });
      if (!due.length) break;
      found += due.length;
      const r = await removeFiles(env, due, trigger);
      deleted += r.deleted; failed += r.failed;
      if (r.deleted === 0) break; // everything in this batch failed: stop and retry on the next run
    }
  } catch (e) { note = String(e.message || e); }
  await supa(env, `/rest/v1/deletion_runs?id=eq.${run.id}`, { method: 'PATCH', body: JSON.stringify({ finished_at: new Date().toISOString(), found, deleted, failed, note }) });
  return { run: run.id, found, deleted, failed, note };
}

Deno.serve(async req => {
    const env = ENV;
    const url = new URL(req.url);
    url.pathname = url.pathname.replace(/^\/(functions\/v1\/)?media/, '') || '/';
    const origin = req.headers.get('origin') || '';
    const allowed = (env.APP_ORIGIN || '').split(',').map(s => s.trim()).filter(Boolean);
    const cors = {
      'access-control-allow-origin': allowed.includes(origin) ? origin : (allowed[0] || ''),
      'access-control-allow-headers': 'authorization,content-type,range',
      'access-control-allow-methods': 'GET,POST,DELETE,OPTIONS',
      'access-control-expose-headers': 'content-range,content-length',
      vary: 'origin'
    };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    try {
      if (req.method === 'GET' && url.pathname.startsWith('/m/')) {
        const key = decodeURIComponent(url.pathname.slice(3));
        const rows = await supa(env, `/rest/v1/media?r2_key=eq.${encodeURIComponent(key)}&select=status,delete_at`);
        if (!rows.length || rows[0].status !== 'active' || new Date(rows[0].delete_at) <= new Date()) return new Response('This file was removed after the wedding.', { status: 410, headers: cors });
        const range = req.headers.get('range');
        const obj = await fetch(`${env.SUPABASE_URL}/storage/v1/object/${BUCKET}/${key}`, { headers: { authorization: `Bearer ${env.SUPABASE_SERVICE_KEY}`, ...(range ? { range } : {}) } });
        if (!obj.ok && obj.status !== 206) return new Response('This file was removed after the wedding.', { status: 410, headers: cors });
        const h = new Headers(cors);
        for (const k of ['content-type', 'content-length', 'content-range', 'etag', 'last-modified']) { const v = obj.headers.get(k); if (v) h.set(k, v); }
        h.set('accept-ranges', 'bytes');
        h.set('cache-control', 'private, max-age=3600'); // short, so deleted files stop showing quickly
        h.set('content-disposition', 'inline');
        return new Response(obj.body, { status: obj.status, headers: h });
      }

      if (req.method === 'POST' && url.pathname === '/upload') {
        const user = await caller(req, env);
        const inv = url.searchParams.get('inv'), kind = url.searchParams.get('kind'), cid = url.searchParams.get('cid') || '';
        const lim = LIMITS[kind];
        if (!lim || !/^[\w:.-]{1,80}$/.test(cid)) throw new HttpError(400, 'bad request');
        const type = (req.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
        const size = +req.headers.get('content-length') || 0;
        if (!lim.types.test(type)) throw new HttpError(415, 'this file type is not allowed');
        if (!size || size > lim.max) throw new HttpError(413, `file is too big (limit ${Math.round(lim.max / 1e6)} MB)`);
        const invRow = await ownInvitation(env, user, inv);
        if (new Date(invRow.media_delete_at) <= new Date()) throw new HttpError(410, 'media for this wedding has already been removed');
        const have = await supa(env, `/rest/v1/media?invitation_id=eq.${inv}&kind=eq.${kind}&status=in.(active,failed)&select=id,r2_key,client_id`);
        const same = have.filter(m => m.client_id === cid);
        let old = same;
        if (have.length - same.length >= lim.count) {
          if (url.searchParams.get('replace') === '1' && lim.count === 1) old = have;
          else throw new HttpError(409, `you can upload ${lim.count} ${kind === 'mahal' ? 'Mahal photo' : kind}${lim.count > 1 ? 's' : ''}`);
        }
        const key = `${inv}/${kind}/${crypto.randomUUID()}`;
        const put = await fetch(`${env.SUPABASE_URL}/storage/v1/object/${BUCKET}/${key}`, { method: 'POST', headers: { authorization: `Bearer ${env.SUPABASE_SERVICE_KEY}`, 'content-type': type, 'x-upsert': 'false' }, body: req.body });
        if (!put.ok) throw new HttpError(502, 'storage ' + put.status + ': ' + (await put.text()).slice(0, 200));
        try {
          await supa(env, '/rest/v1/media', { method: 'POST', body: JSON.stringify({ invitation_id: inv, owner: user.id, client_id: cid, kind, r2_key: key, bytes: size, content_type: type, delete_at: invRow.media_delete_at }), headers: { prefer: 'return=minimal' } });
        } catch (e) { await storageDelete(env, key).catch(() => { }); throw e; }
        if (old.length) await removeFiles(env, old, 'replaced');
        return json({ id: cid, key, url: `${PUBLIC_BASE}/m/${encodeURIComponent(key)}`, deleteAt: invRow.media_delete_at }, 201, cors);
      }

      if (req.method === 'DELETE' && url.pathname === '/media') {
        const user = await caller(req, env);
        const inv = url.searchParams.get('inv'), cid = url.searchParams.get('cid') || '';
        await ownInvitation(env, user, inv);
        const rows = await supa(env, `/rest/v1/media?invitation_id=eq.${inv}&client_id=eq.${encodeURIComponent(cid)}&status=in.(active,failed)&select=id,r2_key`);
        return json(await removeFiles(env, rows, 'owner'), 200, cors);
      }

      if (req.method === 'POST' && url.pathname === '/cron') {
        // hourly from pg_cron. Only removes files whose time has already come, so it is safe without a key.
        return json(await runDeletion(env, 'cron'), 200, cors);
      }

      if (req.method === 'POST' && url.pathname === '/admin/run-deletion') {
        const user = await caller(req, env);
        const role = await supa(env, '/rest/v1/rpc/my_role', { method: 'POST', body: '{}' }, user.token);
        if (role !== 'admin') throw new HttpError(403, 'only the main admin can do this');
        return json(await runDeletion(env, 'admin'), 200, cors);
      }

      return json({ error: 'not found' }, 404, cors);
    } catch (e) {
      return json({ error: e.message || String(e) }, e.status || 500, cors);
    }
  });
