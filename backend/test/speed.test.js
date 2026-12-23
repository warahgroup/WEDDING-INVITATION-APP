// Speed rules test: what must rest, and what must keep moving, on computers and phones.
// Run: python3 -m http.server 8765 -d web, then node backend/test/speed.test.js
const { chromium } = require('playwright');
const APP = process.env.APP || 'http://localhost:8765/index.html';
let pass = 0, fail = 0; const ok = (c, n, x) => { if (c) pass++; else { fail++; console.log('  FAIL', n, x !== undefined ? JSON.stringify(x).slice(0, 300) : ''); } };
async function open(b, mobile, hash, calm) {
  const ctx = await b.newContext(mobile ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } : { viewport: { width: 1440, height: 900 } });
  await ctx.route('**/js/config.js', r => r.fulfill({ contentType: 'application/javascript', body: 'window.IR_CONFIG={};' }));
  await ctx.route(/googleapis|gstatic|cdnjs/, r => r.abort());
  await ctx.route('**/js/app.js', async r => { const t = await (await r.fetch()).text(); r.fulfill({ contentType: 'application/javascript', body: t.slice(0, t.lastIndexOf('}')) + '\nwindow.__F=()=>({hero:heroFilm,guest:gFilm});\n' + t.slice(t.lastIndexOf('}')) }); });
  await ctx.addInitScript(calm => {
    localStorage.setItem('invitereel.account', JSON.stringify({ name: 'Test User', phone: '9845012345' }));
    Object.defineProperty(navigator, 'hardwareConcurrency', { get: () => 8 }); Object.defineProperty(navigator, 'deviceMemory', { get: () => 8 });
    // true: keep the page busy, like a slow device
    if (calm) { const raf = window.requestAnimationFrame.bind(window); const block = () => { const t = performance.now(); while (performance.now() - t < 60); raf(block); }; raf(block); }
  }, calm);
  const p = await ctx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(e.message));
  await p.goto(APP + hash); await p.waitForTimeout(2500); return p;
}
const CARDS = () => {
  const run = document.getAnimations().filter(a => a.playState === 'running' && a.effect.target.closest('.film.mf')).length;
  const cards = [...document.querySelectorAll('#tgrid .phone')], seen = c => { const r = c.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
  const vis = c => getComputedStyle(c.querySelector('.film')).contentVisibility !== 'hidden';
  return { run, on: cards.filter(seen).every(vis), off: cards.filter(c => c.getBoundingClientRect().top > innerHeight + 80).every(c => !vis(c)), lines: [...document.querySelectorAll('#tgrid .ldraw .lg')].every(e => parseFloat(getComputedStyle(e).strokeDashoffset) === 0) };
};
(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  for (const mobile of [false, true]) {
    const w = mobile ? 'phone' : 'computer';
    let p = await open(b, mobile, '#templates', null), c = await p.evaluate(CARDS);
    ok(c.run === 0, `${w}: template cards rest`, c); ok(c.on, `${w}: cards in view are drawn`); ok(c.off, `${w}: cards out of view are not drawn`); ok(c.lines, `${w}: line art is complete on still cards`);
    await p.evaluate(() => scrollTo(0, document.documentElement.scrollHeight)); await p.waitForTimeout(700);
    ok((await p.evaluate(CARDS)).on, `${w}: cards appear when scrolled to`);
    if (!mobile) { await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(300); await p.hover('#tgrid .phone >> nth=1'); await p.waitForTimeout(400); c = await p.evaluate(CARDS); ok(c.run > 0, 'computer: the card under the mouse comes alive', c); }
    ok(!p.errs.length, `${w}: no errors (templates)`, p.errs); await p.context().close();

    p = await open(b, mobile, '#home', null);
    await p.waitForFunction(() => { const f = __F().hero; return f && f.film && !f.op && f.depth.drift; }, null, { timeout: 25000 }).catch(() => ok(false, `${w}: drift starts`));
    const pos = () => p.evaluate(() => getComputedStyle(__F().hero.film.querySelector('.front .px')).transform);
    const m1 = await pos(); await p.waitForTimeout(1500); ok(m1 !== await pos(), `${w}: the layers still drift`, m1);
    if (!mobile) { const r = await p.evaluate(() => { const r = __F().hero.film.getBoundingClientRect(); return [r.left, r.top, r.width]; }); await p.mouse.move(r[0] + 10, r[1] + 60); await p.waitForTimeout(1200); ok(await p.evaluate(() => !__F().hero.depth.drift && __F().hero.depth.x < -.3), 'computer: the layers follow the mouse'); await p.mouse.move(2, 2); }
    await p.evaluate(() => scrollTo({ top: 3000, behavior: 'instant' })); await p.waitForTimeout(700);
    ok(await p.evaluate(() => __F().hero.paused || !!__F().hero.op), `${w}: the home film rests off screen`);
    await p.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })); await p.waitForTimeout(700);
    ok(await p.evaluate(() => !__F().hero.paused || !!__F().hero.op), `${w}: and plays again when back in view`);
    await p.evaluate(() => { const f = __F().hero; if (!f.paused) f.pause(); }); await p.evaluate(() => scrollTo({ top: 3000, behavior: 'instant' })); await p.waitForTimeout(500); await p.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })); await p.waitForTimeout(700);
    ok(await p.evaluate(() => __F().hero.paused), `${w}: a film paused by hand stays paused`);
    await p.evaluate(() => __F().hero.go(1)); ok(await p.evaluate(() => { const f = __F().hero; return !f.paused && !f.film.classList.contains('paused'); }), `${w}: jumping to a screen plays it`);
    ok(!p.errs.length, `${w}: no errors (home)`, p.errs); await p.context().close();
  }
  let p = await open(b, false, '#privacy', false); await p.waitForTimeout(6000);
  ok(await p.evaluate(() => !document.documentElement.classList.contains('lite')), 'a fast device keeps all the motion');
  await p.context().close();
  p = await open(b, false, '#privacy', true); await p.waitForTimeout(7000);
  ok(await p.evaluate(() => document.documentElement.classList.contains('lite')), 'a slow device gets still background artwork');
  await p.reload(); await p.waitForTimeout(500); ok(await p.evaluate(() => document.documentElement.classList.contains('lite')), 'and it is remembered in this tab');
  await b.close(); console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
