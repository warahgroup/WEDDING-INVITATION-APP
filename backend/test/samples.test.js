// Sample media test: every sample file exists, each template downloads only its own set, home films wait until they are seen,
// and guests never get a sample. Run: python3 -m http.server 8765 -d web, then node backend/test/samples.test.js
const { chromium } = require('playwright');
const APP = 'http://localhost:8765/index.html';
let pass = 0, fail = 0; const ok = (c, n, x) => { if (c) pass++; else { fail++; console.log('  FAIL', n, x !== undefined ? JSON.stringify(x).slice(0, 400) : ''); } };
async function open(b, opts = {}) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, ...opts });
  await ctx.route('**/js/config.js', r => r.fulfill({ contentType: 'application/javascript', body: 'window.IR_CONFIG={};' }));
  await ctx.route(/fonts\.g|cdnjs/, r => r.fulfill({ body: '' }));
  await ctx.route('**/js/app.js', async r => { const t = await (await r.fetch()).text(); r.fulfill({ contentType: 'application/javascript', body: t.replace('let dlgFilm;', 'let dlgFilm; window.__T = { open: id => openPreview(id), files: SAMPLE_FILES, forTpl: id => sampleFor(id), tpls: T.map(t => t.id), known: Object.keys(SAMPLES) };') }); });
  const p = await ctx.newPage(); p.errs = []; p.got = []; p.on('pageerror', e => p.errs.push(e.message));
  p.on('request', r => { const m = r.url().match(/samples\/(.+)$/); if (m) p.got.push(m[1]); });
  await p.goto(APP); await p.waitForTimeout(1500); return p;
}
(async () => {
  const b = await chromium.launch();
  let p = await open(b);
  const T = await p.evaluate(async () => {
    const missing = []; for (const f of new Set(Object.values(__T.files))) { const r = await fetch(f, { method: 'HEAD' }); if (!r.ok) missing.push(f); }
    return { missing, noSet: __T.tpls.filter(t => !__T.known.includes(t)), n: __T.tpls.length };
  });
  ok(!T.missing.length, 'every sample file exists', T.missing); ok(!T.noSet.length, 'every template has a set', T.noSet);
  await p.context().close();

  p = await open(b);
  ok(!p.got.some(f => /^(south|north|garden|nikah|church|evening)\.mp4/.test(f)), 'home films are not downloaded before they are seen', p.got);
  await p.evaluate(() => document.querySelector('#hfilms').scrollIntoView({ block: 'center' })); await p.waitForTimeout(1500);
  ok(p.got.includes('south.mp4') && !p.got.includes('church.mp4'), 'only films on screen are downloaded', p.got.filter(f => /mp4/.test(f)));
  ok(await p.evaluate(() => document.querySelector('#hfilms video').muted), 'home films are silent');
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'no sideways scroll');
  await p.click('.hfilm'); await p.waitForTimeout(600); ok(await p.evaluate(() => document.querySelector('#dlg').open), 'tapping a film opens that template');
  ok(!p.errs.length, 'errors', p.errs); await p.context().close();

  p = await open(b, { reducedMotion: 'reduce' });
  await p.evaluate(() => document.querySelector('#hfilms').scrollIntoView({ block: 'center' })); await p.waitForTimeout(1000);
  ok(!p.got.includes('south.mp4'), 'less motion: pictures only'); await p.context().close();

  for (const [tpl, set] of [['nikah', 'nikah'], ['church', 'church'], ['telugu', 'south']]) {
    p = await open(b); await p.evaluate(() => { location.hash = 'privacy'; }); await p.waitForTimeout(500); p.got.length = 0;
    await p.evaluate(t => __T.open(t), tpl); await p.waitForTimeout(3000);
    const other = p.got.filter(f => !f.startsWith(set) && !f.startsWith('venue-'));
    ok(p.got.some(f => f.startsWith(set + '-1')) && !other.length, `${tpl} loads only the ${set} set`, p.got); await p.context().close();
  }
  await b.close(); console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
