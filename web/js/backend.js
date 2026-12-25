/* MotionInvite server connection: Google sign-in (Supabase Auth), invitations, replies, media uploads,
   admin and Content Review Admin pages. Talks to Supabase with plain fetch (no SDK) and to the media Edge Function.
   When js/config.js is empty the app runs in Preview mode: everything stays on this device and
   there is no sign-in, no sharing and no server. Nothing here pretends to work without a server. */
(() => {
  const C = window.IR_CONFIG || {};
  const URL0 = (C.supabaseUrl || '').replace(/\/$/, ''), KEY = C.supabaseAnonKey || '', MEDIA = (C.mediaUrl || '').replace(/\/$/, '');
  const SKEY = 'invitereel.session', IKEY = 'invitereel.inv';
  const BE = window.BE = { ready: !!(URL0 && KEY), mediaReady: !!(URL0 && KEY && MEDIA), user: null, role: 'anon', invId: localStorage.getItem(IKEY) || null, slug: null, guestSlug: null, guestName: '', authError: null };
  if (!BE.ready) return;

  // ---- session from the Google sign-in redirect (#access_token=...)
  let sess = null;
  try { sess = JSON.parse(localStorage.getItem(SKEY)); } catch (e) { }
  const h = location.hash.slice(1);
  if (/(^|&)(access_token|error)=/.test(h)) {
    const p = new URLSearchParams(h);
    if (p.get('access_token')) {
      sess = { access_token: p.get('access_token'), refresh_token: p.get('refresh_token'), expires_at: Math.floor(Date.now() / 1e3) + (+p.get('expires_in') || 3600) };
      localStorage.setItem(SKEY, JSON.stringify(sess));
    } else BE.authError = p.get('error_description') || p.get('error');
    history.replaceState(null, '', location.pathname + location.search + (localStorage.getItem('invitereel.afterLogin') || '#create'));
    localStorage.removeItem('invitereel.afterLogin');
  }
  // #i/<code> is the couple's guest link; #i/<code>/<name> is the same link made out to one guest
  const m = location.hash.match(/^#i\/([a-z0-9-]{6,60})(?:\/(.*))?$/);
  if (m) { BE.guestSlug = m[1]; try { BE.guestName = decodeURIComponent(m[2] || '').replace(/\s+/g, ' ').trim().slice(0, 60); } catch (e) { /* a link cut short in a chat still opens, just without the name */ } }

  // stay signed in: one refresh at a time (two parallel refreshes with the same token made the second fail and signed the
  // couple out), and a network failure never signs anyone out; only the server saying the sign-in is invalid does
  let refreshing = null;
  async function token() {
    if (!sess) return null;
    if (sess.expires_at - 60 < Date.now() / 1e3) {
      refreshing = refreshing || (async () => {
        try {
          const r = await fetch(`${URL0}/auth/v1/token?grant_type=refresh_token`, { method: 'POST', headers: { apikey: KEY, 'content-type': 'application/json' }, body: JSON.stringify({ refresh_token: sess.refresh_token }) });
          if (r.status === 400 || r.status === 401 || r.status === 403) { clearSession(); return; }
          if (!r.ok) return;
          const j = await r.json();
          sess = { access_token: j.access_token, refresh_token: j.refresh_token, expires_at: j.expires_at || Math.floor(Date.now() / 1e3) + j.expires_in };
          localStorage.setItem(SKEY, JSON.stringify(sess));
        } catch (e) { /* offline: keep the session and try again next time */ }
      })().finally(() => { refreshing = null; });
      await refreshing;
      if (!sess) return null;
    }
    return sess.access_token;
  }
  function clearSession() { sess = null; BE.user = null; BE.role = 'anon'; localStorage.removeItem(SKEY); localStorage.removeItem(IKEY); localStorage.removeItem('invitereel.user'); BE.invId = null; }

  async function api(path, { method = 'GET', body, auth = true, prefer } = {}) {
    const t = auth ? await token() : null;
    const r = await fetch(URL0 + path, { method, headers: { apikey: KEY, authorization: 'Bearer ' + (t || KEY), 'content-type': 'application/json', ...(prefer ? { prefer } : {}) }, body: body === undefined ? undefined : JSON.stringify(body) });
    const text = await r.text(); let data = null; try { data = text ? JSON.parse(text) : null; } catch (e) { data = text; }
    if (!r.ok) { if (r.status === 401 && auth) clearSession(); const er = new Error((data && (data.message || data.msg || data.error_description || data.error)) || ('server error ' + r.status)); er.status = r.status; throw er; }
    return data;
  }
  const rpc = (fn, args = {}, auth = true) => api('/rest/v1/rpc/' + fn, { method: 'POST', body: args, auth });

  // ---- account
  BE.init = async () => {
    if (!sess) return null;
    try {
      const u = await api('/auth/v1/user');
      BE.user = { id: u.id, email: u.email, name: (u.user_metadata && (u.user_metadata.full_name || u.user_metadata.name)) || u.email, avatar: u.user_metadata && u.user_metadata.avatar_url };
      BE.role = await rpc('my_role');
      localStorage.setItem('invitereel.user', JSON.stringify({ user: BE.user, role: BE.role }));
    } catch (e) {
      // signed out only when the server says so (401/403); on a weak connection keep the couple signed in
      if (e.status === 401 || e.status === 403) clearSession();
      else if (sess) { try { const c = JSON.parse(localStorage.getItem('invitereel.user')); if (c && c.user) { BE.user = c.user; BE.role = c.role || 'couple'; } } catch (x) { } }
    }
    return BE.user;
  };
  BE.signIn = (back = '#create') => {
    localStorage.setItem('invitereel.afterLogin', back);
    location.href = `${URL0}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(location.origin + location.pathname)}`;
  };
  BE.signOut = async () => { try { await api('/auth/v1/logout', { method: 'POST' }); } catch (e) { } clearSession(); };

  // ---- the couple's invitation
  const TEXT_ONLY = ['rsvps', 'wishes', 'sample', 'privacyOk', 'privacyOk2', 'checkedOk', 'expired'];
  const payload = S => { const d = {}; for (const k in S) if (!TEXT_ONLY.includes(k)) d[k] = S[k]; return d; };
  BE.myInvitations = () => api('/rest/v1/invitations?select=id,slug,published,wedding_date,updated_at,data->>bride,data->>groom&order=updated_at.desc');
  BE.loadInvitation = async id => {
    const [row] = await api(`/rest/v1/invitations?id=eq.${id}&select=id,slug,published,updated_at,data`);
    if (!row) throw new Error('invitation not found');
    BE.invId = row.id; BE.slug = row.slug; BE.published = row.published; BE.updatedAt = row.updated_at; localStorage.setItem(IKEY, row.id);
    await BE.loadMediaMap();
    return row.data;
  };
  BE.saveInvitation = async (S, { publish } = {}) => {
    const body = { data: payload(S), wedding_date: BE.weddingDate(S), // the date the app shows (app.js), so files are deleted exactly when the couple was told
       tz: S.tz || 'Asia/Kolkata' };
    if (publish !== undefined) body.published = !!publish;
    let row;
    if (BE.invId) [row] = await api(`/rest/v1/invitations?id=eq.${BE.invId}&select=id,slug,published,media_delete_at`, { method: 'PATCH', body, prefer: 'return=representation' });
    if (!row) { [row] = await api('/rest/v1/invitations?select=id,slug,published,media_delete_at', { method: 'POST', body, prefer: 'return=representation' }); }
    BE.invId = row.id; BE.slug = row.slug; BE.published = row.published; localStorage.setItem(IKEY, row.id);
    return row;
  };
  BE.forget = () => { BE.invId = BE.slug = null; BE.published = false; BE.remote.clear(); localStorage.removeItem(IKEY); };
  // files first (deleting the row alone would leave them in storage with nothing pointing to them), then the invitation
  BE.deleteInvitation = async () => {
    const id = BE.invId; if (!id) return;
    for (const r of await BE.loadMediaMap()) await BE.removeMedia(r.client_id);
    await api(`/rest/v1/invitations?id=eq.${id}`, { method: 'DELETE' });
    if ((await api(`/rest/v1/invitations?id=eq.${id}&select=id`)).length) throw new Error('the server kept it');
    BE.forget();
  };
  // encodeURIComponent leaves !'()* alone, and WhatsApp drops a closing bracket from the end of a link
  const linkPart = s => encodeURIComponent(s).replace(/[!'()*]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase());
  BE.guestLink = name => BE.slug ? `${location.origin}${location.pathname}#i/${BE.slug}${name ? '/' + linkPart(name) : ''}` : '';

  // ---- media (Supabase Storage via the "media" Edge Function)
  BE.remote = new Map();
  BE.loadMediaMap = async () => {
    const rows = await api(`/rest/v1/media?invitation_id=eq.${BE.invId}&status=eq.active&select=client_id,r2_key,kind`);
    BE.remote.clear(); rows.forEach(r => BE.remote.set(r.client_id, `${MEDIA}/m/${encodeURIComponent(r.r2_key)}`));
    return rows;
  };
  BE.upload = async (S, blob, kind, cid, replace) => {
    if (!BE.invId) await BE.saveInvitation(S);
    const t = await token(); if (!t) throw new Error('Please sign in again');
    const r = await fetch(`${MEDIA}/upload?inv=${BE.invId}&kind=${kind}&cid=${encodeURIComponent(cid)}${replace ? '&replace=1' : ''}`, { method: 'POST', headers: { authorization: 'Bearer ' + t, 'content-type': blob.type || 'application/octet-stream' }, body: blob });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || ('upload failed ' + r.status));
    BE.remote.set(cid, j.url);
    return j;
  };
  BE.removeMedia = async cid => {
    if (!BE.invId) return;
    const t = await token(); if (!t) return;
    const r = await fetch(`${MEDIA}/media?inv=${BE.invId}&cid=${encodeURIComponent(cid)}`, { method: 'DELETE', headers: { authorization: 'Bearer ' + t } });
    if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || 'could not remove the file');
    BE.remote.delete(cid);
  };

  // ---- guests (no sign-in)
  BE.loadGuest = async slug => {
    const inv = await rpc('get_invitation', { p_slug: slug }, false);
    if (!inv) return null;
    BE.remote.clear(); (inv.media || []).forEach(m => BE.remote.set(m.id, `${MEDIA}/m/${encodeURIComponent(m.key)}`));
    return inv;
  };
  BE.submitRsvp = (slug, r) => rpc('submit_rsvp', { p_slug: slug, p_name: r.name, p_status: r.status, p_functions: r.fns || [], p_extra: r.extra || 0, p_food: r.food || null, p_message: r.msg || '' }, false);
  BE.postWish = (slug, name, text) => rpc('post_wish', { p_slug: slug, p_name: name, p_text: text }, false);

  // ---- couple's dashboard
  BE.listRsvps = async id => (await api(`/rest/v1/rsvps?invitation_id=eq.${id}&select=guest_name,status,functions,extra,food,message,created_at,updated_at&order=updated_at.desc`))
    .map(r => ({ name: r.guest_name, status: r.status, fns: r.functions || [], extra: r.extra || 0, food: r.food, msg: r.message || '', at: Date.parse(r.updated_at || r.created_at) }));

  BE.listWishes = async id => (await api(`/rest/v1/wishes?invitation_id=eq.${id}&hidden=eq.false&select=id,name,text,created_at&order=created_at.asc`));
  BE.hideWish = id => api(`/rest/v1/wishes?id=eq.${id}`, { method: 'PATCH', body: { hidden: true } });

  // ---- the couple's own name and mobile number (typed before Google sign-in)
  BE.saveDetails = (name, phone) => rpc('set_my_details', { p_name: name, p_phone: phone });
  // ---- custom design requests (anyone can send one; only the main admin reads them)
  BE.submitCustom = r => rpc('submit_custom_request', { p_name: r.name, p_phone: r.phone, p_date: r.date || null, p_message: r.msg, p_template: r.tpl || null }, !!sess);
  BE.customRequests = () => rpc('admin_custom_requests');

  // ---- main admin and Content Review Admin (the database refuses these for anyone else)
  BE.adminUsers = () => rpc('admin_users');
  BE.setRole = (id, role) => rpc('set_role', { p_user: id, p_role: role });
  BE.deletionStatus = () => rpc('admin_deletion_status');
  BE.retryFailed = () => rpc('admin_retry_failed');
  BE.runDeletion = async () => {
    const t = await token();
    const r = await fetch(`${MEDIA}/admin/run-deletion`, { method: 'POST', headers: { authorization: 'Bearer ' + t } });
    const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error || 'failed'); return j;
  };
  BE.review = q => rpc('review_invitations', { p_search: q || null });

  // ---- music: only a 30-second clip of the couple's song is uploaded, as a small mono WAV
  BE.clipWav = async (blob, start, secs = 30) => {
    const ac = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, 22050 * secs, 22050);
    const ctx = new AudioContext(); const full = await ctx.decodeAudioData(await blob.arrayBuffer()); ctx.close();
    const src = ac.createBufferSource(); src.buffer = full; src.connect(ac.destination); src.start(0, Math.min(start || 0, Math.max(0, full.duration - 1)));
    const out = await ac.startRendering(); const d = out.getChannelData(0);
    const n = d.length, b = new ArrayBuffer(44 + n * 2), v = new DataView(b);
    const w = (o, s) => [...s].forEach((ch, i) => v.setUint8(o + i, ch.charCodeAt(0)));
    w(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, 22050, true); v.setUint32(28, 44100, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n * 2, true);
    for (let i = 0; i < n; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, d[i])) * 0x7fff, true);
    return new Blob([b], { type: 'audio/wav' });
  };
})();
