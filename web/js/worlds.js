/* Cinematic worlds: per-template depth layers (back / front framing), opening, camera moves,
   transitions, particles, text personality, photo layout and scene decorations.
   All art is original, drawn in code. */
(function () {
  const R = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const sv = (vb, inner, cls = '', par = 'xMidYMid slice') => `<svg class="art ${cls}" viewBox="${vb}" preserveAspectRatio="${par}" aria-hidden="true">${inner}</svg>`;
  const f1 = n => n.toFixed(1);

  /* ---------- shared motifs ---------- */
  const flower = (x, y, r, c, c2, n = 6) => `<g transform="translate(${x} ${y})">${R(n, i => `<ellipse rx="${r * .55}" ry="${r}" transform="rotate(${i * 360 / n}) translate(0 ${-r * .8})" fill="${c}"/>`)}<circle r="${r * .5}" fill="${c2}"/></g>`;
  const leaf = (x, y, l, a, c) => `<path d="M0 0 Q${l * .5} ${-l * .28} ${l} 0 Q${l * .5} ${l * .28} 0 0Z" fill="${c}" transform="translate(${x} ${y}) rotate(${a})"/>`;
  const mango = (x, y, a, c) => `<path d="M0 0 Q7 14 0 40 Q-7 14 0 0Z" fill="${c}" transform="translate(${x} ${y}) rotate(${a})"/><path d="M0 2 V36" stroke="#0003" stroke-width=".8" transform="translate(${x} ${y}) rotate(${a})"/>`;
  const marigoldBall = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ff8c1a"/><circle cx="${x}" cy="${y}" r="${r * .62}" fill="#ffb627"/><circle cx="${x - r * .25}" cy="${y - r * .3}" r="${r * .25}" fill="#ffe08a"/>`;
  const toran = (y, n, leafC, w = 360) => { let s = `<path d="M0 ${y} Q${w / 2} ${y + 16} ${w} ${y}" stroke="#8a5a2b" stroke-width="2" fill="none"/>`; for (let i = 0; i < n; i++) { const x = 10 + i * (w - 20) / (n - 1), yy = y + Math.sin(i / (n - 1) * Math.PI) * 8; s += `<g class="swing" style="animation-delay:${-(i % 5) * .3}s;animation-duration:${2.4 + (i % 3) * .4}s">${i % 2 ? mango(x, yy, 0, leafC) : marigoldBall(x, yy + 8, 7)}</g>`; } return s; };
  const jasmine = (x, y, len, d = 0) => `<g class="swing" style="animation-delay:${d}s;animation-duration:3.4s"><line x1="${x}" y1="${y}" x2="${x}" y2="${y + len}" stroke="#d9e8c8" stroke-width="1"/>${R(Math.floor(len / 9), i => `<ellipse cx="${x + (i % 2 ? 2 : -2)}" cy="${y + 6 + i * 9}" rx="3.2" ry="4.4" fill="${i % 7 === 3 ? '#ff8c1a' : '#fffdf4'}"/>`)}<circle cx="${x}" cy="${y + len + 4}" r="5" fill="#ff8c1a"/></g>`;
  const flame = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse class="glow" cx="0" cy="-8" rx="16" ry="16" fill="#ffcf4a" opacity=".35"/><ellipse class="flame" cx="0" cy="-6" rx="4" ry="9" fill="#ffb627"/><ellipse class="flame" cx="0" cy="-4" rx="2" ry="5" fill="#fff6c9"/></g>`;
  const diya = (x, y, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-16 0 Q0 16 16 0 Z" fill="${c}"/><path d="M-16 0 H16" stroke="#0003"/>${flame(0, -1)}</g>`;
  const vilakku = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 0 H22 L14 -10 H-14Z" fill="${c}"/><rect x="-3" y="-96" width="6" height="86" fill="${c}"/><circle cy="-60" r="7" fill="${c}"/><circle cy="-30" r="6" fill="${c}"/><path d="M-30 -96 Q0 -86 30 -96 L24 -104 H-24Z" fill="${c}"/>${flame(-22, -104, .8)}${flame(0, -106, .9)}${flame(22, -104, .8)}<path d="M-6 -104 Q0 -130 6 -104Z" fill="${c}"/></g>`;
  const bell = (x, y, c, len = 30, d = 0) => `<g class="swing" style="animation-delay:${d}s"><line x1="${x}" y1="${y - len}" x2="${x}" y2="${y}" stroke="${c}" stroke-width="1.5"/><path d="M${x - 11} ${y + 16} Q${x - 11} ${y} ${x} ${y} Q${x + 11} ${y} ${x + 11} ${y + 16} Z" fill="${c}"/><rect x="${x - 13}" y="${y + 15}" width="26" height="3" rx="1.5" fill="${c}"/><circle cx="${x}" cy="${y + 20}" r="3" fill="${c}"/></g>`;
  const lantern = (x, y, c, len = 40, d = 0) => `<g class="swing" style="animation-delay:${d}s;animation-duration:2.8s"><line x1="${x}" y1="${y - len}" x2="${x}" y2="${y}" stroke="${c}" stroke-width="1"/><path d="M${x - 9} ${y} h18 l-2 5 h-14z" fill="${c}"/><path d="M${x - 12} ${y + 5} Q${x - 16} ${y + 22} ${x} ${y + 36} Q${x + 16} ${y + 22} ${x + 12} ${y + 5}Z" fill="${c}" opacity=".9"/><ellipse class="glow" cx="${x}" cy="${y + 20}" rx="6" ry="10" fill="#fff3b0"/><circle class="glow" cx="${x}" cy="${y + 20}" r="22" fill="#ffd166" opacity=".18"/><path d="M${x} ${y + 36} v8" stroke="${c}" stroke-width="2"/></g>`;
  const cloud = (x, y, s, c, cls = 'drift', d = 0) => `<g class="${cls}" style="animation-delay:${d}s"><g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="44" ry="16" fill="${c}"/><ellipse cx="-20" cy="-10" rx="22" ry="17" fill="${c}"/><ellipse cx="14" cy="-16" rx="25" ry="20" fill="${c}"/></g></g>`;
  const bunting = (y, cols, n = 11, sag = 22, w = 360) => { let s = `<path d="M-10 ${y} Q${w / 2} ${y + sag * 2} ${w + 10} ${y}" stroke="#fff" stroke-width="1.6" fill="none"/>`; for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = -10 + (w + 20) * t, yy = y + 4 * sag * t * (1 - t); s += `<g class="swing" style="animation-delay:${-i * .25}s;animation-duration:${1.8 + (i % 3) * .3}s"><path d="M${f1(x - 12)} ${f1(yy)} L${f1(x + 12)} ${f1(yy)} L${f1(x)} ${f1(yy + 28)}Z" fill="${cols[i % cols.length]}"/></g>`; } return s; };
  const balloon = (x, y, c, s = 1, d = 0) => `<g class="bob" style="animation-delay:${d}s;animation-duration:${3 + (d % 1.5)}s"><g transform="translate(${x} ${y}) scale(${s})"><path d="M0 34 Q-6 60 4 90" stroke="#fff9" fill="none"/><ellipse rx="20" ry="25" fill="${c}"/><ellipse cx="-7" cy="-9" rx="5" ry="8" fill="#fff" opacity=".45"/><path d="M-4 25 h8 l-4 6z" fill="${c}"/></g></g>`;
  const star5 = (x, y, r, c) => `<path d="M${x} ${y - r} L${f1(x + r * .29)} ${f1(y - r * .4)} L${f1(x + r * .95)} ${f1(y - r * .31)} L${f1(x + r * .47)} ${f1(y + r * .15)} L${f1(x + r * .59)} ${f1(y + r * .81)} L${x} ${f1(y + r * .5)} L${f1(x - r * .59)} ${f1(y + r * .81)} L${f1(x - r * .47)} ${f1(y + r * .15)} L${f1(x - r * .95)} ${f1(y - r * .31)} L${f1(x - r * .29)} ${f1(y - r * .4)}Z" fill="${c}"/>`;
  const sparkle = (x, y, r, c) => `<path d="M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r}Z" fill="${c}"/>`;
  const stars = (n, h, c = '#fff', seed = 1) => R(n, i => { const x = (i * 97 * seed + 13) % 360, y = (i * 53 * seed + 7) % h, r = .7 + (i % 4) * .45; return `<circle class="tw" style="animation-delay:${-((i * .37) % 3)}s;animation-duration:${2 + (i % 3)}s" cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`; });
  const rays = (cx, cy, n, len, c, op = .25, cls = 'spin-slow') => `<g class="${cls}" style="transform-origin:${cx}px ${cy}px;transform-box:view-box">${R(n, i => `<path d="M${cx} ${cy} L${f1(cx + Math.cos(i / n * 6.283 - .04) * len)} ${f1(cy + Math.sin(i / n * 6.283 - .04) * len)} L${f1(cx + Math.cos(i / n * 6.283 + .04) * len)} ${f1(cy + Math.sin(i / n * 6.283 + .04) * len)}Z" fill="${c}" opacity="${op}"/>`)}</g>`;
  const birds = (n, y0, c) => R(n, i => `<g class="birdfly" style="animation-delay:${-i * 2.3}s;animation-duration:${16 + i * 3}s"><path class="wingbeat" d="M${-12 - i * 8} ${y0 + (i % 3) * 18} q6 -7 12 0 q6 -7 12 0" stroke="${c}" stroke-width="1.8" fill="none"/></g>`);
  const mandala = (r, c, n = 12, sw = 1.6) => `<g fill="none" stroke="${c}" stroke-width="${sw}"><circle r="${r}"/><circle r="${r * .78}"/><circle r="${r * .32}"/>${R(n, i => `<path d="M0 ${-r * .34} Q${r * .2} ${-r * .58} 0 ${-r * .76} Q${-r * .2} ${-r * .58} 0 ${-r * .34}Z" transform="rotate(${i * 360 / n})"/>`)}${R(n * 2, i => `<circle cx="0" cy="${-r * .89}" r="${r * .05}" transform="rotate(${i * 180 / n})"/>`)}${R(n, i => `<path d="M0 ${-r * .78} L${r * .1} ${-r} L${-r * .1} ${-r}Z" transform="rotate(${i * 360 / n + 180 / n})"/>`)}</g>`;
  const kolam = (cx, cy, s, c) => { let d = ''; for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) if (Math.abs(i) + Math.abs(j) <= 3) d += `<circle cx="${cx + i * s}" cy="${cy + j * s}" r="1.6" fill="${c}"/>`; const p = `M${cx} ${cy - 2.6 * s} C${cx + 2 * s} ${cy - 2 * s} ${cx + 2 * s} ${cy - .5 * s} ${cx + 2.6 * s} ${cy} C${cx + 2 * s} ${cy + .5 * s} ${cx + 2 * s} ${cy + 2 * s} ${cx} ${cy + 2.6 * s} C${cx - 2 * s} ${cy + 2 * s} ${cx - 2 * s} ${cy + .5 * s} ${cx - 2.6 * s} ${cy} C${cx - 2 * s} ${cy - .5 * s} ${cx - 2 * s} ${cy - 2 * s} ${cx} ${cy - 2.6 * s}Z M${cx - 1.5 * s} ${cy - 1.5 * s} Q${cx} ${cy} ${cx + 1.5 * s} ${cy - 1.5 * s} Q${cx} ${cy} ${cx + 1.5 * s} ${cy + 1.5 * s} Q${cx} ${cy} ${cx - 1.5 * s} ${cy + 1.5 * s} Q${cx} ${cy} ${cx - 1.5 * s} ${cy - 1.5 * s}Z`; return `<g>${d}<path class="drawloop" d="${p}" stroke="${c}" stroke-width="1.6" fill="none"/></g>`; };
  const paisley = (x, y, s, c, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0 C-22 -4 -26 -34 -6 -44 C14 -54 30 -30 18 -10 C10 4 24 18 34 12 C22 30 6 14 0 0Z" fill="none" stroke="${c}" stroke-width="2"/><circle cx="2" cy="-26" r="7" fill="none" stroke="${c}" stroke-width="1.5"/><circle cx="2" cy="-26" r="2" fill="${c}"/></g>`;
  const butterfly = (x, y, s, c1, c2, d = 0) => `<g class="flutter" style="animation-delay:${d}s"><g transform="translate(${x} ${y}) scale(${s})"><g class="wingL"><path d="M0 0 C-14 -18 -26 -8 -18 4 C-26 12 -12 20 0 4Z" fill="${c1}"/></g><g class="wingR"><path d="M0 0 C14 -18 26 -8 18 4 C26 12 12 20 0 4Z" fill="${c2}"/></g><rect x="-1" y="-8" width="2" height="14" rx="1" fill="#3a2a1a"/></g></g>`;
  const grass = (y, n, c, h = 40, seed = 1) => `<g class="breeze">${R(n, i => { const x = (i * 360 / n + (i * 7 * seed) % 9); const hh = h * (.6 + ((i * 13 * seed) % 10) / 20); return `<path d="M${f1(x - 3)} ${y} Q${f1(x + 2)} ${f1(y - hh * .6)} ${f1(x + 6 + (i % 3) * 3)} ${f1(y - hh)} Q${f1(x + 3)} ${f1(y - hh * .5)} ${f1(x + 3)} ${y}Z" fill="${c}"/>`; })}</g>`;
  const blossomBranch = (c, f, f2) => `<path d="M0 10 Q60 30 110 22 Q150 16 190 40" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M70 24 Q90 0 120 -4 M130 20 Q150 50 170 60" stroke="${c}" stroke-width="3" fill="none"/>${[[40, 16], [88, 8], [120, -4], [150, 26], [172, 58], [190, 40], [104, 30]].map(([x, y], i) => `<g class="pulse" style="animation-delay:${i * .3}s">${flower(x, y, 6 + (i % 3) * 2, i % 2 ? f : f2, '#ffe08a', 5)}</g>`).join('')}${R(6, i => leaf(30 + i * 28, 20 + (i % 2) * 8, 16, -30 + i * 20, '#6a994e'))}`;
  const vine = (d, c, leafC, cls = 'growvine') => `<path class="${cls}" d="${d}" stroke="${c}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
  const ornCorner = (c, c2) => `<path d="M8 8 H110 M8 8 V110" stroke="${c}" stroke-width="3"/><path d="M16 16 H80 M16 16 V80" stroke="${c}" stroke-width="1.2"/><path d="M8 8 Q40 20 30 50 Q60 30 70 60 Q40 50 34 70" stroke="${c}" stroke-width="2" fill="none"/><circle cx="28" cy="28" r="9" fill="${c}"/><circle cx="28" cy="28" r="4" fill="${c2}"/>${sparkle(110, 8, 7, c)}${sparkle(8, 110, 7, c)}`;
  const archPath = (x, y, w, h) => `M${x} ${y + h} V${y + w * .55} Q${x} ${y} ${x + w / 2} ${y - w * .15} Q${x + w} ${y} ${x + w} ${y + w * .55} V${y + h}Z`;
  const peacock = (x, y, s, c, c2) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 Q-30 -30 -60 -10 Q-34 4 0 0Z" fill="${c2}"/>${R(5, i => `<circle cx="${-50 + i * 8}" cy="${-12 - (i % 2) * 6}" r="3" fill="${c}"/>`)}<path d="M0 0 Q10 -14 6 -30 Q12 -36 16 -30 Q14 -18 18 0Z" fill="${c}"/><circle cx="12" cy="-30" r="1.5" fill="#fff"/><path d="M12 -36 l-2 -6 M14 -36 l1 -7 M16 -35 l4 -5" stroke="${c}"/></g>`;
  const dove = (x, y, s, c = '#fff') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 Q10 -14 22 -6 Q30 -18 40 -8 Q30 2 20 4 Q10 6 0 0Z" fill="${c}"/></g>`;

  /* ---------- per-template worlds ---------- */
  // camera moves: push pull panL panR tiltUp tiltDown orbit drift float
  // transitions: fade zoom pan flip iris arch curtain blur rise leak page diamond drip silk beat slam light vine toss cut spin drop
  // text: rise bounce drop glow slide type zoom shimmer hand word kinetic
  // photo layouts: cinema frame3d polaroid arch circle filmstrip magazine floating split
  const W = {};

  /* ======== CUTE: storybook family ======== */
  W.chibi = {
    mood: 'Pastel cartoon love story', open: 'heart', cam: ['float', 'push', 'panR', 'pull'], tr: ['page', 'zoom', 'iris'], ta: 'bounce', plate: 'card',
    fx: [['hearts', 12], ['confetti', 10]], tap: 'hearts', grade: ['soft'], photo: 'polaroid', frame: 'sticker',
    deco: { cover: 'rings', couple: 'hearts', date: 'balloons', end: 'rings' },
    back: p => sv('0 0 360 640', `<rect width="360" height="640" fill="url(#gChibi)"/><defs><linearGradient id="gChibi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd1e1"/><stop offset=".6" stop-color="${p.bg}"/><stop offset="1" stop-color="#fff"/></linearGradient></defs>
      <g opacity=".5" class="rainbow">${['#ff9aa2', '#ffdac1', '#e2f0cb', '#b5ead7', '#c7ceea'].map((c, i) => `<path d="M-20 420 A200 200 0 0 1 380 420" stroke="${c}" stroke-width="12" fill="none" transform="translate(0 ${i * 12})"/>`).join('')}</g>
      ${cloud(60, 110, 1.1, '#fff', 'drift')}${cloud(270, 170, .8, '#ffffffcc', 'drift', -5)}${cloud(180, 60, .6, '#ffffffaa', 'drift', -9)}`),
    front: {
      top: p => sv('0 0 360 160', bunting(10, [p.acc, p.acc2, '#ffd166', '#c7ceea'], 12, 18), '', 'xMidYMin slice'),
      bottom: p => sv('0 0 360 170', `${R(9, i => `<circle cx="${i * 45}" cy="${150 + (i % 2) * 8}" r="${34 + (i % 3) * 6}" fill="${i % 2 ? '#9ad3bc' : '#b8e0d2'}"/>`)}${R(8, i => `<g class="sway" style="animation-delay:${-i * .4}s">${flower(20 + i * 46, 118 + (i % 2) * 12, 7, i % 2 ? p.acc : '#fff', '#ffd166')}</g>`)}`, '', 'xMidYMax slice')
    }
  };
  W.lovebirds = {
    mood: 'Sky-high romance with a pair of birds', open: 'clouds', cam: ['panR', 'float', 'push', 'panL'], tr: ['pan', 'blur', 'zoom'], ta: 'slide', plate: 'card',
    fx: [['feathers', 10], ['birds', 4], ['petals', 8]], tap: 'hearts', grade: ['soft', 'sun'], photo: 'circle', frame: 'wreath',
    deco: { cover: 'hearts', couple: 'birds', date: 'clouds', end: 'hearts' },
    back: p => sv('0 0 360 640', `<defs><linearGradient id="gLb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3ff"/><stop offset="1" stop-color="${p.bg2}"/></linearGradient><radialGradient id="gSun"><stop offset="0" stop-color="#fff7c2"/><stop offset="1" stop-color="#fff7c2" stop-opacity="0"/></radialGradient></defs><rect width="360" height="640" fill="url(#gLb)"/>
      <circle cx="290" cy="90" r="120" fill="url(#gSun)"/><circle cx="290" cy="90" r="30" fill="#fff7c2"/>${rays(290, 90, 16, 260, '#fff', .12)}
      ${cloud(50, 200, 1.3, '#fff', 'drift')}${cloud(250, 300, 1, '#ffffffdd', 'drift', -4)}${cloud(120, 420, .8, '#ffffffbb', 'drift', -8)}${birds(3, 140, '#4a6fa5')}`),
    front: {
      top: p => sv('0 0 360 160', `<g class="sway-branch">${blossomBranch('#6b4423', p.acc, '#fff')}</g>`, '', 'xMinYMin slice'),
      bottom: p => sv('0 0 360 170', `${cloud(40, 160, 1.6, '#fff', 'bob')}${cloud(200, 170, 2, '#fff', 'bob', -1)}${cloud(340, 150, 1.4, '#fff', 'bob', -2)}`, '', 'xMidYMax slice')
    }
  };
  W.bunny = {
    mood: 'Spring garden storybook', open: 'bloom', cam: ['tiltDown', 'panL', 'push', 'float'], tr: ['rise', 'iris', 'page'], ta: 'drop', plate: 'card',
    fx: [['butterflies', 6], ['petals', 10]], tap: 'petals', grade: ['soft'], photo: 'circle', frame: 'wreath',
    deco: { cover: 'butterflies', couple: 'flowers', date: 'flowers', end: 'butterflies' },
    back: p => sv('0 0 360 640', `<defs><linearGradient id="gBn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4f1ff"/><stop offset=".7" stop-color="${p.bg}"/></linearGradient></defs><rect width="360" height="640" fill="url(#gBn)"/>
      <circle class="glow" cx="80" cy="110" r="36" fill="#fff3a6"/>${cloud(250, 120, 1, '#fff', 'drift')}
      ${R(6, i => `<g class="sway" style="animation-delay:${-i * .5}s;transform-origin:${30 + i * 64}px 470px"><rect x="${26 + i * 64}" y="400" width="8" height="70" fill="#8b5a2b"/><circle cx="${30 + i * 64}" cy="390" r="${26 + (i % 2) * 8}" fill="${i % 2 ? '#7cb879' : '#93cf8f'}"/>${i % 2 ? '' : flower(22 + i * 64, 380, 5, '#fff', p.acc, 5)}</g>`)}`),
    front: {
      bottom: p => sv('0 0 360 170', `${grass(170, 40, '#6aa84f', 60)}${R(10, i => `<g class="sway" style="animation-delay:${-i * .3}s;transform-origin:${18 + i * 36}px 170px"><path d="M${18 + i * 36} 170 V${120 + (i % 3) * 10}" stroke="#4f8a3a" stroke-width="2"/>${flower(18 + i * 36, 118 + (i % 3) * 10, 7, [p.acc, '#fff', '#ffd166', '#c77dff'][i % 4], '#fff3a6', 6)}</g>`)}`, '', 'xMidYMax slice'),
      left: p => sv('0 0 70 640', `<g class="sway" style="transform-origin:0 640px">${R(6, i => leaf(0, 640 - i * 40, 60 - i * 5, -50 - i * 4, i % 2 ? '#6aa84f' : '#4f8a3a'))}</g>`, '', 'xMinYMax slice')
    }
  };
  W.icecream = {
    mood: 'Sweet parlour date', open: 'drip', cam: ['push', 'float', 'panR', 'pull'], tr: ['drip', 'zoom', 'rise'], ta: 'bounce', plate: 'card',
    fx: [['sprinkles', 26], ['hearts', 5]], tap: 'confetti', grade: ['soft'], photo: 'polaroid', frame: 'sticker',
    deco: { cover: 'sprinkles', couple: 'hearts', date: 'balloons', end: 'hearts' },
    back: p => sv('0 0 360 640', `<rect width="360" height="640" fill="${p.bg}"/>${rays(180, 330, 24, 600, p.acc, .08, 'spin-slower')}${R(18, i => `<circle class="tw" style="animation-delay:${-i * .2}s" cx="${(i * 71) % 360}" cy="${(i * 113) % 640}" r="${2 + i % 3}" fill="${[p.acc, p.acc2, '#ffd166'][i % 3]}" opacity=".6"/>`)}`),
    front: {
      top: p => sv('0 0 360 160', `<rect width="360" height="34" fill="${p.acc}"/>${R(12, i => `<path d="M${i * 30} 34 h30 v30 a15 15 0 0 1 -30 0z" fill="${i % 2 ? p.acc : '#fff'}"/>`)}<g class="sways">${R(12, i => `<path d="M${i * 30} 34 h30 v18 a15 15 0 0 1 -30 0z" fill="${i % 2 ? '#fff' : p.acc2}" opacity=".9"/>`)}</g>`, '', 'xMidYMin slice'),
      bottom: p => sv('0 0 360 170', `<rect y="130" width="360" height="40" fill="#e2a65b"/>${R(18, i => `<rect x="${i * 20}" y="130" width="10" height="40" fill="#d1924b"/>`)}<g class="bob"><path d="M300 130 l18 -60 h8 l-4 60z" fill="#e2a65b"/><circle cx="322" cy="66" r="14" fill="${p.acc}"/></g><g class="bob" style="animation-delay:-1s"><path d="M40 130 l-14 -50 h8 l10 50z" fill="#e2a65b"/><circle cx="30" cy="76" r="13" fill="${p.acc2}"/></g>`, '', 'xMidYMax slice')
    }
  };
  W.plane = {
    mood: 'Airmail letter across the sky', open: 'envelope', cam: ['panR', 'panL', 'float', 'push'], tr: ['pan', 'flip', 'blur'], ta: 'hand', plate: 'postcard',
    fx: [['clouds', 5], ['confetti', 6]], tap: 'confetti', grade: ['soft'], photo: 'floating', frame: 'postcard',
    deco: { cover: 'stamp', couple: 'hearts', date: 'stamp', end: 'plane' },
    back: p => sv('0 0 360 640', `<defs><linearGradient id="gPl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd0ff"/><stop offset="1" stop-color="${p.bg2}"/></linearGradient></defs><rect width="360" height="640" fill="url(#gPl)"/>
      <g opacity=".22" stroke="${p.ink}" fill="none" stroke-dasharray="2 6">${R(7, i => `<path d="M0 ${80 + i * 80} Q180 ${40 + i * 80} 360 ${80 + i * 80}"/>`)}</g>
      ${cloud(60, 140, 1.2, '#fff', 'drift')}${cloud(300, 240, 1.4, '#ffffffdd', 'drift', -6)}${cloud(100, 520, 1.6, '#ffffffcc', 'drift', -3)}`),
    front: {
      top: p => sv('0 0 360 160', `<g>${R(24, i => `<rect x="${i * 16 - 8}" y="0" width="16" height="10" fill="${i % 2 ? p.acc : '#1d3557'}" transform="skewX(-30)"/>`)}</g>`, '', 'xMidYMin slice'),
      bottom: p => sv('0 0 360 170', `<g>${R(24, i => `<rect x="${i * 16}" y="160" width="16" height="10" fill="${i % 2 ? p.acc : '#1d3557'}" transform="skewX(-30)"/>`)}</g>${cloud(60, 150, 1.6, '#fff', 'bob')}${cloud(300, 155, 1.3, '#fff', 'bob', -1.5)}`, '', 'xMidYMax slice')
    }
  };
  W.teddy = {
    mood: 'Cuddly toy-box celebration', open: 'balloons', cam: ['float', 'tiltUp', 'push', 'panR'], tr: ['zoom', 'rise', 'page'], ta: 'drop', plate: 'card',
    fx: [['balloons', 6], ['hearts', 8]], tap: 'hearts', grade: ['soft'], photo: 'polaroid', frame: 'sticker',
    deco: { cover: 'balloons', couple: 'hearts', date: 'balloons', end: 'hearts' },
    back: p => sv('0 0 360 640', `<rect width="360" height="640" fill="${p.bg}"/>${R(60, i => `<circle cx="${(i % 8) * 50 + (Math.floor(i / 8) % 2) * 25}" cy="${Math.floor(i / 8) * 90 + 20}" r="4" fill="${p.acc2}" opacity=".35"/>`)}${R(14, i => star5((i * 83) % 360, (i * 131) % 640, 6, '#fff')).replace(/<path/g, '<path class="tw"')}`),
    front: {
      top: p => sv('0 0 360 160', bunting(4, [p.acc, '#ffd166', p.acc2, '#a0c4ff'], 10, 20), '', 'xMidYMin slice'),
      bottom: p => sv('0 0 360 170', `${[[20, p.acc, 'A'], [70, '#a0c4ff', 'B'], [300, '#ffd166', 'C'], [330, p.acc2, '♥']].map(([x, c, l], i) => `<g class="bob" style="animation-delay:${-i * .5}s"><rect x="${x - 22}" y="${126 - (i === 3 ? 40 : 0)}" width="44" height="44" rx="6" fill="${c}"/><text x="${x}" y="${157 - (i === 3 ? 40 : 0)}" text-anchor="middle" font-size="26" font-weight="700" fill="#fff" font-family="Fredoka,sans-serif">${l}</text></g>`).join('')}`, '', 'xMidYMax slice')
    }
  };
  W.castle = {
    mood: 'Fairy-tale storybook under fireworks', open: 'book', cam: ['tiltUp', 'push', 'orbit', 'pull'], tr: ['page', 'iris', 'zoom'], ta: 'shimmer', plate: 'scroll',
    fx: [['fairy', 30], ['fireworks', 1]], tap: 'gold', grade: ['vignette', 'glow'], photo: 'frame3d', frame: 'gold',
    deco: { cover: 'crown', couple: 'stars', date: 'fireworks', end: 'crown' },
    back: p => sv('0 0 360 640', `<defs><linearGradient id="gCa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#10123d"/><stop offset="1" stop-color="${p.bg2}"/></linearGradient></defs><rect width="360" height="640" fill="url(#gCa)"/>${stars(60, 420)}<circle class="glow" cx="70" cy="110" r="34" fill="#fff6d6"/><circle cx="84" cy="100" r="30" fill="#10123d" opacity=".9"/>
      <g opacity=".5">${R(4, i => `<path d="M${-20 + i * 110} 640 V${470 - (i % 2) * 40} l20 -30 l20 30 V640Z" fill="#20235f"/>`)}</g>`),
    front: {
      top: p => sv('0 0 360 160', `<path d="M0 0 H360 V40 Q300 70 270 40 Q240 76 180 44 Q120 76 90 40 Q60 70 0 40Z" fill="#3b0d5c"/><path d="M0 40 Q60 70 90 40 Q120 76 180 44 Q240 76 270 40 Q300 70 360 40" stroke="#ffd166" stroke-width="3" fill="none"/>${R(7, i => `<g class="swing" style="animation-delay:${-i * .3}s"><line x1="${30 + i * 50}" y1="48" x2="${30 + i * 50}" y2="${70 + (i % 2) * 14}" stroke="#ffd166"/>${sparkle(30 + i * 50, 76 + (i % 2) * 14, 7, '#ffd166')}</g>`)}`, '', 'xMidYMin slice'),
      bottom: p => sv('0 0 360 170', `<path d="M0 170 V120 Q90 90 180 120 T360 110 V170Z" fill="#1a1c4f"/>${R(12, i => `<circle class="tw" style="animation-delay:${-i * .3}s" cx="${15 + i * 30}" cy="${126 + (i % 3) * 12}" r="2" fill="#ffd166"/>`)}`, '', 'xMidYMax slice')
    }
  };

  /* ======== TEMPLE / TRADITIONAL ======== */
  W.gopuram = {
    mood: 'South Indian temple wedding film', open: 'doors', cam: ['tiltUp', 'push', 'panL', 'pull', 'tiltDown'], tr: ['arch', 'zoom', 'light'], ta: 'shimmer', plate: 'kolam',
    fx: [['marigold', 10], ['jasmine', 10], ['gold', 26]], tap: 'gold', grade: ['vignette', 'rays', 'warm'], photo: 'arch', frame: 'temple',
    deco: { cover: 'bells', couple: 'kalash', announce: 'mandala', date: 'kolam', schedule: 'diyas', venue: 'kolam', end: 'garland' },
    back: p => sv('0 0 360 640', `<defs><linearGradient id="gGo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d0710"/><stop offset=".45" stop-color="${p.bg}"/><stop offset="1" stop-color="#e85d04"/></linearGradient></defs><rect width="360" height="640" fill="url(#gGo)"/>
      <circle class="glow" cx="180" cy="230" r="150" fill="#ffba08" opacity=".13"/>${rays(180, 230, 28, 520, '#ffd166', .09)}${birds(4, 120, '#2a0508')}
      <g opacity=".35">${R(9, i => `<rect x="${i * 44 - 4}" y="560" width="22" height="80" fill="#3d0710"/>`)}</g>`),
    front: {
      top: p => sv('0 0 360 160', `${toran(12, 15, '#3a7d2c')}${R(4, i => jasmine(40 + i * 93, 14, 70 + (i % 2) * 30, -i * .5))}`, '', 'xMidYMin slice'),
      bottom: p => sv('0 0 360 170', `<rect y="150" width="360" height="20" fill="#3d0710"/>${vilakku(36, 150, .8, '#e9b949')}${vilakku(324, 150, .8, '#e9b949')}${R(5, i => diya(100 + i * 40, 150, '#c0662b', .8))}`, '', 'xMidYMax slice'),
      left: p => sv('0 0 70 640', `${bell(34, 120, '#f5c542', 110)}${bell(18, 260, '#e9b949', 250, -.6)}`, '', 'xMinYMin slice'),
      right: 'mirror'
    }
  };
  W.kerala = {
    mood: 'Kerala backwaters at dusk', open: 'mist', cam: ['panR', 'float', 'push', 'panL'], tr: ['blur', 'pan', 'fade'], ta: 'rise', plate: 'line',
    fx: [['fireflies', 18], ['jasmine', 8]], tap: 'petals', grade: ['vignette', 'mist', 'warm'], photo: 'circle', frame: 'gold',
    deco: { cover: 'lamp', couple: 'jasmine', date: 'lamp', schedule: 'diyas', end: 'lamp' },
    back: p => sv('0 0 360 640', `<defs><linearGradient id="gKe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7a072"/><stop offset=".45" stop-color="#fbd38d"/><stop offset=".62" stop-color="${p.bg}"/><stop offset="1" stop-color="#1f6f78"/></linearGradient></defs><rect width="360" height="640" fill="url(#gKe)"/>
      <circle class="glow" cx="250" cy="250" r="44" fill="#fff1c1"/>${birds(3, 150, '#5a3416')}
      <path d="M0 380 Q60 350 120 372 T240 360 T360 376 V440 H0Z" fill="#2f5d3a" opacity=".55"/><path d="M0 410 Q90 380 180 404 T360 396 V450 H0Z" fill="#244a2e" opacity=".7"/>
      ${R(8, i => `<rect class="shimmer" style="animation-delay:${-i * .4}s" x="${200 + (i % 3) * 30}" y="${460 + i * 16}" width="${40 - i * 3}" height="2" fill="#fff1c1" opacity=".5"/>`)}`),
    front: {
      left: p => sv('0 0 70 640', `<g class="sway" style="transform-origin:0 120px">${R(7, i => `<path d="M0 120 Q${30 + i * 4} ${60 + i * 20} ${60 + i * 6} ${40 + i * 40}" stroke="#2f7a3b" stroke-width="${7 - i * .5}" fill="none" stroke-linecap="round"/>`)}</g>`, '', 'xMinYMin slice'),
      right: 'mirror',
      bottom: p => sv('0 0 360 170', `<rect y="150" width="360" height="20" fill="#1a3d2a"/>${vilakku(40, 152, .9, '#e9b949')}${vilakku(320, 152, .9, '#e9b949')}${R(6, i => `<g class="sway" style="transform-origin:${110 + i * 28}px 150px">${flower(110 + i * 28, 140, 5, '#fffdf4', '#ffd166', 5)}</g>`)}`, '', 'xMidYMax slice')
    }
  };
  W.telugu = {
    mood: 'Telugu kalyanam under the mandapam', open: 'cloth', cam: ['push', 'tiltUp', 'pull', 'panR'], tr: ['drop', 'zoom', 'arch'], ta: 'rise', plate: 'kolam',
    fx: [['rice', 26], ['marigold', 8]], tap: 'rice', grade: ['vignette', 'warm'], photo: 'arch', frame: 'temple',
    deco: { cover: 'kalash', couple: 'garland', date: 'kolam', schedule: 'diyas', end: 'kalash' },
    back: p => sv('0 0 360 640', `<rect width="360" height="640" fill="${p.bg}"/><circle cx="180" cy="300" r="230" fill="${p.acc2}" opacity=".16"/>${rays(180, 300, 36, 520, p.acc, .06)}<g transform="translate(180 300)" opacity=".18"><g class="spin-slower">${mandala(150, p.acc, 16)}</g></g>`),
    front: {
      top: p => sv('0 0 360 160', `${toran(10, 15, '#2f7a3b')}<path d="M0 60 Q180 100 360 60" stroke="#ff8c1a" stroke-width="8" fill="none" stroke-dasharray="1 10" stroke-linecap="round"/>`, '', 'xMidYMin slice'),
      left: p => sv('0 0 70 640', `<rect x="10" y="300" width="16" height="340" fill="#7cb342"/><rect x="14" y="300" width="4" height="340" fill="#9ccc65"/><g class="sway" style="transform-origin:18px 300px">${R(4, i => `<path d="M18 ${300 + i * 26} Q${70} ${240 + i * 30} ${90} ${300 + i * 40} Q${50} ${290 + i * 30} 18 ${310 + i * 26}Z" fill="${i % 2 ? '#558b2f' : '#689f38'}"/>`)}</g>`, '', 'xMinYMax slice'),
      right: 'mirror',
      bottom: p => sv('0 0 360 170', `${R(7, i => diya(36 + i * 48, 160, '#c0662b', .75))}`, '', 'xMidYMax slice')
    }
  };
  W.mysore = {
    mood: 'Royal palace night with illuminations', open: 'curtains', cam: ['pull', 'push', 'orbit', 'tiltUp'], tr: ['royal', 'zoom', 'fade'], ta: 'shimmer', plate: 'ornate',
    fx: [['gold', 34], ['fireworks', 1]], tap: 'gold', grade: ['vignette', 'velvet'], photo: 'frame3d', frame: 'gold',
    deco: { cover: 'crown', couple: 'mandala', date: 'fireworks', schedule: 'lanterns', end: 'crown' },
    back: p => sv('0 0 360 640', `<defs><linearGradient id="gMy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05081a"/><stop offset="1" stop-color="${p.bg2}"/></linearGradient></defs><rect width="360" height="640" fill="url(#gMy)"/>${stars(46, 300)}
      <g class="skyburst" style="animation-delay:-1s">${R(14, i => `<line x1="80" y1="120" x2="${f1(80 + Math.cos(i * .449) * 40)}" y2="${f1(120 + Math.sin(i * .449) * 40)}" stroke="#ffd166" stroke-width="2" stroke-linecap="round"/>`)}</g>
      <g class="skyburst" style="animation-delay:-2.4s">${R(14, i => `<line x1="280" y1="90" x2="${f1(280 + Math.cos(i * .449) * 34)}" y2="${f1(90 + Math.sin(i * .449) * 34)}" stroke="${p.acc2}" stroke-width="2" stroke-linecap="round"/>`)}</g>`),
    front: {
      top: p => sv('0 0 360 160', `<path d="M0 0 H360 V22 H0Z" fill="#5a0f16"/>${R(18, i => `<path d="M${i * 20} 22 q10 18 20 0" fill="#5a0f16" stroke="${p.acc}" stroke-width="1.5"/>`)}<g transform="translate(180 6)"><path d="M-6 0 v20 M6 0 v20" stroke="${p.acc}"/><g class="swing" style="animation-duration:5s"><path d="M-40 30 Q0 80 40 30 Z" fill="${p.acc}" opacity=".9"/>${R(9, i => `<g class="tw" style="animation-delay:${-i * .2}s"><path d="M${-36 + i * 9} ${40 + Math.abs(4 - i) * -3 + 12} v12" stroke="${p.acc}"/><circle cx="${-36 + i * 9}" cy="${66 + Math.abs(4 - i) * -3}" r="3" fill="#fff6c9"/></g>`)}</g></g>`, '', 'xMidYMin slice'),
      left: p => sv('0 0 70 640', `<rect x="0" width="22" height="640" fill="#5a0f16"/><rect x="22" width="3" height="640" fill="${p.acc}"/>${R(10, i => `<circle class="lights" style="animation-delay:${-i * .15}s" cx="11" cy="${30 + i * 64}" r="4" fill="#ffe08a"/>`)}`, '', 'xMinYMid slice'),
      right: 'mirror',
      bottom: p => sv('0 0 360 170', `<path d="M0 170 V140 H360 V170Z" fill="#5a0f16"/><path d="M0 140 H360" stroke="${p.acc}" stroke-width="3"/>${R(23, i => `<circle class="lights" style="animation-delay:${-i * .12}s" cx="${8 + i * 16}" cy="152" r="3" fill="#ffe08a"/>`)}`, '', 'xMidYMax slice')
    }
  };
  W.bengali = {
    mood: 'Bengali biye in red and white alpana', open: 'kolam', cam: ['orbit', 'push', 'pull', 'float'], tr: ['spin', 'iris', 'fade'], ta: 'rise', plate: 'alpana',
    fx: [['jasmine', 14], ['petals', 8]], tap: 'petals', grade: ['vignette', 'warm'], photo: 'circle', frame: 'alpana',
    deco: { cover: 'conch', couple: 'mandala', date: 'mandala', schedule: 'diyas', end: 'conch' },
    back: p => sv('0 0 360 640', `<defs><radialGradient id="gBe"><stop offset="0" stop-color="${p.bg2}"/><stop offset="1" stop-color="#6d0a10"/></radialGradient></defs><rect width="360" height="640" fill="url(#gBe)"/><g transform="translate(180 330)" opacity=".16"><g class="spin-slower">${mandala(300, '#fff', 20, 2.4)}</g></g>`),
    front: {
      top: p => sv('0 0 360 160', `<rect width="360" height="14" fill="#fff"/>${R(24, i => `<path d="M${i * 15} 14 q7.5 16 15 0" fill="none" stroke="#fff" stroke-width="2"/><circle cx="${i * 15 + 7.5}" cy="26" r="2" fill="#fff"/>`)}${R(5, i => jasmine(36 + i * 72, 16, 60 + (i % 2) * 24, -i * .4))}`, '', 'xMidYMin slice'),
      bottom: p => sv('0 0 360 170', `<rect y="156" width="360" height="14" fill="#fff"/>${R(24, i => `<path d="M${i * 15} 156 q7.5 -16 15 0" fill="none" stroke="#fff" stroke-width="2"/>`)}<g transform="translate(60 120)" class="bob"><path d="M-26 10 Q-30 -16 0 -22 Q34 -20 30 10 Q10 22 -26 10Z" fill="#fff"/><path d="M-16 2 Q0 -12 18 2" stroke="${p.bg}" stroke-width="2" fill="none"/></g><g transform="translate(300 122) scale(-1 1)" class="bob" style="animation-delay:-1s"><path d="M-26 10 Q-30 -16 0 -22 Q34 -20 30 10 Q10 22 -26 10Z" fill="#fff"/><path d="M-16 2 Q0 -12 18 2" stroke="${p.bg}" stroke-width="2" fill="none"/></g>`, '', 'xMidYMax slice')
    }
  };
  W.marathi = {
    mood: 'Marathi paithani silk and peacocks', open: 'silk', cam: ['panL', 'push', 'panR', 'pull'], tr: ['silk', 'fade', 'zoom'], ta: 'shimmer', plate: 'ornate',
    fx: [['gold', 30], ['marigold', 6]], tap: 'gold', grade: ['vignette', 'sheen'], photo: 'arch', frame: 'gold',
    deco: { cover: 'peacocks', couple: 'mandala', date: 'peacocks', schedule: 'diyas', end: 'garland' },
    back: p => sv('0 0 360 640', `<defs><linearGradient id="gMa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2d0742"/><stop offset=".5" stop-color="${p.bg2}"/><stop offset="1" stop-color="#2d0742"/></linearGradient><linearGradient id="gSheen" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#ffb703" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><rect width="360" height="640" fill="url(#gMa)"/>
      <rect class="sheen" x="-200" y="-100" width="160" height="900" fill="url(#gSheen)" transform="rotate(20)"/><g opacity=".14">${R(30, i => `<path d="M${(i % 6) * 70} ${Math.floor(i / 6) * 140} l10 18 l-10 18 l-10 -18z" fill="${p.acc2}"/>`)}</g>`),
    front: {
      top: p => sv('0 0 360 160', `<rect width="360" height="44" fill="${p.acc}"/><rect y="44" width="360" height="5" fill="${p.acc2}"/>${R(9, i => peacock(20 + i * 42, 38, .45, p.acc2, '#1b6f66'))}${R(36, i => `<path d="M${i * 10} 49 l5 9 l5 -9z" fill="${p.acc2}"/>`)}`, '', 'xMidYMin slice'),
      bottom: p => sv('0 0 360 170', `<rect y="122" width="360" height="48" fill="${p.acc}"/><rect y="118" width="360" height="5" fill="${p.acc2}"/>${R(36, i => `<path d="M${i * 10} 118 l5 -9 l5 9z" fill="${p.acc2}"/>`)}${R(9, i => `<g transform="translate(${20 + i * 42} 146)"><path d="M0 -14 L8 0 L0 14 L-8 0Z" fill="${p.acc2}"/><circle r="3" fill="${p.acc}"/></g>`)}`, '', 'xMidYMax slice')
    }
  };
  W.punjabi = {
    mood: 'Punjabi mustard fields, dhol and phulkari', open: 'dhol', cam: ['push', 'panR', 'float', 'pull'], tr: ['beat', 'pan', 'zoom'], ta: 'bounce', plate: 'stitch',
    fx: [['confetti', 18], ['marigold', 8]], tap: 'confetti', grade: ['warm'], photo: 'magazine', frame: 'stitch',
    deco: { cover: 'phulkari', couple: 'dhol', date: 'phulkari', schedule: 'marigold', end: 'dhol' },
    back: p => sv('0 0 360 640', `<defs><linearGradient id="gPu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ec8e3"/><stop offset=".5" stop-color="#fff3b0"/><stop offset="1" stop-color="${p.bg}"/></linearGradient></defs><rect width="360" height="640" fill="url(#gPu)"/><circle class="glow" cx="90" cy="150" r="40" fill="#fff6c2"/>${birds(3, 110, '#3d0c02')}
      <path d="M0 400 Q180 370 360 400 V640 H0Z" fill="#c9a227"/>${R(5, r => `<g class="breeze" style="animation-delay:${-r * .4}s">${R(26, i => `<circle cx="${i * 14 + (r % 2) * 7}" cy="${410 + r * 30}" r="${3 + r * .8}" fill="${r % 2 ? '#ffd60a' : '#ffc300'}"/>`)}</g>`)}`),
    front: {
      top: p => sv('0 0 360 160', `<g class="cloth"><path d="M0 0 H360 V40 Q270 64 180 40 Q90 16 0 40Z" fill="${p.acc}"/>${R(18, i => `<path d="M${10 + i * 20} ${18 + Math.sin(i) * 4} l7 -7 l7 7 l-7 7z" fill="${['#ffd60a', '#ff006e', '#fff'][i % 3]}"/>`)}</g>`, '', 'xMidYMin slice'),
      bottom: p => sv('0 0 360 170', `<g class="cloth" style="animation-delay:-1s"><path d="M0 170 V130 Q90 106 180 130 Q270 154 360 130 V170Z" fill="${p.acc2}"/>${R(18, i => `<path d="M${10 + i * 20} ${148 + Math.sin(i) * 4} l7 -7 l7 7 l-7 7z" fill="${['#ffd60a', '#fff', p.acc][i % 3]}"/>`)}</g>`, '', 'xMidYMax slice')
    }
  };
  W.garba = {
    mood: 'Navratri garba night of colour', open: 'kaleido', cam: ['orbit', 'push', 'pull', 'float'], tr: ['diamond', 'spin', 'zoom'], ta: 'bounce', plate: 'mirror',
    fx: [['sparkle', 30], ['confetti', 10]], tap: 'confetti', grade: ['vignette', 'disco'], photo: 'floating', frame: 'mirror',
    deco: { cover: 'dandiya', couple: 'mandala', date: 'dandiya', end: 'mandala' },
    back: p => sv('0 0 360 640', `<defs><radialGradient id="gGa" cx=".5" cy=".7"><stop offset="0" stop-color="${p.bg2}"/><stop offset="1" stop-color="#14003a"/></radialGradient></defs><rect width="360" height="640" fill="url(#gGa)"/>
      ${[p.acc, p.acc2, '#06d6a0', '#3a86ff'].map((c, i) => `<path class="beam" style="animation-delay:${-i * 1.3}s;transform-origin:${60 + i * 80}px 0" d="M${60 + i * 80} 0 L${20 + i * 80} 640 L${100 + i * 80} 640Z" fill="${c}" opacity=".12"/>`).join('')}${R(30, i => `<circle class="tw" style="animation-delay:${-i * .2}s" cx="${(i * 61) % 360}" cy="${(i * 97) % 640}" r="${3 + i % 5}" fill="${[p.acc, p.acc2, '#06d6a0', '#fff'][i % 4]}" opacity=".35"/>`)}`),
    front: {
      top: p => sv('0 0 360 160', `<path d="M0 6 H360" stroke="${p.acc2}" stroke-width="3"/>${R(15, i => `<g class="swing" style="animation-delay:${-i * .2}s;animation-duration:2.2s"><path d="M${i * 24} 6 h24 l-12 30z" fill="${[p.acc, '#06d6a0', p.acc2, '#3a86ff'][i % 4]}"/><circle class="tw" cx="${i * 24 + 12}" cy="16" r="3.5" fill="#fff"/><path d="M${i * 24 + 12} 36 v14" stroke="${p.acc2}"/><circle cx="${i * 24 + 12}" cy="52" r="3" fill="${p.acc}"/></g>`)}`, '', 'xMidYMin slice'),
      bottom: p => sv('0 0 360 170', `${R(2, k => `<g class="stickhit" style="transform-origin:${k ? 330 : 30}px 170px;animation-delay:${k * .35}s"><rect x="${k ? 326 : 26}" y="60" width="8" height="110" rx="4" fill="${k ? p.acc : p.acc2}"/>${R(5, i => `<rect x="${k ? 326 : 26}" y="${66 + i * 20}" width="8" height="6" fill="#fff"/>`)}</g>`)}`, '', 'xMidYMax slice')
    }
  };
  W.rajasthani = {
    mood: 'Rajasthani haveli at golden dusk', open: 'jharokha', cam: ['push', 'panL', 'pull', 'tiltUp'], tr: ['zoom', 'arch', 'fade'], ta: 'rise', plate: 'ornate',
    fx: [['marigold', 10], ['gold', 18], ['kites', 3]], tap: 'gold', grade: ['vignette', 'warm', 'dust'], photo: 'arch', frame: 'jharokha',
    deco: { cover: 'lanterns', couple: 'mandala', date: 'lanterns', schedule: 'diyas', end: 'garland' },
    back: p => sv('0 0 360 640', `<defs><linearGradient id="gRa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a2e1a"/><stop offset=".5" stop-color="${p.bg}"/><stop offset="1" stop-color="#f8c78d"/></linearGradient></defs><rect width="360" height="640" fill="url(#gRa)"/><circle class="glow" cx="180" cy="250" r="60" fill="#ffd27a"/>
      <path d="M0 470 Q90 430 180 460 T360 440 V640 H0Z" fill="#e09f3e" opacity=".7"/><path d="M0 520 Q120 480 240 510 T360 500 V640 H0Z" fill="#c4772c" opacity=".7"/>`),
    front: {
      left: p => sv('0 0 70 640', `<path d="M0 0 H50 V640 H0Z" fill="#9e2a2b"/><path d="M50 0 V640" stroke="${p.acc2}" stroke-width="4"/>${R(8, i => `<path d="M8 ${40 + i * 80} q17 -24 34 0 v40 h-34z" fill="#7a1f20" stroke="${p.acc2}" stroke-width="1.5"/>`)}${lantern(60, 100, p.acc2, 100)}`, '', 'xMinYMin slice'),
      right: 'mirror',
      top: p => sv('0 0 360 160', `<path d="M0 0 H360 V30 Q330 30 320 50 Q300 26 270 40 Q240 10 180 34 Q120 10 90 40 Q60 26 40 50 Q30 30 0 30Z" fill="#9e2a2b"/><path d="M0 30 Q30 30 40 50 Q60 26 90 40 Q120 10 180 34 Q240 10 270 40 Q300 26 320 50 Q330 30 360 30" stroke="${p.acc2}" stroke-width="2" fill="none"/>`, '', 'xMidYMin slice')
    }
  };
  W.mehndi = {
    mood: 'Mehndi evening of henna and marigolds', open: 'henna', cam: ['float', 'push', 'panR', 'pull'], tr: ['vine', 'blur', 'zoom'], ta: 'hand', plate: 'henna',
    fx: [['marigold', 12], ['leaves', 8]], tap: 'petals', grade: ['vignette', 'warm'], photo: 'circle', frame: 'henna',
    deco: { cover: 'paisley', couple: 'mandala', date: 'paisley', schedule: 'marigold', end: 'garland' },
    back: p => sv('0 0 360 640', `<defs><radialGradient id="gMe"><stop offset="0" stop-color="${p.bg2}"/><stop offset="1" stop-color="#0f2a1e"/></radialGradient></defs><rect width="360" height="640" fill="url(#gMe)"/><g opacity=".12">${R(16, i => paisley((i % 4) * 100 + 30, Math.floor(i / 4) * 170 + 80, 1, p.acc2, i * 40))}</g>${R(24, i => `<circle class="tw" style="animation-delay:${-i * .3}s" cx="${(i * 67) % 360}" cy="${(i * 101) % 640}" r="1.6" fill="${p.acc2}"/>`)}`),
    front: {
      left: p => sv('0 0 70 640', `${vine('M8 640 C40 560 0 500 30 430 C60 360 4 300 26 220 C46 150 8 90 30 0', p.acc2, p.acc2)}${R(10, i => `<g class="pop-in" style="animation-delay:${.3 + i * .25}s">${leaf(i % 2 ? 30 : 14, 600 - i * 62, 20, i % 2 ? -20 : 200, p.acc2)}<circle cx="${i % 2 ? 44 : 6}" cy="${590 - i * 62}" r="3" fill="${p.acc2}"/></g>`)}`, '', 'xMinYMid slice'),
      right: 'mirror',
      top: p => sv('0 0 360 160', toran(8, 15, '#2d6a4f'), '', 'xMidYMin slice')
    }
  };
  W.nikah = {
    mood: 'Nikah night of lanterns and crescent moon', open: 'arabesque', cam: ['tiltUp', 'push', 'pull', 'float'], tr: ['arch', 'fade', 'light'], ta: 'glow', plate: 'arabesque',
    fx: [['stars', 36], ['lanterns', 5]], tap: 'gold', grade: ['vignette'], photo: 'arch', frame: 'arabesque',
    deco: { cover: 'crescent', couple: 'star8', date: 'lanterns', end: 'crescent' },
    back: p => sv('0 0 360 640', `<defs><linearGradient id="gNi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#03211f"/><stop offset="1" stop-color="${p.bg2}"/></linearGradient></defs><rect width="360" height="640" fill="url(#gNi)"/>${stars(50, 380, '#f6e7b0')}
      <g opacity=".1" stroke="${p.acc}" fill="none">${R(20, i => `<g transform="translate(${(i % 4) * 100 + 30} ${Math.floor(i / 4) * 130 + 60})"><rect x="-22" y="-22" width="44" height="44"/><rect x="-22" y="-22" width="44" height="44" transform="rotate(45)"/></g>`)}</g>`),
    front: {
      top: p => sv('0 0 360 160', `<path d="M0 0 H360 V60 Q300 60 270 30 Q240 0 180 0 Q120 0 90 30 Q60 60 0 60Z" fill="#03211f" opacity=".85"/><path d="M0 60 Q60 60 90 30 Q120 0 180 0 Q240 0 270 30 Q300 60 360 60" stroke="${p.acc}" stroke-width="2" fill="none"/>${lantern(60, 70, p.acc, 30)}${lantern(300, 70, p.acc, 30, -.7)}${lantern(180, 40, p.acc2, 30, -1.2)}`, '', 'xMidYMin slice'),
      left: p => sv('0 0 70 640', `<rect width="16" height="640" fill="#03211f"/><path d="M16 0 V640" stroke="${p.acc}" stroke-width="2"/>${R(12, i => `<path d="M8 ${20 + i * 54} l6 6 l-6 6 l-6 -6z" fill="${p.acc}"/>`)}`, '', 'xMinYMid slice'),
      right: 'mirror'
    }
  };
  W.church = {
    mood: 'Church bells, doves and stained glass', open: 'doves', cam: ['tiltUp', 'push', 'pull', 'float'], tr: ['light', 'fade', 'blur'], ta: 'hand', plate: 'line',
    fx: [['petals', 12], ['doves', 3]], tap: 'petals', grade: ['soft', 'rays'], photo: 'arch', frame: 'white',
    deco: { cover: 'bells2', couple: 'rings', date: 'bells2', end: 'doves' },
    back: p => sv('0 0 360 640', `<defs><linearGradient id="gCh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe3ff"/><stop offset="1" stop-color="${p.bg2}"/></linearGradient></defs><rect width="360" height="640" fill="url(#gCh)"/>${rays(180, -40, 18, 700, '#fff', .2, 'sway-rays')}
      <g transform="translate(180 150)" opacity=".5"><g class="spin-slower">${R(12, i => `<path d="M0 0 L${f1(Math.cos(i * .5236) * 70)} ${f1(Math.sin(i * .5236) * 70)} A70 70 0 0 1 ${f1(Math.cos((i + 1) * .5236) * 70)} ${f1(Math.sin((i + 1) * .5236) * 70)}Z" fill="${['#5b7db1', '#e9c46a', '#b8d8be', '#e76f51'][i % 4]}" stroke="#fff" stroke-width="2"/>`)}<circle r="20" fill="#fff"/></g></g>`),
    front: {
      top: p => sv('0 0 360 160', `<path d="M0 10 Q180 70 360 10" stroke="#fff" stroke-width="3" fill="none"/>${R(11, i => { const t = i / 10, x = t * 360, y = 10 + 240 * t * (1 - t); return `<g class="sway" style="animation-delay:${-i * .3}s">${flower(x, y, 8, '#fff', '#f3d27a')}${leaf(x + 6, y + 4, 12, 30, '#8ab17d')}</g>`; })}<path d="M170 60 q-20 20 -6 46 M190 60 q20 20 6 46" stroke="${p.acc}" stroke-width="5" fill="none" class="sway"/>`, '', 'xMidYMin slice'),
      bottom: p => sv('0 0 360 170', `${R(12, i => `<g class="sway" style="animation-delay:${-i * .2}s">${flower(i * 32, 160 - (i % 2) * 10, 10, i % 3 ? '#fff' : p.acc2, '#f3d27a')}</g>`)}`, '', 'xMidYMax slice')
    }
  };

  /* ======== AESTHETIC ======== */
  W.film = {
    mood: 'Vintage 35mm love film', open: 'leader', cam: ['panL', 'push', 'panR', 'pull'], tr: ['cut', 'leak', 'blur'], ta: 'type', plate: 'none',
    fx: [['dust', 30]], tap: 'gold', grade: ['grain', 'leak', 'letterbox', 'flicker', 'vignette'], photo: 'filmstrip', frame: 'film',
    deco: { cover: 'reel', date: 'reel', end: 'reel' },
    back: p => sv('0 0 360 640', `<rect width="360" height="640" fill="${p.bg}"/><path class="projector" d="M180 -20 L-60 640 H420Z" fill="#fff8e1" opacity=".05"/>`),
    front: {
      left: p => sv('0 0 70 640', `<rect width="22" height="640" fill="#0c0b09"/>${R(20, i => `<rect x="6" y="${8 + i * 32}" width="10" height="16" rx="2" fill="#f4efe6" opacity=".85"/>`)}`, 'filmroll', 'xMinYMid slice'),
      right: 'mirror'
    }
  };
  W.pressed = {
    mood: 'Pressed flowers on handmade paper', open: 'bloom', cam: ['float', 'push', 'panL', 'pull'], tr: ['blur', 'vine', 'fade'], ta: 'hand', plate: 'paper',
    fx: [['petals', 9], ['dust', 16]], tap: 'petals', grade: ['grain', 'soft', 'leak'], photo: 'magazine', frame: 'tape',
    deco: { cover: 'pressed', couple: 'pressed', date: 'vine', end: 'pressed' },
    back: p => sv('0 0 360 640', `<rect width="360" height="640" fill="${p.bg}"/>${R(70, i => `<path d="M${(i * 53) % 360} ${(i * 89) % 640} l${6 + i % 9} ${(i % 5) - 2}" stroke="#bfae94" stroke-width=".6" opacity=".5"/>`)}`),
    front: {
      left: p => sv('0 0 70 640', `${vine('M60 0 C10 80 60 160 20 240 C-10 320 50 380 14 460 C-10 540 40 600 20 640', '#7c8a5c', '#7c8a5c')}${R(8, i => `<g class="pop-in" style="animation-delay:${.6 + i * .3}s">${leaf(i % 2 ? 40 : 10, 40 + i * 76, 16, i % 2 ? -30 : 210, '#9fae84')}${i % 3 === 0 ? flower(i % 2 ? 46 : 8, 60 + i * 76, 6, p.acc, '#f3d27a', 5) : ''}</g>`)}`, '', 'xMinYMid slice'),
      right: 'mirror',
      top: p => sv('0 0 360 160', `<rect x="130" y="-6" width="100" height="26" fill="#efe1c6" opacity=".8" transform="rotate(-3 180 7)"/>`, '', 'xMidYMin slice')
    }
  };
  W.golden = {
    mood: 'Golden hour romance in slow motion', open: 'flare', cam: ['panR', 'push', 'float', 'pull'], tr: ['leak', 'blur', 'fade'], ta: 'rise', plate: 'glass',
    fx: [['dust', 26], ['fireflies', 8]], tap: 'gold', grade: ['leak', 'warm', 'soft', 'flare'], photo: 'cinema', frame: 'none',
    deco: { cover: 'sun', date: 'sun', end: 'sun' },
    back: p => sv('0 0 360 640', `<defs><linearGradient id="gGh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b2a4e"/><stop offset=".35" stop-color="#e8916b"/><stop offset=".7" stop-color="${p.bg2}"/><stop offset="1" stop-color="#ffe5b4"/></linearGradient></defs><rect width="360" height="640" fill="url(#gGh)"/>${rays(180, 380, 20, 500, '#fff3c4', .1)}`),
    front: {
      bottom: p => sv('0 0 360 170', `${grass(170, 60, '#3d1f14', 90)}${grass(170, 40, '#5a2e1d', 60, 3)}`, '', 'xMidYMax slice')
    }
  };
  W.polaroid = {
    mood: 'Polaroid memory wall with fairy lights', open: 'develop', cam: ['panL', 'push', 'panR', 'pull'], tr: ['toss', 'flip', 'fade'], ta: 'hand', plate: 'polaroid',
    fx: [['dust', 14]], tap: 'hearts', grade: ['grain', 'warm', 'vignette'], photo: 'polaroid', frame: 'polaroid',
    deco: { cover: 'lights', couple: 'hearts', date: 'tape', end: 'lights' },
    back: p => sv('0 0 360 640', `<rect width="360" height="640" fill="${p.bg}"/><rect width="360" height="640" fill="url(#cork)" opacity=".18"/>`),
    front: {
      top: p => sv('0 0 360 160', `<path d="M-10 14 Q90 60 180 24 T370 30" stroke="#5c4a3a" stroke-width="1.4" fill="none"/>${R(14, i => { const t = i / 13, x = -10 + t * 380, y = 14 + Math.sin(t * Math.PI * 2) * 18 + 10 * Math.sin(t * Math.PI); return `<g class="bulb" style="animation-delay:${-i * .27}s"><circle cx="${f1(x)}" cy="${f1(y + 8)}" r="12" fill="#ffd27a" opacity=".25"/><ellipse cx="${f1(x)}" cy="${f1(y + 8)}" rx="4" ry="6" fill="#ffe7a8"/></g>`; })}`, '', 'xMidYMin slice'),
      bottom: p => sv('0 0 360 170', `<g transform="translate(40 120) rotate(-8)" class="bob"><rect x="-30" y="-36" width="60" height="70" fill="#fff"/><rect x="-24" y="-30" width="48" height="44" fill="${p.acc2}"/></g><g transform="translate(320 124) rotate(9)" class="bob" style="animation-delay:-1s"><rect x="-30" y="-36" width="60" height="70" fill="#fff"/><rect x="-24" y="-30" width="48" height="44" fill="${p.acc}"/></g>`, '', 'xMidYMax slice')
    }
  };
  W.moon = {
    mood: 'Moonlit night of fireflies and wishes', open: 'moonrise', cam: ['tiltUp', 'float', 'push', 'pull'], tr: ['blur', 'fade', 'iris'], ta: 'glow', plate: 'glass',
    fx: [['fireflies', 22], ['stars', 20]], tap: 'stars', grade: ['vignette', 'mist'], photo: 'circle', frame: 'moon',
    deco: { cover: 'moon', date: 'stars', end: 'moon' },
    back: p => sv('0 0 360 640', `<defs><linearGradient id="gMo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050a1c"/><stop offset="1" stop-color="${p.bg2}"/></linearGradient></defs><rect width="360" height="640" fill="url(#gMo)"/><path d="M-40 500 Q180 200 420 120" stroke="#cdd8ff" stroke-width="80" opacity=".05" fill="none"/>${stars(80, 560)}${cloud(120, 190, 1.6, '#ffffff14', 'drift')}${cloud(300, 260, 1.2, '#ffffff10', 'drift', -6)}`),
    front: {
      left: p => sv('0 0 70 640', `<path d="M0 0 Q50 60 30 120 Q70 140 60 200" stroke="#02040c" stroke-width="7" fill="none"/>${R(14, i => leaf(i % 2 ? 36 : 22, 10 + i * 14, 16, i * 30, '#02040c'))}`, 'sway-branch', 'xMinYMin slice'),
      bottom: p => sv('0 0 360 170', `<path d="M0 170 V110 Q40 90 70 120 Q120 70 170 118 Q230 80 280 120 Q330 96 360 112 V170Z" fill="#02040c"/>`, '', 'xMidYMax slice')
    }
  };
  W.trailer = {
    mood: 'Blockbuster movie trailer', open: 'slam', cam: ['push', 'pull', 'panR', 'push'], tr: ['slam', 'cut', 'zoom'], ta: 'kinetic', plate: 'none',
    fx: [['embers', 26]], tap: 'gold', grade: ['letterbox', 'grain', 'vignette', 'flare'], photo: 'cinema', frame: 'none',
    deco: { cover: 'titlecard', date: 'titlecard', end: 'titlecard' },
    back: p => sv('0 0 360 640', `<defs><radialGradient id="gTr" cy=".4"><stop offset="0" stop-color="#2a0b0d"/><stop offset="1" stop-color="#000"/></radialGradient></defs><rect width="360" height="640" fill="url(#gTr)"/>${[0, 1].map(i => `<path class="beam" style="animation-delay:${-i * 2}s;transform-origin:${i ? 300 : 60}px 640px" d="M${i ? 300 : 60} 640 L${i ? 220 : -20} 0 L${i ? 380 : 140} 0Z" fill="#fff" opacity=".06"/>`).join('')}`)
  };

  /* ---------- scene decorations (small animated SVG pieces behind text) ---------- */
  const DECO = {
    rings: p => sv('0 0 200 120', `<g class="bob"><circle cx="80" cy="66" r="30" fill="none" stroke="${p.acc}" stroke-width="7"/><circle cx="120" cy="66" r="30" fill="none" stroke="#e9c46a" stroke-width="7"/>${sparkle(98, 28, 9, '#fff')}</g>`, 'tw-host'),
    hearts: p => sv('0 0 200 120', R(6, i => `<g class="floatup" style="animation-delay:${-i * .6}s"><path transform="translate(${20 + i * 32} ${80 + (i % 2) * 20}) scale(${.8 + (i % 3) * .3})" d="M0 6 C-10 -4 -20 4 -10 14 L0 24 L10 14 C20 4 10 -4 0 6Z" fill="${i % 2 ? p.acc : p.acc2}"/></g>`)),
    balloons: p => sv('0 0 200 120', `${balloon(40, 50, p.acc, .9)}${balloon(100, 36, p.acc2, 1, -1)}${balloon(160, 54, '#ffd166', .9, -2)}`),
    bells: p => sv('0 0 200 120', `${bell(60, 40, '#f5c542', 40)}${bell(140, 40, '#f5c542', 40, -.8)}${bell(100, 30, '#e9b949', 30, -.4)}`),
    bells2: p => sv('0 0 200 120', `<g class="ring-bell" style="transform-origin:80px 10px"><path d="M64 70 Q64 30 80 26 Q96 30 96 70Z" fill="#e7b84b"/><circle cx="80" cy="74" r="5" fill="#e7b84b"/></g><g class="ring-bell" style="transform-origin:120px 10px;animation-delay:-.5s"><path d="M104 70 Q104 30 120 26 Q136 30 136 70Z" fill="#e7b84b"/><circle cx="120" cy="74" r="5" fill="#e7b84b"/></g><path d="M80 26 Q100 0 120 26" stroke="${p.acc}" stroke-width="3" fill="none"/>`),
    kalash: p => sv('0 0 200 120', `<g transform="translate(100 112)"><path d="M-28 0 Q-40 -30 -18 -46 H18 Q40 -30 28 0Z" fill="#e9b949"/><rect x="-16" y="-54" width="32" height="8" fill="#c99a2e"/>${R(5, i => mango(-24 + i * 12, -54, 180 + (i - 2) * 22, '#3a7d2c'))}<circle cy="-66" r="14" fill="#8b5a2b"/><path d="M-10 -76 q10 -16 20 0" stroke="#5a8f29" stroke-width="3" fill="none"/>${flame(0, -82, .6)}</g>`),
    mandala: p => sv('0 0 200 200', `<g transform="translate(100 100)"><g class="spin-slow">${mandala(90, p.acc, 12, 1.4)}</g></g>`),
    kolam: p => sv('0 0 200 120', `${kolam(50, 60, 9, p.acc2 || '#fff')}${kolam(150, 60, 9, p.acc2 || '#fff')}`),
    diyas: p => sv('0 0 200 60', R(5, i => diya(20 + i * 40, 46, '#c0662b', .8))),
    garland: p => sv('0 0 200 80', `<g class="sways">${R(15, i => { const t = i / 14; return marigoldBall(10 + t * 180, 14 + Math.sin(t * Math.PI) * 44, 7); })}</g>`),
    lamp: p => sv('0 0 200 140', vilakku(100, 136, 1, '#e9b949')),
    jasmine: p => sv('0 0 200 100', R(6, i => jasmine(20 + i * 32, 0, 50 + (i % 3) * 16, -i * .3))),
    crown: p => sv('0 0 200 100', `<g class="bob"><path d="M50 80 L40 30 L75 55 L100 20 L125 55 L160 30 L150 80Z" fill="${p.acc}"/><rect x="50" y="78" width="100" height="10" fill="${p.acc}"/>${[40, 100, 160].map(x => `<circle class="tw" cx="${x}" cy="${x === 100 ? 18 : 28}" r="5" fill="#fff6c9"/>`).join('')}</g>`),
    stars: p => sv('0 0 200 120', R(9, i => `<g class="tw" style="animation-delay:${-i * .3}s">${sparkle(20 + (i * 47) % 170, 20 + (i * 31) % 90, 5 + i % 3 * 3, p.acc)}</g>`)),
    fireworks: p => sv('0 0 200 140', R(3, k => `<g class="skyburst" style="animation-delay:${-k * .7}s">${R(14, i => `<line x1="${40 + k * 60}" y1="${60 + (k % 2) * 20}" x2="${f1(40 + k * 60 + Math.cos(i * .449) * 30)}" y2="${f1(60 + (k % 2) * 20 + Math.sin(i * .449) * 30)}" stroke="${[p.acc, p.acc2, '#ffd166'][k]}" stroke-width="2.4" stroke-linecap="round"/>`)}</g>`)),
    lanterns: p => sv('0 0 200 120', `${lantern(50, 40, p.acc, 40)}${lantern(100, 30, p.acc2, 30, -.5)}${lantern(150, 40, p.acc, 40, -1)}`),
    conch: p => sv('0 0 200 100', `<g class="bob" transform="translate(100 60)"><path d="M-40 10 Q-46 -26 0 -32 Q46 -28 40 10 Q14 28 -40 10Z" fill="#fff"/><path d="M-26 0 Q0 -20 28 0 M-20 10 Q0 -6 24 10" stroke="${p.acc}" stroke-width="2.4" fill="none"/></g>`),
    peacocks: p => sv('0 0 200 100', `${peacock(90, 80, 1, p.acc2, '#1b6f66')}<g transform="translate(200 0) scale(-1 1)">${peacock(90, 80, 1, p.acc2, '#1b6f66')}</g>`),
    phulkari: p => sv('0 0 200 80', R(9, i => `<g class="pop-in" style="animation-delay:${i * .1}s"><path d="M${20 + i * 20} 40 l9 -14 l9 14 l-9 14z" fill="${['#ff006e', '#ffd60a', '#d00000'][i % 3]}"/><path d="M${20 + i * 20} 40 l4 -6 l4 6 l-4 6z" transform="translate(5 0)" fill="#fff"/></g>`)),
    dhol: p => sv('0 0 200 110', `<g class="drumbeat" transform="translate(100 60)"><rect x="-56" y="-30" width="112" height="60" rx="30" fill="#8b4513"/><ellipse cx="-56" rx="11" ry="30" fill="#f3e0c0"/><ellipse cx="56" rx="11" ry="30" fill="#f3e0c0"/>${R(7, i => `<line x1="${-44 + i * 15}" y1="-30" x2="${-36 + i * 15}" y2="30" stroke="#f5c542" stroke-width="2"/>`)}</g>`),
    dandiya: p => sv('0 0 200 110', `<g class="stickhit" style="transform-origin:70px 100px"><rect x="66" y="10" width="8" height="90" rx="4" fill="${p.acc}"/></g><g class="stickhit2" style="transform-origin:130px 100px"><rect x="126" y="10" width="8" height="90" rx="4" fill="${p.acc2}"/></g>${sparkle(100, 30, 10, '#fff')}`),
    paisley: p => sv('0 0 200 100', `${paisley(60, 80, 1, p.acc2, -20)}${paisley(140, 80, 1, p.acc2, 200)}`),
    marigold: p => sv('0 0 200 60', R(9, i => `<g class="bob" style="animation-delay:${-i * .2}s">${marigoldBall(14 + i * 22, 30, 9)}</g>`)),
    crescent: p => sv('0 0 200 120', `<g class="glow"><circle cx="100" cy="60" r="38" fill="${p.acc}"/><circle cx="116" cy="50" r="34" fill="${p.bg}"/></g>${star5(140, 40, 8, p.acc)}`),
    star8: p => sv('0 0 200 200', `<g transform="translate(100 100)"><g class="spin-slow" fill="none" stroke="${p.acc}" stroke-width="2"><rect x="-50" y="-50" width="100" height="100"/><rect x="-50" y="-50" width="100" height="100" transform="rotate(45)"/><circle r="30"/></g></g>`),
    doves: p => sv('0 0 200 120', `<g class="floatup">${dove(40, 80, 1.2)}</g><g class="floatup" style="animation-delay:-1.2s">${dove(110, 60, 1)}</g>`),
    butterflies: p => sv('0 0 200 120', `${butterfly(60, 60, 1.3, p.acc, p.acc2)}${butterfly(140, 40, 1, p.acc2, p.acc, -.7)}`),
    flowers: p => sv('0 0 200 80', R(7, i => `<g class="pop-in" style="animation-delay:${i * .15}s">${flower(16 + i * 28, 40 + (i % 2) * 10, 9, i % 2 ? p.acc : '#fff', '#ffd166')}</g>`)),
    sprinkles: p => sv('0 0 200 100', R(24, i => `<rect class="floatup" style="animation-delay:${-i * .2}s" x="${(i * 37) % 200}" y="${(i * 23) % 100}" width="3" height="10" rx="1.5" fill="${[p.acc, p.acc2, '#ffd166', '#a0c4ff'][i % 4]}" transform="rotate(${i * 40} ${(i * 37) % 200} ${(i * 23) % 100})"/>`)),
    stamp: p => sv('0 0 200 120', `<g class="bob" transform="translate(100 60) rotate(-8)"><rect x="-34" y="-42" width="68" height="84" fill="#fff" stroke="${p.acc}" stroke-width="2" stroke-dasharray="4 3"/><rect x="-26" y="-34" width="52" height="56" fill="${p.acc2}"/><path d="M-14 0 C-24 -10 -10 -22 0 -10 C10 -22 24 -10 14 0 L0 14Z" fill="${p.acc}"/></g>`),
    plane: p => sv('0 0 200 120', `<g class="fly-across2"><path d="M0 0 L60 20 L0 40 L12 20Z" fill="#fff" stroke="${p.ink}" stroke-width="1.5"/><path d="M12 20 L60 20 L20 30Z" fill="${p.acc2}"/></g>`),
    clouds: p => sv('0 0 200 100', `${cloud(50, 60, .9, '#fff', 'bob')}${cloud(150, 50, .7, '#fff', 'bob', -1)}`),
    birds: p => sv('0 0 200 100', birds(3, 40, p.ink)),
    reel: p => sv('0 0 200 120', `<g transform="translate(100 60)"><g class="spin-fast"><circle r="44" fill="none" stroke="${p.acc}" stroke-width="4"/>${R(6, i => `<circle cx="${f1(Math.cos(i * 1.047) * 24)}" cy="${f1(Math.sin(i * 1.047) * 24)}" r="9" fill="${p.acc}"/>`)}<circle r="6" fill="${p.acc}"/></g></g>`),
    pressed: p => sv('0 0 200 100', `${R(3, i => `<g class="pop-in" style="animation-delay:${i * .3}s"><path d="M${50 + i * 50} 90 q${i % 2 ? -20 : 20} -30 0 -60" stroke="#7c8a5c" stroke-width="2" fill="none"/>${flower(50 + i * 50, 30, 10, i % 2 ? p.acc : p.acc2, '#f3d27a', 5)}</g>`)}`),
    vine: p => sv('0 0 200 60', `${vine('M0 30 C40 0 60 60 100 30 C140 0 160 60 200 30', '#7c8a5c', '#7c8a5c')}`),
    sun: p => sv('0 0 200 120', `<g class="glow"><circle cx="100" cy="70" r="34" fill="#ffd27a"/></g>${rays(100, 70, 16, 70, '#ffd27a', .4)}`),
    lights: p => sv('0 0 200 60', `<path d="M0 10 Q100 50 200 10" stroke="#5c4a3a" fill="none"/>${R(9, i => { const t = (i + .5) / 9, x = t * 200, y = 10 + 160 * t * (1 - t) * .25 * 4 / 4; return `<g class="bulb" style="animation-delay:${-i * .3}s"><circle cx="${f1(x)}" cy="${f1(y + 8)}" r="9" fill="#ffd27a" opacity=".3"/><ellipse cx="${f1(x)}" cy="${f1(y + 8)}" rx="3.5" ry="5" fill="#ffe7a8"/></g>`; })}`),
    tape: p => sv('0 0 200 40', `<rect x="60" y="6" width="80" height="22" fill="#efe1c6" opacity=".85" transform="rotate(-4 100 17)"/>`),
    moon: p => sv('0 0 200 140', `<g class="glow"><circle cx="100" cy="70" r="44" fill="#fdf3c7"/></g><circle cx="86" cy="60" r="7" fill="#e9dca8"/><circle cx="112" cy="84" r="10" fill="#e9dca8"/>`),
    titlecard: p => '',
    lamp2: p => '',
    sun2: p => ''
  };

  window.WW = { W, DECO, helpers: { flower, mandala, kolam, paisley, sparkle, star5, lantern, bell, diya, vilakku, jasmine, marigoldBall, toran, archPath, peacock, dove, butterfly, cloud, balloon, ornCorner, sv, R } };
})();
