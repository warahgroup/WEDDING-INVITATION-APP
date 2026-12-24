// Full-stack browser test: the real app (web/) against the local stack (Postgres + PostgREST + gateway + media Worker).
// Google's own sign-in page is not used (no Google account here): the test arrives at the app exactly as Supabase
// redirects back after Google, with #access_token=... in the address, so the app's real session handling runs.
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const { sign, ANON } = require('./jwt');
const APP = 'http://localhost:8765/index.html', SB = 'http://127.0.0.1:54321', WK = 'http://127.0.0.1:8787';
const CONFIG = `window.IR_CONFIG = { supabaseUrl: '${SB}', supabaseAnonKey: '${ANON}', mediaUrl: '${WK}' };`;
let pass = 0, fail = 0;
const ok = (c, n, x) => { if (c) { pass++; console.log('  ok  ', n); } else { fail++; console.log('  FAIL', n, x !== undefined ? JSON.stringify(x).slice(0, 300) : ''); } };
const sql = q => execFileSync('su', ['postgres', '-c', `psql -d ir -Atq -v ON_ERROR_STOP=1 -c "${q.replace(/"/g, '\\"')}"`], { stdio: ['ignore', 'pipe', 'pipe'] }).toString().trim();
const wait = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  sql('truncate auth.users cascade; truncate deletion_runs');
  const mk = (email, name) => ({ id: sql(`insert into auth.users (email, raw_user_meta_data) values ('${email}', '{"full_name":"${name}"}') returning id`), email, name });
  const carol = mk('carol@test.local', 'Carol Couple'), bob = mk('bob@test.local', 'Bob Other'), rita = mk('rita@test.local', 'Rita Reviewer'), adam = mk('adam@test.local', 'Adam Admin');
  sql(`update profiles set role='reviewer' where id='${rita.id}'; update profiles set role='admin' where id='${adam.id}'`);
  const tokenFor = u => sign({ sub: u.id, role: 'authenticated', email: u.email, name: u.name });

  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--autoplay-policy=no-user-gesture-required'] });
  const errs = [];
  async function ctxFor(user, mobile, pending) {
    const ctx = await b.newContext(mobile ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } : { viewport: { width: 1280, height: 860 } });
    await ctx.route('**/js/config.js', r => r.fulfill({ contentType: 'application/javascript', body: CONFIG }));
    await ctx.route('**/auth/v1/authorize**', r => r.fulfill({ contentType: 'text/html', body: '<h1>Google sign-in page (stub)</h1>' }));
    if (pending) await ctx.addInitScript(() => { if (!sessionStorage.getItem('pd')) { sessionStorage.setItem('pd', 1); localStorage.setItem('invitereel.pendingDetails', JSON.stringify({ name: 'Carol Couple', phone: '9845012345' })); } });
    const p = await ctx.newPage();
    p.on('pageerror', e => errs.push(`[${user ? user.email : 'guest'}] ${e.message}`));
    if (user) { await p.goto(`${APP}#access_token=${tokenFor(user)}&refresh_token=r&expires_in=3600&token_type=bearer`); await p.waitForTimeout(1800); }
    return p;
  }
  const toastText = p => p.evaluate(() => [...document.querySelectorAll('.toast')].map(t => t.textContent).join(' | '));

  console.log('sign-in gate');
  let p = await ctxFor(null);
  await p.goto(APP + '#create'); await p.waitForTimeout(1500);
  ok(/#signup$/.test(p.url()) && await p.locator('#authForm').isVisible() && !(await p.locator('#steps').isVisible()), 'creating requires sign-up first (name, mobile, then Google)', p.url());
  await p.fill('#auName', 'Carol Couple'); await p.fill('#auPhone', '9999999999'); await p.check('#auOk'); await p.click('#authForm button[type=submit]'); await p.waitForTimeout(400);
  ok(/#signup$/.test(p.url()) && await p.locator('#auPhoneErr').isVisible(), 'a fake-looking mobile number is refused');
  await p.fill('#auPhone', '98450 12345'); await p.click('#authForm button[type=submit]'); await p.waitForTimeout(800);
  const authUrl = p.url();
  ok(authUrl.startsWith(`${SB}/auth/v1/authorize?provider=google&redirect_to=`), 'Continue with Google goes to Supabase Auth with provider=google', authUrl);
  await p.goto(APP + '#dashboard'); await p.waitForTimeout(1000);
  ok(/#signup$/.test(p.url()), 'the replies dashboard is protected too');
  await p.context().close();

  console.log('couple signs in and builds');
  p = await ctxFor(carol, false, true);
  ok(/#create$/.test(p.url()) && !p.url().includes('access_token'), 'after Google the token is taken out of the address and the builder opens', p.url());
  ok((await p.locator('#acct').textContent()).includes('Carol') && await p.locator('#signOut').isVisible(), 'account name and Sign out shown');
  ok(await p.locator('#navAdmin').isHidden() && await p.locator('#navReview').isHidden(), 'admin and review links hidden for a couple');
  ok(sql(`select name||' '||phone from profiles where id='${carol.id}'`) === 'Carol Couple 9845012345', 'name and mobile number typed before Google are saved to the account', sql(`select name, phone from profiles where id='${carol.id}'`));
  await p.evaluate(() => document.querySelector('[data-step="3"]').click()); await p.waitForTimeout(800);
  for (const f of ['p0', 'p1']) { await p.setInputFiles('#slotPhotoIn', `/tmp/media/${f}.jpg`); await p.waitForTimeout(2500); }
  await p.setInputFiles('#slotVideoIn', '/tmp/media/v.mp4'); await p.waitForTimeout(3500);
  await p.setInputFiles('#slotMahalIn', '/tmp/media/p2.jpg'); await p.waitForTimeout(2500);
  const invId = sql(`select id from invitations where owner='${carol.id}'`);
  ok(!!invId, 'the invitation is created in the database on first upload');
  ok(sql(`select string_agg(kind, ',' order by kind) from media where owner='${carol.id}' and status='active'`) === 'mahal,photo,photo,video', 'photos, video and Mahal photo uploaded to R2 through the Worker', sql(`select string_agg(kind||':'||status, ',') from media`));
  // replace a photo, then remove it: the server follows
  await p.locator('#photoSlots [data-rep]').first().click(); await p.setInputFiles('#slotPhotoIn', '/tmp/media/p2.jpg'); await p.waitForTimeout(3000);
  ok(sql(`select count(*) from media where owner='${carol.id}' and kind='photo' and status='active'`) === '2' && sql(`select count(*) from media where owner='${carol.id}' and kind='photo' and status='deleted'`) === '1', 'replacing a photo uploads the new one and deletes the old file');
  // music: only a 30-second clip is uploaded
  await p.evaluate(() => document.querySelector('[data-step="4"]').click()); await p.waitForTimeout(600);
  await p.setInputFiles('#musicFile', '/tmp/media/song.mp3'); await p.waitForTimeout(2500);
  await p.click('#stepNext'); await p.waitForTimeout(4000);
  const mus = sql(`select content_type||' '||bytes from media where owner='${carol.id}' and kind='music' and status='active'`);
  ok(/^audio\/wav \d+$/.test(mus) && +mus.split(' ')[1] < 1.4e6, 'music: only a 30-second mono clip is uploaded, not the song file', mus);
  // finish: publish
  ok(await p.locator('#linkRow').isHidden() && sql(`select published from invitations where owner='${carol.id}'`) === 'f', 'no link is offered before publishing');
  await p.click('#checkOk'); await p.check('#privOk2'); await p.context().route('https://wa.me/**', r => r.fulfill({ contentType: 'text/html', body: 'WhatsApp (stub)' }));
  await p.click('#finShare'); await p.waitForTimeout(3500);
  ok(sql(`select published from invitations where id='${invId}'`) === 't', 'Share on WhatsApp publishes the invitation');
  await p.evaluate(() => document.querySelector('#dlgClose')?.click()); await p.waitForTimeout(500);
  const link = await p.locator('#shareLink').inputValue();
  ok(/#i\/[a-z0-9]{10}$/.test(link), 'real guest link shown', link);

  console.log('guest opens the link (another device, no sign-in)');
  const g = await ctxFor(null, true);
  await g.goto(link); await g.waitForTimeout(2500);
  ok(await g.locator('nav.top .links').isHidden(), 'guest link hides the app menu');
  ok((await g.locator('#gBar').textContent()).includes('Mahal location'), 'bottom bar present for the guest');
  await g.click('#gPhone', { position: { x: 150, y: 300 } }); await g.waitForTimeout(2500);
  await g.click('#gBar [data-gb=photo]'); await g.waitForTimeout(2500);
  const srcs = await g.evaluate(() => [...document.querySelectorAll('#gPhone .scene.k-photo img')].map(i => i.src));
  ok(srcs.length && srcs.every(s => s.startsWith('http://127.0.0.1:8787/m/')), 'photos load from the media Worker', srcs.slice(0, 2));
  const vs = await g.evaluate(() => document.querySelector('#gPhone .scene.k-video video')?.getAttribute('data-src') || document.querySelector('#gPhone .scene.k-video video')?.src);
  ok(vs && vs.startsWith('http://127.0.0.1:8787/m/'), 'video loads from the media Worker', vs);
  ok(!(await g.evaluate(() => document.body.innerText)).includes('Sample'), 'no sample badges once the couple uploaded their own');
  await g.evaluate(() => document.querySelector('#gRsvp').scrollIntoView());
  const before = sql('select count(*) from rsvps');
  await g.click('#rsvpForm [data-st=yes]'); await g.evaluate(() => document.querySelector('#rsvpForm [data-fid]').checked || document.querySelector('#rsvpForm [data-fid]').click());
  await g.fill('#rName', ''); await g.click('#rsvpForm button[type=submit]'); await g.waitForTimeout(800);
  ok(sql('select count(*) from rsvps') === before && await g.locator('#rErr').isVisible(), 'a reply without a name is not saved');
  await g.fill('#rName', 'Guest Ganesh'); await g.click('#rsvpForm [data-x="1"]');
  await g.click('#rsvpForm button[type=submit]'); await g.waitForTimeout(1500);
  ok(sql(`select guest_name||':'||status from rsvps`) === 'Guest Ganesh:yes', 'named reply saved to the database', sql('select guest_name, status, functions from rsvps'));
  ok(await g.evaluate(() => !localStorage.getItem('invitereel.v1') || !JSON.parse(localStorage.getItem('invitereel.v1')).rsvps?.some(r => r.name === 'Guest Ganesh')), 'guest device keeps no copy of the invitation replies');

  console.log('couple dashboard and isolation');
  await p.goto(APP + '#dashboard'); await p.waitForTimeout(2000);
  ok((await p.locator('#dTable').textContent()).includes('Guest Ganesh'), "the couple's dashboard shows the guest's reply from the server");
  ok(await p.locator('#simBox').isHidden(), 'device-only delete simulation hidden when signed in');
  const pb = await ctxFor(bob);
  await pb.goto(APP + '#dashboard'); await pb.waitForTimeout(2000);
  ok(!(await pb.locator('#dTable').textContent()).includes('Guest Ganesh'), "another couple cannot see Carol's replies");
  await pb.goto(APP + '#create'); await pb.waitForTimeout(1500);
  ok((await pb.evaluate(() => window.__IR.S.bride)) !== sql(`select data->>'bride' from invitations where id='${invId}'`) || sql(`select count(*) from invitations where owner='${bob.id}'`) === '0', "another couple does not get Carol's invitation");
  await pb.goto(APP + '#admin'); await pb.waitForTimeout(1500);
  ok((await pb.locator('#adminBody').textContent()).includes('main admin only'), 'a couple opening #admin is refused by the database');

  console.log('Content Review Admin');
  const pr = await ctxFor(rita);
  ok(await pr.locator('#navReview').isVisible() && await pr.locator('#navAdmin').isHidden(), 'reviewer sees the Review link only');
  await pr.goto(APP + '#review'); await pr.waitForTimeout(2000);
  const rv = await pr.locator('#reviewBody').textContent();
  ok(rv.includes('Meena') || rv.includes(sql(`select data->>'bride' from invitations where id='${invId}'`)), 'reviewer reads invitation text', rv.slice(0, 120));
  ok(await pr.evaluate(() => document.querySelectorAll('#reviewBody img, #reviewBody video, #reviewBody a[href*="8787"]').length === 0) && !rv.includes('Guest Ganesh'), 'review page has no media and no replies');
  await pr.goto(APP + '#admin'); await pr.waitForTimeout(1500);
  ok((await pr.locator('#adminBody').textContent()).includes('main admin only'), 'reviewer cannot open the admin page');

  console.log('main admin');
  const pa = await ctxFor(adam);
  await pa.goto(APP + '#admin'); await pa.waitForTimeout(2000);
  ok(await pa.locator(`#adminBody select[data-role="${bob.id}"]`).count() === 1, 'admin sees all users with roles');
  pa.on('dialog', d => d.accept());
  await pa.selectOption(`#adminBody select[data-role="${bob.id}"]`, 'reviewer'); await pa.waitForTimeout(1200);
  ok(sql(`select role from profiles where id='${bob.id}'`) === 'reviewer', 'admin assigns the Content Review Admin role');
  await pa.click('#runDel'); await pa.waitForTimeout(2000);
  ok(/Deletion run: 0 deleted/.test(await toastText(pa)) && sql('select count(*) from deletion_runs') !== '0', 'admin runs the deletion job and sees the result', await toastText(pa));

  console.log('sign out');
  await p.goto(APP + '#create'); await p.waitForTimeout(1200);
  await p.click('#signOut'); await p.waitForTimeout(2000);
  await p.goto(APP + '#create'); await p.waitForTimeout(1200);
  ok(/#signup$/.test(p.url()) && !(await p.evaluate(() => localStorage.getItem('invitereel.session'))), 'sign out clears the session and locks the builder');

  ok(!errs.length, 'no page errors', errs);
  console.log(`\n${pass} passed, ${fail} failed`);
  await b.close(); process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
