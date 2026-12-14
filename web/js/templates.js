/* 25 cinematic templates: art scenes (SVG with animated parts) + palette + motion settings */
(function () {
  const W = 360, H = 640;

  // small helpers
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const flower = (x, y, r, c, c2) =>
    `<g transform="translate(${x} ${y})">${range(6, i => `<ellipse rx="${r * .55}" ry="${r}" transform="rotate(${i * 60}) translate(0 ${-r * .8})" fill="${c}"/>`)}<circle r="${r * .5}" fill="${c2}"/></g>`;
  const palm = (x, y, s, c, d) =>
    `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 Q6 -60 2 -120" stroke="${d}" stroke-width="7" fill="none"/><g class="sway" style="transform-origin:2px -120px">${range(6, i => `<path d="M2 -120 Q${-50 + i * 20} ${-150 + (i % 2) * 10} ${-70 + i * 28} ${-100 + (i % 3) * 8}" stroke="${c}" stroke-width="9" fill="none" stroke-linecap="round"/>`)}</g></g>`;
  const diya = (x, y, c) =>
    `<g transform="translate(${x} ${y})"><path d="M-14 0 Q0 14 14 0 Z" fill="${c}"/><ellipse class="flame" cx="0" cy="-6" rx="4" ry="9" fill="#ffcf4a"/><ellipse class="flame" cx="0" cy="-4" rx="2" ry="5" fill="#fff6c9"/></g>`;
  const bell = (x, y, c, d = 0) =>
    `<g transform="translate(${x} ${y})"><line x1="0" y1="-30" x2="0" y2="0" stroke="${c}" stroke-width="1.5"/><g class="swing" style="animation-delay:${d}s"><path d="M-10 14 Q-10 0 0 0 Q10 0 10 14 Z" fill="${c}"/><circle cy="16" r="3" fill="${c}"/></g></g>`;
  const garland = (x1, x2, y, sag, c1, c2) => {
    let s = '', n = 12;
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = x1 + (x2 - x1) * t, yy = y + Math.sin(t * Math.PI) * sag;
      s += `<circle cx="${x.toFixed(1)}" cy="${yy.toFixed(1)}" r="6" fill="${i % 2 ? c1 : c2}"/>`;
    }
    return `<g class="sway-s">${s}</g>`;
  };
  const lantern = (x, y, c, d = 0) =>
    `<g transform="translate(${x} ${y})"><line y1="-40" y2="0" stroke="${c}" stroke-width="1"/><g class="swing" style="animation-delay:${d}s"><rect x="-9" y="0" width="18" height="6" fill="${c}"/><path d="M-12 6 Q-14 22 0 34 Q14 22 12 6Z" fill="${c}" opacity=".85"/><ellipse class="glow" cx="0" cy="20" rx="6" ry="9" fill="#fff3b0"/></g></g>`;
  const cloud = (x, y, s, c) => `<g class="drift"><g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="40" ry="16" fill="${c}"/><ellipse cx="-18" cy="-10" rx="20" ry="16" fill="${c}"/><ellipse cx="14" cy="-14" rx="22" ry="18" fill="${c}"/></g></g>`;
  const hill = (y, c, amp = 30) => `<path d="M0 ${y} Q90 ${y - amp} 180 ${y} T360 ${y} V640 H0Z" fill="${c}"/>`;
  const star = (x, y, r, c) => `<g transform="translate(${x} ${y})"><path d="M0 ${-r} L${r * .3} ${-r * .3} L${r} 0 L${r * .3} ${r * .3} L0 ${r} L${-r * .3} ${r * .3} L${-r} 0 L${-r * .3} ${-r * .3}Z" fill="${c}"/></g>`;
  const heart = (x, y, s, c, cls = '') => `<g transform="translate(${x} ${y}) scale(${s})"><path class="${cls}" d="M0 6 C-10 -4 -20 4 -10 14 L0 24 L10 14 C20 4 10 -4 0 6Z" fill="${c}"/></g>`;

  // ---------- scenes ----------
  const ART = {
    cuteCouple: p => `${hill(520, p.acc2, 20)}${hill(560, p.acc, 10)}
      <g class="walk-in">
        <g transform="translate(130 420)"><circle cy="-70" r="26" fill="#ffd9c2"/><path d="M-26 -78 Q0 -110 26 -78 Q20 -96 0 -98 Q-20 -96 -26 -78Z" fill="#3b2418"/><circle cx="-8" cy="-70" r="3" fill="#2b1a12"/><circle cx="8" cy="-70" r="3" fill="#2b1a12"/><path d="M-6 -60 Q0 -55 6 -60" stroke="#c0392b" stroke-width="2" fill="none"/><rect x="-20" y="-44" width="40" height="52" rx="8" fill="#1f2a44"/><path d="M-6 -44 L0 -30 L6 -44" fill="#fff"/><rect x="-16" y="8" width="12" height="20" fill="#1f2a44"/><rect x="4" y="8" width="12" height="20" fill="#1f2a44"/><g class="wave" style="transform-origin:20px -38px"><rect x="18" y="-42" width="8" height="30" rx="4" fill="#1f2a44"/></g></g>
        <g transform="translate(230 420)"><circle cy="-70" r="26" fill="#ffe1cf"/><path d="M-28 -66 Q-30 -104 0 -100 Q30 -104 28 -66 Q26 -40 22 -30 L18 -70 Q0 -90 -18 -70 L-22 -30 Q-26 -40 -28 -66Z" fill="#4a2a1a"/><circle cx="-8" cy="-70" r="3" fill="#2b1a12"/><circle cx="8" cy="-70" r="3" fill="#2b1a12"/><circle cx="-14" cy="-62" r="4" fill="#ff9fb2" opacity=".7"/><circle cx="14" cy="-62" r="4" fill="#ff9fb2" opacity=".7"/><path d="M-6 -60 Q0 -55 6 -60" stroke="#c0392b" stroke-width="2" fill="none"/><path d="M-18 -44 L18 -44 L38 28 L-38 28Z" fill="${p.acc}"/><path d="M-18 -44 L18 -44 L24 -10 L-24 -10Z" fill="#fff" opacity=".35"/>${flower(0, -96, 6, '#fff', p.acc2)}</g>
      </g>
      ${heart(170, 300, 1.3, p.acc, 'pop')}${heart(196, 270, .9, p.acc2, 'pop d2')}${heart(150, 260, .7, p.acc, 'pop d3')}`,
    birds: p => `${cloud(80, 140, 1, '#ffffffcc')}${cloud(280, 220, .8, '#ffffffaa')}${hill(560, p.acc2, 26)}
      <g class="fly-pair">
        <g transform="translate(110 300)"><ellipse rx="22" ry="15" fill="${p.acc}"/><circle cx="18" cy="-10" r="10" fill="${p.acc}"/><path d="M26 -10 l10 3 -10 3z" fill="#f4a72b"/><circle cx="21" cy="-12" r="2" fill="#222"/><path class="flap" d="M-4 -4 Q-20 -40 -34 -14 Z" fill="${p.acc2}"/></g>
        <g transform="translate(250 300) scale(-1 1)"><ellipse rx="22" ry="15" fill="${p.ink}"/><circle cx="18" cy="-10" r="10" fill="${p.ink}"/><path d="M26 -10 l10 3 -10 3z" fill="#f4a72b"/><circle cx="21" cy="-12" r="2" fill="#fff"/><path class="flap" d="M-4 -4 Q-20 -40 -34 -14 Z" fill="${p.acc2}"/></g>
        <path class="draw" d="M130 296 Q180 340 230 296" stroke="${p.acc}" stroke-width="4" fill="none"/>
        ${heart(180, 318, .9, p.acc, 'pop')}
      </g>`,
    bunnies: p => `${hill(500, p.acc2, 24)}${range(7, i => flower(20 + i * 54, 540 + (i % 2) * 20, 9, i % 2 ? p.acc : '#fff', '#f7c948'))}
      ${[90, 270].map((x, k) => `<g transform="translate(${x} 470)"><g class="hop" style="animation-delay:${k * .4}s"><ellipse cx="0" cy="0" rx="26" ry="22" fill="#fff"/><circle cx="${k ? -18 : 18}" cy="-20" r="15" fill="#fff"/><ellipse cx="${k ? -24 : 12}" cy="-48" rx="5" ry="16" fill="#fff"/><ellipse cx="${k ? -12 : 24}" cy="-48" rx="5" ry="16" fill="#fff"/><ellipse cx="${k ? -24 : 12}" cy="-48" rx="2.5" ry="11" fill="#ffc2d1"/><circle cx="${k ? -22 : 22}" cy="-22" r="2" fill="#222"/><circle cx="${k ? 24 : -24}" cy="4" r="6" fill="#fff"/></g></g>`).join('')}
      <g transform="translate(180 360)"><g class="flip-y"><rect x="-4" y="0" width="8" height="90" fill="#8b5a2b"/><rect x="-56" y="-30" width="112" height="44" rx="8" fill="#f4a261"/><text y="0" text-anchor="middle" font-size="16" fill="#5a2e0f" font-family="var(--fh)">This way</text></g></g>`,
    icecream: p => `${range(5, i => `<circle cx="${40 + i * 70}" cy="${120 + (i % 2) * 40}" r="${6 + i}" fill="#fff" opacity=".5" class="bob" style="animation-delay:${i * .3}s"/>`)}
      <g transform="translate(180 430)"><path d="M-46 0 L0 150 L46 0Z" fill="#e2a65b"/>${range(5, i => `<path d="M${-40 + i * 18} 0 L${-10 + i * 6} 120" stroke="#c4843d" stroke-width="2"/>`)}
      ${[[p.acc, 0], ['#fff4d6', 1], [p.acc2, 2]].map(([c, i]) => `<g class="drop-in" style="animation-delay:${.4 + i * .5}s"><circle cy="${-30 - i * 52}" r="${46 - i * 4}" fill="${c}"/><circle cx="-14" cy="${-44 - i * 52}" r="6" fill="#fff" opacity=".5"/></g>`).join('')}
      <circle class="drop-in" style="animation-delay:2s" cy="-176" r="10" fill="#d62828"/></g>`,
    plane: p => `${cloud(70, 160, 1, '#fff')}${cloud(290, 120, .7, '#fff')}${cloud(220, 470, 1.2, '#ffffffbb')}
      <path class="draw slow" d="M-20 420 Q120 300 200 360 T380 220" stroke="${p.acc}" stroke-width="2" stroke-dasharray="6 8" fill="none"/>
      <g class="fly-across"><path d="M0 0 L60 20 L0 40 L12 20Z" fill="#fff" stroke="${p.ink}" stroke-width="1.5"/><path d="M12 20 L60 20 L20 30Z" fill="${p.acc2}"/></g>`,
    teddy: p => `${[[90, p.acc], [140, p.acc2], [230, '#ffd166'], [280, p.acc]].map(([x, c], i) => `<g class="bob" style="animation-delay:${i * .4}s"><ellipse cx="${x}" cy="${180 + (i % 2) * 30}" rx="24" ry="30" fill="${c}"/><path d="M${x} ${210 + (i % 2) * 30} Q${x + 8} ${300} 180 360" stroke="#fff" stroke-width="1.2" fill="none"/></g>`).join('')}
      <g transform="translate(180 430)"><g class="float-down"><circle cx="-34" cy="-70" r="16" fill="#a0673b"/><circle cx="34" cy="-70" r="16" fill="#a0673b"/><circle cy="-46" r="42" fill="#b97a46"/><ellipse cy="-34" rx="18" ry="14" fill="#e9c39b"/><circle cx="-14" cy="-56" r="4" fill="#2b1a12"/><circle cx="14" cy="-56" r="4" fill="#2b1a12"/><circle cy="-40" r="5" fill="#2b1a12"/><ellipse cy="40" rx="50" ry="46" fill="#b97a46"/><ellipse cy="46" rx="30" ry="30" fill="#e9c39b"/>${heart(0, 30, 1.2, p.acc)}</g></g>`,
    castle: p => `${range(3, i => `<g transform="translate(${80 + i * 100} ${130 + (i % 2) * 50})"><g class="burst" style="animation-delay:${i * .9}s">${range(10, k => `<line x1="0" y1="0" x2="${Math.cos(k * .628) * 28}" y2="${Math.sin(k * .628) * 28}" stroke="${[p.acc, p.acc2, '#ffd166'][i]}" stroke-width="3" stroke-linecap="round"/>`)}</g></g>`)}
      <g transform="translate(0 300)"><rect x="70" y="80" width="220" height="200" fill="${p.acc2}"/>${[70, 150, 250].map((x, i) => `<rect x="${x}" y="${i === 1 ? 0 : 40}" width="${i === 1 ? 60 : 40}" height="${i === 1 ? 280 : 240}" fill="${p.acc2}"/><path d="M${x - 6} ${i === 1 ? 0 : 40} L${x + (i === 1 ? 30 : 20)} ${i === 1 ? -60 : -10} L${x + (i === 1 ? 66 : 46)} ${i === 1 ? 0 : 40}Z" fill="${p.acc}"/><rect class="blink" style="animation-delay:${i * .5}s" x="${x + (i === 1 ? 22 : 14)}" y="${i === 1 ? 40 : 70}" width="14" height="20" rx="7" fill="#ffe08a"/>`).join('')}
      <path d="M150 280 V220 Q180 190 210 220 V280Z" fill="#5a3a2a"/><g class="gate-l"><path d="M150 280 V220 Q165 205 180 202 V280Z" fill="#8a5a3a"/></g><g class="gate-r"><path d="M210 280 V220 Q195 205 180 202 V280Z" fill="#8a5a3a"/></g></g>`,
    gopuram: p => `<g opacity=".28"><circle class="glow" cx="180" cy="200" r="120" fill="${p.acc2}"/></g>
      <g class="rise-up">${range(7, i => { const w = 220 - i * 26, y = 560 - i * 50; return `<rect x="${180 - w / 2}" y="${y - 50}" width="${w}" height="50" fill="${i % 2 ? p.acc : p.acc2}"/><rect x="${180 - w / 2 + 6}" y="${y - 44}" width="${w - 12}" height="6" fill="${p.ink}" opacity=".25"/>${range(Math.max(1, Math.floor(w / 30)), k => `<rect x="${180 - w / 2 + 10 + k * 30}" y="${y - 34}" width="12" height="22" rx="6" fill="${p.ink}" opacity=".35"/>`)}`; })}
      <path d="M100 210 Q180 150 260 210Z" fill="${p.acc}"/>${range(5, i => `<path d="M${140 + i * 20} 186 l6 -22 6 22z" fill="#f5c542"/>`)}</g>
      ${bell(60, 230, '#f5c542')}${bell(300, 230, '#f5c542', .5)}${garland(20, 340, 270, 40, '#ff8c1a', '#ffd23f')}
      <g class="draw-dots">${range(9, i => `<circle cx="${100 + (i % 3) * 80}" cy="${580 + Math.floor(i / 3) * 20}" r="3" fill="#fff"/>`)}<path class="draw" d="M100 580 Q140 560 180 580 T260 580 M100 620 Q140 600 180 620 T260 620" stroke="#fff" stroke-width="2" fill="none"/></g>`,
    backwaters: p => `<circle class="glow" cx="260" cy="190" r="50" fill="#ffd27a"/>${hill(430, p.acc2, 16)}
      <rect y="440" width="360" height="200" fill="${p.acc}"/>${range(6, i => `<path class="wave-x" style="animation-delay:${i * .3}s" d="M0 ${470 + i * 28} q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#ffffff55" stroke-width="2" fill="none"/>`)}
      ${palm(40, 440, 1.1, '#2f7a3b', '#6b4423')}${palm(320, 440, .9, '#2f7a3b', '#6b4423')}
      <g class="row-boat"><path d="M110 500 Q180 540 250 500 L240 490 L120 490Z" fill="#5a3416"/><path d="M140 490 Q180 440 220 490Z" fill="#c98a3d"/></g>
      ${diya(70, 600, '#c0662b')}${diya(290, 600, '#c0662b')}`,
    mandapam: p => `${range(4, i => `<rect x="${50 + i * 80}" y="260" width="20" height="300" fill="${p.acc2}"/><rect x="${44 + i * 80}" y="550" width="32" height="12" fill="${p.acc}"/>`)}
      <path d="M20 260 L180 150 L340 260Z" fill="${p.acc}"/><rect x="20" y="250" width="320" height="16" fill="${p.acc2}"/>${garland(30, 330, 280, 30, '#ff8c1a', '#fff')}
      <g class="sway" style="transform-origin:20px 560px"><path d="M20 560 Q-10 420 40 330 Q50 450 20 560Z" fill="#3a8d3f"/></g><g class="sway" style="transform-origin:340px 560px;animation-delay:.5s"><path d="M340 560 Q370 420 320 330 Q310 450 340 560Z" fill="#3a8d3f"/></g>
      ${diya(130, 600, '#c0662b')}${diya(230, 600, '#c0662b')}`,
    palace: p => `${range(20, i => `<circle class="tw" style="animation-delay:${(i * .37) % 3}s" cx="${(i * 47) % 360}" cy="${(i * 31) % 200 + 20}" r="1.6" fill="#fff"/>`)}
      <g transform="translate(0 260)"><rect x="40" y="120" width="280" height="200" fill="${p.acc2}"/>${[60, 160, 260].map((x, i) => `<path d="M${x - 10} 120 Q${x + 20} ${i === 1 ? 10 : 50} ${x + 50} 120Z" fill="${p.acc}"/><rect x="${x + 18}" y="${i === 1 ? 0 : 40}" width="4" height="30" fill="${p.acc}"/>`).join('')}
      ${range(12, i => `<circle class="lights" style="animation-delay:${i * .15}s" cx="${50 + i * 24}" cy="125" r="4" fill="#ffe08a"/>`)}${range(5, i => `<path d="M${60 + i * 52} 320 V200 Q${80 + i * 52} 170 ${100 + i * 52} 200 V320Z" fill="${p.ink}" opacity=".25"/>`)}</g>
      <g class="walk-x"><g transform="translate(0 540)"><ellipse rx="44" ry="28" fill="#6f6f78"/><circle cx="40" cy="-10" r="20" fill="#6f6f78"/><path d="M56 0 Q66 30 56 40" stroke="#6f6f78" stroke-width="8" fill="none"/>${[-30, -10, 10, 30].map(x => `<rect x="${x - 5}" y="18" width="10" height="26" fill="#6f6f78"/>`).join('')}<path d="M-20 -28 h40 v14 h-40z" fill="${p.acc}"/></g></g>`,
    alpana: p => `<g transform="translate(180 330)"><g class="spin-slow">${range(3, r => range(12 + r * 6, i => { const a = i / (12 + r * 6) * Math.PI * 2, R = 60 + r * 45; return `<g class="draw-pop" style="animation-delay:${r * .5 + i * .03}s"><ellipse cx="${(Math.cos(a) * R).toFixed(1)}" cy="${(Math.sin(a) * R).toFixed(1)}" rx="${8 + r * 3}" ry="${4 + r}" transform="rotate(${(a * 57.3).toFixed(0)} ${(Math.cos(a) * R).toFixed(1)} ${(Math.sin(a) * R).toFixed(1)})" fill="none" stroke="#fff" stroke-width="2.5"/></g>`; }))}</g>
      <circle r="40" fill="none" stroke="${p.acc}" stroke-width="6"/><circle r="22" fill="${p.acc}"/></g>
      <g transform="translate(180 580)"><g class="bob"><path d="M-30 0 Q-30 -26 0 -30 Q34 -28 30 0 Q10 14 -30 0Z" fill="#fff"/><path d="M-20 -6 Q0 -20 20 -6" stroke="${p.acc}" stroke-width="2" fill="none"/></g></g>`,
    paithani: p => `<rect class="unroll" x="0" y="480" width="360" height="90" fill="${p.acc}"/>${range(9, i => `<g class="unroll-i" style="animation-delay:${.6 + i * .12}s"><path d="M${20 + i * 40} 560 q20 -60 20 -60 q0 0 20 60z" fill="${p.acc2}"/><circle cx="${40 + i * 40}" cy="520" r="6" fill="#ffd166"/></g>`)}
      ${range(7, i => `<g transform="translate(${60 + i * 40} 120)"><g class="swing" style="animation-delay:${i * .2}s"><line y1="0" y2="${70 + (i % 3) * 20}" stroke="#fff" stroke-width="1"/>${range(4, k => `<circle cy="${18 + k * 16}" r="4" fill="#fff"/>`)}</g></g>`)}`,
    phulkari: p => `<g transform="translate(180 330)">${range(25, i => { const x = (i % 5 - 2) * 50, y = (Math.floor(i / 5) - 2) * 50; return `<g transform="translate(${x} ${y})"><g class="stitch" style="animation-delay:${i * .07}s"><path d="M0 -18 L18 0 L0 18 L-18 0Z" fill="${i % 2 ? p.acc : p.acc2}"/><path d="M0 -8 L8 0 L0 8 L-8 0Z" fill="#fff"/></g></g>`; })}</g>
      <g class="shake" transform="translate(180 590)"><rect x="-50" y="-26" width="100" height="52" rx="26" fill="#8b4513"/><ellipse cx="-50" rx="10" ry="26" fill="#f3e0c0"/><ellipse cx="50" rx="10" ry="26" fill="#f3e0c0"/>${range(6, i => `<line x1="${-40 + i * 16}" y1="-26" x2="${-32 + i * 16}" y2="26" stroke="#f5c542" stroke-width="2"/>`)}</g>`,
    garba: p => `${range(14, i => `<circle class="tw" style="animation-delay:${i * .2}s" cx="${(i * 61) % 360}" cy="${(i * 97) % 300 + 40}" r="5" fill="#fff" opacity=".8"/>`)}
      <g transform="translate(180 440)"><g class="spin-slow">${range(6, i => `<g transform="rotate(${i * 60}) translate(0 -90)"><circle cy="-34" r="12" fill="#2b1a12"/><path d="M-18 40 L0 -22 L18 40Z" fill="${i % 2 ? p.acc : p.acc2}"/><path d="M-28 40 Q0 60 28 40Z" fill="${i % 2 ? p.acc2 : p.acc}"/><line class="stick" x1="8" y1="-10" x2="28" y2="-34" stroke="#ffd166" stroke-width="4" stroke-linecap="round"/></g>`)}</g><circle r="20" fill="#ffd166" class="glow"/></g>`,
    rajasthani: p => `${range(4, i => `<g transform="translate(${60 + i * 80} ${110 + (i % 2) * 50})"><g class="kite" style="animation-delay:${i * .6}s"><path d="M0 -18 L14 0 L0 18 L-14 0Z" fill="${[p.acc, p.acc2, '#ffd166', '#2ec4b6'][i]}"/><path d="M0 18 q-6 20 4 40 q-8 20 0 40" stroke="#fff" fill="none"/></g></g>`)}
      <g transform="translate(0 300)"><rect x="30" y="40" width="300" height="300" fill="${p.acc2}"/>${[[80, 70], [180, 40], [280, 70], [80, 190], [180, 190], [280, 190]].map(([x, y], i) => `<path d="M${x - 30} ${y + 70} V${y + 20} Q${x} ${y - 20} ${x + 30} ${y + 20} V${y + 70}Z" fill="${p.acc}"/><g class="shutter" style="animation-delay:${.3 + i * .2}s"><path d="M${x - 24} ${y + 66} V${y + 24} Q${x} ${y - 10} ${x + 24} ${y + 24} V${y + 66}Z" fill="#ffe08a"/></g>`).join('')}</g>
      ${diya(60, 610, '#c0662b')}${diya(180, 610, '#c0662b')}${diya(300, 610, '#c0662b')}`,
    mehndi: p => [-1, 1].map(s => `<g transform="translate(${180 + s * 70} 600) scale(${s} 1)"><path class="draw slow" d="M-30 0 V-170 Q-30 -190 -20 -190 Q-10 -190 -10 -170 V-230 Q-10 -250 0 -250 Q10 -250 10 -230 V-170 V-240 Q10 -260 22 -258 Q32 -256 30 -236 V-160 V-210 Q30 -228 40 -226 Q50 -224 48 -204 V-110 Q60 -150 74 -146 Q86 -140 74 -110 L40 -20 Q30 0 0 0Z" fill="#f2c9a5" stroke="${p.acc}" stroke-width="2.5"/>
        <g class="draw-pop" style="animation-delay:1.4s"><circle cx="5" cy="-100" r="22" fill="none" stroke="${p.acc}" stroke-width="2"/><circle cx="5" cy="-100" r="10" fill="none" stroke="${p.acc}" stroke-width="2"/>${range(8, i => `<circle cx="${5 + Math.cos(i * .785) * 30}" cy="${-100 + Math.sin(i * .785) * 30}" r="3" fill="${p.acc}"/>`)}<path d="M-20 -50 Q5 -30 30 -50 M-20 -40 Q5 -20 30 -40" stroke="${p.acc}" stroke-width="2" fill="none"/></g></g>`).join('') + heart(180, 300, 1.4, p.acc2, 'pop'),
    nikah: p => `<g class="rise-moon"><circle cx="270" cy="140" r="40" fill="#f6e7b0"/><circle cx="286" cy="128" r="36" fill="${p.bg}"/></g>${range(10, i => star(30 + (i * 67) % 320, 40 + (i * 53) % 200, 3 + (i % 3), '#f6e7b0').replace('<path', `<path class="tw" style="animation-delay:${i * .3}s"`))}
      <g transform="translate(0 300)">${[60, 180, 300].map(x => `<path d="M${x - 50} 340 V100 Q${x} 20 ${x + 50} 100 V340" fill="none" stroke="${p.acc}" stroke-width="4"/>`).join('')}<path d="M10 340 H350" stroke="${p.acc}" stroke-width="4"/></g>
      ${lantern(80, 260, p.acc)}${lantern(180, 230, p.acc2, .4)}${lantern(280, 260, p.acc, .8)}
      <g transform="translate(180 520)"><g class="spin-slow">${star(0, 0, 40, 'none').replace('fill="none"', `fill="none" stroke="${p.acc}" stroke-width="2"`)}<rect x="-26" y="-26" width="52" height="52" fill="none" stroke="${p.acc}" stroke-width="2" transform="rotate(45)"/><rect x="-26" y="-26" width="52" height="52" fill="none" stroke="${p.acc}" stroke-width="2"/></g></g>`,
    church: p => `${hill(560, p.acc2, 20)}<g transform="translate(180 320)"><rect x="-80" y="40" width="160" height="200" fill="#fff"/><path d="M-90 40 L0 -40 L90 40Z" fill="${p.acc}"/><rect x="-24" y="-130" width="48" height="110" fill="#fff"/><path d="M-30 -130 L0 -180 L30 -130Z" fill="${p.acc}"/><rect x="-2" y="-210" width="4" height="34" fill="${p.acc}"/><rect x="-12" y="-200" width="24" height="4" fill="${p.acc}"/><g class="swing" style="transform-origin:0 -100px"><path d="M-10 -80 Q-10 -100 0 -100 Q10 -100 10 -80Z" fill="#e7b84b"/></g>
      <circle cy="80" r="22" fill="${p.acc2}"/><path d="M-30 240 V160 Q0 130 30 160 V240Z" fill="#6b4b3a"/><g class="gate-l"><path d="M-30 240 V160 Q-15 146 0 144 V240Z" fill="#8a654f"/></g><g class="gate-r"><path d="M30 240 V160 Q15 146 0 144 V240Z" fill="#8a654f"/></g></g>
      ${range(4, i => `<g transform="translate(${150 + i * 20} 480)"><g class="dove" style="animation-delay:${1 + i * .5}s"><path d="M0 0 Q10 -14 22 -6 Q30 -18 40 -8 Q30 2 20 4 Q10 6 0 0Z" fill="#fff"/></g></g>`)}`,
    filmstrip: p => `<g class="film-run">${range(8, i => `<g transform="translate(${-20 + i * 120} 220)"><rect width="116" height="200" fill="#111"/>${range(6, k => `<rect x="6" y="${10 + k * 32}" width="10" height="14" fill="#f4f1ea"/><rect x="100" y="${10 + k * 32}" width="10" height="14" fill="#f4f1ea"/>`)}<rect x="22" y="12" width="72" height="176" fill="${['#c9a57a', '#8c7a6b', '#d8c3a5', '#a3907c'][i % 4]}"/><circle cx="58" cy="80" r="18" fill="#00000022"/><path d="M30 180 Q58 120 86 180Z" fill="#00000022"/></g>`)}</g>
      <rect class="leak" x="-100" y="0" width="160" height="640" fill="url(#leak)"/>`,
    pressed: p => `<rect x="40" y="100" width="280" height="440" fill="#fffaf2" stroke="${p.acc2}" stroke-width="1"/>${[[70, 140, p.acc], [290, 160, p.acc2], [80, 500, p.acc2], [280, 490, p.acc]].map(([x, y, c], i) => `<g class="drop-in" style="animation-delay:${i * .4}s"><path d="M${x} ${y} q${i % 2 ? -30 : 30} 30 ${i % 2 ? -10 : 10} 70" stroke="#7c8a5c" stroke-width="2" fill="none"/>${flower(x, y, 10, c, '#f3d27a')}${flower(x + (i % 2 ? -18 : 18), y + 30, 6, c, '#f3d27a')}</g>`).join('')}`,
    goldenhour: p => `<g class="sunset"><circle cx="180" cy="340" r="80" fill="#ffd27a"/><g class="spin-slow" style="transform-origin:180px 340px">${range(12, i => `<rect x="178" y="200" width="4" height="40" fill="#ffd27a" opacity=".6" transform="rotate(${i * 30} 180 340)"/>`)}</g></g>${hill(430, p.acc2, 40)}${hill(480, p.acc, 26)}
      <g transform="translate(180 470)"><circle cx="-14" cy="-60" r="9" fill="#2b1a12"/><path d="M-24 -50 L-4 -50 L0 0 L-28 0Z" fill="#2b1a12"/><circle cx="14" cy="-60" r="9" fill="#2b1a12"/><path d="M4 -50 L24 -50 L36 0 L-2 0Z" fill="#2b1a12"/></g>
      <circle class="flare" cx="180" cy="340" r="20" fill="#fff" opacity=".4"/>`,
    polaroid: p => `<rect x="0" y="0" width="360" height="640" fill="url(#cork)" opacity=".25"/>${[[80, 160, -8], [250, 190, 7], [110, 380, 5], [260, 420, -6]].map(([x, y, r], i) => `<g class="pin-in" style="animation-delay:${.3 + i * .5}s"><g transform="translate(${x} ${y}) rotate(${r})"><rect x="-60" y="-70" width="120" height="140" fill="#fff" stroke="#00000014"/><rect x="-50" y="-60" width="100" height="96" fill="${[p.acc, p.acc2, '#c9b79c', '#9db4c0'][i]}"/><circle cx="0" cy="-20" r="16" fill="#ffffff55"/><circle cx="0" cy="-74" r="6" fill="#d62828"/></g></g>`).join('')}`,
    moon: p => `${range(40, i => `<circle class="tw" style="animation-delay:${(i * .23) % 3}s" cx="${(i * 89) % 360}" cy="${(i * 61) % 560}" r="${1 + (i % 3) * .7}" fill="#fff"/>`)}<circle class="glow" cx="250" cy="150" r="60" fill="#fdf3c7"/><circle cx="235" cy="140" r="8" fill="#e9dca8"/><circle cx="265" cy="170" r="12" fill="#e9dca8"/>
      <g class="shoot"><line x1="0" y1="0" x2="-80" y2="-30" stroke="url(#tail)" stroke-width="3"/><circle r="3" fill="#fff"/></g>${hill(580, '#00000055', 30)}`,
    trailer: p => `<rect width="360" height="70" fill="#000"/><rect y="570" width="360" height="70" fill="#000"/><g class="sweep"><path d="M180 70 L60 570 L300 570Z" fill="#fff" opacity=".08"/></g>${range(30, i => `<circle class="tw" style="animation-delay:${i * .1}s" cx="${(i * 73) % 360}" cy="${80 + (i * 41) % 480}" r=".8" fill="#fff"/>`)}`
  };

  const defs = `<defs><linearGradient id="leak" x1="0" x2="1"><stop offset="0" stop-color="#ff9a3c" stop-opacity="0"/><stop offset=".5" stop-color="#ff9a3c" stop-opacity=".35"/><stop offset="1" stop-color="#ff3c6e" stop-opacity="0"/></linearGradient><linearGradient id="tail" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient><pattern id="cork" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#7a4a2a"/><circle cx="6" cy="5" r="1" fill="#7a4a2a"/></pattern></defs>`;

  const art = (t) => `<svg class="art" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${defs}${ART[t.art](t.p)}</svg>`;

  // name, group, palette, fonts, art, particles, intro transition, letter animation
  const P = (bg, bg2, ink, acc, acc2) => ({ bg, bg2, ink, acc, acc2 });
  const T = [
    // Cute (7)
    { id: 'chibi', name: 'Bride and groom cartoons', group: 'cute', p: P('#ffe3ec', '#fff6f9', '#5a2340', '#ff5c8a', '#9ad3bc'), fh: 'Pacifico', fb: 'Nunito', art: 'cuteCouple', fx: 'hearts', intro: 'iris', la: 'bounce' },
    { id: 'lovebirds', name: 'Love birds', group: 'cute', p: P('#bfe6ff', '#e9f6ff', '#173a5e', '#ff6b6b', '#7fc8a9'), fh: 'Pacifico', fb: 'Nunito', art: 'birds', fx: 'petals', intro: 'wipe', la: 'bounce' },
    { id: 'bunny', name: 'Bunny garden', group: 'cute', p: P('#e9f7df', '#fbfff6', '#2f4a22', '#ff8fab', '#b8e0a1'), fh: 'Fredoka', fb: 'Nunito', art: 'bunnies', fx: 'butterflies', intro: 'iris', la: 'drop' },
    { id: 'icecream', name: 'Ice cream date', group: 'cute', p: P('#fff0d9', '#fffaf1', '#5b2a1d', '#ff7aa2', '#7ed6c4'), fh: 'Fredoka', fb: 'Nunito', art: 'icecream', fx: 'confetti', intro: 'wipe', la: 'bounce' },
    { id: 'plane', name: 'Paper airplane', group: 'cute', p: P('#cfe8ff', '#f2f9ff', '#1d3557', '#e63946', '#a8dadc'), fh: 'Caveat', fb: 'Nunito', art: 'plane', fx: 'bubbles', intro: 'wipe', la: 'slide' },
    { id: 'teddy', name: 'Teddy bears', group: 'cute', p: P('#fde2cf', '#fff5ee', '#4a2b1a', '#e5383b', '#f4a261'), fh: 'Fredoka', fb: 'Nunito', art: 'teddy', fx: 'confetti', intro: 'iris', la: 'drop' },
    { id: 'castle', name: 'Fairy-tale castle', group: 'cute', p: P('#2b2d6e', '#474ab0', '#fff6e0', '#ff8fab', '#bdb2ff'), fh: 'Great Vibes', fb: 'Nunito', art: 'castle', fx: 'sparkle', intro: 'curtain', la: 'glow' },
    // Temple and traditional (12)
    { id: 'gopuram', name: 'Tamil temple gopuram', group: 'temple', p: P('#6b0f1a', '#a4161a', '#fff1d6', '#e85d04', '#ffba08'), fh: 'Cinzel', fb: 'Lora', art: 'gopuram', fx: 'marigold', intro: 'doors', la: 'rise' },
    { id: 'kerala', name: 'Kerala backwaters', group: 'temple', p: P('#f7e7c4', '#fff8e6', '#2e3a1f', '#1f6f78', '#6a994e'), fh: 'Cormorant Garamond', fb: 'Lora', art: 'backwaters', fx: 'petals', intro: 'wipe', la: 'rise' },
    { id: 'telugu', name: 'Telugu kalyanam', group: 'temple', p: P('#fff3d1', '#fffaf0', '#5c1a1b', '#b5121b', '#e9a23b'), fh: 'Cinzel', fb: 'Lora', art: 'mandapam', fx: 'rice', intro: 'doors', la: 'rise' },
    { id: 'mysore', name: 'Mysore palace', group: 'temple', p: P('#12182e', '#232b4f', '#fbeccf', '#d4a64a', '#b0412e'), fh: 'Cinzel', fb: 'Cormorant Garamond', art: 'palace', fx: 'sparkle', intro: 'curtain', la: 'glow' },
    { id: 'bengali', name: 'Bengali alpana', group: 'temple', p: P('#b0121b', '#d62828', '#fff', '#fff3e0', '#ffd166'), fh: 'Playfair Display', fb: 'Lora', art: 'alpana', fx: 'petals', intro: 'iris', la: 'rise' },
    { id: 'marathi', name: 'Marathi paithani', group: 'temple', p: P('#4a0d67', '#6a1b9a', '#fff3d6', '#2a9d8f', '#ffb703'), fh: 'Cinzel', fb: 'Lora', art: 'paithani', fx: 'sparkle', intro: 'curtain', la: 'rise' },
    { id: 'punjabi', name: 'Punjabi phulkari', group: 'temple', p: P('#ffb703', '#ffd166', '#3d0c02', '#d00000', '#ff006e'), fh: 'Playfair Display', fb: 'Nunito', art: 'phulkari', fx: 'confetti', intro: 'wipe', la: 'bounce' },
    { id: 'garba', name: 'Gujarati garba', group: 'temple', p: P('#3a0ca3', '#7209b7', '#fff', '#f72585', '#ffbe0b'), fh: 'Playfair Display', fb: 'Nunito', art: 'garba', fx: 'sparkle', intro: 'iris', la: 'bounce' },
    { id: 'rajasthani', name: 'Rajasthani royal', group: 'temple', p: P('#f4a259', '#f8c78d', '#3d1308', '#9e2a2b', '#e09f3e'), fh: 'Cinzel', fb: 'Lora', art: 'rajasthani', fx: 'marigold', intro: 'doors', la: 'rise' },
    { id: 'mehndi', name: 'Mehndi hands', group: 'temple', p: P('#1b4332', '#2d6a4f', '#fff3d6', '#bc4b1a', '#ffb703'), fh: 'Great Vibes', fb: 'Lora', art: 'mehndi', fx: 'marigold', intro: 'wipe', la: 'glow' },
    { id: 'nikah', name: 'Nikah crescent', group: 'temple', p: P('#0b3d3a', '#11524d', '#f6ecd0', '#d4af37', '#e9c46a'), fh: 'Amiri', fb: 'Cormorant Garamond', art: 'nikah', fx: 'stars', intro: 'doors', la: 'glow' },
    { id: 'church', name: 'Church bells', group: 'temple', p: P('#dff1ff', '#f6fbff', '#1f3b57', '#5b7db1', '#b8d8be'), fh: 'Great Vibes', fb: 'Cormorant Garamond', art: 'church', fx: 'petals', intro: 'doors', la: 'glow' },
    // Aesthetic (5)
    { id: 'film', name: 'Film strip', group: 'aesthetic', p: P('#1b1a17', '#2b2925', '#f4efe6', '#e9c46a', '#e76f51'), fh: 'Playfair Display', fb: 'DM Sans', art: 'filmstrip', fx: 'grain', intro: 'iris', la: 'type' },
    { id: 'pressed', name: 'Pressed flowers', group: 'aesthetic', p: P('#f3ede2', '#faf7f1', '#3d3a33', '#c97c8b', '#9fae84'), fh: 'Italiana', fb: 'Cormorant Garamond', art: 'pressed', fx: 'petals', intro: 'wipe', la: 'type' },
    { id: 'golden', name: 'Golden hour', group: 'aesthetic', p: P('#ffb38a', '#ffd6a5', '#3d1f14', '#c75b39', '#e8916b'), fh: 'Cormorant Garamond', fb: 'DM Sans', art: 'goldenhour', fx: 'sparkle', intro: 'wipe', la: 'rise' },
    { id: 'polaroid', name: 'Polaroid wall', group: 'aesthetic', p: P('#efe6d8', '#f8f2e8', '#3b2f25', '#d4a373', '#a3b18a'), fh: 'Caveat', fb: 'DM Sans', art: 'polaroid', fx: 'none', intro: 'iris', la: 'slide' },
    { id: 'moon', name: 'Moonlit night', group: 'aesthetic', p: P('#0b132b', '#1c2541', '#e8ecf7', '#fdf3c7', '#5bc0be'), fh: 'Italiana', fb: 'DM Sans', art: 'moon', fx: 'stars', intro: 'iris', la: 'glow' },
    // Extra (1)
    { id: 'trailer', name: 'Movie trailer', group: 'cinema', p: P('#050505', '#151515', '#f5f5f5', '#e50914', '#f5c518'), fh: 'Bebas Neue', fb: 'DM Sans', art: 'trailer', fx: 'grain', intro: 'iris', la: 'zoom' }
  ];

  const GROUPS = { cute: 'Cute', temple: 'Temple and traditional', aesthetic: 'Aesthetic', cinema: 'Cinematic' };
  const FONTS = [...new Set(T.flatMap(t => [t.fh, t.fb]))];

  window.WT = { TEMPLATES: T, GROUPS, FONTS, art };
})();
