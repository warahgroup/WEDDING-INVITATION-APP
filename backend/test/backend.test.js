// End-to-end backend test against the local stack:
// Postgres 16 + schema.sql (with supabase-stub.sql), PostgREST 12 behind gateway.js (Supabase-shaped URLs),
// and the media Worker running in `wrangler dev --local` (real R2 emulation, --test-scheduled).
// Google sign-in itself is not exercised here: users are created in auth.users and given signed tokens,
// which is what Supabase Auth does after a Google sign-in.
const { execFileSync } = require('child_process');
const crypto = require('crypto');
const { sign, ANON } = require('./jwt');
const SB = 'http://127.0.0.1:54321', WK = 'http://127.0.0.1:8787';
let pass = 0, fail = 0;
const ok = (cond, name, extra) => { if (cond) { pass++; console.log('  ok  ', name); } else { fail++; console.log('  FAIL', name, extra !== undefined ? JSON.stringify(extra).slice(0, 300) : ''); } };
const sql = q => execFileSync('su', ['postgres', '-c', `psql -d ir -Atq -v ON_ERROR_STOP=1 -c "${q.replace(/"/g, '\\"')}"`], { stdio: ['ignore', 'pipe', 'pipe'] }).toString().trim().split('\n')[0];
const tok = u => sign({ sub: u.id, role: 'authenticated', email: u.email });
async function rest(path, { method = 'GET', body, as, headers = {} } = {}) {
  const t = as ? tok(as) : ANON;
  const r = await fetch(SB + '/rest/v1' + path, { method, headers: { apikey: ANON, authorization: 'Bearer ' + t, 'content-type': 'application/json', prefer: 'return=representation', ...headers }, body: body === undefined ? undefined : JSON.stringify(body) });
  const text = await r.text(); let data; try { data = text ? JSON.parse(text) : null; } catch (e) { data = text; }
  return { status: r.status, data };
}
const rpc = (fn, args, as) => rest('/rpc/' + fn, { method: 'POST', body: args || {}, as });
async function upload(as, inv, kind, cid, bytes, type, extra = '') {
  const headers = { 'content-type': type }; if (as) headers.authorization = 'Bearer ' + (typeof as === 'string' ? as : tok(as));
  const r = await fetch(`${WK}/upload?inv=${inv}&kind=${kind}&cid=${encodeURIComponent(cid)}${extra}`, { method: 'POST', headers, body: bytes });
  return { status: r.status, data: await r.json() };
}
const img = n => Buffer.concat([Buffer.from([0xff, 0xd8, 0xff]), crypto.randomBytes(n)]);
const day = (d, off) => { const x = new Date(d); x.setUTCDate(x.getUTCDate() + off); return x.toISOString().slice(0, 10); };

