/* Luxe art direction: premium, classic, aesthetic look for all 25 templates.
   Fine gold line art, jewel and ivory palettes, serif and script typography,
   small flowers that drift and sway. Colours come from CSS variables, so the
   studio palette changes apply to every line. All art is original, drawn in code. */
(function () {
  const WT = window.WT, W = window.WW.W;
  const R = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const f1 = n => (+n).toFixed(1);
  const sv = (vb, inner, cls = '', par = 'xMidYMid slice') => `<svg class="art lx ${cls}" viewBox="${vb}" preserveAspectRatio="${par}" aria-hidden="true">${inner}</svg>`;
  const P = (bg, bg2, ink, acc, acc2) => ({ bg, bg2, ink, acc, acc2 });

  /* ---------- fine-line motifs (classes: lg gold line, lg2 jewel line, lt thin, lf gold fill, lf2 jewel fill, lfp petal fill) ---------- */
  // small five-petal blossom
  const bloom = (x, y, r, d = 0, cls = 'lsway') => `<g class="${cls}" style="animation-delay:${-d}s;transform-origin:${f1(x)}px ${f1(y)}px"><g transform="translate(${f1(x)} ${f1(y)})">${R(5, i => `<ellipse class="lfp" rx="${f1(r * .52)}" ry="${f1(r)}" transform="rotate(${i * 72}) translate(0 ${f1(-r * .78)})"/>`)}<circle class="lf" r="${f1(r * .32)}"/>${R(5, i => `<circle class="lf" r="${f1(r * .07)}" transform="rotate(${i * 72 + 36}) translate(0 ${f1(-r * .5)})"/>`)}</g></g>`;
  // rose drawn as a spiral of petals
  const rose = (x, y, r, d = 0) => `<g class="lsway" style="animation-delay:${-d}s;transform-origin:${f1(x)}px ${f1(y)}px"><g transform="translate(${f1(x)} ${f1(y)})"><circle class="lfp" r="${f1(r)}"/><path class="lg lt" d="M0 0 m${f1(-r * .25)} 0 a${f1(r * .25)} ${f1(r * .25)} 0 1 1 ${f1(r * .5)} 0 a${f1(r * .45)} ${f1(r * .45)} 0 1 1 ${f1(-r * .85)} ${f1(r * .1)} a${f1(r * .7)} ${f1(r * .7)} 0 1 1 ${f1(r * 1.35)} ${f1(-r * .15)} M${f1(-r * .95)} ${f1(r * .3)} q${f1(r * .4)} ${f1(r * .7)} ${f1(r * 1.3)} ${f1(r * .45)}"/></g></g>`;
  // peony: layered petals
  const peony = (x, y, r, d = 0) => `<g class="lsway" style="animation-delay:${-d}s;transform-origin:${f1(x)}px ${f1(y)}px"><g transform="translate(${f1(x)} ${f1(y)})">${R(8, i => `<path class="lfp lo" d="M0 0 Q${f1(r * .55)} ${f1(-r * .5)} 0 ${f1(-r)} Q${f1(-r * .55)} ${f1(-r * .5)} 0 0Z" transform="rotate(${i * 45})"/>`)}${R(6, i => `<path class="lfp" d="M0 0 Q${f1(r * .4)} ${f1(-r * .35)} 0 ${f1(-r * .66)} Q${f1(-r * .4)} ${f1(-r * .35)} 0 0Z" transform="rotate(${i * 60 + 20})"/>`)}<circle class="lf" r="${f1(r * .16)}"/></g></g>`;
  // leaf outline
  const leaf = (x, y, l, a, cls = 'lg') => `<path class="${cls} lleaf" d="M0 0 Q${f1(l * .5)} ${f1(-l * .32)} ${f1(l)} 0 Q${f1(l * .5)} ${f1(l * .32)} 0 0Z M0 0 L${f1(l * .85)} 0" transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})"/>`;
  // a curving stem with leaves and flowers, in local space then placed
  const sprig = (x, y, ang, len, kind = 'bloom', n = 5, fr = 9, d = 0) => {
    const c = [len * .45, -len * .32], q = t => [(2 * (1 - t) * t) * c[0] + t * t * len, (2 * (1 - t) * t) * c[1]];
    const dq = t => [2 * (1 - t) * c[0] + 2 * t * (len - c[0]), 2 * (1 - t) * c[1] - 2 * t * c[1]];
    let s = `<path class="lg" d="M0 0 Q${f1(c[0])} ${f1(c[1])} ${f1(len)} 0"/>`;
    for (let i = 1; i <= n; i++) { const t = i / (n + 1), [px, py] = q(t), [dx, dy] = dq(t), a = Math.atan2(dy, dx) * 57.3; s += leaf(px, py, len * .16, a + (i % 2 ? -38 : 38)); }
    const F = kind === 'rose' ? rose : kind === 'peony' ? peony : bloom;
    const [mx, my] = q(.55);
    s += F(len, 0, fr, d) + F(mx, my - fr * .2, fr * .62, d + 1.3) + bloom(q(.3)[0], q(.3)[1] + 4, fr * .38, d + .7);
    return `<g class="lbranch" style="animation-delay:${-d}s"><g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)})">${s}</g></g>`;
  };
  // floral corner composition (200x200 box, origin top-left)
  const corner = (kind = 'bloom', o = {}) => sv('0 0 200 200', `<g class="ldraw">${o.line !== false ? `<path class="lg lt" d="M6 190 V30 Q6 6 30 6 H190"/><path class="lg lt" d="M14 150 V36 Q14 14 36 14 H150"/>` : ''}</g>${sprig(10, 18, 18, 150, kind, 5, o.r || 11, 0)}${sprig(18, 12, 68, 120, kind, 4, (o.r || 11) * .8, 2)}${o.extra || ''}`, 'lcorner', 'xMinYMin meet');
  // hanging strands (jasmine, bells, lanterns, crystals)
  const strand = (x, y0, len, kind, d) => {
    let s = `<path class="lg lt" d="M${x} ${y0} V${y0 + len}"/>`;
    if (kind === 'jasmine') s += R(Math.floor(len / 12), i => `<circle class="lfw" cx="${x}" cy="${y0 + 8 + i * 12}" r="3.1"/>`) + `<circle class="lf2" cx="${x}" cy="${y0 + len + 4}" r="4"/>`;
    if (kind === 'bell') s += `<path class="lf" d="M${x - 8} ${y0 + len + 13} Q${x - 8} ${y0 + len} ${x} ${y0 + len} Q${x + 8} ${y0 + len} ${x + 8} ${y0 + len + 13}Z"/><circle class="lf" cx="${x}" cy="${y0 + len + 15}" r="2"/>`;
    if (kind === 'lantern') s += `<path class="lg" d="M${x - 7} ${y0 + len} h14 M${x - 8} ${y0 + len + 3} Q${x - 12} ${y0 + len + 16} ${x} ${y0 + len + 26} Q${x + 12} ${y0 + len + 16} ${x + 8} ${y0 + len + 3}Z M${x} ${y0 + len + 3} V${y0 + len + 26}"/><circle class="lglow" cx="${x}" cy="${y0 + len + 14}" r="9"/>`;
    if (kind === 'crystal') s += `<path class="lg" d="M${x} ${y0 + len} l5 8 -5 10 -5 -10z"/>` + R(3, i => `<circle class="lf" cx="${x}" cy="${y0 + 10 + i * (len / 3)}" r="1.4"/>`);
    if (kind === 'marigold') s += R(Math.floor(len / 11), i => `<circle class="${i % 3 === 2 ? 'lfw' : 'lf2'}" cx="${x}" cy="${y0 + 6 + i * 11}" r="4.2"/>`);
    return `<g class="lswing" style="animation-delay:${-d}s;transform-origin:${x}px ${y0}px">${s}</g>`;
  };
  const strands = (kind, xs, y0 = 0, lens = [70, 110, 90]) => xs.map((x, i) => strand(x, y0, lens[i % lens.length], kind, i * .7)).join('');
  // swag garland across the top
  const swag = (y, sag, kind = 'bead') => `<path class="lg" d="M-5 ${y} Q90 ${y + sag} 180 ${y} Q270 ${y + sag} 365 ${y}"/><path class="lg lt" d="M-5 ${y + 6} Q90 ${y + sag + 8} 180 ${y + 6} Q270 ${y + sag + 8} 365 ${y + 6}"/>` + (kind === 'bead' ? R(17, i => { const t = i / 16, half = t < .5 ? t * 2 : (t - .5) * 2, x = -5 + t * 370, yy = y + Math.sin(half * Math.PI) * sag * .5 + 3; return `<circle class="${i % 2 ? 'lf' : 'lf2'}" cx="${f1(x)}" cy="${f1(yy)}" r="${i % 2 ? 2 : 2.8}"/>`; }) : '');
  // fine double-line border with small flourishes
  const border = (inset = 14, r = 0) => `<g class="ldraw"><rect class="lg" x="${inset}" y="${inset}" width="${360 - inset * 2}" height="${640 - inset * 2}" rx="${r}"/><rect class="lg lt" x="${inset + 6}" y="${inset + 6}" width="${360 - inset * 2 - 12}" height="${640 - inset * 2 - 12}" rx="${Math.max(0, r - 4)}"/></g>${[[inset, inset, 0], [360 - inset, inset, 90], [360 - inset, 640 - inset, 180], [inset, 640 - inset, 270]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})"><path class="lg" d="M10 10 q14 0 18 14 q-14 -2 -18 -14z M10 10 q0 14 14 18 q-2 -14 -14 -18z"/><circle class="lf" cx="10" cy="10" r="2.2"/></g>`).join('')}`;
  // arches
  const arch = (type = 'round', x = 34, y = 70, w = 292, h = 540) => {
    const cx = x + w / 2, top = y, sh = y + w * .42;
    const d = type === 'pointed' ? `M${x} ${y + h} V${sh} Q${x} ${top + 30} ${cx} ${top} Q${x + w} ${top + 30} ${x + w} ${sh} V${y + h}`
      : type === 'mughal' ? `M${x} ${y + h} V${sh} C${x} ${top + 70} ${cx - 50} ${top + 60} ${cx - 20} ${top + 26} Q${cx} ${top} ${cx} ${top - 14} Q${cx} ${top} ${cx + 20} ${top + 26} C${cx + 50} ${top + 60} ${x + w} ${top + 70} ${x + w} ${sh} V${y + h}`
        : type === 'scallop' ? `M${x} ${y + h} V${sh} ${R(6, i => { const a0 = Math.PI + i * Math.PI / 6, a1 = a0 + Math.PI / 6, rx = w / 2, ry = w * .42; return `A${f1(rx * .26)} ${f1(ry * .26)} 0 0 1 ${f1(cx + Math.cos(a1) * rx)} ${f1(sh + Math.sin(a1) * ry)} `; })}V${y + h}`
          : `M${x} ${y + h} V${sh} A${w / 2} ${w * .42} 0 0 1 ${x + w} ${sh} V${y + h}`;
    return `<g class="ldraw"><path class="lg" d="${d}"/><path class="lg lt" d="${d}" transform="translate(${cx} ${y + h}) scale(.94 .97) translate(${-cx} ${-(y + h)})"/></g>`;
  };
  // mandala, slowly turning
  const mandala = (cx, cy, r, n = 16, cls = 'lspin') => `<g class="${cls}" style="transform-origin:${cx}px ${cy}px"><g transform="translate(${cx} ${cy})"><circle class="lg" r="${r}"/><circle class="lg lt" r="${f1(r * .93)}"/><circle class="lg lt" r="${f1(r * .5)}"/><circle class="lg lt" r="${f1(r * .22)}"/>${R(n, i => `<path class="lg lt" d="M0 ${f1(-r * .5)} Q${f1(r * .16)} ${f1(-r * .72)} 0 ${f1(-r * .93)} Q${f1(-r * .16)} ${f1(-r * .72)} 0 ${f1(-r * .5)}" transform="rotate(${f1(i * 360 / n)})"/><circle class="lf" r="1.3" transform="rotate(${f1(i * 360 / n + 180 / n)}) translate(0 ${f1(-r * .97)})"/>`)}${R(n / 2, i => `<path class="lg lt" d="M0 ${f1(-r * .22)} Q${f1(r * .12)} ${f1(-r * .36)} 0 ${f1(-r * .5)} Q${f1(-r * .12)} ${f1(-r * .36)} 0 ${f1(-r * .22)}" transform="rotate(${f1(i * 720 / n)})"/>`)}</g></g>`;
  // lotus
  const lotus = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="lg" d="M0 0 Q-10 -26 0 -46 Q10 -26 0 0Z M0 0 Q-24 -16 -28 -38 Q-8 -30 0 0 M0 0 Q24 -16 28 -38 Q8 -30 0 0 M0 0 Q-36 -6 -46 -22 Q-20 -20 0 0 M0 0 Q36 -6 46 -22 Q20 -20 0 0"/><path class="lg lt" d="M-40 4 Q0 14 40 4"/></g>`;
  // paisley
  const paisley = (x, y, s, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path class="lg" d="M0 0 C-22 -4 -26 -34 -6 -44 C14 -54 30 -30 18 -10 C10 4 24 18 34 12 C22 30 6 14 0 0Z"/><path class="lg lt" d="M-2 -8 C-14 -12 -14 -30 -2 -34 C10 -38 18 -22 10 -12"/><circle class="lf" cx="2" cy="-24" r="2.4"/></g>`;
  // peacock feather
  const feather = (x, y, s, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path class="lg" d="M0 0 Q4 -60 0 -120"/>${R(14, i => `<path class="lg lt" d="M${f1(i * .2)} ${-20 - i * 6} q${12 - i * .5} -6 ${16 - i * .6} -18 M${f1(i * .2)} ${-20 - i * 6} q${-12 + i * .5} -6 ${-16 + i * .6} -18"/>`)}<ellipse class="lg" cx="0" cy="-118" rx="12" ry="16"/><ellipse class="lfp" cx="0" cy="-116" rx="6.5" ry="9"/><circle class="lf" cx="0" cy="-114" r="3"/></g>`;
  // tiered temple tower outline
  const gopuram = (cx, base, w, tiers = 6) => { let s = '', y = base; for (let i = 0; i < tiers; i++) { const ww = w * (1 - i * .12), hh = 34 - i * 2; s += `<path class="lg" d="M${f1(cx - ww / 2)} ${y} H${f1(cx + ww / 2)} L${f1(cx + ww / 2 - 6)} ${y - hh} H${f1(cx - ww / 2 + 6)}Z"/>` + R(Math.max(2, 6 - i), k => `<path class="lg lt" d="M${f1(cx - ww / 2 + 14 + k * (ww - 28) / Math.max(1, 5 - i))} ${y - 6} v${-hh + 14} q4 -6 8 0 v${hh - 14}"/>`); y -= hh; } return s + `<path class="lg" d="M${cx - w * .2} ${y} Q${cx} ${y - 40} ${cx + w * .2} ${y}Z"/>${R(5, i => `<path class="lf" d="M${f1(cx - 24 + i * 12)} ${y - 6} l2 -12 2 12z"/>`)}`; };
  // palace domes skyline
  const palace = (y) => `<g class="ldraw">${[[60, 26], [120, 34], [180, 50], [240, 34], [300, 26]].map(([x, r]) => `<path class="lg" d="M${x - r} ${y} V${y - 30} Q${x - r} ${y - 30 - r * 1.3} ${x} ${y - 30 - r * 1.7} Q${x + r} ${y - 30 - r * 1.3} ${x + r} ${y - 30} V${y}"/><path class="lg lt" d="M${x} ${y - 30 - r * 1.7} v-14"/><circle class="lf" cx="${x}" cy="${y - 46 - r * 1.7}" r="2.2"/>${R(3, k => `<path class="lg lt" d="M${x - r * .6 + k * r * .6 - 5} ${y} v-16 q5 -8 10 0 v16"/>`)}`).join('')}<path class="lg" d="M10 ${y} H350"/></g>${R(26, i => `<circle class="lglint" style="animation-delay:${-(i * .41) % 3}s" cx="${18 + i * 12.8}" cy="${y - 8 - (i % 3) * 10}" r="1.2"/>`)}`;
  // jharokha window (balcony) outline
  const jharokha = (cx, y, w) => `<g class="ldraw"><path class="lg" d="M${cx - w / 2} ${y + w} V${y + w * .4} Q${cx - w / 2} ${y} ${cx} ${y - w * .12} Q${cx + w / 2} ${y} ${cx + w / 2} ${y + w * .4} V${y + w}"/>${R(5, i => `<path class="lg lt" d="M${f1(cx - w / 2 + 8 + i * (w - 16) / 4)} ${y + w} v${-w * .45}"/>`)}<path class="lg" d="M${cx - w / 2 - 10} ${y + w} H${cx + w / 2 + 10} M${cx - w / 2 - 6} ${y + w + 8} H${cx + w / 2 + 6}"/>${R(6, i => `<path class="lg lt" d="M${f1(cx - w / 2 + i * w / 5)} ${y + w + 8} q${f1(w / 10)} 14 ${f1(w / 5)} 0"/>`)}</g>`;
  // crescent and star
  const crescent = (x, y, r) => `<g class="lglow2"><path class="lf" d="M${x + r * .3} ${y - r} A${r} ${r} 0 1 0 ${x + r * .3} ${y + r} A${r * .78} ${r * .78} 0 1 1 ${x + r * .3} ${y - r}Z"/></g><path class="lf lglint" d="M${x + r * .9} ${y - r * .5} l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z"/>`;
  // rose window
  const roseWindow = (cx, cy, r) => `<g transform="translate(${cx} ${cy})"><circle class="lg" r="${r}"/><circle class="lg lt" r="${r * .3}"/>${R(12, i => `<path class="lg lt" d="M0 ${-r * .3} Q${r * .26} ${-r * .62} 0 ${-r * .96} Q${-r * .26} ${-r * .62} 0 ${-r * .3}" transform="rotate(${i * 30})"/>`)}<circle class="lfp lo" r="${r * .26}"/></g>`;
  const dove = (x, y, s, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})"><path class="lg" d="M0 0 Q12 -4 22 -2 Q30 -16 44 -26 Q38 -10 34 -2 Q42 0 48 6 Q34 8 22 6 Q10 8 0 0Z M44 -26 Q40 -14 30 -6"/><circle class="lf" cx="5" cy="-1" r="1"/></g>`;
  const sun = (cx, cy, r) => `${glow(cx, cy, r * 2.4)}<circle class="lg" cx="${cx}" cy="${cy}" r="${r}"/><g class="lspin" style="transform-origin:${cx}px ${cy}px">${R(24, i => `<path class="lg lt" d="M${f1(cx + Math.cos(i * .2618) * r * 1.25)} ${f1(cy + Math.sin(i * .2618) * r * 1.25)} L${f1(cx + Math.cos(i * .2618) * r * (i % 2 ? 1.6 : 1.9))} ${f1(cy + Math.sin(i * .2618) * r * (i % 2 ? 1.6 : 1.9))}"/>`)}</g>`;
  const moon = (cx, cy, r) => `${glow(cx, cy, r * 2.6)}<circle class="lfm" cx="${cx}" cy="${cy}" r="${r}"/><circle class="lg lt" cx="${cx}" cy="${cy}" r="${r * 1.18}"/>`;
  const starfield = (n, h, seed = 3) => R(n, i => `<circle class="lglint" style="animation-delay:${-((i * .53) % 4)}s" cx="${(i * 97 * seed + 11) % 360}" cy="${(i * 61 * seed + 7) % h}" r="${.6 + (i % 4) * .35}"/>`);
  const bokeh = (n, seed = 1) => R(n, i => `<circle class="lbokeh" style="animation-delay:${-i * 1.3}s" cx="${(i * 83 * seed + 30) % 360}" cy="${(i * 137 * seed + 40) % 640}" r="${10 + (i * 7) % 26}"/>`);
  const kalash = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="lg" d="M-14 0 Q-22 -16 -12 -28 H12 Q22 -16 14 0Z M-10 -28 V-34 H10 V-28"/>${R(5, i => `<path class="lg lt" d="M0 -34 q${-14 + i * 7} -10 ${-18 + i * 9} -20"/>`)}<circle class="lf" cx="0" cy="-46" r="6"/></g>`;
  const lamp = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="lg" d="M-20 0 H20 L12 -8 H-12Z M0 -8 V-70 M-14 -40 H14 M-10 -60 H10"/><path class="lg" d="M-14 -40 q-6 -6 0 -8 M14 -40 q6 -6 0 -8"/>${[-14, 0, 14].map(dx => `<ellipse class="lflame" cx="${dx}" cy="${dx ? -52 : -78}" rx="2.6" ry="6"/>`).join('')}</g>`;
  const champagne = (x, y, s, a) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path class="lg" d="M-12 -70 Q-14 -40 0 -32 Q14 -40 12 -70Z M0 -32 V0 M-12 0 H12"/>${R(5, i => `<circle class="lg lt lbub" style="animation-delay:${-i * .6}s" cx="${-6 + (i * 5) % 12}" cy="${-40 - i * 6}" r="1.4"/>`)}</g>`;
  const eucalyptus = (x, y, ang, len, d = 0) => `<g class="lbranch" style="animation-delay:${-d}s"><g transform="translate(${x} ${y}) rotate(${ang})"><path class="lg" d="M0 0 Q${len * .5} ${-len * .1} ${len} 0"/>${R(8, i => { const t = (i + 1) / 9, px = t * len, py = -len * .1 * 4 * t * (1 - t) * .5; return `<ellipse class="lg lfl" cx="${f1(px)}" cy="${f1(py + (i % 2 ? 9 : -9))}" rx="7" ry="5.4"/>`; })}</g></g>`;
  const filmEdge = () => `<rect class="lfi" x="0" y="0" width="18" height="640"/><rect class="lfi" x="342" y="0" width="18" height="640"/>${R(20, i => `<rect class="lfb" x="5" y="${6 + i * 32}" width="8" height="14" rx="2"/><rect class="lfb" x="347" y="${6 + i * 32}" width="8" height="14" rx="2"/>`)}`;
  const damask = (id, op = .07) => `<defs><pattern id="dm-${id}" width="60" height="72" patternUnits="userSpaceOnUse"><g class="lg lt" opacity="1"><path d="M30 8 Q40 20 30 34 Q20 20 30 8Z M30 34 Q44 40 50 56 Q36 52 30 34 M30 34 Q16 40 10 56 Q24 52 30 34 M30 34 V64"/><circle cx="0" cy="0" r="2"/><circle cx="60" cy="0" r="2"/><circle cx="0" cy="72" r="2"/><circle cx="60" cy="72" r="2"/></g></pattern></defs><rect width="360" height="640" fill="url(#dm-${id})" opacity="${op}"/>`;
  const glow = (cx, cy, r) => R(12, i => `<circle class="lhalo" cx="${cx}" cy="${cy}" r="${f1(r * (1 - i * .075))}"/>`);
  const crest = (kind) => sv('0 0 200 90', `<g class="ldraw"><path class="lg" d="M10 60 Q60 60 84 44 M190 60 Q140 60 116 44"/><path class="lg lt" d="M30 68 Q70 66 90 56 M170 68 Q130 66 110 56"/></g>${kind === 'lotus' ? lotus(100, 62, .8) : kind === 'crescent' ? crescent(100, 38, 16) : kind === 'dove' ? dove(76, 44, .9) : kind === 'kalash' ? kalash(100, 70, .9) : kind === 'feather' ? feather(100, 82, .45) : kind === 'rose' ? rose(100, 40, 14) : kind === 'paisley' ? paisley(100, 56, .7) : kind === 'sun' ? sun(100, 44, 10) : kind === 'moon' ? moon(100, 42, 14) : bloom(100, 42, 14)}`, 'lcrest', 'xMidYMid meet');

  /* ---------- the 25 designs ---------- */
  // fl: colours of the small drifting flowers; c: corner flower kind; motifs drawn in back / mid / front
  const D = {
    chibi: { name: 'Blush Peony', group: 'cute', p: P('#f6e0de', '#fcefed', '#4b2530', '#a8645f', '#e6aeb3'), fh: 'Pinyon Script', fb: 'Cormorant Garamond', fl: ['#e7939d', '#f5c6cb', '#fff5f3'], c: 'peony', open: 'bloom', ta: 'hand', plate: 'lux', fx: [['blossom', 12], ['gilt', 10]], grade: ['soft', 'sheen'], photo: 'cascade', frame: 'gold', crest: 'bloom',
      back: id => damask(id) + glow(180, 300, 260), mid: () => arch('round', 40, 80, 280, 520) + border(12, 6), top: () => '', hang: null },
    lovebirds: { name: 'Ivory Doves', group: 'cute', p: P('#e4ecf4', '#f4f7fb', '#1f2f47', '#6a84a6', '#b9c9de'), fh: 'Cormorant Garamond', fb: 'Cormorant Garamond', fl: ['#ffffff', '#dce6f2', '#c4d4e9'], c: 'bloom', open: 'doves', ta: 'rise', plate: 'lux', fx: [['blossom', 9], ['feathers', 4], ['gilt', 8]], grade: ['soft', 'rays'], photo: 'ovals', frame: 'white', crest: 'dove',
      back: id => damask(id, .05) + glow(180, 160, 220), mid: () => arch('pointed', 40, 90, 280, 510) + dove(118, 70, 1) + dove(242, 70, 1, true) + border(12) },
    bunny: { name: 'Sage Garden', group: 'cute', p: P('#d8e2cd', '#ecf1e5', '#22301f', '#56724a', '#c48c8b'), fh: 'Italiana', fb: 'Cormorant Garamond', fl: ['#e8c1bf', '#ffffff', '#b5cba4'], c: 'rose', open: 'mist', ta: 'rise', plate: 'luxarch', fx: [['blossom', 12], ['leaves', 4]], grade: ['soft'], photo: 'collage', frame: 'white', crest: 'rose',
      back: id => damask(id, .05) + glow(180, 320, 260) + eucalyptus(-10, 600, -40, 200, 1) + eucalyptus(370, 600, -140, 200, 2), mid: () => arch('round', 46, 96, 268, 500) },
    icecream: { name: 'Champagne Toast', group: 'cute', p: P('#ecd6b4', '#f7ead6', '#3a2713', '#9c6e28', '#d6aa60'), fh: 'Bodoni Moda', fb: 'Cormorant Garamond', fl: ['#f2d39e', '#fff6e6', '#dfb873'], c: 'bloom', open: 'gold', ta: 'shimmer', plate: 'lux', fx: [['gilt', 22], ['bubbles', 6]], grade: ['soft', 'sheen'], photo: 'fan', frame: 'gold', crest: 'bloom',
      back: id => damask(id, .05) + glow(180, 240, 240), mid: () => border(12) + champagne(150, 600, .9, -10) + champagne(210, 600, .9, 10) + `<g class="ldraw"><path class="lg lt" d="M60 80 H300 M90 90 H270"/></g>` },
    plane: { name: 'Love Letters', group: 'cute', p: P('#4a1521', '#5f1d2c', '#f7e8dc', '#dcb27b', '#c65a6a'), fh: 'Pinyon Script', fb: 'Libre Baskerville', fl: ['#e58b98', '#f7d6cd', '#fff3e8'], c: 'rose', open: 'envelope', ta: 'hand', plate: 'luxpaper', fx: [['rosepetal', 10], ['gilt', 6]], grade: ['soft', 'grain'], photo: 'polaroid', frame: 'polaroid', crest: 'rose',
      back: id => damask(id, .04) + `<g class="lg lt" opacity=".5">${R(9, i => `<path d="M30 ${120 + i * 50} H330"/>`)}</g>`, mid: () => border(16) + `<g transform="translate(292 70) rotate(8)"><rect class="lg" x="-26" y="-30" width="52" height="60" stroke-dasharray="3 3"/>${rose(0, -2, 12)}</g>` },
    teddy: { name: 'Midnight Roses', group: 'cute', p: P('#1a1316', '#271a20', '#f4e8e1', '#c9a46a', '#8f2f45'), fh: 'Playfair Display', fb: 'Cormorant Garamond', fl: ['#9e3650', '#c4566f', '#e9b8a8'], c: 'rose', open: 'curtains', ta: 'shimmer', plate: 'lux', fx: [['rosepetal', 14], ['gilt', 10]], grade: ['vignette', 'velvet'], photo: 'frame3d', frame: 'gold', crest: 'rose',
      back: id => damask(id, .06) + glow(180, 300, 240), mid: () => arch('scallop', 40, 90, 280, 510) + border(12, 4) },
    castle: { name: 'Storybook', group: 'cute', p: P('#141a31', '#212a4a', '#f4ecdc', '#d1ae6c', '#9fb2d4'), fh: 'Cinzel Decorative', fb: 'Cormorant Garamond', fl: ['#f3e3c3', '#c9d6ee', '#fffaf2'], c: 'bloom', open: 'book', ta: 'shimmer', plate: 'luxarch', fx: [['fairy', 12], ['gilt', 14]], grade: ['vignette', 'glow'], photo: 'reel', frame: 'gold', crest: 'moon',
      back: id => starfield(60, 640) + glow(180, 140, 200), mid: () => palace(560) + arch('pointed', 44, 96, 272, 440) },

    gopuram: { name: 'Temple Gold', group: 'temple', p: P('#4b0f15', '#661820', '#f8e8c8', '#d6b25a', '#f2e3b8'), fh: 'Cinzel', fb: 'Cormorant Garamond', fl: ['#fffaf0', '#f6e6b8', '#f0a24a'], c: 'bloom', open: 'mandala', ta: 'shimmer', plate: 'luxarch', fx: [['jasmine', 9], ['goldleaf', 5], ['gilt', 10]], grade: ['vignette', 'warm', 'glow'], photo: 'arch', frame: 'temple', crest: 'kalash', hang: 'jasmine',
      back: id => damask(id, .06) + glow(180, 200, 230) + mandala(180, 210, 150, 24), mid: () => `<g class="ldraw" opacity=".9">${gopuram(180, 150, 170, 5)}</g>` + arch('pointed', 36, 160, 288, 450) + border(10) },
    kerala: { name: 'Kasavu Ivory', group: 'temple', p: P('#f7f1e3', '#fdf9ef', '#2b281d', '#b8902f', '#3f6b4f'), fh: 'Cormorant Garamond', fb: 'Cormorant Garamond', fl: ['#fffaf0', '#f3e4b5', '#ffffff'], c: 'bloom', open: 'scroll', ta: 'rise', plate: 'lux', fx: [['jasmine', 10], ['gilt', 8]], grade: ['soft', 'warm'], photo: 'cascade', frame: 'gold', crest: 'lotus', hang: 'jasmine',
      back: id => `<rect class="lf" x="0" y="0" width="16" height="640" opacity=".9"/><rect class="lf" x="344" y="0" width="16" height="640" opacity=".9"/><rect class="lf" x="20" y="0" width="3" height="640"/><rect class="lf" x="337" y="0" width="3" height="640"/>` + glow(180, 300, 240), mid: () => lamp(60, 600, 1) + lamp(300, 600, 1) + lotus(180, 600, 1.1) + `<g class="ldraw"><path class="lg lt" d="M40 70 H320"/></g>` },
    telugu: { name: 'Kalyanam', group: 'temple', p: P('#fcf5e7', '#fffbf2', '#46161a', '#b18a3a', '#a3242f'), fh: 'Cinzel', fb: 'Cormorant Garamond', fl: ['#c23b45', '#f2c46d', '#fffaf2'], c: 'bloom', open: 'cloth', ta: 'rise', plate: 'luxarch', fx: [['blossom', 10], ['goldleaf', 6]], grade: ['soft', 'warm'], photo: 'arch', frame: 'temple', crest: 'kalash', hang: 'marigold',
      back: id => damask(id, .06) + mandala(180, 330, 170, 20), mid: () => `<g class="ldraw"><path class="lg" d="M40 620 V120 M320 620 V120 M30 120 H330 M30 110 H330"/>${R(7, i => `<path class="lg lt" d="M${50 + i * 43} 120 q21 30 43 0"/>`)}</g>` + kalash(60, 616, 1) + kalash(300, 616, 1) },
    mysore: { name: 'Palace Nights', group: 'temple', p: P('#0e1325', '#1a2140', '#f3e5c4', '#cfa94e', '#7d3a3a'), fh: 'Cinzel', fb: 'Cormorant Garamond', fl: ['#f3d98d', '#fffaf0', '#e7b6a0'], c: 'bloom', open: 'curtains', ta: 'shimmer', plate: 'luxarch', fx: [['gilt', 22], ['blossom', 6]], grade: ['vignette', 'glow'], photo: 'fan', frame: 'gold', crest: 'crescent',
      back: id => starfield(50, 360) + glow(180, 520, 260), mid: () => palace(600) + arch('mughal', 44, 110, 272, 400) },
    bengali: { name: 'Alpana', group: 'temple', p: P('#f8f1e6', '#fdf9f1', '#4f0d12', '#b0892f', '#ad1a24'), fh: 'Playfair Display', fb: 'Cormorant Garamond', fl: ['#b3202b', '#fffaf2', '#e7b04a'], c: 'bloom', open: 'kolam', ta: 'rise', plate: 'lux', fx: [['rosepetal', 10], ['gilt', 6]], grade: ['soft'], photo: 'circle', frame: 'gold', crest: 'lotus',
      back: id => mandala(180, 320, 200, 32) + mandala(180, 320, 120, 16, 'lspinr'), mid: () => border(14, 0) + `<rect class="lf2" x="0" y="0" width="360" height="8"/><rect class="lf2" x="0" y="632" width="360" height="8"/>` },
    marathi: { name: 'Paithani Silk', group: 'temple', p: P('#2a0f37', '#3b164f', '#f6e8cb', '#d3ab52', '#2f8f83'), fh: 'Cinzel', fb: 'Cormorant Garamond', fl: ['#f3d98d', '#7cc4b8', '#fffaf0'], c: 'bloom', open: 'silk', ta: 'shimmer', plate: 'lux', fx: [['gilt', 16], ['blossom', 8]], grade: ['vignette', 'sheen'], photo: 'magazine', frame: 'gold', crest: 'feather',
      back: id => damask(id, .08) + glow(180, 300, 240), mid: () => feather(30, 640, 1.6, 18) + feather(330, 640, 1.6, -18) + border(12) },
    punjabi: { name: 'Phulkari Gold', group: 'temple', p: P('#fbf3e3', '#fffaf0', '#4b1b0b', '#b8862e', '#b5322a'), fh: 'Playfair Display', fb: 'Cormorant Garamond', fl: ['#e0a03a', '#c0392b', '#fffaf0'], c: 'bloom', open: 'gold', ta: 'rise', plate: 'lux', fx: [['marigold', 6], ['blossom', 6], ['gilt', 8]], grade: ['warm', 'soft'], photo: 'collage', frame: 'gold', crest: 'bloom', hang: 'marigold',
      back: id => `<g opacity=".18">${R(9, r => R(6, c => `<path class="lg" d="M${30 + c * 60} ${40 + r * 70} l12 -14 12 14 -12 14z M${30 + c * 60} ${40 + r * 70} h24"/>`))}</g>` + glow(180, 300, 240), mid: () => border(12) },
    garba: { name: 'Navratri Mirror', group: 'temple', p: P('#1c102e', '#2b1946', '#f7eddd', '#d6b46c', '#c44a6f'), fh: 'Cinzel', fb: 'Cormorant Garamond', fl: ['#e7a0b4', '#f3d98d', '#fffaf0'], c: 'bloom', open: 'gold', ta: 'shimmer', plate: 'lux', fx: [['sparkle', 18], ['blossom', 6]], grade: ['vignette', 'glow'], photo: 'floating', frame: 'gold', crest: 'paisley',
      back: id => mandala(180, 320, 210, 32, 'lspin') + R(40, i => `<circle class="lglint" style="animation-delay:${-(i * .3) % 3}s" cx="${(i * 71) % 360}" cy="${(i * 113) % 640}" r="2"/>`), mid: () => border(12, 8) },
    rajasthani: { name: 'Jharokha Royal', group: 'temple', p: P('#f4e9dc', '#fbf4ea', '#3b1b10', '#a8772f', '#93281f'), fh: 'Cinzel', fb: 'Cormorant Garamond', fl: ['#e7a64a', '#b53a2f', '#fffaf0'], c: 'bloom', open: 'jharokha', ta: 'rise', plate: 'luxarch', fx: [['marigold', 6], ['goldleaf', 6], ['gilt', 6]], grade: ['warm', 'soft'], photo: 'arch', frame: 'gold', crest: 'paisley', hang: 'marigold',
      back: id => damask(id, .06) + glow(180, 300, 240), mid: () => jharokha(180, 60, 150) + arch('mughal', 40, 230, 280, 380) },
    mehndi: { name: 'Mehendi Emerald', group: 'temple', p: P('#1d362b', '#284a3b', '#f5ead4', '#d4ab5c', '#e3b19c'), fh: 'Pinyon Script', fb: 'Cormorant Garamond', fl: ['#f1c27d', '#e9a6a0', '#fffaf0'], c: 'bloom', open: 'henna', ta: 'hand', plate: 'luxarch', fx: [['blossom', 12], ['gilt', 8]], grade: ['vignette', 'warm'], photo: 'circle', frame: 'gold', crest: 'paisley',
      back: id => damask(id, .07) + paisley(50, 560, 1.4, 20) + paisley(310, 560, 1.4, -20) + paisley(60, 110, 1, 160), mid: () => arch('scallop', 40, 90, 280, 510) },
    nikah: { name: 'Emerald Nikah', group: 'temple', p: P('#0c2928', '#123a38', '#f3e9d1', '#d4b04a', '#9cc4b6'), fh: 'Cormorant Garamond', fb: 'Cormorant Garamond', fl: ['#f3e3b3', '#fffaf0', '#c7e0d6'], c: 'bloom', open: 'arabesque', ta: 'shimmer', plate: 'luxarch', fx: [['stars', 18], ['gilt', 8]], grade: ['vignette', 'glow'], photo: 'reel', frame: 'gold', crest: 'crescent', hang: 'lantern',
      back: id => starfield(50, 640) + `<g opacity=".14">${R(6, r => R(5, c => `<path class="lg" d="M${36 + c * 72} ${60 + r * 100} l18 18 -18 18 -18 -18z M${18 + c * 72} ${78 + r * 100} h36 M${36 + c * 72} ${60 + r * 100} v36"/>`))}</g>`, mid: () => arch('mughal', 40, 120, 280, 490) + crescent(180, 64, 18) },
    church: { name: 'White Chapel', group: 'temple', p: P('#f8f7f3', '#ffffff', '#27303f', '#a5895b', '#b9c7d6'), fh: 'Pinyon Script', fb: 'Cormorant Garamond', fl: ['#ffffff', '#eef1f5', '#f1e6d4'], c: 'bloom', open: 'mist', ta: 'hand', plate: 'lux', fx: [['blossom', 10], ['feathers', 3], ['gilt', 6]], grade: ['soft', 'rays'], photo: 'ovals', frame: 'white', crest: 'dove', hang: 'crystal',
      back: id => glow(180, 120, 240) + roseWindow(180, 110, 46), mid: () => arch('pointed', 40, 180, 280, 440) + border(12) },

    film: { name: 'Noir Classic', group: 'aesthetic', p: P('#111111', '#1c1c1c', '#efe8db', '#c6a76a', '#8a8075'), fh: 'Playfair Display', fb: 'Cormorant Garamond', fl: ['#efe8db', '#c6a76a'], c: 'bloom', open: 'leader', ta: 'type', plate: 'luxline', fx: [['dust', 24], ['gilt', 6]], grade: ['grain', 'vignette', 'letterbox', 'flicker'], photo: 'filmstrip', frame: 'film', crest: 'bloom',
      back: id => bokeh(8) + filmEdge(), mid: () => `<g class="ldraw"><path class="lg" d="M40 110 H320 M40 530 H320"/><path class="lg lt" d="M60 118 H300 M60 522 H300"/></g>` },
    pressed: { name: 'Pressed Botanica', group: 'aesthetic', p: P('#f3eee4', '#faf7f0', '#38372f', '#9d8459', '#b37a7a'), fh: 'Italiana', fb: 'Cormorant Garamond', fl: ['#d9a5a5', '#efe2c8', '#b9c4a4'], c: 'rose', open: 'bloom', ta: 'type', plate: 'luxpaper', fx: [['blossom', 10], ['leaves', 4]], grade: ['soft', 'grain'], photo: 'collage', frame: 'white', crest: 'rose',
      back: id => eucalyptus(20, 120, 30, 120, 1) + eucalyptus(340, 520, 210, 120, 2), mid: () => border(16) },
    golden: { name: 'Golden Hour', group: 'aesthetic', p: P('#f5e5d4', '#fbf0e4', '#3a2216', '#b06e3e', '#d9a37a'), fh: 'Cormorant Garamond', fb: 'Cormorant Garamond', fl: ['#f3c7a0', '#fff3e2', '#e9a98a'], c: 'bloom', open: 'flare', ta: 'rise', plate: 'luxglass', fx: [['gilt', 22], ['blossom', 6]], grade: ['warm', 'leak', 'soft', 'flare'], photo: 'cinema', frame: 'none', crest: 'sun',
      back: id => sun(180, 190, 46) + bokeh(6, 2), mid: () => `<g class="ldraw"><path class="lg" d="M0 560 Q90 530 180 556 T360 548"/><path class="lg lt" d="M0 590 Q120 566 220 590 T360 584"/></g>` },
    polaroid: { name: 'Memory Lane', group: 'aesthetic', p: P('#eee8de', '#f8f4ec', '#2e2925', '#9a7a58', '#c7b49a'), fh: 'Cormorant Garamond', fb: 'Cormorant Garamond', fl: ['#e7d4bd', '#fffaf2', '#d9b9a6'], c: 'bloom', open: 'develop', ta: 'hand', plate: 'luxpaper', fx: [['dust', 12], ['blossom', 6]], grade: ['grain', 'warm', 'vignette'], photo: 'polaroid', frame: 'polaroid', crest: 'bloom',
      back: id => `<g opacity=".7">${[[40, 70, -8], [250, 90, 7], [30, 470, 6], [262, 470, -6]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})"><rect class="lfw lshadow" width="80" height="94"/><rect class="lfi" x="7" y="7" width="66" height="62" opacity=".12"/><rect class="lfb" x="26" y="-6" width="28" height="12" opacity=".6"/></g>`).join('')}</g>`, mid: () => '' },
    moon: { name: 'Moonlight', group: 'aesthetic', p: P('#0b1120', '#161f37', '#edf0f7', '#e2d2a4', '#8fa6c8'), fh: 'Italiana', fb: 'Cormorant Garamond', fl: ['#f6f1e2', '#c9d6ee'], c: 'bloom', open: 'moonrise', ta: 'rise', plate: 'luxglass', fx: [['stars', 22], ['fireflies', 8], ['blossom', 4]], grade: ['vignette', 'glow'], photo: 'reel', frame: 'white', crest: 'moon',
      back: id => starfield(90, 640, 5) + moon(270, 120, 34), mid: () => `<g class="ldraw"><path class="lg lt" d="M0 590 Q80 560 160 584 T360 572"/></g>` },

    trailer: { name: 'Premiere', group: 'cinema', p: P('#0a0a0a', '#161514', '#f4f0e8', '#c9a45c', '#7d1f22'), fh: 'Cinzel', fb: 'Cormorant Garamond', fl: ['#c9a45c', '#efe2c4'], c: 'bloom', open: 'slam', ta: 'zoom', plate: 'luxline', fx: [['gilt', 18], ['dust', 14]], grade: ['letterbox', 'grain', 'vignette', 'flare'], photo: 'cinema', frame: 'none', crest: 'sun',
      back: id => `<path class="lbeam" d="M60 -20 L-60 640 H120Z"/><path class="lbeam" style="animation-delay:-3s" d="M300 -20 L240 640 H420Z"/>` + bokeh(6, 3), mid: () => `<g class="ldraw"><path class="lg" d="M30 100 H330 M30 540 H330"/></g>` }
  };

  /* ---------- apply to templates and worlds ---------- */
  const GROUPS = { cute: 'Romantic', temple: 'Traditional', aesthetic: 'Modern aesthetic', cinema: 'Cinematic' };
  Object.assign(WT.GROUPS, GROUPS);
  for (const t of WT.TEMPLATES) {
    const d = D[t.id]; if (!d) continue;
    t.oldName = t.oldName || t.name; t.name = d.name; t.p = d.p; t.fh = d.fh; t.fb = d.fb; t.la = d.ta;
    const w = W[t.id] || (W[t.id] = {});
    const front = { tl: () => corner(d.c, { r: 11 }), br: 'mirror' };
    if (d.hang) front.top = () => sv('0 0 360 160', strands(d.hang, [40, 80, 280, 320], 0, [60, 100, 100, 60]), 'lhang', 'xMidYMin meet');
    Object.assign(w, {
      lux: true, open: d.open, ta: d.ta, plate: d.plate, fx: d.fx, grade: d.grade, photo: d.photo, frame: d.frame, fl: d.fl, tap: 'blossom',
      deco: { cover: 'lx-' + d.crest, couple: 'lx-' + d.crest, date: 'lx-' + d.crest, end: 'lx-' + d.crest },
      back: () => sv('0 0 360 640', d.back(t.id)), mid: () => sv('0 0 360 640', d.mid ? d.mid() : ''), front,
      mood: w.mood
    });
    w.cam = (w.cam || ['push']).map(c => c === 'orbit' ? 'float' : c);
  }
  // crest ornaments for the text panels
  const DECO = window.WW.DECO;
  ['bloom', 'rose', 'lotus', 'dove', 'crescent', 'kalash', 'feather', 'paisley', 'sun', 'moon'].forEach(k => { DECO['lx-' + k] = () => crest(k); });
  // moods in the template list
  const MOOD = { chibi: 'Blush pink peonies and rose gold', lovebirds: 'White doves on powder blue', bunny: 'Deep sage, eucalyptus and dusty rose', icecream: 'Warm champagne and honey gold', plane: 'Wine red love letters and wax seal', teddy: 'Velvet night with falling rose petals', castle: 'Starlit storybook palace', gopuram: 'South Indian temple in gold', kerala: 'Kasavu ivory, lamps and jasmine', telugu: 'Mandapam, kalash and marigold', mysore: 'Palace lights after dark', bengali: 'Red and ivory alpana', marathi: 'Peacock paithani silk', punjabi: 'Phulkari embroidery in gold', garba: 'Mirror work under night lights', rajasthani: 'Sandstone jharokha and marigold', mehndi: 'Henna paisleys on emerald', nikah: 'Crescent, lanterns and arches', church: 'White chapel and lilies', film: 'Black and gold classic cinema', pressed: 'Pressed flowers on linen paper', golden: 'Warm sunset and gold dust', polaroid: 'Instant photos and keepsakes', moon: 'Moonlit night and fireflies', trailer: 'A red-carpet premiere' };
  for (const id in MOOD) if (W[id]) W[id].mood = MOOD[id];
  // fonts used by the new designs (for the studio lists)
  ['Pinyon Script', 'Bodoni Moda', 'Cinzel Decorative', 'Libre Baskerville', 'Italiana', 'Cormorant Garamond'].forEach(f => { if (!WT.FONTS.includes(f)) WT.FONTS.push(f); });
  window.LUXE = { D, corner, sprig, bloom, rose, peony, mandala, crest, border };
})();
