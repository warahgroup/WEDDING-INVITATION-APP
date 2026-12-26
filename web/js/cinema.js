/* Cinema engine: openings, scene transitions, camera moves, depth parallax, particle system,
   text reveals and photo layouts. Uses the Web Animations API (GPU-friendly transforms and opacity). */
(function () {
  const { W, DECO, helpers: H } = window.WW;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const an = (el, kf, o) => { if (!el || !el.animate) return Promise.resolve(); try { const a = el.animate(kf, Object.assign({ fill: 'forwards', easing: 'cubic-bezier(.6,0,.2,1)' }, typeof o === 'number' ? { duration: o } : o)); return a.finished.catch(() => { }); } catch (e) { return Promise.resolve(); } };

  /* ---------- device tier ---------- */
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tier = (() => { const c = navigator.hardwareConcurrency || 4, m = navigator.deviceMemory || 4; return (c <= 4 || m <= 2) ? 'lite' : 'full'; })();
  if (tier === 'lite') document.documentElement.classList.add('lite');

  /* ================= OPENINGS ================= */
  // each: html(ctx) -> markup inside .op ; run(op, ctx) -> Promise
  const tapUI = ctx => ctx.guest ? `<button type="button" class="op-tap" data-act="go">${ctx.dear ? `<b class="op-dear">${esc(ctx.dear)}</b>` : '<span class="op-ring"></span>'}<span>${esc(ctx.tap)}</span></button>` : '';
  const mono = ctx => `${esc(ctx.i1)}<i>&amp;</i>${esc(ctx.i2)}`;
  const holeOut = async (op, sel, scale = 14, d = 1400) => { const h = op.querySelector(sel); await an(h, [{ transform: 'translate(-50%,-50%) scale(1)' }, { transform: `translate(-50%,-50%) scale(${scale})` }], { duration: d, easing: 'cubic-bezier(.7,0,.3,1)' }); };
  const fadeOut = (op, d = 700) => an(op, [{ opacity: 1 }, { opacity: 0 }], d);
  const OPEN = {
    envelope: {
      name: 'Envelope with wax seal',
      html: ctx => `<div class="env"><div class="env-back"></div><div class="env-card"><small>${esc(ctx.together)}</small><b>${esc(ctx.n1)}<br><i>&amp;</i><br>${esc(ctx.n2)}</b></div><div class="env-pocket"></div><div class="env-flap"></div><div class="env-seal"><i></i><i></i><span>${mono(ctx)}</span></div></div>${tapUI(ctx)}`,
      run: async (op, ctx) => {
        const [a, b] = op.querySelectorAll('.env-seal i'), lbl = op.querySelector('.env-seal span');
        an(lbl, [{ opacity: 1 }, { opacity: 0 }], 300);
        await Promise.all([an(a, [{ transform: 'none' }, { transform: 'translate(-40px,30px) rotate(-50deg)', opacity: 0 }], 600), an(b, [{ transform: 'none' }, { transform: 'translate(40px,30px) rotate(50deg)', opacity: 0 }], 600)]);
        const flap = op.querySelector('.env-flap');
        setTimeout(() => flap.style.zIndex = 1, 380);
        await an(flap, [{ transform: 'rotateX(0)' }, { transform: 'rotateX(180deg)' }], 760);
        await an(op.querySelector('.env-card'), [{ transform: 'translateY(0)' }, { transform: 'translateY(-58%)' }], 900);
        await Promise.all([an(op.querySelector('.env-card'), [{ transform: 'translateY(-58%) scale(1)', opacity: 1 }, { transform: 'translateY(-30%) scale(3.2)', opacity: 0 }], 900), an(op.querySelector('.env'), [{ transform: 'none', opacity: 1 }, { transform: 'translateY(50cqh) rotateX(30deg)', opacity: 0 }], 900), fadeOut(op, 900)]);
      }
    },
    doors: {
      name: 'Temple doors opening',
      html: ctx => `<div class="seam"></div><div class="door l"><i></i><i></i><i></i><b></b></div><div class="door r"><i></i><i></i><i></i><b></b></div><div class="door-rays"></div>${H.sv('0 0 360 120', `${H.bell(140, 60, '#f5c542', 60)}${H.bell(220, 60, '#f5c542', 60, -.4)}${H.toran(6, 13, '#3a7d2c')}`, 'op-top', 'xMidYMin slice')}<div class="op-title">${mono(ctx)}</div>${tapUI(ctx)}`,
      run: async (op) => {
        an(op.querySelector('.op-title'), [{ opacity: 1 }, { opacity: 0, transform: 'scale(1.3)' }], 500);
        await an(op.querySelector('.seam'), [{ transform: 'scaleX(0)', opacity: 0 }, { transform: 'scaleX(1)', opacity: 1 }], 600);
        an(op.querySelector('.door-rays'), [{ opacity: 0, transform: 'scale(.4)' }, { opacity: 1, transform: 'scale(1.4)' }], 1800);
        an(op.querySelector('.op-top'), [{ transform: 'none' }, { transform: 'translateY(-110%)' }], { duration: 1800, delay: 400 });
        await Promise.all([an(op.querySelector('.door.l'), [{ transform: 'rotateY(0)' }, { transform: 'rotateY(-108deg)' }], { duration: 2000, easing: 'cubic-bezier(.5,0,.2,1)' }), an(op.querySelector('.door.r'), [{ transform: 'rotateY(0)' }, { transform: 'rotateY(108deg)' }], { duration: 2000, easing: 'cubic-bezier(.5,0,.2,1)' })]);
        await fadeOut(op, 600);
      }
    },
    curtains: {
      name: 'Royal velvet curtains',
      html: ctx => `<div class="cur l"></div><div class="cur r"></div><div class="valance"></div><div class="op-title gold">${mono(ctx)}</div>${tapUI(ctx)}`,
      run: async (op) => {
        an(op.querySelector('.op-title'), [{ opacity: 1 }, { opacity: 0, transform: 'translateY(-20px)' }], 500);
        const e = { duration: 2200, easing: 'cubic-bezier(.75,0,.25,1)' };
        an(op.querySelector('.valance'), [{ transform: 'none' }, { transform: 'translateY(-105%)' }], { duration: 1200, delay: 1500 });
        await Promise.all([an(op.querySelector('.cur.l'), [{ transform: 'translateX(0) scaleX(1) skewY(0)' }, { transform: 'translateX(-30%) scaleX(.55) skewY(4deg)', offset: .5 }, { transform: 'translateX(-100%) scaleX(.2) skewY(0)' }], e), an(op.querySelector('.cur.r'), [{ transform: 'translateX(0) scaleX(1) skewY(0)' }, { transform: 'translateX(30%) scaleX(.55) skewY(-4deg)', offset: .5 }, { transform: 'translateX(100%) scaleX(.2) skewY(0)' }], e)]);
        await fadeOut(op, 400);
      }
    },
    lotus: {
      name: 'Lotus flower blooming',
      html: ctx => `${H.sv('0 0 360 640', `<rect width="360" height="640" fill="var(--t-bg)"/><circle class="lotus-glow" cx="180" cy="330" r="80" fill="#fff3c4" opacity="0"/>${[0, 1, 2].map(r => `<g class="lr" data-r="${r}">${Array.from({ length: 8 }, (_, i) => `<g class="pet" data-a="${(i - 3.5) * (22 - r * 4)}" style="transform-origin:180px 360px;transform:rotate(${(i - 3.5) * 3}deg)"><path d="M180 360 Q${150 - r * 6} ${300 - r * 12} 180 ${240 - r * 30} Q${210 + r * 6} ${300 - r * 12} 180 360Z" fill="${['#ffb3c6', '#ff8fab', '#fb6f92'][r]}" stroke="#fff" stroke-width="1"/></g>`).join('')}</g>`).reverse().join('')}<circle cx="180" cy="350" r="14" fill="#ffd166"/>`, 'op-svg')}${tapUI(ctx)}`,
      run: async (op) => {
        const pets = [...op.querySelectorAll('.pet')];
        an(op.querySelector('.lotus-glow'), [{ opacity: 0 }, { opacity: .8 }], 1600);
        await Promise.all(pets.map((p, i) => an(p, [{ transform: 'rotate(' + (+p.dataset.a * .12) + 'deg)' }, { transform: 'rotate(' + p.dataset.a + 'deg)' }], { duration: 1600, delay: (2 - +p.parentNode.dataset.r) * 180 })));
        await an(op.querySelector('.op-svg'), [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(7)', opacity: 0 }], { duration: 1200, easing: 'cubic-bezier(.7,0,.3,1)' });
      }
    },
    gold: {
      name: 'Golden particles reveal',
      html: ctx => `<div class="hole"></div><div class="dustring">${Array.from({ length: 36 }, (_, i) => `<i style="--a:${i * 10}deg;--d:${rnd(30, 44)}cqw;animation-delay:${-i * .08}s"></i>`).join('')}</div><div class="op-title gold">${mono(ctx)}</div>${tapUI(ctx)}`,
      run: async (op) => {
        an(op.querySelector('.op-title'), [{ opacity: 1 }, { opacity: 0, transform: 'scale(1.6)', filter: 'blur(6px)' }], 700);
        an(op.querySelector('.dustring'), [{ transform: 'translate(-50%,-50%) scale(1) rotate(0)' }, { transform: 'translate(-50%,-50%) scale(.2) rotate(180deg)', offset: .4 }, { transform: 'translate(-50%,-50%) scale(4) rotate(360deg)', opacity: 0 }], 1800);
        await wait(700); await holeOut(op, '.hole', 16, 1400); op.style.opacity = 0;
      }
    },
    mandala: {
      name: 'Gold line mandala and silk panels',
      html: ctx => {
        const R = (n, r1, r2, k) => Array.from({ length: n }, (_, i) => { const a = i * 360 / n; return `<path pathLength="1" d="M180 ${320 - r1} C ${180 + k} ${320 - (r1 + r2) / 2} ${180 + k} ${320 - (r1 + r2) / 2} 180 ${320 - r2} C ${180 - k} ${320 - (r1 + r2) / 2} ${180 - k} ${320 - (r1 + r2) / 2} 180 ${320 - r1}Z" transform="rotate(${a} 180 320)"/>`; }).join('');
        const ring = r => `<circle pathLength="1" cx="180" cy="320" r="${r}"/>`;
        return `<div class="sp l"></div><div class="sp r"></div>${H.sv('0 0 360 640', `<g class="mdl" fill="none" stroke="var(--t-acc)" stroke-width=".7">${ring(30)}${ring(34)}${R(12, 36, 86, 16)}${ring(92)}${R(24, 96, 128, 7)}${ring(134)}${ring(138)}${R(36, 142, 160, 4)}</g>`, 'op-mdl', 'xMidYMid meet')}<div class="op-mono">${mono(ctx)}</div><small class="op-sub">${esc(ctx.together)}</small>${tapUI(ctx)}`;
      },
      run: async (op) => {
        an(op.querySelector('.op-mono'), [{ opacity: 1 }, { opacity: 0, letterSpacing: '.3em' }], 700);
        an(op.querySelector('.op-sub'), [{ opacity: 1 }, { opacity: 0 }], 500);
        an(op.querySelector('.op-mdl'), [{ transform: 'scale(1) rotate(0)', opacity: 1 }, { transform: 'scale(2.8) rotate(24deg)', opacity: 0 }], { duration: 1900, easing: 'cubic-bezier(.6,0,.3,1)' });
        const e = { duration: 1900, delay: 300, easing: 'cubic-bezier(.7,0,.25,1)' };
        await Promise.all([an(op.querySelector(".sp.l"), [{ transform: 'translateX(0)' }, { transform: 'translateX(-102%)' }], e), an(op.querySelector(".sp.r"), [{ transform: 'translateX(0)' }, { transform: 'translateX(102%)' }], e)]);
        await fadeOut(op, 300);
      }
    },
    jharokha: {
      name: 'Camera zoom through a palace window',
      html: ctx => `${H.sv('0 0 360 640', `<path fill-rule="evenodd" d="M0 0H360V640H0Z M110 470 V300 Q110 250 140 236 Q150 200 180 190 Q210 200 220 236 Q250 250 250 300 V470Z" fill="#9e2a2b"/><path d="M110 470 V300 Q110 250 140 236 Q150 200 180 190 Q210 200 220 236 Q250 250 250 300 V470Z" fill="none" stroke="var(--t-acc2)" stroke-width="6"/><path d="M96 486 V296 Q96 240 130 226 Q144 180 180 172 Q216 180 230 226 Q264 240 264 296 V486Z" fill="none" stroke="var(--t-acc2)" stroke-width="2"/>${Array.from({ length: 6 }, (_, i) => `<circle cx="${40 + i * 56}" cy="80" r="16" fill="none" stroke="var(--t-acc2)" stroke-width="2"/><circle cx="${40 + i * 56}" cy="580" r="16" fill="none" stroke="var(--t-acc2)" stroke-width="2"/>`).join('')}<path d="M90 486 H270 V500 H90Z" fill="var(--t-acc2)"/>${H.lantern(60, 200, '#e09f3e', 60)}${H.lantern(300, 200, '#e09f3e', 60, -.5)}`, 'op-svg')}${tapUI(ctx)}`,
      run: async (op) => { await an(op.querySelector('.op-svg'), [{ transform: 'scale(1)' }, { transform: 'scale(9)', opacity: 0 }], { duration: 2200, easing: 'cubic-bezier(.65,0,.35,1)' }); }
    },
    mist: {
      name: 'Mandap appearing through mist',
      html: ctx => `<div class="fog f1"></div><div class="fog f2"></div><div class="fog f3"></div><div class="op-title">${mono(ctx)}</div>${tapUI(ctx)}`,
      run: async (op) => {
        an(op.querySelector('.op-title'), [{ opacity: 1, filter: 'blur(0)' }, { opacity: 0, filter: 'blur(10px)' }], 900);
        const f = op.querySelectorAll('.fog');
        await Promise.all([an(f[0], [{ transform: 'translateX(0)', opacity: 1 }, { transform: 'translateX(-70%)', opacity: 0 }], 2600), an(f[1], [{ transform: 'translateX(0)', opacity: 1 }, { transform: 'translateX(70%)', opacity: 0 }], { duration: 2400, delay: 200 }), an(f[2], [{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(-40%)', opacity: 0 }], { duration: 2200, delay: 400 })]);
        op.style.opacity = 0;
      }
    },
    scroll: {
      name: 'Royal scroll unrolling',
      html: ctx => `<div class="scr"><div class="scr-paper"><small>${esc(ctx.together)}</small><b>${esc(ctx.n1)} &amp; ${esc(ctx.n2)}</b><small>${esc(ctx.inv)}</small></div><i class="roll t"></i><i class="roll b"></i></div>${tapUI(ctx)}`,
      run: async (op) => {
        const p = op.querySelector('.scr-paper');
        await Promise.all([an(p, [{ clipPath: 'inset(48% 0 48% 0)' }, { clipPath: 'inset(0 0 0 0)' }], 1400), an(op.querySelector('.roll.t'), [{ transform: 'translateY(0)' }, { transform: 'translateY(-24cqh)' }], 1400), an(op.querySelector('.roll.b'), [{ transform: 'translateY(0)' }, { transform: 'translateY(24cqh)' }], 1400)]);
        await wait(900);
        await an(op, [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(2.4)', opacity: 0 }], 900);
      }
    },
    book: {
      name: 'Storybook opening',
      html: ctx => `<div class="book"><div class="pg p3"><em>Chapter one</em><b>${esc(ctx.together)}</b><small>${esc(ctx.inv)}</small><span>❦</span></div><div class="pg p2"></div><div class="pg p1"></div><div class="cover"><small>Once upon a time</small><b>${esc(ctx.n1)}<br><i>&amp;</i><br>${esc(ctx.n2)}</b><span>✦</span></div></div>${tapUI(ctx)}`,
      run: async (op) => {
        const e = { duration: 1300, easing: 'cubic-bezier(.6,0,.3,1)' };
        await an(op.querySelector('.cover'), [{ transform: 'rotateY(0)' }, { transform: 'rotateY(-165deg)' }], e);
        for (const p of op.querySelectorAll('.pg:not(.p3)')) await an(p, [{ transform: 'rotateY(0)' }, { transform: 'rotateY(-160deg)' }], 420);
        await an(op, [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(1.8)', opacity: 0 }], 800);
      }
    },
    leader: {
      name: 'Film countdown 3 2 1',
      html: ctx => `<div class="leader"><div class="sweep"></div><i class="cross h"></i><i class="cross v"></i><i class="ring1"></i><i class="ring2"></i><b>3</b></div>${tapUI(ctx)}`,
      run: async (op) => {
        const b = op.querySelector('.leader b'), sw = op.querySelector('.sweep');
        for (const n of ['3', '2', '1']) { b.textContent = n; await an(sw, [{ transform: 'rotate(0)' }, { transform: 'rotate(360deg)' }], { duration: 700, easing: 'linear' }); }
        op.classList.add('flash'); await wait(120); await fadeOut(op, 500);
      }
    },
    clouds: {
      name: 'Clouds parting',
      html: ctx => `${H.sv('0 0 360 640', `<rect width="360" height="640" fill="#bfe6ff"/>${[[40, 120, 2.6, 'l'], [300, 200, 2.4, 'r'], [60, 340, 3, 'l'], [320, 430, 2.8, 'r'], [80, 560, 2.6, 'l'], [280, 600, 2.4, 'r'], [180, 300, 2.2, 'r'], [170, 480, 2.5, 'l']].map(([x, y, s, d]) => `<g class="cl ${d}">${H.cloud(x, y, s, '#fff', '')}</g>`).join('')}`, 'op-svg')}<div class="op-title">${mono(ctx)}</div>${tapUI(ctx)}`,
      run: async (op) => {
        an(op.querySelector('.op-title'), [{ opacity: 1 }, { opacity: 0, transform: 'translateY(-30px)' }], 500);
        op.querySelector('.op-svg rect').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 1200, fill: 'forwards', delay: 300 });
        await Promise.all([...op.querySelectorAll('.cl')].map((c, i) => an(c, [{ transform: 'translateX(0)' }, { transform: `translateX(${c.classList.contains('l') ? -380 : 380}px) scale(1.3)` }], { duration: 1800, delay: i * 70 })));
        op.style.opacity = 0;
      }
    },
    gift: {
      name: 'Gift box surprise',
      html: ctx => `<div class="gift"><div class="gbox"></div><div class="glid"></div><div class="gbow"></div></div><div class="op-title low">${mono(ctx)}</div>${tapUI(ctx)}`,
      run: async (op, ctx) => {
        const g = op.querySelector('.gift');
        await an(g, [{ transform: 'rotate(0)' }, { transform: 'rotate(-7deg)' }, { transform: 'rotate(7deg)' }, { transform: 'rotate(-5deg)' }, { transform: 'rotate(0)' }], 700);
        an(op.querySelector('.glid'), [{ transform: 'none' }, { transform: 'translate(30%,-180%) rotate(35deg)', opacity: 0 }], 800);
        an(op.querySelector('.gbow'), [{ transform: 'none' }, { transform: 'translate(-40%,-260%) rotate(-40deg)', opacity: 0 }], 800);
        ctx.burst && ctx.burst(.5, .5, 40);
        await wait(350); await Promise.all([an(op.querySelector('.gbox'), [{ transform: 'none' }, { transform: 'scale(.2) translateY(60%)', opacity: 0 }], 700), fadeOut(op, 900)]);
      }
    },
    heart: {
      name: 'Heart iris reveal',
      html: ctx => `<svg class="op-svg" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice"><defs><mask id="hm${ctx.uid}"><rect width="360" height="640" fill="#fff"/><g class="hh" style="transform-origin:180px 320px;transform:scale(.3)"><path d="M180 290 C150 240 80 260 100 320 C110 350 160 380 180 410 C200 380 250 350 260 320 C280 260 210 240 180 290Z" fill="#000"/></g></mask></defs><rect width="360" height="640" fill="var(--t-acc)" mask="url(#hm${ctx.uid})"/></svg><div class="op-title low light">${mono(ctx)}</div>${tapUI(ctx)}`,
      run: async (op) => {
        const h = op.querySelector('.hh');
        an(op.querySelector('.op-title'), [{ opacity: 1 }, { opacity: 0 }], 400);
        await an(h, [{ transform: 'scale(.3)' }, { transform: 'scale(.4)' }, { transform: 'scale(.32)' }, { transform: 'scale(.44)' }], 700);
        await an(h, [{ transform: 'scale(.44)' }, { transform: 'scale(9)' }], { duration: 1300, easing: 'cubic-bezier(.7,0,.3,1)' });
        op.style.opacity = 0;
      }
    },
    develop: {
      name: 'Polaroid developing',
      html: ctx => `<div class="pola"><div class="pola-hole"><div class="pola-chem"></div></div><b>${esc(ctx.n1)} &amp; ${esc(ctx.n2)}</b></div>${tapUI(ctx)}`,
      run: async (op) => {
        const p = op.querySelector('.pola');
        await an(p, [{ transform: 'rotate(-3deg)' }, { transform: 'rotate(4deg)' }, { transform: 'rotate(-4deg)' }, { transform: 'rotate(2deg)' }, { transform: 'rotate(-2deg)' }], 700);
        await an(op.querySelector('.pola-chem'), [{ opacity: 1, filter: 'sepia(1)' }, { opacity: 0 }], { duration: 2000, easing: 'ease-in' });
        await an(p, [{ transform: 'rotate(-2deg) scale(1)', opacity: 1 }, { transform: 'rotate(0) scale(5)', opacity: 0 }], { duration: 1100, easing: 'cubic-bezier(.7,0,.3,1)' });
        op.style.opacity = 0;
      }
    },
    moonrise: {
      name: 'Moonrise',
      html: ctx => `<div class="night">${Array.from({ length: 50 }, (_, i) => `<i style="left:${rnd(0, 100)}%;top:${rnd(0, 70)}%;animation-delay:${rnd(0, 2)}s"></i>`).join('')}</div><div class="moonball"></div><div class="op-title light">${mono(ctx)}</div>${tapUI(ctx)}`,
      run: async (op) => {
        an(op.querySelector('.op-title'), [{ opacity: 1 }, { opacity: 0 }], 500);
        await an(op.querySelector('.moonball'), [{ transform: 'translate(-50%,60cqh)' }, { transform: 'translate(-50%,0)' }], { duration: 1800, easing: 'cubic-bezier(.2,.7,.3,1)' });
        await an(op.querySelector('.night'), [{ opacity: 1 }, { opacity: 0 }], 1200);
        await an(op.querySelector('.moonball'), [{ opacity: 1, transform: 'translate(-50%,0) scale(1)' }, { opacity: 0, transform: 'translate(-50%,0) scale(2)' }], 600);
        op.style.opacity = 0;
      }
    },
    kolam: {
      name: 'Alpana / kolam drawing itself',
      html: ctx => `${H.sv('0 0 360 640', `<rect width="360" height="640" fill="var(--t-bg)"/><g transform="translate(180 320)">${[0, 1, 2, 3].map(r => Array.from({ length: 8 + r * 4 }, (_, i) => { const a = i / (8 + r * 4) * 360, R = 40 + r * 38; return `<path pathLength="1" class="dr" d="M0 ${-R + 22} Q14 ${-R} 0 ${-R - 22} Q-14 ${-R} 0 ${-R + 22}Z" transform="rotate(${a})" fill="none" stroke="#fff" stroke-width="2.4"/>`; }).join('')).join('')}<circle pathLength="1" class="dr" r="22" fill="none" stroke="#fff" stroke-width="3"/>${Array.from({ length: 24 }, (_, i) => `<circle class="dot" cx="${(Math.cos(i * .2618) * 178).toFixed(1)}" cy="${(Math.sin(i * .2618) * 178).toFixed(1)}" r="3" fill="#fff"/>`).join('')}</g>`, 'op-svg')}${tapUI(ctx)}`,
      run: async (op) => {
        await Promise.all([...op.querySelectorAll('.dr')].map((p, i) => an(p, [{ strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDasharray: 1, strokeDashoffset: 0 }], { duration: 900, delay: i * 18 })));
        await an(op.querySelector('.op-svg'), [{ transform: 'scale(1) rotate(0)', opacity: 1 }, { transform: 'scale(5) rotate(40deg)', opacity: 0 }], { duration: 1300, easing: 'cubic-bezier(.7,0,.3,1)' });
      }
    },
    henna: {
      name: 'Henna pattern drawing',
      html: ctx => `${H.sv('0 0 360 640', `<rect width="360" height="640" fill="var(--t-bg)"/><g stroke="var(--t-acc2)" fill="none" stroke-width="2.4">${[0, 1, 2, 3, 4].map(i => `<path pathLength="1" class="dr" d="M${-20 + i * 10} ${640 - i * 30} C${60 + i * 20} ${520 - i * 40} ${20 + i * 30} ${380 - i * 20} ${120 + i * 20} ${300 - i * 30} S${300 - i * 30} ${200} ${380} ${80 + i * 40}"/>`).join('')}</g>${Array.from({ length: 10 }, (_, i) => H.paisley(60 + (i % 5) * 60, 180 + Math.floor(i / 5) * 280, 1.2, 'var(--t-acc2)', i * 36).replace('<g ', '<g class="pz" ')).join('')}<g transform="translate(180 330)" class="pz">${H.mandala(70, 'var(--t-acc2)', 12, 1.8)}</g>`, 'op-svg')}${tapUI(ctx)}`,
      run: async (op) => {
        op.querySelectorAll('.pz').forEach((p, i) => an(p, [{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 300 + i * 120 }));
        await Promise.all([...op.querySelectorAll('.dr')].map((p, i) => an(p, [{ strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDasharray: 1, strokeDashoffset: 0 }], { duration: 1800, delay: i * 120 })));
        await an(op.querySelector('.op-svg'), [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(3)', opacity: 0 }], { duration: 1100, easing: 'cubic-bezier(.7,0,.3,1)' });
      }
    },
    arabesque: {
      name: 'Arabesque doors',
      html: ctx => `<div class="door l arab"></div><div class="door r arab"></div>${H.sv('0 0 360 640', `<g transform="translate(180 320)" fill="none" stroke="var(--t-acc)" stroke-width="2">${[0, 1, 2].map(r => `<g class="dr8"><rect pathLength="1" x="${-60 - r * 30}" y="${-60 - r * 30}" width="${120 + r * 60}" height="${120 + r * 60}"/><rect pathLength="1" x="${-60 - r * 30}" y="${-60 - r * 30}" width="${120 + r * 60}" height="${120 + r * 60}" transform="rotate(45)"/></g>`).join('')}</g>`, 'op-svg')}<div class="op-title gold">${mono(ctx)}</div>${tapUI(ctx)}`,
      run: async (op) => {
        an(op.querySelector('.op-title'), [{ opacity: 1 }, { opacity: 0 }], 500);
        await Promise.all([...op.querySelectorAll('.dr8 rect')].map((p, i) => an(p, [{ strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDasharray: 1, strokeDashoffset: 0 }], { duration: 1000, delay: i * 120 })));
        an(op.querySelector('.op-svg'), [{ transform: 'rotate(0) scale(1)', opacity: 1 }, { transform: 'rotate(45deg) scale(2)', opacity: 0 }], 1200);
        await Promise.all([an(op.querySelector('.door.l'), [{ transform: 'rotateY(0)' }, { transform: 'rotateY(-105deg)' }], 1700), an(op.querySelector('.door.r'), [{ transform: 'rotateY(0)' }, { transform: 'rotateY(105deg)' }], 1700)]);
        await fadeOut(op, 400);
      }
    },
    cloth: {
      name: 'Silk cloth dropping (tera)',
      html: ctx => `<div class="tera"><div class="tera-in"><span>శ్రీ</span><b>${mono(ctx)}</b></div></div>${tapUI(ctx)}`,
      run: async (op) => {
        const t = op.querySelector('.tera');
        await an(t, [{ transform: 'translateY(0) rotate(0)' }, { transform: 'translateY(-4%) rotate(-1deg)' }], 500);
        await an(t, [{ transform: 'translateY(-4%) rotate(-1deg)' }, { transform: 'translateY(30%) rotate(2deg)', offset: .4 }, { transform: 'translateY(115%) rotate(-3deg)' }], { duration: 1300, easing: 'cubic-bezier(.5,0,.8,.6)' });
        op.style.opacity = 0;
      }
    },
    silk: {
      name: 'Silk sweep',
      html: ctx => `<div class="silk"><i></i></div><div class="op-title gold">${mono(ctx)}</div>${tapUI(ctx)}`,
      run: async (op) => {
        an(op.querySelector('.op-title'), [{ opacity: 1 }, { opacity: 0 }], 600);
        await an(op.querySelector('.silk i'), [{ transform: 'translateX(-120%) skewX(-20deg)' }, { transform: 'translateX(220%) skewX(-20deg)' }], 1100);
        await an(op.querySelector('.silk'), [{ transform: 'translate(0,0) skewX(0)' }, { transform: 'translate(120%,-20%) skewX(-18deg)' }], { duration: 1300, easing: 'cubic-bezier(.7,0,.3,1)' });
        op.style.opacity = 0;
      }
    },
    dhol: {
      name: 'Dhol beats',
      html: ctx => `<div class="hole"></div><div class="beatring"></div>${H.sv('0 0 200 120', `<g transform="translate(100 60)"><rect x="-56" y="-30" width="112" height="60" rx="30" fill="#8b4513"/><ellipse cx="-56" rx="11" ry="30" fill="#f3e0c0"/><ellipse cx="56" rx="11" ry="30" fill="#f3e0c0"/>${Array.from({ length: 7 }, (_, i) => `<line x1="${-44 + i * 15}" y1="-30" x2="${-36 + i * 15}" y2="30" stroke="#f5c542" stroke-width="2"/>`).join('')}</g>`, 'dholart', 'xMidYMid meet')}<div class="op-title low">${mono(ctx)}</div>${tapUI(ctx)}`,
      run: async (op, ctx) => {
        const d = op.querySelector('.dholart'), r = op.querySelector('.beatring');
        for (let i = 0; i < 3; i++) { an(r, [{ transform: 'translate(-50%,-50%) scale(.4)', opacity: 1 }, { transform: 'translate(-50%,-50%) scale(2.4)', opacity: 0 }], 520); await an(d, [{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }], { duration: 300, easing: 'ease-out' }); await wait(160); }
        ctx.burst && ctx.burst(.5, .5, 36);
        an(d, [{ opacity: 1 }, { opacity: 0, transform: 'scale(2)' }], 500); an(op.querySelector('.op-title'), [{ opacity: 1 }, { opacity: 0 }], 400);
        await holeOut(op, '.hole', 16, 1000); op.style.opacity = 0;
      }
    },
    kaleido: {
      name: 'Mirror-work kaleidoscope',
      html: ctx => { let s = ''; for (let r = 0; r < 12; r++) for (let c = 0; c < 7; c++) s += `<i style="left:${c * 16 - 8 + (r % 2) * 8}%;top:${r * 9 - 4}%;--d:${Math.hypot(c - 3, (r - 5.5) * .6).toFixed(2)};background:${['var(--t-acc)', 'var(--t-acc2)', '#06d6a0', '#3a86ff'][(r + c) % 4]}"></i>`; return `<div class="kal">${s}</div><div class="op-title light">${mono(ctx)}</div>${tapUI(ctx)}`; },
      run: async (op) => {
        an(op.querySelector('.op-title'), [{ opacity: 1 }, { opacity: 0, transform: 'scale(.6) rotate(-20deg)' }], 500);
        await an(op.querySelector('.kal'), [{ transform: 'rotate(0) scale(1)' }, { transform: 'rotate(30deg) scale(1.1)' }], 700);
        await Promise.all([...op.querySelectorAll('.kal i')].map(t => an(t, [{ transform: 'rotate(45deg) scale(1)', opacity: 1 }, { transform: 'rotate(225deg) scale(0)', opacity: 0 }], { duration: 700, delay: +t.style.getPropertyValue('--d') * 110 })));
        op.style.opacity = 0;
      }
    },
    doves: {
      name: 'Doves flying away in light',
      html: ctx => `<div class="hole bright"></div>${H.sv('0 0 360 640', Array.from({ length: 6 }, (_, i) => `<g class="dv" data-i="${i}">${H.dove(150 + (i % 3) * 20 - 20, 300 + Math.floor(i / 3) * 30, 1.6)}</g>`).join(''), 'op-svg')}<div class="op-title">${mono(ctx)}</div>${tapUI(ctx)}`,
      run: async (op) => {
        an(op.querySelector('.op-title'), [{ opacity: 1 }, { opacity: 0 }], 500);
        [...op.querySelectorAll('.dv')].forEach((d, i) => an(d, [{ transform: 'translate(0,0) scale(1)' }, { transform: `translate(${(i % 2 ? 1 : -1) * rnd(120, 260)}px,${-rnd(300, 500)}px) scale(.5)`, opacity: 0 }], { duration: 2000, delay: i * 90, easing: 'cubic-bezier(.3,0,.5,1)' }));
        await wait(500); await holeOut(op, '.hole', 14, 1600); op.style.opacity = 0;
      }
    },
    flare: {
      name: 'Golden sun flare',
      html: ctx => `<div class="expo"></div><div class="streak"></div><div class="fring r1"></div><div class="fring r2"></div><div class="op-title">${mono(ctx)}</div>${tapUI(ctx)}`,
      run: async (op) => {
        an(op.querySelector('.op-title'), [{ opacity: 1 }, { opacity: 0 }], 600);
        an(op.querySelector('.streak'), [{ transform: 'translateX(-60%) scaleX(.4)', opacity: 0 }, { transform: 'translateX(0) scaleX(1.4)', opacity: 1, offset: .5 }, { transform: 'translateX(60%) scaleX(.6)', opacity: 0 }], 2200);
        op.querySelectorAll('.fring').forEach((r, i) => an(r, [{ transform: `translate(${-60 + i * 30}cqw,0)` }, { transform: `translate(${60 - i * 30}cqw,10cqh)`, opacity: 0 }], 2200));
        await an(op.querySelector('.expo'), [{ opacity: 1 }, { opacity: 0 }], { duration: 2400, easing: 'cubic-bezier(.3,0,.2,1)' });
        op.style.opacity = 0;
      }
    },
    slam: {
      name: 'Blockbuster title slam',
      html: ctx => `<div class="slam"><small>${esc(ctx.studio)}</small><b>${esc(ctx.n1)} &amp; ${esc(ctx.n2)}</b><em>${esc(ctx.date)}</em></div><div class="lightsweep"></div>${tapUI(ctx)}`,
      run: async (op) => {
        an(op.querySelector('.lightsweep'), [{ transform: 'translateX(-120%) skewX(-20deg)' }, { transform: 'translateX(220%) skewX(-20deg)' }], 1400);
        await an(op.querySelector('.slam small'), [{ opacity: 0, letterSpacing: '0em' }, { opacity: 1, letterSpacing: '.5em' }], 1100);
        await an(op.querySelector('.slam b'), [{ opacity: 0, transform: 'scale(3)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 260, easing: 'cubic-bezier(.2,0,.1,1)' });
        an(op.querySelector('.slam'), [{ transform: 'translate(0,0)' }, { transform: 'translate(-4px,3px)' }, { transform: 'translate(3px,-2px)' }, { transform: 'translate(0,0)' }], 220);
        await an(op.querySelector('.slam em'), [{ opacity: 0 }, { opacity: 1 }], 500);
        await wait(700); op.classList.add('flash'); await wait(120); await fadeOut(op, 400);
      }
    },
    bloom: {
      name: 'Flowers blooming and blowing away',
      html: ctx => window.LUXE ? `<svg class="art lx" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect class="bg lfb" width="360" height="640"/>${Array.from({ length: 16 }, (_, i) => { const a = i / 16 * 6.283 - 1.57, x = 180 + Math.cos(a) * 118, y = 300 + Math.sin(a) * 118; return `<g class="bl" style="transform-origin:${x.toFixed(1)}px ${y.toFixed(1)}px">${i % 2 ? window.LUXE.peony(x, y, 17, i) : window.LUXE.bloom(x, y, 11, i)}</g>`; }).join('')}<g class="bl"><circle class="lg" cx="180" cy="300" r="96"/><circle class="lg lt" cx="180" cy="300" r="140"/></g></svg><div class="op-title">${mono(ctx)}</div>${tapUI(ctx)}` : `${H.sv('0 0 360 640', `<rect class="bg" width="360" height="640" fill="var(--t-bg)"/>${Array.from({ length: 34 }, (_, i) => { const x = (i % 6) * 66 + (Math.floor(i / 6) % 2) * 33, y = Math.floor(i / 6) * 112 + 30; return `<g class="bl" style="transform-origin:${x}px ${y}px">${H.flower(x, y, 26 + (i % 3) * 8, ['var(--t-acc)', 'var(--t-acc2)', '#fff', '#ffd6e0'][i % 4], '#ffd166', i % 2 ? 5 : 6)}</g>`; }).join('')}`, 'op-svg')}<div class="op-title">${mono(ctx)}</div>${tapUI(ctx)}`,
      run: async (op) => {
        an(op.querySelector('.op-title'), [{ opacity: 1 }, { opacity: 0 }], 500);
        const bl = [...op.querySelectorAll('.bl')];
        an(op.querySelector('.bg'), [{ opacity: 1 }, { opacity: 0 }], { duration: 900, delay: 500 });
        await Promise.all(bl.map((b, i) => an(b, [{ transform: 'translate(0,0) rotate(0) scale(1)', opacity: 1 }, { transform: `translate(${rnd(200, 420)}px,${rnd(-160, 60)}px) rotate(${rnd(90, 300)}deg) scale(.4)`, opacity: 0 }], { duration: 1500, delay: (i % 6) * 60 + Math.floor(i / 6) * 40, easing: 'cubic-bezier(.5,0,.6,1)' })));
        op.style.opacity = 0;
      }
    },
    balloons: {
      name: 'Balloons floating up',
      html: ctx => `${H.sv('0 0 360 640', `<rect class="bg" width="360" height="640" fill="var(--t-bg)"/>${Array.from({ length: 22 }, (_, i) => `<g class="bal">${H.balloon((i % 5) * 80 + (Math.floor(i / 5) % 2) * 40, Math.floor(i / 5) * 140 + 70, ['var(--t-acc)', 'var(--t-acc2)', '#ffd166', '#a0c4ff', '#cdb4db'][i % 5], 2.1)}</g>`).join('')}`, 'op-svg')}<div class="op-title">${mono(ctx)}</div>${tapUI(ctx)}`,
      run: async (op) => {
        an(op.querySelector('.op-title'), [{ opacity: 1 }, { opacity: 0 }], 500);
        an(op.querySelector('.bg'), [{ opacity: 1 }, { opacity: 0 }], { duration: 1000, delay: 300 });
        await Promise.all([...op.querySelectorAll('.bal')].map(b => an(b, [{ transform: 'translateY(0)' }, { transform: `translate(${rnd(-40, 40)}px,-${rnd(700, 900)}px)` }], { duration: rnd(1400, 2200), easing: 'cubic-bezier(.5,0,.8,.7)' })));
        op.style.opacity = 0;
      }
    },
    drip: {
      name: 'Melting ice-cream drip',
      html: ctx => `<div class="drip"><svg viewBox="0 0 360 80" preserveAspectRatio="none"><path d="M0 0 H360 V20 ${Array.from({ length: 9 }, (_, i) => `Q${i * 40 + 30} 20 ${i * 40 + 30} ${40 + (i % 3) * 16} Q${i * 40 + 20} ${60 + (i % 3) * 16} ${i * 40 + 10} ${40 + (i % 3) * 16} Q${i * 40 + 10} 20 ${i * 40} 20`).reverse().join(' ')} Z" fill="var(--t-acc)"/></svg></div><div class="op-title light">${mono(ctx)}</div>${tapUI(ctx)}`,
      run: async (op) => {
        an(op.querySelector('.op-title'), [{ opacity: 1 }, { opacity: 0 }], 400);
        await an(op.querySelector('.drip'), [{ transform: 'translateY(0)' }, { transform: 'translateY(-3%)' }, { transform: 'translateY(115%)' }], { duration: 1600, easing: 'cubic-bezier(.6,0,.8,.5)' });
        op.style.opacity = 0;
      }
    },
    zoom: {
      name: 'Cinematic camera zoom',
      html: ctx => `<div class="hole dark"></div><div class="op-title light">${mono(ctx)}</div>${tapUI(ctx)}`,
      run: async (op) => { an(op.querySelector('.op-title'), [{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(4)' }], 900); await holeOut(op, '.hole', 18, 1600); op.style.opacity = 0; }
    }
  };

  /* ================= TRANSITIONS ================= */
  const TR = {
    fade: { name: 'Cinematic fade', i: [{ opacity: 0 }, { opacity: 1 }], o: [{ opacity: 1 }, { opacity: 0 }], d: 1000 },
    zoom: { name: 'Zoom through', i: [{ opacity: 0, transform: 'scale(.82)' }, { opacity: 1, transform: 'scale(1)' }], o: [{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(1.45)' }], d: 1000 },
    pan: { name: 'Camera pan', i: [{ opacity: 0, transform: 'translateX(45%)' }, { opacity: 1, transform: 'none' }], o: [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(-45%)' }], d: 1100 },
    flip: { name: '3D card flip', i: [{ opacity: 0, transform: 'perspective(900px) rotateY(80deg)' }, { opacity: 1, transform: 'perspective(900px) rotateY(0)' }], o: [{ opacity: 1, transform: 'perspective(900px) rotateY(0)' }, { opacity: 0, transform: 'perspective(900px) rotateY(-80deg)' }], d: 1000 },
    iris: { name: 'Iris circle', i: [{ clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(80% at 50% 50%)' }], o: [{ opacity: 1 }, { opacity: 0 }], d: 1100 },
    arch: { name: 'Temple arch', i: [{ clipPath: 'inset(35% 30% 0% 30% round 50% 50% 0 0)', opacity: .3 }, { clipPath: 'inset(0% 0% 0% 0% round 0 0 0 0)', opacity: 1 }], o: [{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(1.1)' }], d: 1200 },
    curtain: { name: 'Curtain', i: [{ clipPath: 'inset(0 50% 0 50%)' }, { clipPath: 'inset(0 0% 0 0%)' }], o: [{ opacity: 1 }, { opacity: 0 }], d: 1100 },
    blur: { name: 'Soft blur dissolve', i: [{ opacity: 0, filter: 'blur(14px)', transform: 'scale(1.06)' }, { opacity: 1, filter: 'blur(0)', transform: 'scale(1)' }], o: [{ opacity: 1, filter: 'blur(0)' }, { opacity: 0, filter: 'blur(14px)' }], d: 1200 },
    rise: { name: 'Rise up', i: [{ opacity: 0, transform: 'perspective(900px) translateY(30%) rotateX(22deg)' }, { opacity: 1, transform: 'perspective(900px) translateY(0) rotateX(0)' }], o: [{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(-22%)' }], d: 1000 },
    leak: { name: 'Light leak', i: [{ opacity: 0 }, { opacity: 1 }], o: [{ opacity: 1 }, { opacity: 0 }], d: 1200, fx: 'leak' },
    page: { name: 'Storybook page turn', i: [{ transform: 'perspective(1200px) rotateY(-95deg)', transformOrigin: '0 50%', opacity: .4 }, { transform: 'perspective(1200px) rotateY(0)', transformOrigin: '0 50%', opacity: 1 }], o: [{ opacity: 1 }, { opacity: 0 }], d: 1100 },
    diamond: { name: 'Diamond', i: [{ clipPath: 'polygon(50% 50%,50% 50%,50% 50%,50% 50%)' }, { clipPath: 'polygon(50% -60%,160% 50%,50% 160%,-60% 50%)' }], o: [{ opacity: 1, transform: 'rotate(0)' }, { opacity: 0, transform: 'rotate(8deg) scale(1.1)' }], d: 1100 },
    drip: { name: 'Drip', i: [{ clipPath: 'inset(0 0 100% 0 round 0 0 45% 45%)' }, { clipPath: 'inset(0 0 -30% 0 round 0 0 45% 45%)' }], o: [{ opacity: 1 }, { opacity: 0 }], d: 1100 },
    silk: { name: 'Silk diagonal', i: [{ clipPath: 'polygon(0 0,0 0,0 0)' }, { clipPath: 'polygon(0 0,220% 0,0 220%)' }], o: [{ opacity: 1 }, { opacity: 0 }], d: 1200, fx: 'sheen' },
    beat: { name: 'Beat pulse', i: [{ opacity: 0, transform: 'scale(1.3)' }, { opacity: 1, transform: 'scale(.96)', offset: .6 }, { opacity: 1, transform: 'scale(1)' }], o: [{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(.7)' }], d: 800, fx: 'flash' },
    slam: { name: 'Trailer slam', i: [{ opacity: 0, transform: 'scale(2.2)' }, { opacity: 1, transform: 'scale(1)' }], o: [{ opacity: 1 }, { opacity: 0 }], d: 420, fx: 'flash' },
    cut: { name: 'Hard cut', i: [{ opacity: 0 }, { opacity: 0, offset: .4 }, { opacity: 1 }], o: [{ opacity: 1 }, { opacity: 0, offset: .2 }, { opacity: 0 }], d: 260, fx: 'black' },
    light: { name: 'Divine light', i: [{ opacity: 0, filter: 'brightness(2.4)' }, { opacity: 1, filter: 'brightness(1)' }], o: [{ opacity: 1 }, { opacity: 0 }], d: 1300, fx: 'white' },
    vine: { name: 'Growing vine', i: [{ clipPath: 'circle(0% at 0% 100%)' }, { clipPath: 'circle(150% at 0% 100%)' }], o: [{ opacity: 1 }, { opacity: 0 }], d: 1300 },
    toss: { name: 'Card toss', i: [{ opacity: 0, transform: 'translate(70%,25%) rotate(24deg)' }, { opacity: 1, transform: 'none' }], o: [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translate(-60%,-8%) rotate(-14deg)' }], d: 1000 },
    spin: { name: 'Mandala spin', i: [{ opacity: 0, transform: 'rotate(-60deg) scale(.6)' }, { opacity: 1, transform: 'none' }], o: [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'rotate(50deg) scale(1.3)' }], d: 1100 },
    drop: { name: 'Drop and bounce', i: [{ opacity: 0, transform: 'translateY(-60%)' }, { opacity: 1, transform: 'translateY(4%)', offset: .7 }, { opacity: 1, transform: 'none' }], o: [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(25%)' }], d: 1000 },
    royal: { name: 'Royal frame unfold', i: [{ clipPath: 'inset(50% 0 50% 0)' }, { clipPath: 'inset(0% 0 0% 0)' }], o: [{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(.92)' }], d: 1200, fx: 'gold' }
  };
  const lite = (kf) => kf.map(k => { const c = Object.assign({}, k); delete c.filter; return c; });
  function transition(film, outEl, inEl, id, speed = 1) {
    const t = TR[id] || TR.fade, d = t.d / Math.max(.6, speed), sm = reduced();
    if (sm) { outEl && an(outEl, [{ opacity: 1 }, { opacity: 0 }], 300); return inEl ? an(inEl, [{ opacity: 0 }, { opacity: 1 }], 300) : Promise.resolve(); }
    const fix = tier === 'lite' ? lite : x => x;
    if (t.fx) flashFX(film, t.fx, d);
    outEl && an(outEl, fix(t.o), { duration: d * .85, easing: 'cubic-bezier(.5,0,.75,0)' }).then(() => { outEl.getAnimations().forEach(a => a.cancel()); });
    return inEl ? an(inEl, fix(t.i), { duration: d, delay: id === 'flip' ? d * .3 : d * .12, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'both' }) : Promise.resolve();
  }
  function flashFX(film, k, d) {
    const f = document.createElement('div'); f.className = 'tfx ' + k; film.appendChild(f);
    const kf = k === 'leak' ? [{ opacity: 0, transform: 'translateX(-60%)' }, { opacity: .9, offset: .4 }, { opacity: 0, transform: 'translateX(60%)' }] : k === 'sheen' ? [{ transform: 'translateX(-100%) skewX(-20deg)' }, { transform: 'translateX(200%) skewX(-20deg)' }] : [{ opacity: 0 }, { opacity: k === 'black' ? 1 : .85, offset: .3 }, { opacity: 0 }];
    an(f, kf, { duration: d * 1.1, easing: 'ease-in-out' }).then(() => f.remove());
  }

  /* ================= CAMERA ================= */
  const CAM = {
    push: a => [{ transform: 'scale(1.02)' }, { transform: `scale(${1.02 + .08 * a})` }],
    pull: a => [{ transform: `scale(${1.02 + .1 * a})` }, { transform: 'scale(1.02)' }],
    panL: a => [{ transform: `translateX(${3 * a}%) scale(${1.04 + .06 * a})` }, { transform: `translateX(${-3 * a}%) scale(${1.04 + .06 * a})` }],
    panR: a => [{ transform: `translateX(${-3 * a}%) scale(${1.04 + .06 * a})` }, { transform: `translateX(${3 * a}%) scale(${1.04 + .06 * a})` }],
    tiltUp: a => [{ transform: `translateY(${-4 * a}%) scale(${1.05 + .07 * a})` }, { transform: `translateY(${4 * a}%) scale(${1.05 + .07 * a})` }],
    tiltDown: a => [{ transform: `translateY(${4 * a}%) scale(${1.05 + .07 * a})` }, { transform: `translateY(${-4 * a}%) scale(${1.05 + .07 * a})` }],
    orbit: a => [{ transform: `perspective(900px) rotateY(${-5 * a}deg) scale(${1.06 + .04 * a})` }, { transform: `perspective(900px) rotateY(${5 * a}deg) scale(${1.06 + .04 * a})` }],
    float: a => [{ transform: 'translate(0,0) scale(1.03)' }, { transform: `translate(${-1.6 * a}%,${-2 * a}%) scale(${1.03 + .05 * a})`, offset: .5 }, { transform: 'translate(0,0) scale(1.03)' }],
    still: () => [{ transform: 'none' }, { transform: 'none' }]
  };
  function camera(layers, id, dur, amp) {
    if (reduced() || amp <= 0) return;
    const f = CAM[id] || CAM.push;
    layers.forEach(([el, k]) => { if (!el) return; el.getAnimations().forEach(a => a.cancel()); try { el.animate(f(amp * k), { duration: dur + 1500, easing: 'cubic-bezier(.45,0,.55,1)', fill: 'both' }); } catch (e) { } });
  }

  /* ================= PARALLAX ================= */
  // Moving the layers from script makes the browser re-plan the whole page for every picture, so script only runs while
  // the mouse or the phone is really moving. The gentle drift in between is handed to the graphics chip (el.animate)
  const DRIFT = 22000, driftAt = f => [Math.sin(f * 2 * Math.PI) * .5, Math.cos(f * 2 * Math.PI) * .4];
  class Depth {
    constructor(film, items, amp) {
      this.film = film; this.items = items.filter(([el]) => el); this.amp = amp; this.tx = 0; this.ty = 0; this.x = 0; this.y = 0; this.last = -1e4; this.on = true; this.drift = null;
      if (reduced() || amp <= 0) return;
      this.mv = e => { const r = film.getBoundingClientRect(); this.aim(((e.clientX - r.left) / r.width - .5) * 2, ((e.clientY - r.top) / r.height - .5) * 2); };
      film.addEventListener('pointermove', this.mv, { passive: true });
      // a hand is never perfectly still: small tilts are left to the drift
      this.or = e => { if (e.gamma == null || document.documentElement.classList.contains('lite')) return; const x = Math.max(-1, Math.min(1, e.gamma / 25)), y = Math.max(-1, Math.min(1, (e.beta - 45) / 25)); if (this.ox != null && Math.hypot(x - this.ox, y - this.oy) < .12) return; const first = this.ox == null; this.ox = x; this.oy = y; if (!first) this.aim(x, y); };
      try { addEventListener('deviceorientation', this.or); } catch (e) { }
      this.wake();
    }
    css(x, y, d, rot) { return `translate3d(${(-x * d * this.amp).toFixed(2)}px,${(-y * d * this.amp).toFixed(2)}px,0)${rot ? ` rotateY(${(x * rot).toFixed(2)}deg) rotateX(${(-y * rot).toFixed(2)}deg)` : ''}`; }
    aim(x, y) { this.tx = x; this.ty = y; this.last = performance.now(); this.wake(); }
    now() { return this.drift ? driftAt(((this.drift[0].currentTime || 0) % DRIFT) / DRIFT) : [this.x, this.y]; }
    wake() {
      if (this.raf || !this.on || this.film.classList.contains('paused')) return;
      if (this.drift) { [this.x, this.y] = this.now(); this.put(); this.drift.forEach(a => a.cancel()); this.drift = null; }
      const loop = t => {
        this.raf = 0; if (!this.on || !this.film.isConnected) return;
        if (!this.film.classList.contains('paused') && !document.hidden) { // paused or off screen: no work
          const idle = t - this.last > 2500; if (idle) [this.tx, this.ty] = driftAt(0);
          this.x += (this.tx - this.x) * .06; this.y += (this.ty - this.y) * .06; this.put();
          if (idle && Math.hypot(this.tx - this.x, this.ty - this.y) < .01) { this.float(); return; }
        }
        this.raf = requestAnimationFrame(loop);
      };
      this.raf = requestAnimationFrame(loop);
    }
    put() { for (const [el, d, rot] of this.items) el.style.transform = this.css(this.x, this.y, d, rot); }
    float() { this.drift = this.items.map(([el, d, rot]) => el.animate(Array.from({ length: 25 }, (_, k) => ({ transform: this.css(...driftAt(k / 24), d, rot) })), { duration: DRIFT, iterations: Infinity })); if (!this.drift.length) this.drift = null; }
    get px() { return this.now()[0]; } get py() { return this.now()[1]; }
    stop() { this.on = false; cancelAnimationFrame(this.raf); this.drift && this.drift.forEach(a => a.cancel()); this.drift = null; this.mv && this.film.removeEventListener('pointermove', this.mv); this.or && removeEventListener('deviceorientation', this.or); }
  }

  /* ================= PARTICLES (single canvas, sprite based) ================= */
  const SPR = {};
  function sprite(key, size, draw) { const k = key + size; if (SPR[k]) return SPR[k]; const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d'); g.translate(size / 2, size / 2); draw(g, size / 2); SPR[k] = c; return c; }
  const petalP = new Path2D('M0 -14 C10 -10 10 6 0 14 C-10 6 -10 -10 0 -14Z');
  const heartP = new Path2D('M0 5 C-9 -4 -18 4 -9 12 L0 19 L9 12 C18 4 9 -4 0 5Z');
  const leafP = new Path2D('M0 -14 Q10 0 0 14 Q-10 0 0 -14Z');
  const glow = (g, r, c, a = 1) => { const gr = g.createRadialGradient(0, 0, 0, 0, 0, r); gr.addColorStop(0, c); gr.addColorStop(.35, c); gr.addColorStop(1, 'transparent'); g.globalAlpha = a; g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.globalAlpha = 1; };
  const DRAW = {
    blossom: (c) => (g) => { g.fillStyle = c; for (let i = 0; i < 5; i++) { g.rotate(1.2566); g.beginPath(); g.ellipse(0, -7, 4.6, 7.2, 0, 0, 7); g.fill(); } g.fillStyle = '#ffffff55'; for (let i = 0; i < 5; i++) { g.rotate(1.2566); g.beginPath(); g.ellipse(0, -5, 1.6, 4, 0, 0, 7); g.fill(); } g.fillStyle = '#e8c36a'; g.beginPath(); g.arc(0, 0, 2.6, 0, 7); g.fill(); },
    rosepetal: (c) => (g) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, -12); g.bezierCurveTo(11, -10, 12, 6, 0, 12); g.bezierCurveTo(-12, 6, -11, -10, 0, -12); g.fill(); g.fillStyle = '#ffffff30'; g.beginPath(); g.ellipse(-2, -3, 3, 6, .3, 0, 7); g.fill(); },
    goldleaf: (c) => (g) => { const gr = g.createLinearGradient(-8, -8, 8, 8); gr.addColorStop(0, '#f7e3a3'); gr.addColorStop(.5, c || '#c9a24a'); gr.addColorStop(1, '#8a6a26'); g.fillStyle = gr; g.beginPath(); g.moveTo(0, -13); g.quadraticCurveTo(9, 0, 0, 13); g.quadraticCurveTo(-9, 0, 0, -13); g.fill(); g.strokeStyle = '#fff6'; g.lineWidth = .8; g.beginPath(); g.moveTo(0, -11); g.lineTo(0, 11); g.stroke(); },
    gilt: () => (g) => { const gr = g.createRadialGradient(0, 0, 0, 0, 0, 10); gr.addColorStop(0, '#fff8de'); gr.addColorStop(.35, '#f1d58a'); gr.addColorStop(1, '#f1d58a00'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 10, 0, 7); g.fill(); },
    petals: (c) => (g) => { g.fillStyle = c; g.scale(1.3, 1.3); g.fill(petalP); g.fillStyle = '#fff3'; g.scale(.5, .5); g.fill(petalP); },
    jasmine: () => (g) => { g.fillStyle = '#fffdf4'; for (let i = 0; i < 5; i++) { g.rotate(1.2566); g.beginPath(); g.ellipse(0, -9, 5, 9, 0, 0, 7); g.fill(); } g.fillStyle = '#ffe08a'; g.beginPath(); g.arc(0, 0, 3.5, 0, 7); g.fill(); },
    marigold: () => (g) => { for (let r = 3; r > 0; r--) { g.fillStyle = ['#ffd23f', '#ffb627', '#ff8c1a', '#e85d04'][r]; g.beginPath(); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283, rr = r * 6 + (i % 2) * 3; g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } g.fill(); } },
    hearts: (c) => (g) => { g.fillStyle = c; g.translate(0, -10); g.scale(1.4, 1.4); g.fill(heartP); },
    leaves: (c) => (g) => { g.fillStyle = c; g.scale(1.2, 1.2); g.fill(leafP); g.strokeStyle = '#0003'; g.beginPath(); g.moveTo(0, -12); g.lineTo(0, 12); g.stroke(); },
    feathers: () => (g) => { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(0, 0, 5, 16, .3, 0, 7); g.fill(); g.strokeStyle = '#cfd8e3'; g.beginPath(); g.moveTo(-3, 14); g.lineTo(3, -14); g.stroke(); },
    confetti: (c) => (g) => { g.fillStyle = c; g.fillRect(-5, -9, 10, 18); },
    sprinkles: (c) => (g) => { g.fillStyle = c; g.beginPath(); g.roundRect ? g.roundRect(-3, -10, 6, 20, 3) : g.rect(-3, -10, 6, 20); g.fill(); },
    rice: () => (g) => { g.fillStyle = '#fff8e1'; g.beginPath(); g.ellipse(0, 0, 3.4, 8, 0, 0, 7); g.fill(); g.fillStyle = '#ffd166'; g.beginPath(); g.ellipse(1, 2, 1.5, 4, 0, 0, 7); g.fill(); },
    gold: () => (g, r) => { glow(g, r, '#ffd166', .9); g.fillStyle = '#fff6c9'; g.beginPath(); g.arc(0, 0, r * .18, 0, 7); g.fill(); },
    sparkle: (c) => (g, r) => { glow(g, r * .7, c, .5); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(0, -r); g.quadraticCurveTo(0, 0, r, 0); g.quadraticCurveTo(0, 0, 0, r); g.quadraticCurveTo(0, 0, -r, 0); g.quadraticCurveTo(0, 0, 0, -r); g.fill(); },
    fairy: (c) => (g, r) => { glow(g, r, c, .8); g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, r * .15, 0, 7); g.fill(); },
    stars: () => (g, r) => { glow(g, r * .6, '#fff', .6); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(0, -r * .9); g.quadraticCurveTo(0, 0, r * .9, 0); g.quadraticCurveTo(0, 0, 0, r * .9); g.quadraticCurveTo(0, 0, -r * .9, 0); g.quadraticCurveTo(0, 0, 0, -r * .9); g.fill(); },
    fireflies: () => (g, r) => { glow(g, r, '#d4ff7a', .9); g.fillStyle = '#fbffd9'; g.beginPath(); g.arc(0, 0, r * .16, 0, 7); g.fill(); },
    dust: () => (g, r) => { glow(g, r, '#fff1cf', .5); },
    embers: () => (g, r) => { glow(g, r, '#ff7b2e', .9); g.fillStyle = '#ffe2a8'; g.beginPath(); g.arc(0, 0, r * .18, 0, 7); g.fill(); },
    bubbles: () => (g, r) => { g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, r * .8, 0, 7); g.stroke(); g.fillStyle = '#ffffff30'; g.fill(); },
    butterflies: (c) => (g) => { g.fillStyle = c; g.beginPath(); g.ellipse(-8, -4, 9, 11, -.5, 0, 7); g.ellipse(8, -4, 9, 11, .5, 0, 7); g.fill(); g.beginPath(); g.ellipse(-6, 8, 6, 7, .4, 0, 7); g.ellipse(6, 8, 6, 7, -.4, 0, 7); g.fill(); g.fillStyle = '#3a2a1a'; g.fillRect(-1.2, -10, 2.4, 22); },
    birds: (c) => (g) => { g.strokeStyle = c; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(-18, -2); g.quadraticCurveTo(-9, -12, 0, 2); g.quadraticCurveTo(9, -12, 18, -2); g.stroke(); },
    doves: () => (g) => { g.fillStyle = '#fff'; g.beginPath(); g.moveTo(-20, 4); g.quadraticCurveTo(-8, -16, 4, -6); g.quadraticCurveTo(14, -22, 24, -10); g.quadraticCurveTo(14, 2, 4, 6); g.quadraticCurveTo(-8, 10, -20, 4); g.fill(); },
    balloons: (c) => (g) => { g.strokeStyle = '#fff9'; g.beginPath(); g.moveTo(0, 18); g.quadraticCurveTo(-4, 26, 2, 30); g.stroke(); g.fillStyle = c; g.beginPath(); g.ellipse(0, -2, 13, 17, 0, 0, 7); g.fill(); g.fillStyle = '#fff6'; g.beginPath(); g.ellipse(-5, -8, 3, 5, 0, 0, 7); g.fill(); },
    lanterns: () => (g, r) => { glow(g, r, '#ffb347', .6); g.fillStyle = '#ff9a3c'; g.beginPath(); g.moveTo(-8, -12); g.lineTo(8, -12); g.lineTo(10, 12); g.lineTo(-10, 12); g.fill(); g.fillStyle = '#ffe9a8'; g.fillRect(-5, -6, 10, 14); },
    kites: (c) => (g) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, -18); g.lineTo(14, 0); g.lineTo(0, 18); g.lineTo(-14, 0); g.fill(); g.strokeStyle = '#fff'; g.beginPath(); g.moveTo(0, 18); g.quadraticCurveTo(-6, 26, 2, 30); g.stroke(); },
    clouds: () => (g) => { g.fillStyle = '#ffffffd0'; g.beginPath(); g.ellipse(0, 4, 28, 11, 0, 0, 7); g.ellipse(-10, -2, 13, 11, 0, 0, 7); g.ellipse(8, -6, 15, 13, 0, 0, 7); g.fill(); }
  };
  const BEH = { blossom: 'fall', rosepetal: 'fall', goldleaf: 'fall', gilt: 'drift', petals: 'fall', jasmine: 'fall', marigold: 'fall', hearts: 'rise', leaves: 'fall', feathers: 'fall', confetti: 'fall', sprinkles: 'fall', rice: 'fall', gold: 'drift', sparkle: 'twinkle', fairy: 'wander', stars: 'twinkle', fireflies: 'wander', dust: 'drift', embers: 'rise', bubbles: 'rise', butterflies: 'wander', birds: 'across', doves: 'across', balloons: 'rise', lanterns: 'rise', kites: 'sway', clouds: 'across', fireworks: 'fw' };
  class Particles {
    constructor(cv, sets, pal, opt = {}) {
      this.cv = cv; this.g = cv.getContext('2d'); this.pal = pal; this.amp = opt.intensity ?? 1; this.depth = opt.depth; this.list = []; this.sparks = []; this.on = false; this.fwT = 0;
      this.cols = [pal.acc, pal.acc2, '#ffd166', '#fff', '#ff8fab'];
      this.dpr = Math.min(devicePixelRatio || 1, tier === 'lite' ? 1 : 1.5);
      this.resize();
      this.sets = sets.filter(([k]) => BEH[k]);
      const area = Math.max(.4, (this.w * this.h) / (360 * 640));
      const mul = (tier === 'lite' ? .55 : 1) * this.amp * Math.min(1.6, Math.sqrt(area));
      for (const [k, n] of this.sets) { if (k === 'fireworks') { this.fw = true; continue; } const c = Math.round(n * mul); for (let i = 0; i < c; i++) this.list.push(this.make(k, true)); }
      this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(cv);
    }
    resize() { const r = this.cv.getBoundingClientRect(); this.w = Math.max(1, r.width); this.h = Math.max(1, r.height); this.cv.width = Math.round(this.w * this.dpr); this.cv.height = Math.round(this.h * this.dpr); }
    spr(k, col) { const size = ['gold', 'fairy', 'fireflies', 'dust', 'embers', 'lanterns'].includes(k) ? 48 : 40; return sprite(k + col, size, DRAW[k](col)); }
    make(k, init) {
      const z = rnd(.35, 1.25), b = BEH[k], w = this.w, h = this.h;
      const col = k === 'blossom' || k === 'rosepetal' ? (this.pal.fl || [this.pal.acc, this.pal.acc2, '#fffaf2'])[Math.floor(Math.random() * (this.pal.fl || [0, 0, 0]).length)] : k === 'goldleaf' ? this.pal.gold || '#c9a24a' : ['petals', 'hearts', 'confetti', 'sprinkles', 'butterflies', 'balloons', 'kites', 'leaves', 'sparkle', 'fairy'].includes(k) ? (k === 'leaves' ? (Math.random() < .5 ? '#6a994e' : '#9fae84') : k === 'fairy' ? (Math.random() < .5 ? '#ffd166' : '#cdb4ff') : this.cols[Math.floor(Math.random() * (k === 'confetti' || k === 'sprinkles' ? 5 : 2))]) : (k === 'birds' ? (this.pal.dark ? '#1b0d08' : '#2c3e50') : '');
      const p = { k, b, z, col, x: rnd(0, w), y: init ? rnd(0, h) : (b === 'rise' ? h + 30 : -30), r: rnd(0, 6.28), vr: rnd(-1.5, 1.5), ph: rnd(0, 6.28), sp: rnd(.6, 1.4), a: 1, s: 1 };
      const base = { blossom: 7, rosepetal: 8, goldleaf: 7, gilt: 5, petals: 11, jasmine: 8, marigold: 10, hearts: 11, leaves: 11, feathers: 10, confetti: 6, sprinkles: 5, rice: 4, gold: 7, sparkle: 7, fairy: 8, stars: 5, fireflies: 9, dust: 6, embers: 6, bubbles: 9, butterflies: 12, birds: 12, doves: 16, balloons: 16, lanterns: 13, kites: 14, clouds: 34 }[k] || 8;
      p.size = base * z * (k === 'stars' || k === 'sparkle' ? rnd(.6, 1.3) : 1);
      if (b === 'across') { p.x = init ? rnd(-60, w) : -60 - rnd(0, w * .5); p.y = rnd(h * .05, h * (k === 'clouds' ? .9 : .5)); }
      if (b === 'sway') { p.x = rnd(w * .1, w * .9); p.y = rnd(h * .08, h * .4); }
      return p;
    }
    start() { if (this.on) return; this.on = true; this.t = performance.now(); const loop = t => { if (!this.on) return; const dt = Math.min(50, t - this.t) / 16.67; this.t = t; this.step(dt, t); this.raf = requestAnimationFrame(loop); }; this.raf = requestAnimationFrame(loop); }
    stop() { this.on = false; cancelAnimationFrame(this.raf); }
    destroy() { this.stop(); this.ro && this.ro.disconnect(); }
    burst(fx, fy, n = 24, kind) {
      const k = kind || 'gold', x = fx * this.w, y = fy * this.h;
      for (let i = 0; i < n; i++) { const a = rnd(0, 6.28), v = rnd(2, 7); this.sparks.push({ k: DRAW[k] ? k : 'gold', col: this.cols[i % 3], x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 2, life: 1, r: rnd(0, 6), vr: rnd(-.3, .3), size: rnd(8, 16) }); }
      if (!this.on) this.start();
    }
    firework() {
      const x = rnd(this.w * .15, this.w * .85), y = rnd(this.h * .1, this.h * .4), c = this.cols[Math.floor(rnd(0, 3))];
      for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283, v = rnd(2.5, 4.2); this.sparks.push({ k: 'sparkle', col: c, x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1.2, r: 0, vr: 0, size: 7, g: .04 }); }
    }
    step(dt, t) {
      const g = this.g, w = this.w, h = this.h, px = this.depth ? this.depth.px : 0, py = this.depth ? this.depth.py : 0;
      g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); g.clearRect(0, 0, w, h);
      for (const p of this.list) {
        const b = p.b, z = p.z;
        if (b === 'fall') { p.y += (.55 + z * .9) * p.sp * dt * (p.k === 'rice' || p.k === 'confetti' || p.k === 'sprinkles' ? 1.5 : p.k === 'blossom' || p.k === 'rosepetal' || p.k === 'goldleaf' ? .55 : 1); p.x += Math.sin(t / 900 * p.sp + p.ph) * .5 * dt; p.r += p.vr * .02 * dt; p.s = Math.cos(t / 400 * p.sp + p.ph); if (p.y > h + 30) Object.assign(p, this.make(p.k)); }
        else if (b === 'rise') { p.y -= (.35 + z * .6) * p.sp * dt; p.x += Math.sin(t / 1100 + p.ph) * .4 * dt; p.s = 1; p.r = Math.sin(t / 900 + p.ph) * .25; if (p.y < -40) Object.assign(p, this.make(p.k)); }
        else if (b === 'drift') { p.y -= .12 * z * dt; p.x += Math.sin(t / 2000 + p.ph) * .25 * dt; p.a = .35 + .65 * Math.abs(Math.sin(t / 900 + p.ph)); if (p.y < -20) p.y = h + 20; }
        else if (b === 'twinkle') { p.a = Math.max(0, Math.sin(t / (500 + p.sp * 400) + p.ph)); p.s = .6 + p.a * .5; }
        else if (b === 'wander') { p.x += Math.cos(t / 1300 * p.sp + p.ph) * .7 * z * dt; p.y += Math.sin(t / 1700 * p.sp + p.ph * 2) * .5 * z * dt; p.a = p.k === 'fireflies' || p.k === 'fairy' ? .25 + .75 * Math.max(0, Math.sin(t / 600 * p.sp + p.ph)) : 1; p.s = p.k === 'butterflies' ? Math.abs(Math.sin(t / 90 * p.sp)) * .8 + .2 : 1; if (p.x < -30) p.x = w + 20; if (p.x > w + 30) p.x = -20; if (p.y < -30) p.y = h + 20; if (p.y > h + 30) p.y = -20; }
        else if (b === 'across') { p.x += (.5 + z * .8) * p.sp * dt * (p.k === 'clouds' ? .4 : 1); p.y += Math.sin(t / 700 + p.ph) * .3 * dt; p.s = p.k === 'birds' ? .3 + .7 * Math.abs(Math.sin(t / 160 * p.sp + p.ph)) : 1; if (p.x > w + 60) Object.assign(p, this.make(p.k)); }
        else if (b === 'sway') { p.x += Math.sin(t / 1500 + p.ph) * .3 * dt; p.y += Math.cos(t / 1900 + p.ph) * .2 * dt; p.r = Math.sin(t / 800 + p.ph) * .3; }
        const s = this.spr(p.k, p.col), sz = p.size * 2, ox = -px * z * 14 * this.amp, oy = -py * z * 10 * this.amp;
        g.globalAlpha = Math.min(1, p.a * (.55 + z * .45));
        g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); g.translate(p.x + ox, p.y + oy); g.rotate(p.r);
        if (p.b === 'fall' && p.k !== 'rice') g.scale(p.s, 1); else if (p.k === 'birds') g.scale(1, p.s); else if (p.k === 'butterflies') g.scale(p.s, 1); else if (p.s !== 1) g.scale(p.s, p.s);
        g.drawImage(s, -sz / 2, -sz / 2, sz, sz);
      }
      if (this.fw && !reduced() && t - this.fwT > 1800 + Math.random() * 1600) { this.fwT = t; this.firework(); }
      if (this.sparks.length) {
        this.sparks = this.sparks.filter(p => (p.life -= .018 * dt) > 0);
        for (const p of this.sparks) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += (p.g ?? .15) * dt; p.vx *= .985; p.r += p.vr; const s = this.spr(p.k, p.col), sz = p.size * 2; g.globalAlpha = Math.min(1, p.life); g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); g.translate(p.x, p.y); g.rotate(p.r); g.drawImage(s, -sz / 2, -sz / 2, sz, sz); }
      }
      g.globalAlpha = 1;
    }
  }

  /* ================= TEXT REVEALS ================= */
  const seg = typeof Intl !== 'undefined' && Intl.Segmenter ? new Intl.Segmenter() : null;
  const graphemes = s => seg ? [...seg.segment(s)].map(x => x.segment) : [...s];
  const TA = { rise: 'Rise with blur', bounce: 'Playful bounce', drop: 'Drop in', glow: 'Glow', slide: 'Slide', type: 'Typewriter', zoom: 'Zoom', shimmer: 'Golden shimmer', hand: 'Handwriting', word: 'Word by word', kinetic: 'Kinetic' };
  function reveal(text, style, base = 0) {
    const t = String(text ?? '');
    if (style === 'hand') return `<span class="ta-hand" style="--hd:${(.9 + graphemes(t).length * .08).toFixed(2)}s;animation-delay:${base}s"><span class="pen" style="animation-delay:${base}s"></span>${esc(t)}</span>`;
    if (style === 'word' || style === 'kinetic') return t.split(/(\s+)/).map((w, i) => /^\s+$/.test(w) ? w : `<span class="w" style="--i:${i / 2};animation-delay:${(base + i / 2 * (style === 'kinetic' ? .22 : .18)).toFixed(2)}s">${esc(w)}</span>`).join('');
    const step = style === 'type' ? .085 : .055;
    return graphemes(t).map((g, i) => `<span class="g" style="--i:${i};animation-delay:${(base + i * step).toFixed(2)}s">${esc(g)}</span>`).join('');
  }

  /* ================= PHOTO LAYOUTS ================= */
  const LAYOUTS = { cinema: 'Full-screen cinematic', frame3d: '3D rotating frame', polaroid: 'Polaroid gallery', arch: 'Three arches side by side', cascade: 'Cascading frames', ovals: 'Oval cameos', fan: 'Fanned cards', collage: 'Collage', reel: 'Scrolling reel', circle: 'Circular floral frame', filmstrip: 'Film strip', magazine: 'Magazine spread', floating: 'Floating cards', split: 'Split screen', columns: 'Three tall panels', sideby: 'One tall, two stacked', stack: 'Stacked prints' };
  const FRAMES = { auto: 'Template default', none: 'No frame', gold: 'Gold ornate', temple: 'Temple border', white: 'White mat', wreath: 'Flower wreath', polaroid: 'Polaroid', film: 'Film', sticker: 'Sticker', tape: 'Taped', mirror: 'Mirror-work', henna: 'Henna', arabesque: 'Arabesque', stitch: 'Phulkari stitch', jharokha: 'Jharokha', alpana: 'Alpana', postcard: 'Postcard', moon: 'Moon glow' };
  const MTR = { auto: 'Template default', kenburns: 'Slow zoom (Ken Burns)', zoomblur: 'Zoom and blur', slide: 'Slide', flip: '3D flip', dissolve: 'Dissolve' };
  const ASPECT = { auto: 'Fit the layout', '4:5': 'Portrait 4:5', '3:4': 'Portrait 3:4', '1:1': 'Square', '16:9': 'Wide 16:9', '9:16': 'Tall 9:16' };
  // item: {u, x, y, z, fill, cap}. Default: the WHOLE photo is shown (never cropped), centred over a soft blurred copy
  // of itself that fills the empty edges, with a gentle zoom and pan that stays inside the photo. fill: true crops to the
  // frame (the couple chose "Fill the frame", or a built-in sample); x/y is the focal point (faces) found on upload.
  const fpos = m => `${m.x ?? 50}% ${m.y ?? 45}%`;
  const pic = (m, cls = '') => {
    const src = `${m.lazy === false ? 'src' : 'data-src'}="${m.u}"`;
    if (m.fill) return `<div class="pic fill ${cls}"><img class="fg" ${src} alt="" decoding="async" style="object-position:${fpos(m)};${m.z > 1 ? `scale:${m.z};transform-origin:${fpos(m)};` : ''}"></div>`;
    const dx = (((m.x ?? 50) - 50) / 50 * -2.5).toFixed(2), dy = (((m.y ?? 45) - 50) / 50 * -2.5).toFixed(2);
    return `<div class="pic whole ${cls}" style="--fo:${fpos(m)};--dx:${dx}%;--dy:${dy}%"><img class="bgblur" ${src} alt="" aria-hidden="true" decoding="async"><img class="fg" ${src} alt="" decoding="async"></div>`;
  };
  function photoLayout(id, items, o) {
    const cap = m => m.cap ? `<div class="pcap">${esc(m.cap)}</div>` : '';
    const ar = o.aspect && o.aspect !== 'auto' ? `aspect-ratio:${o.aspect.replace(':', '/')};` : '';
    const n = items.length;
    switch (id) {
      case 'frame3d': return `<div class="ly-frame3d"><div class="f3d" style="${ar}"><div class="fr fr-${o.frame}">${items.map((m, i) => `<div class="cs" data-k="${i}">${pic(m)}${cap(m)}</div>`).join('')}</div><div class="refl"></div></div></div>`;
      case 'polaroid': { const P3 = [[-15, -50, -6], [15, 0, 5], [-11, 50, -3]]; return `<div class="ly-polaroid ${n <= 3 ? 'p3set' : ''}">${items.map((m, i) => `<figure class="pola-card" data-k="${i}" style="${n <= 3 ? `--r:${P3[i][2]}deg;--x:${P3[i][0]}cqw;--y:${P3[i][1]}cqw` : `--r:${((i * 37) % 17) - 8}deg;--x:${((i * 53) % 30) - 15}%;--y:${((i * 29) % 20) - 10}%`}"><div class="pp" style="${ar}">${pic(m)}</div><figcaption>${esc(m.cap || o.names)}</figcaption></figure>`).join('')}</div>`; }
      case 'arch': case 'cascade': case 'ovals': case 'fan': case 'collage': case 'columns': case 'sideby': case 'stack': { if (n === 1) return photoLayout('frame3d', items, o); const t3 = items.slice(0, 3); return `<div class="ly3 ly3-${id} n${t3.length} fr-${o.frame}">${t3.map((m, i) => `<figure class="p3 q${i}" data-k="${i}">${pic(m, 'k3')}</figure>`).join('')}<div class="arch-cap"></div></div>`; }
      case 'reel': { if (n === 1) return photoLayout('frame3d', items, o); const t3 = items.slice(0, 3); return `<div class="ly3 ly3-reel fr-${o.frame}"><div class="rwin"><div class="rrun">${t3.concat(t3).map(m => `<div class="rp">${pic(m)}</div>`).join('')}</div></div><div class="rdots">${t3.map((m, i) => `<i class="p3" data-k="${i}"></i>`).join('')}</div><div class="arch-cap"></div></div>`; }
      case 'circle': return `<div class="ly-circle fr-${o.frame}"><div class="ring">${H.sv('0 0 200 200', `<g transform="translate(100 100)"><g class="spin-slow">${Array.from({ length: 18 }, (_, i) => { const a = i / 18 * 6.283; return H.flower((Math.cos(a) * 92).toFixed(1), (Math.sin(a) * 92).toFixed(1), 7, i % 2 ? 'var(--t-acc)' : 'var(--t-acc2)', '#ffd166', 5); }).join('')}</g></g>`, 'wreath')}<div class="disc">${items.map((m, i) => `<div class="cs" data-k="${i}">${pic(m)}</div>`).join('')}</div></div><div class="orbs">${items.slice(0, 5).map((m, i) => `<div class="orb" style="--a:${i * 72}deg">${pic(m)}</div>`).join('')}</div><div class="arch-cap"></div></div>`;
      case 'filmstrip': { const strip = items.concat(items).map(m => `<div class="fs">${pic(m)}</div>`).join(''); return `<div class="ly-film"><div class="fbig" style="${ar}">${items.map((m, i) => `<div class="cs" data-k="${i}">${pic(m)}${cap(m)}</div>`).join('')}</div><div class="strip"><div class="run" style="--n:${n}">${strip}</div></div></div>`; }
      case 'magazine': return `<div class="ly-mag">${Array.from({ length: Math.ceil(n / 3) }, (_, s) => `<div class="spread" data-k="${s}"><div class="m1">${items[s * 3] ? pic(items[s * 3]) : ''}</div><div class="m2">${items[s * 3 + 1] ? pic(items[s * 3 + 1]) : `<div class="mtype">${esc(o.names)}</div>`}</div><div class="m3">${items[s * 3 + 2] ? pic(items[s * 3 + 2]) : `<div class="mtype sm">${esc(o.date)}</div>`}</div><div class="mhead">${esc(o.title)}</div><div class="mcap">${esc((items[s * 3] || {}).cap || o.names)}</div></div>`).join('')}</div>`;
      case 'floating': return `<div class="ly-float">${items.map((m, i) => `<div class="fc" data-k="${i}" style="--z:${(i % 4) * -90}px;--x:${((i * 61) % 70) - 35}%;--y:${((i * 37) % 60) - 30}%;--r:${((i * 23) % 14) - 7}deg;${ar}">${pic(m)}${cap(m)}</div>`).join('')}</div>`;
      case 'split': return `<div class="ly-split ${o.video ? 'hasv' : ''}"><div class="half h1">${items.map((m, i) => `<div class="cs" data-k="${i}">${pic(m)}</div>`).join('')}</div><div class="half h2">${o.video ? `<video data-src="${o.video}" muted playsinline loop preload="none"></video>` : items.slice().reverse().map((m, i) => `<div class="cs" data-k="${i}">${pic(m)}</div>`).join('')}</div><div class="divider"></div><div class="arch-cap"></div></div>`;
      default: return `<div class="ly-cinema">${items.map((m, i) => `<div class="cs" data-k="${i}">${pic(m, 'kbx')}${cap(m)}</div>`).join('')}<div class="cine-cap">${esc(o.names)}</div></div>`;
    }
  }
  // cycle photos inside a layout; returns stop()
  function runLayout(root, id, items, o) {
    root.querySelectorAll('img[data-src]').forEach(im => { im.src = im.dataset.src; im.removeAttribute('data-src'); });
    root.querySelectorAll('video[data-src]').forEach(v => { v.src = v.dataset.src; v.removeAttribute('data-src'); v.play().catch(() => { }); });
    const n = items.length, per = Math.max(1600, o.per || 2600), mtr = o.tr && o.tr !== 'auto' ? o.tr : (id === 'cinema' ? 'kenburns' : id === 'frame3d' ? 'flip' : 'dissolve');
    let k = 0, timer;
    const show = i => {
      if (id === 'polaroid') { root.querySelectorAll('.pola-card').forEach((c, j) => { const on = j <= i; c.classList.toggle('in', on); c.style.zIndex = j; }); return; }
      if (id === 'magazine') { root.querySelectorAll('.spread').forEach((c, j) => c.classList.toggle('in', j === i % Math.ceil(n / 3))); return; }
      if (id === 'floating') { root.querySelectorAll('.fc').forEach((c, j) => c.classList.toggle('front', j === i)); return; }
      if (root.querySelector('.ly3')) { root.querySelectorAll('.p3').forEach((c, j) => c.classList.toggle('hi', j === i)); const cp = root.querySelector('.arch-cap'); const m = items[i % n] || {}; if (cp) { cp.textContent = m.cap || ''; cp.classList.remove('in'); void cp.offsetWidth; cp.classList.add('in'); } return; }
      const sel = '.cs';
      root.querySelectorAll('.ly-arch .archw, .ly-circle .disc, .ly-split .half, .ly-frame3d .fr, .ly-film .fbig, .ly-cinema').forEach((box, b) => {
        const slots = [...box.querySelectorAll(':scope > ' + sel)]; if (!slots.length) return;
        const j = (i + b) % slots.length;
        slots.forEach((s, q) => {
          const on = q === j, was = s.classList.contains('on');
          // the outgoing photo stays fully visible underneath until the incoming one has finished arriving, so there is never a blank frame
          if (on && !was) { clearTimeout(s._w); s.classList.remove('t-' + mtr, 'was'); void s.offsetWidth; s.classList.add('t-' + mtr); }
          if (!on && was) { s.classList.add('was'); clearTimeout(s._w); s._w = setTimeout(() => s.classList.remove('was'), 3200); }
          s.classList.toggle('on', on);
          // the outgoing photo is released only once the incoming one has really finished arriving (slow phones included)
          if (on && !was) {
            const fin = ev => { if (ev && ev.target !== s) return; s.removeEventListener('animationend', fin); s.removeEventListener('transitionend', fin); slots.filter(x => x !== s && x.classList.contains('was')).forEach(x => { if (!x.classList.contains('on')) { clearTimeout(x._w); x._w = setTimeout(() => x.classList.remove('was'), 120); } }); };
            s.addEventListener('animationend', fin); s.addEventListener('transitionend', fin);
          }
        });
      });
      const cp = root.querySelector('.arch-cap'); if (cp) { cp.textContent = items[i].cap || ''; cp.classList.remove('in'); void cp.offsetWidth; cp.classList.add('in'); }
    };
    const cap = root.querySelector('.ly3') ? Math.min(3, n) : id === 'polaroid' ? n : id === 'magazine' ? Math.ceil(n / 3) : n;
    // o.start: begin on a given photo (the one just uploaded), so the couple sees it in its transition straight away
    k = Math.max(0, Math.min(cap - 1, (id === 'magazine' ? Math.floor((o.start || 0) / 3) : o.start) || 0));
    show(k);
    if (cap > 1) timer = setInterval(() => { k = (k + 1) % cap; show(k); }, id === 'magazine' ? per * 2 : id === 'polaroid' ? per * .8 : per);
    return () => clearInterval(timer);
  }

  /* ================= PLATES & GRADE ================= */
  const PLATES = ['lux', 'luxarch', 'luxpaper', 'luxline', 'luxglass', 'card', 'kolam', 'ornate', 'line', 'scroll', 'alpana', 'stitch', 'mirror', 'henna', 'arabesque', 'paper', 'polaroid', 'glass', 'postcard', 'none'];
  const grade = list => list.map(k => k === 'letterbox' ? '<i class="gr-lb t"></i><i class="gr-lb b"></i>' : `<i class="gr gr-${k}"></i>`).join('');

  /* ================= MUSIC VISUALISER ================= */
  // music bars: drawn about 30 times a second, only while on screen, and the canvas is resized only when its box changes
  // (it used to read its size and reset itself every frame, which forced the whole page to re-layout on phones)
  function wave(cv, analyser, col) {
    if (!cv) return () => { };
    const g = cv.getContext('2d'), data = analyser ? new Uint8Array(analyser.frequencyBinCount) : null; let on = true, raf, vis = true, w = 0, h = 0, last = 0;
    const size = () => { w = cv.width = Math.max(2, Math.round(cv.clientWidth * 2)); h = cv.height = Math.max(2, Math.round(cv.clientHeight * 2)); };
    const ro = window.ResizeObserver ? new ResizeObserver(size) : null; ro ? ro.observe(cv) : size();
    const io = window.IntersectionObserver ? new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis && on && !raf) raf = requestAnimationFrame(draw); }) : null; io && io.observe(cv);
    const draw = t => {
      raf = 0; if (!on || !vis) return;
      if (t - last > 32 && w) {
        last = t; g.clearRect(0, 0, w, h); g.fillStyle = col;
        if (data) analyser.getByteFrequencyData(data);
        const n = 14; for (let i = 0; i < n; i++) { const v = data ? data[Math.floor(i * data.length / n / 2)] / 255 : (.3 + .3 * Math.sin(t / 200 + i)); const bh = Math.max(3, v * h * .95); g.beginPath(); g.roundRect ? g.roundRect(i * w / n + 2, (h - bh) / 2, w / n - 4, bh, 3) : g.rect(i * w / n + 2, (h - bh) / 2, w / n - 4, bh); g.fill(); }
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => { on = false; cancelAnimationFrame(raf); ro && ro.disconnect(); io && io.disconnect(); };
  }

  window.CINE = { pic, W, DECO, OPEN, TR, CAM, TA, LAYOUTS, FRAMES, MTR, ASPECT, PLATES, Particles, Depth, transition, camera, reveal, graphemes, photoLayout, runLayout, grade, wave, tier, reduced, an, wait, esc };
})();