(async () => {
  console.log('setup: users');
  const mk = (email, name) => ({ id: sql(`insert into auth.users (email, raw_user_meta_data) values ('${email}', '{"full_name":"${name}"}') returning id`), email });
  sql('truncate auth.users cascade; truncate deletion_runs');
  const alice = mk('alice@test.local', 'Alice'), bob = mk('bob@test.local', 'Bob'), rita = mk('rita@test.local', 'Rita'), adam = mk('adam@test.local', 'Adam');
  ok(sql(`select count(*) from profiles`) === '4', 'a profile is created for every new sign-in');
  sql(`update profiles set role = 'admin' where email = 'adam@test.local'`); // bootstrap step from the README

  console.log('roles');
  let r = await rest(`/profiles?id=eq.${alice.id}`, { method: 'PATCH', body: { role: 'admin' }, as: alice });
  ok(r.status >= 400 && sql(`select role from profiles where id='${alice.id}'`) === 'user', 'a user cannot make themselves admin', r);
  r = await rpc('set_role', { p_user: alice.id, p_role: 'admin' }, alice);
  ok(r.status >= 400, 'a user cannot call set_role', r.status);
  r = await rpc('set_role', { p_user: rita.id, p_role: 'reviewer' }, adam);
  ok(r.status < 300 && sql(`select role from profiles where id='${rita.id}'`) === 'reviewer', 'main admin assigns the Content Review Admin role', r);
  r = await rpc('my_role', {}, rita); ok(r.data === 'reviewer', 'reviewer role is reported', r.data);
  r = await rpc('admin_users', {}, adam); ok(r.status === 200 && r.data.length === 4, 'main admin lists users', r.status);
  r = await rest('/profiles?select=email', { as: alice }); ok(r.data.length === 1, 'a user sees only their own profile', r.data);

  console.log('invitations and isolation');
  const wd = day(Date.now(), 40);
  const data = { bride: 'Meena', groom: 'Karthik', brideParents: 'Mr and Mrs S', groomParents: 'Mr and Mrs R', message: 'Join us', hashtag: '#MK', muhurtham: '6:30 AM', upi: 'mk@upi', contact: '+91 9', functions: [{ id: 'f1', name: 'Wedding', date: wd, time: '06:30', venue: 'Mandapam', address: 'Chennai', desc: 'Muhurtham' }], photos: ['p1', 'p2', 'p3'], videos: ['v1'], mahal: 'm1', media: { vcap: 'Our film', meta: { p1: { cap: 'First meeting', fx: 50 } } } };
  r = await rest('/invitations', { method: 'POST', body: { data, wedding_date: wd, tz: 'Asia/Kolkata' }, as: alice });
  ok(r.status === 201, 'signed-in user creates an invitation', r);
  const inv = r.data[0];
  ok(new Date(inv.media_delete_at).toISOString() === new Date(`${day(wd, 3)}T00:00:00+05:30`).toISOString(), 'deletion time = 00:00 on wedding day + 3 in the wedding time zone', inv.media_delete_at);
  r = await rest('/invitations', { method: 'POST', body: { data, wedding_date: wd, tz: 'Asia/Kolkata', owner: bob.id }, as: alice });
  ok(r.status >= 400, 'cannot create an invitation for someone else', r.status);
  r = await rest('/invitations', { method: 'POST', body: { data, wedding_date: wd } });
  ok(r.status >= 400, 'not signed in: cannot create', r.status);
  r = await rest('/invitations?select=id', { as: bob }); ok(r.status === 200 && r.data.length === 0, "another user cannot see alice's invitation", r.data);
  r = await rest(`/invitations?id=eq.${inv.id}`, { method: 'PATCH', body: { data: {} }, as: bob }); ok(r.data.length === 0, "another user cannot edit it", r.data);
  r = await rest(`/invitations?id=eq.${inv.id}`, { method: 'DELETE', as: bob }); ok(r.data.length === 0 && sql(`select count(*) from invitations`) === '1', 'another user cannot delete it');
  r = await rest('/invitations?select=id'); ok(r.status >= 400 || r.data.length === 0, 'guests cannot list invitations', r);

  console.log('uploads (media Worker + R2)');
  r = await upload(null, inv.id, 'photo', 'p1', img(2000), 'image/jpeg'); ok(r.status === 401, 'upload without sign-in is refused', r);
  r = await upload('x.y.z', inv.id, 'photo', 'p1', img(2000), 'image/jpeg'); ok(r.status === 401, 'forged token is refused', r);
  r = await upload(bob, inv.id, 'photo', 'p1', img(2000), 'image/jpeg'); ok(r.status === 403, "cannot upload into someone else's invitation", r);
  r = await upload(alice, inv.id, 'photo', 'p1', Buffer.from('<?php'), 'application/x-php'); ok(r.status === 415, 'wrong file type is refused', r);
  const keys = {};
  for (const id of ['p1', 'p2', 'p3']) { r = await upload(alice, inv.id, 'photo', id, img(3000), 'image/jpeg'); ok(r.status === 201, 'photo ' + id + ' uploaded', r); keys[id] = r.data.key; }
  r = await upload(alice, inv.id, 'photo', 'p4', img(3000), 'image/jpeg'); ok(r.status === 409, 'a 4th photo is refused (limit 3)', r);
  r = await upload(alice, inv.id, 'video', 'v0', img(9000), 'video/mp4'); ok(r.status === 201, 'video uploaded', r); const oldVideo = r.data.key;
  r = await upload(alice, inv.id, 'video', 'v1', img(9000), 'video/mp4', '&replace=1'); ok(r.status === 201, 'video replaced', r); keys.v1 = r.data.key;
  ok(sql(`select status from media where r2_key='${oldVideo}'`) === 'deleted', 'replaced video file is deleted');
  r = await upload(alice, inv.id, 'mahal', 'm1', img(2000), 'image/png'); ok(r.status === 201, 'Mahal photo uploaded', r); keys.m1 = r.data.key;
  r = await upload(rita, inv.id, 'photo', 'p9', img(100), 'image/jpeg'); ok(r.status === 403, 'reviewer cannot upload', r);
  let f = await fetch(`${WK}/m/${encodeURIComponent(keys.p1)}`); ok(f.status === 200 && (await f.arrayBuffer()).byteLength === 3003, 'guest can load an active photo');
  f = await fetch(`${WK}/m/${encodeURIComponent(keys.v1)}`, { headers: { range: 'bytes=0-99' } }); ok(f.status === 206 && (await f.arrayBuffer()).byteLength === 100, 'video streams with range requests', f.status);
  ok(sql(`select count(*) from media where invitation_id='${inv.id}' and uploaded_at is not null and delete_at = '${inv.media_delete_at}'::timestamptz and status='active'`) === '5', 'upload time and deletion time stored for every file');

  console.log('guest view and replies');
  r = await rpc('get_invitation', { p_slug: inv.slug }); ok(r.data === null, 'unpublished invitation is not visible to guests', r.data);
  await rest(`/invitations?id=eq.${inv.id}`, { method: 'PATCH', body: { published: true }, as: alice });
  r = await rpc('get_invitation', { p_slug: inv.slug });
  ok(r.data && r.data.data.bride === 'Meena' && r.data.media.length === 5 && !JSON.stringify(r.data).includes('guest_name'), 'guest link returns the invitation and its files, no replies', r.data && r.data.media.length);
  r = await rpc('submit_rsvp', { p_slug: inv.slug, p_name: '  ', p_status: 'yes', p_functions: ['f1'], p_extra: 1, p_food: 'veg', p_message: '' }); ok(r.status >= 400, 'reply without a name is refused', r.status);
  r = await rpc('submit_rsvp', { p_slug: inv.slug, p_name: 'Anitha', p_status: 'yes', p_functions: [], p_extra: 1, p_food: 'veg', p_message: '' }); ok(r.status >= 400, 'attending without choosing a function is refused', r.status);
  r = await rpc('submit_rsvp', { p_slug: inv.slug, p_name: 'Anitha', p_status: 'yes', p_functions: ['f1'], p_extra: 2, p_food: 'veg', p_message: 'Yay' }); ok(r.status === 200, 'named reply saved', r);
  r = await rpc('submit_rsvp', { p_slug: inv.slug, p_name: 'anitha ', p_status: 'no', p_functions: ['f1'], p_extra: 2, p_food: null, p_message: '' }); ok(r.status === 200 && sql(`select count(*)||status||extra from rsvps group by status, extra`) === '1no0', 'same guest updates their reply instead of adding a second one');
  r = await rpc('submit_rsvp', { p_slug: inv.slug, p_name: 'Rahul', p_status: 'yes', p_functions: ['f1'], p_extra: 1, p_food: 'nonveg', p_message: '' });
  r = await rest('/rsvps?select=guest_name'); ok(r.status >= 400 || r.data.length === 0, 'guests cannot read replies', r);
  r = await rest('/rsvps?select=guest_name', { as: bob }); ok(r.data.length === 0, 'another user cannot read replies', r.data);
  r = await rest('/rsvps?select=guest_name,status,functions,extra,created_at', { as: alice }); ok(r.data.length === 2 && r.data.every(x => x.created_at), 'owner reads every reply with timestamp', r.data);
  r = await rest('/rsvps', { method: 'POST', body: { invitation_id: inv.id, guest_name: 'Spam', status: 'yes', functions: ['f1'] } }); ok(r.status >= 400, 'replies cannot bypass submit_rsvp', r.status);
  r = await rpc('post_wish', { p_slug: inv.slug, p_name: 'Divya', p_text: 'Congrats' }); ok(r.status < 300, 'guest posts a blessing', r);

  console.log('Content Review Admin');
  r = await rpc('review_invitations', {}, rita);
  const row = r.data && r.data[0];
  ok(r.status === 200 && row.bride === 'Meena' && row.events[0].name === 'Wedding' && row.events[0].description === 'Muhurtham' && row.photo_captions[0] === 'First meeting', 'reviewer sees names, dates, venues, events and captions', r);
  const blob = JSON.stringify(r.data);
  ok(!/r2_key|\/photo\/|\/video\/|"p1"|slug|Anitha|alice@/.test(blob), 'reviewer result has no media, links, replies or owner details', blob.slice(0, 200));
  r = await rest('/media?select=r2_key', { as: rita }); ok(r.data.length === 0, 'reviewer cannot read media records', r.data);
  r = await rest('/invitations?select=data', { as: rita }); ok(r.data.length === 0, 'reviewer cannot read invitation records (which hold media ids)', r.data);
  r = await rest('/rsvps?select=guest_name', { as: rita }); ok(r.data.length === 0, 'reviewer cannot read guest replies', r.data);
  r = await rest(`/invitations?id=eq.${inv.id}`, { method: 'PATCH', body: { data: {} }, as: rita }); ok(r.data.length === 0, 'reviewer cannot edit invitations', r.data);
  r = await rest(`/invitations?id=eq.${inv.id}`, { method: 'DELETE', as: rita }); ok(r.data.length === 0 && sql('select count(*) from invitations') === '1', 'reviewer cannot delete invitations');
  r = await rest('/invitations', { method: 'POST', body: { data, wedding_date: wd }, as: rita }); ok(r.status >= 400, 'reviewer cannot create invitations', r.status);
  r = await rpc('admin_users', {}, rita); ok(r.status >= 400, 'reviewer cannot list users', r.status);
  r = await rpc('set_role', { p_user: rita.id, p_role: 'admin' }, rita); ok(r.status >= 400, 'reviewer cannot change roles', r.status);
  r = await rpc('admin_deletion_status', {}, rita); ok(r.status >= 400, 'reviewer cannot open the admin dashboard data', r.status);
  r = await rpc('claim_due_media', { p_limit: 5 }, rita); ok(r.status >= 400, 'reviewer cannot run worker functions', r.status);
  r = await rpc('review_invitations', {}, bob); ok(r.status >= 400, 'a normal user cannot use the review page', r.status);
  f = await fetch(`${WK}/admin/run-deletion`, { method: 'POST', headers: { authorization: 'Bearer ' + tok(rita) } }); ok(f.status === 403, 'reviewer cannot run deletion', f.status);

  console.log('automatic media deletion');
  // a second wedding that ended 4 days ago, in a far-west time zone; plus a "failed earlier" file and a "crashed run" file
  r = await rest('/invitations', { method: 'POST', body: { data: { bride: 'Old', groom: 'Wedding' }, wedding_date: wd, tz: 'Pacific/Pago_Pago', published: true }, as: alice });
  const inv2 = r.data[0];
  const k2 = {};
  for (const id of ['a', 'b', 'c']) { r = await upload(alice, inv2.id, 'photo', id, img(1500), 'image/jpeg'); k2[id] = r.data.key; }
  r = await rpc('submit_rsvp', { p_slug: inv2.slug, p_name: 'Kept Guest', p_status: 'yes', p_functions: ['f1'], p_extra: 0, p_food: null, p_message: '' });
  const past = day(Date.now(), -4);
  r = await rest(`/invitations?id=eq.${inv2.id}`, { method: 'PATCH', body: { wedding_date: past }, as: alice });
  ok(sql(`select count(*) from media where invitation_id='${inv2.id}' and delete_at = '${r.data[0].media_delete_at}'::timestamptz`) === '3', 'changing the wedding date moves the deletion time of its files');
  ok(new Date(r.data[0].media_delete_at).toISOString() === new Date(`${day(past, 3)}T00:00:00-11:00`).toISOString(), 'deletion time follows the wedding time zone (Pago Pago, UTC-11)', r.data[0].media_delete_at);
  sql(`update media set status='failed', attempts=1, last_error='simulated R2 outage' where r2_key='${k2.b}'`);
  sql(`update media set status='deleting', attempts=1, claimed_at=now()-interval '2 hours' where r2_key='${k2.c}'`);
  f = await fetch(`${WK}/m/${encodeURIComponent(k2.a)}`); ok(f.status === 410, 'a file past its deletion time is no longer served, even before the job runs', f.status);
  r = await upload(alice, inv2.id, 'video', 'late', img(100), 'video/mp4'); ok(r.status === 410, 'no new uploads after the deletion time', r);

  f = await fetch(`${WK}/admin/run-deletion`, { method: 'POST', headers: { authorization: 'Bearer ' + tok(alice) } }); ok(f.status === 403, 'a normal user cannot run deletion', f.status);
  f = await fetch(`${WK}/__scheduled?cron=5+*+*+*+*`); ok(f.ok, 'hourly cron ran', f.status);
  await new Promise(res => setTimeout(res, 1500));
  ok(sql(`select string_agg(status, ',' order by r2_key) from media where invitation_id='${inv2.id}'`) === 'deleted,deleted,deleted', 'due files (incl. a failed retry and a stuck one) are marked deleted');
  const objs = await (await fetch(`${WK}/cdn-cgi/local/explorer/api/r2/buckets/invitereel-media/objects`)).json().catch(() => null);
  const names = JSON.stringify(objs || '');
  ok(objs && !Object.values(k2).some(k => names.includes(k)) && names.includes(keys.p1), 'the actual files are gone from R2; the other wedding\'s files are untouched', names.slice(0, 200));
  ok(sql(`select count(*) from media where invitation_id='${inv.id}' and status='active'`) === '5', 'files of weddings not yet due stay');
  ok(sql(`select count(*) from rsvps where invitation_id='${inv2.id}'`) === '1' && sql(`select data->>'bride' from invitations where id='${inv2.id}'`) === 'Old', 'text and guest replies are kept');
  r = await rpc('get_invitation', { p_slug: inv2.slug }); ok(r.data.media.length === 0 && r.data.media_expired === true, 'guest link shows the invitation without files after deletion', r.data);
  const run1 = sql(`select found||'/'||deleted||'/'||failed from deletion_runs order by id desc limit 1`);
  ok(run1 === '3/3/0', 'the run is logged (found/deleted/failed)', run1);
  f = await fetch(`${WK}/admin/run-deletion`, { method: 'POST', headers: { authorization: 'Bearer ' + tok(adam) } }); const again = await f.json();
  ok(f.status === 200 && again.found === 0, 'running again does nothing (idempotent); admin can trigger a run', again);
  sql(`update media set status='failed', attempts=5, last_error='gave up' where r2_key='${keys.p3}'`);
  r = await rpc('admin_deletion_status', {}, adam);
  ok(r.status === 200 && r.data.failed.length === 1 && r.data.runs.length >= 2 && r.data.counts.deleted >= 4, 'admin sees deletion status, failures and runs', r.data && r.data.counts);
  r = await rpc('admin_retry_failed', {}, adam); ok(r.data === 1 && sql(`select status||attempts from media where r2_key='${keys.p3}'`) === 'active0', 'admin retries failed deletions', r.data);

  console.log('owner removes a file');
  f = await fetch(`${WK}/media?inv=${inv.id}&cid=m1`, { method: 'DELETE', headers: { authorization: 'Bearer ' + tok(bob) } }); ok(f.status === 403, "another user cannot delete alice's file", f.status);
  f = await fetch(`${WK}/media?inv=${inv.id}&cid=m1`, { method: 'DELETE', headers: { authorization: 'Bearer ' + tok(alice) } }); ok(f.status === 200 && sql(`select status from media where client_id='m1'`) === 'deleted', 'owner removes their Mahal photo', f.status);
  f = await fetch(`${WK}/m/${encodeURIComponent(keys.m1)}`); ok(f.status === 410, 'removed file is no longer served', f.status);

  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
