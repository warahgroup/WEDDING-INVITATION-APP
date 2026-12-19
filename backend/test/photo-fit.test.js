// Run: serve web/ on :8765 (python3 -m http.server 8765 -d web), put test photos in /tmp/fit/img (land, tall, face, sq, small, pano .jpg), then node backend/test/photo-fit.test.js
// Photo fit test: whole photo in every layout, no blank frame between photos, editor fill toggle, focal point, preview reveal
const { chromium } = require('playwright');
const APP = 'http://localhost:8765/index.html';
let pass = 0, fail = 0; const ok = (c, n, x) => { if (c) pass++; else { fail++; console.log('  FAIL', n, x !== undefined ? JSON.stringify(x).slice(0, 400) : ''); } };
const wait = ms => new Promise(r => setTimeout(r, ms));
async function setup(b, mobile) {
  const ctx = await b.newContext(mobile ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } : { viewport: { width: 1280, height: 900 } });
  await ctx.route('**/js/config.js', r => r.fulfill({ contentType: 'application/javascript', body: 'window.IR_CONFIG={};' }));
  await ctx.route('**/js/app.js', async r => { const res = await r.fetch(); let t = await res.text(); const i = t.lastIndexOf('}'); t = t.slice(0, i) + '\nwindow.__T={get S(){return S},save,refreshPreview,look,T,get pf(){return prevFilm},get dlg(){return dlgFilm}};\n' + t.slice(i); r.fulfill({ contentType: 'application/javascript', body: t }); });
  await ctx.addInitScript(() => { if (!localStorage.getItem('invitereel.account')) localStorage.setItem('invitereel.account', JSON.stringify({ name: 'Test User', phone: '9845012345' })); });
  const p = await ctx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/cdnjs|fonts|net::ERR/.test(m.text())) p.errs.push('console: ' + m.text()); });
  await p.goto(APP + '#create'); await p.waitForTimeout(1500);
  await p.evaluate(() => document.querySelector('[data-step="3"]')?.click()); await p.waitForTimeout(600);
  return p;
}
// is every visible photo shown whole (its painted content inside its own frame and inside every clipping ancestor)?
const CHECK = () => {
  const out = [];
  document.querySelectorAll('#prevPhone .scene.on .pic.whole .fg').forEach(im => {
    if (!im.naturalWidth) { out.push({ bad: 'not loaded' }); return; }
    const cs = getComputedStyle(im); if (cs.objectFit !== 'contain') { out.push({ bad: 'fit ' + cs.objectFit }); return; }
    const box = im.getBoundingClientRect(); if (box.width < 2) return;
    if (im.closest('.ly3-reel')) return; // the scrolling reel moves photos through its window on purpose
    for (let e = im.parentElement; e && e.id !== 'prevPhone'; e = e.parentElement) if (e.getAnimations().some(a => a.playState === 'running' && a.effect && a.effect.getComputedTiming().iterations !== Infinity)) return; // still arriving
    const ar = im.naturalWidth / im.naturalHeight, bar = box.width / box.height;
    let w = box.width, h = box.height; if (ar > bar) h = w / ar; else w = h * ar;
    const r = { l: box.left + (box.width - w) / 2, t: box.top + (box.height - h) / 2 }; r.r = r.l + w; r.b = r.t + h;
    // clipping ancestors up to the phone
    let el = im.parentElement; const clipped = [];
    while (el && el.id !== 'prevPhone') { const s = getComputedStyle(el); if (s.overflow !== 'visible' && !el.classList.contains('rwin') && !el.classList.contains('rrun')) { const a = el.getBoundingClientRect(), tol = 2; if (a.width > 4 && !el.closest('.ly3-reel') && (r.l < a.left - tol || r.t < a.top - tol || r.r > a.right + tol || r.b > a.bottom + tol)) clipped.push(el.className.slice(0, 40)); } el = el.parentElement; }
    const visible = (() => { let e = im; while (e && e.id !== 'prevPhone') { if (+getComputedStyle(e).opacity < .05) return false; e = e.parentElement; } return true; })();
    if (visible && clipped.length && !im.closest('.ly-film .strip') && !im.closest('.orbs')) out.push({ bad: 'clipped', by: clipped, src: im.src.slice(-6) });
  });
  return out;
};
(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  console.log('upload and meta');
  let p = await setup(b);
  for (const f of ['land', 'tall', 'face']) { await p.setInputFiles('#slotPhotoIn', `/tmp/fit/img/${f}.jpg`); await p.waitForTimeout(1400); }
  const metas = await p.evaluate(() => __T.S.photos.map(id => __T.S.media.meta[id]));
  ok(metas.length === 3, 'three photos uploaded', metas.length);
  ok(metas.every(m => m.fill === false && m.fp === 1 && !('fit' in m)), 'new photos default to whole photo, focal point found', metas);
  ok(metas[2].x > 60 && metas[2].y < 45, 'face in the top right is found as the focal point', metas[2]);
  ok(metas[0].x >= 40 && metas[0].x <= 60, 'photo without faces stays centred', metas[0]);
  ok(await p.evaluate(() => document.querySelectorAll('#photoSlots .slot img.whole').length === 3), 'upload cards show the whole photo too');
  const ids = await p.evaluate(() => __T.T.map(t => t.id));
  console.log('all templates: whole photo, no blank frames (' + ids.length + ')');
  for (const id of ids) {
    await p.evaluate(id => { __T.S.tpl = id; __T.S.media.layout = 'auto'; __T.save(); __T.refreshPreview({ scene: 'photo', now: true }); }, id);
    await p.waitForTimeout(900);
    const ly = await p.evaluate(() => __T.pf.scenes[__T.pf.i].ly);
    let bad = [], blank = 0;
    for (let k = 0; k < 40; k++) {
      await p.waitForTimeout(200);
      if (k % 4 === 0) bad.push(...await p.evaluate(CHECK));
      // single-frame layouts: some photo must be visible at every moment
      const vis = await p.evaluate(() => { const boxes = [...document.querySelectorAll('#prevPhone .scene.on .fr, #prevPhone .scene.on .fbig, #prevPhone .scene.on .ly-cinema, #prevPhone .scene.on .disc, #prevPhone .scene.on .half')]; if (!boxes.length) return null; return boxes.every(bx => [...bx.querySelectorAll(':scope > .cs')].reduce((a, s) => a + (+getComputedStyle(s).opacity), 0) > .85); });
      if (vis === false) blank++;
    }
    ok(!bad.length, `${id} (${ly}): every photo whole and uncut`, bad.slice(0, 3));
    ok(blank === 0, `${id} (${ly}): no blank moment between photos`, blank);
  }
  console.log('every layout from the picker');
  const lys = await p.evaluate(() => Object.keys(window.CINE.LAYOUTS));
  for (const ly of lys) {
    await p.evaluate(ly => { __T.S.tpl = 'gopuram'; __T.S.media.layout = ly; __T.save(); __T.refreshPreview({ scene: 'photo', now: true }); }, ly);
    await p.waitForTimeout(900); let bad = [];
    for (let k = 0; k < 4; k++) { bad.push(...await p.evaluate(CHECK)); await p.waitForTimeout(1300); }
    ok(!bad.length, `layout ${ly}: photos whole`, bad.slice(0, 3));
  }
  await p.evaluate(() => { __T.S.media.layout = 'auto'; __T.save(); });
  console.log('editor');
  await p.evaluate(() => document.querySelector('#photoSlots [data-pedit]').click()); await p.waitForTimeout(600);
  ok(await p.locator('#cropBox.whole').isVisible() && await p.locator('#cropBox .crop-dot').isVisible(), 'editor opens in whole-photo mode with a zoom point');
  ok(await p.locator('.zoomin').isHidden(), 'zoom slider hidden in whole-photo mode');
  await p.locator('#cropBox').scrollIntoViewIfNeeded(); await p.waitForTimeout(600); const cb = await p.locator('#cropBox').boundingBox();
  await p.mouse.move(cb.x + cb.width * .8, cb.y + cb.height * .2); await p.mouse.down(); await p.mouse.move(cb.x + cb.width * .77, cb.y + cb.height * .23, { steps: 4 }); await p.mouse.move(cb.x + cb.width * .75, cb.y + cb.height * .25, { steps: 4 }); await p.mouse.up(); await p.waitForTimeout(500);
  let m0 = await p.evaluate(() => __T.S.media.meta[__T.S.photos[0]]);
  ok(m0.x > 65 && m0.x < 85 && m0.y > 15 && m0.y < 35 && !m0.fill, 'dragging sets the zoom point without cropping', m0);
  await p.click('[data-fit="fill"]'); await p.waitForTimeout(900);
  m0 = await p.evaluate(() => __T.S.media.meta[__T.S.photos[0]]);
  ok(m0.fill === true && await p.locator('#cropBox:not(.whole) .cimg').isVisible() && await p.locator('.zoomin').isVisible(), 'Fill the frame switches to crop mode with zoom', m0);
  ok(await p.evaluate(() => !!document.querySelector('#prevPhone .scene.on .pic.fill')), 'preview shows that photo filling the frame');
  await p.click('[data-fit="whole"]'); await p.waitForTimeout(900);
  ok(await p.evaluate(() => __T.S.media.meta[__T.S.photos[0]].fill === false && !document.querySelector('#prevPhone .scene.on .pic.fill')), 'Show whole photo switches back');
  console.log('replace keeps whole mode, small photo warning, panorama');
  await p.evaluate(() => document.querySelector('#photoSlots [data-rep]').click()); await p.setInputFiles('#slotPhotoIn', '/tmp/fit/img/small.jpg'); await p.waitForTimeout(3800);
  const toasts = await p.evaluate(() => [...document.querySelectorAll('.toast')].map(t => t.textContent).join('|'));
  ok(/quite small/.test(toasts), 'small photo gets a gentle warning', toasts);
  await p.evaluate(() => document.querySelector('#photoSlots [data-pi="1"] [data-rep]').click()); await p.setInputFiles('#slotPhotoIn', '/tmp/fit/img/pano.jpg'); await p.waitForTimeout(1500);
  const st = await p.evaluate(() => ({ i: __T.pf.scenes[__T.pf.i].k, n: __T.S.photos.length, m: __T.S.media.meta[__T.S.photos[1]] }));
  ok(st.i === 'photo' && st.n === 3 && st.m.fill === false, 'replaced photo shows in the photo scene, still whole', st);
  ok(!(await p.evaluate(CHECK)).length, 'panorama shown whole');
  console.log('cover hero and venue photo');
  await p.evaluate(() => { __T.S.tpl = 'golden'; __T.save(); __T.refreshPreview({ scene: 'cover', now: true }); }); await p.waitForTimeout(1200);
  ok(await p.evaluate(() => { const im = document.querySelector('#prevPhone .lyr.hero .pic.whole .fg'); return !!im && getComputedStyle(im).objectFit === 'contain'; }), 'couple photo behind the cover is shown whole');
  await p.setInputFiles('#slotMahalIn', '/tmp/fit/img/land.jpg'); await p.waitForTimeout(1600);
  ok(await p.evaluate(() => { const im = document.querySelector('#prevPhone .scene.on .mahal .pic.whole .fg'); return !!im && im.complete && getComputedStyle(im).objectFit === 'contain'; }), 'Mahal photo shown whole in the venue scene');
  ok(!p.errs.length, 'no errors (desktop)', p.errs);
  await p.context().close();
  console.log('phone: preview in the page, functions can be removed, Back, reopen');
  p = await setup(b, true);
  const sd = await p.evaluate(() => { const s = document.querySelector('.side'), cs = getComputedStyle(s); return { disp: cs.display, pos: cs.position, afterGuide: s.previousElementSibling && s.previousElementSibling.id === 'guide', film: !!document.querySelector('#prevPhone .film'), fab: !!document.querySelector('#fab') }; });
  ok(sd.disp !== 'none' && sd.pos === 'relative' && sd.afterGuide && sd.film && !sd.fab, 'phone: live preview sits in the page at the top of the form, no floating player or button', sd);
  await p.evaluate(() => window.scrollTo(0, 2000)); await p.waitForTimeout(700);
  ok(await p.evaluate(() => document.querySelector('.side').getBoundingClientRect().bottom < 0), 'it scrolls away with the page');
  ok(await p.evaluate(() => !__T.pf || __T.pf.paused), 'and pauses while off screen');
  await p.evaluate(() => document.querySelector('[data-step="2"]').click()); await p.waitForTimeout(700);
  const before = await p.evaluate(() => [...document.querySelectorAll('#funcs [data-del]')].map(b => b.getAttribute('aria-label')));
  const mb = p.locator('#funcs [data-del]').nth(1); await mb.scrollIntoViewIfNeeded(); await mb.tap({ timeout: 5000 }); await p.waitForTimeout(600);
  const after = await p.evaluate(() => [...document.querySelectorAll('#funcs [data-del]')].map(b => b.getAttribute('aria-label')));
  ok(before.includes('Remove Mehendi and Sangeet') && !after.includes('Remove Mehendi and Sangeet') && after.length === before.length - 1, 'tapping X removes Mehendi and Sangeet on a phone', { before, after });
  await p.evaluate(() => document.querySelector('[data-step="3"]').click()); await p.waitForTimeout(600);
  await p.setInputFiles('#slotPhotoIn', '/tmp/fit/img/tall.jpg'); await p.waitForTimeout(1500);
  await p.setInputFiles('#slotPhotoIn', '/tmp/fit/img/sq.jpg');
  let pv; for (let k = 0; k < 20; k++) { await p.waitForTimeout(250); pv = await p.evaluate(() => { const r = document.querySelector('#prevPhone').getBoundingClientRect(); const fg = document.querySelector('#prevPhone .scene.on .cs.on .fg, #prevPhone .scene.on .p3.hi .fg, #prevPhone .scene.on .pola-card.in:last-of-type .fg'); const u = document.querySelectorAll('#photoSlots .slot img.whole')[1]; return { top: r.top, bottom: r.bottom, h: innerHeight, k: __T.pf && __T.pf.scenes[__T.pf.i].k, same: !!fg && !!u && fg.src === u.src }; }); if (pv.same && pv.k === 'photo') break; }
  ok(pv.k === 'photo' && pv.same && pv.bottom > 60 && pv.top < pv.h - 100, 'after an upload the page shows the preview on the new photo', pv);
  console.log('  back button and staying signed in');
  const hist = [];
  for (const st of ['1', '2', '3']) { await p.evaluate(st => document.querySelector(`[data-step="${st}"]`).click(), st); await p.waitForTimeout(300); }
  await p.goBack(); await p.waitForTimeout(500); hist.push(await p.evaluate(() => location.hash + ':' + document.querySelector('#steps [aria-current]').dataset.step));
  await p.goBack(); await p.waitForTimeout(500); hist.push(await p.evaluate(() => location.hash + ':' + document.querySelector('#steps [aria-current]').dataset.step));
  ok(hist[0] === '#create:2' && hist[1] === '#create:1', 'phone Back goes to the previous step', hist);
  await p.goto(APP + '#signup'); await p.waitForTimeout(1200);
  ok(await p.evaluate(() => location.hash === '#create' && document.querySelector('#create').classList.contains('on')), 'signed in: the sign-up page is skipped (Back never lands on login)', await p.evaluate(() => location.hash));
  await p.evaluate(() => document.querySelector('[data-step="3"]').click()); await p.waitForTimeout(400);
  await p.goto(APP); await p.waitForTimeout(1800);
  ok(await p.evaluate(() => location.hash === '#create' && document.querySelector('#steps [aria-current]').dataset.step === '3'), 'reopening the site returns to the same page and step', await p.evaluate(() => location.hash));
  ok(!p.errs.length, 'no errors (phone)', p.errs);
  await p.context().close();
  console.log('template cards and preview swap');
  p = await setup(b);
  await p.evaluate(() => document.querySelector('[data-step="0"]').click()); await p.waitForTimeout(1200);
  const nw = await p.evaluate(() => [...document.querySelectorAll('#tplMinis .mini .scene.on .s-mid')].slice(0, 6).map(e => new Set([...e.querySelectorAll('.g')].map(g => Math.round(g.offsetTop))).size));
  ok(nw.length && nw.every(n => n === 1), 'names on the template cards are on one line, not one letter per line', nw);
  await p.evaluate(() => document.querySelector('[data-step="1"]').click()); await p.waitForTimeout(1500);
  let blank = 0;
  for (let k = 0; k < 12; k++) {
    await p.fill('[data-f="bride"]', 'Meena' + 'abcdefghijkl'.slice(0, k));
    for (let j = 0; j < 4; j++) { await p.waitForTimeout(60); if (!(await p.evaluate(() => { const h = document.querySelector('#prevPhone'); return !!(h && h.querySelector('.film .scene.on') && getComputedStyle(h).opacity === '1'); }))) blank++; }
  }
  ok(blank === 0, 'typing never makes the preview go blank', blank);
  await p.waitForTimeout(1200);
  ok(await p.evaluate(() => document.querySelectorAll('.side .phone').length === 1 && /Meenaabcdefghijk/.test(document.querySelector('#prevPhone').textContent.replace(/\s/g, ''))), 'the preview catches up with the last edit');
  ok(!p.errs.length, 'no errors (desktop swap)', p.errs);
  await p.context().close();
  console.log('skipped steps are left out of what guests see');
  p = await setup(b);
  await p.evaluate(() => { __T.refreshPreview({ scene: 'photo', now: true }); }); await p.waitForTimeout(1200);
  ok(await p.evaluate(() => __T.pf.scenes.some(s => s.k === 'photo') && __T.pf.scenes.some(s => s.k === 'video')), 'builder preview still shows the marked samples');
  await p.goto(APP + '#invite'); await p.waitForTimeout(2500);
  const gk = await p.evaluate(() => ({ ks: [...document.querySelectorAll('#gPhone .scene')].map(s => [...s.classList].find(c => c.startsWith('k-'))), smp: document.querySelectorAll('#gPhone .smp').length, hero: !!document.querySelector('#gPhone .lyr.hero'), mahal: !!document.querySelector('#gPhone .mahal'), bar: [...document.querySelectorAll('#gBar [data-gb]')].map(b => b.dataset.gb) }));
  ok(!gk.ks.includes('k-photo') && !gk.ks.includes('k-video') && !gk.smp && !gk.hero && !gk.mahal, 'guests never see sample photos, video or Mahal when those steps were skipped', gk);
  ok(gk.ks.includes('k-cover') && gk.ks.includes('k-venue'), 'the other scenes stay', gk.ks);
  ok(!gk.bar.includes('photo') && !gk.bar.includes('video'), 'guest menu has no Photos or Video button either', gk.bar);
  await p.goto(APP + '#create'); await p.waitForTimeout(1200);
  await p.evaluate(() => document.querySelector('[data-step="3"]').click()); await p.waitForTimeout(500);
  await p.evaluate(() => document.querySelector('#finPreview') && 0);
  await p.context().close();
  console.log('guest invitation view');
  p = await setup(b);
  for (const f of ['land', 'tall']) { await p.setInputFiles('#slotPhotoIn', `/tmp/fit/img/${f}.jpg`); await p.waitForTimeout(1300); }
  await p.goto(APP + '#invite'); await p.waitForTimeout(2500);
  const gi = await p.evaluate(() => document.querySelectorAll('.pic.whole .fg').length);
  ok(gi > 0, 'guest view renders whole photos', gi);
  ok(!p.errs.length, 'no errors (guest)', p.errs);
  await b.close();
  console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
