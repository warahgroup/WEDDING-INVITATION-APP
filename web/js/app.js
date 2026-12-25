/* MotionInvite app: home, templates, builder (studio + scene builder), guest invitation, dashboard */
{
const { TEMPLATES: T, GROUPS, FONTS, art } = window.WT;
const L = window.WI18N;
const C = window.CINE;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const rnd = (a, b) => a + Math.random() * (b - a);
const pad = n => String(n).padStart(2, '0');
const byId = id => T.find(t => t.id === id) || T[0];
const ICON = {
  play: '<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg>',
  pause: '<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor"/></svg>',
  sound: '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8a5 5 0 010 8M18.5 5.5a9 9 0 010 13" stroke="currentColor" stroke-width="2" fill="none"/></svg>',
  mute: '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9l6 6M22 9l-6 6" stroke="currentColor" stroke-width="2"/></svg>',
  pin: '<svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 00-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6a2.5 2.5 0 010 5.5z" fill="currentColor"/></svg>',
  cal: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" stroke-width="2"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4"/></svg>',
  up: '<svg viewBox="0 0 24 24"><path d="M12 16V4M6 10l6-6 6 6" stroke="currentColor" stroke-width="2" fill="none"/><path d="M4 18v2h16v-2" stroke="currentColor" stroke-width="2" fill="none"/></svg>',
  info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 11v6M12 7v1" stroke="currentColor" stroke-width="2.4"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 5.8-8 11-8 11z" fill="currentColor"/></svg>',
  replay: '<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 108-8H8" stroke="currentColor" stroke-width="2.2" fill="none"/><path d="M9 1L5 4l4 3" stroke="currentColor" stroke-width="2.2" fill="none"/></svg>',
  left: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2.4" fill="none"/></svg>',
  right: '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="2.4" fill="none"/></svg>',
  edit: '<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z" stroke="currentColor" stroke-width="2" fill="none"/></svg>',
  grip: '<svg viewBox="0 0 24 24"><circle cx="9" cy="6" r="1.6" fill="currentColor"/><circle cx="15" cy="6" r="1.6" fill="currentColor"/><circle cx="9" cy="12" r="1.6" fill="currentColor"/><circle cx="15" cy="12" r="1.6" fill="currentColor"/><circle cx="9" cy="18" r="1.6" fill="currentColor"/><circle cx="15" cy="18" r="1.6" fill="currentColor"/></svg>',
  undo: '<svg viewBox="0 0 24 24"><path d="M9 14L4 9l5-5" stroke="currentColor" stroke-width="2.2" fill="none"/><path d="M4 9h10a6 6 0 010 12h-3" stroke="currentColor" stroke-width="2.2" fill="none"/></svg>',
  redo: '<svg viewBox="0 0 24 24"><path d="M15 14l5-5-5-5" stroke="currentColor" stroke-width="2.2" fill="none"/><path d="M20 9H10a6 6 0 000 12h3" stroke="currentColor" stroke-width="2.2" fill="none"/></svg>',
  vol: '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9a4 4 0 010 6" stroke="currentColor" stroke-width="2" fill="none"/></svg>'
};
// small icons for function types in the schedule timeline
const FICON = {
  haldi: '<svg class="ico" viewBox="0 0 32 32"><path d="M4 16h24a12 12 0 01-24 0z" fill="#f4b400"/><ellipse cx="16" cy="16" rx="12" ry="3" fill="#ffd54f"/></svg>',
  mehndi: '<svg class="ico" viewBox="0 0 32 32"><path d="M10 30V14a2 2 0 014 0v-6a2 2 0 014 0v6-8a2 2 0 014 0v10l3-3a2 2 0 013 3l-6 8v6z" fill="#bc4b1a"/><circle cx="17" cy="20" r="3" fill="none" stroke="#ffd166"/></svg>',
  music: '<svg class="ico" viewBox="0 0 32 32"><path d="M12 24V8l14-3v16" stroke="currentColor" stroke-width="2.4" fill="none"/><circle cx="9" cy="24" r="4" fill="currentColor"/><circle cx="23" cy="21" r="4" fill="currentColor"/></svg>',
  fire: '<svg class="ico" viewBox="0 0 32 32"><path d="M16 3c2 6 8 8 8 15a8 8 0 01-16 0c0-4 2-6 4-8 0 3 1 5 3 5-1-5 0-9 1-12z" fill="#ff8c1a"/><path d="M16 18c1 2 3 3 3 6a3 3 0 01-6 0c0-2 2-3 3-6z" fill="#ffd166"/></svg>',
  glass: '<svg class="ico" viewBox="0 0 32 32"><path d="M8 4h7l-1 9a3 3 0 01-5 0zM17 4h7l-1 9a3 3 0 01-5 0z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M11.5 15v11M20.5 15v11M8 27h7M17 27h7" stroke="currentColor" stroke-width="2"/></svg>',
  moon: '<svg class="ico" viewBox="0 0 32 32"><path d="M20 4a12 12 0 100 24A10 10 0 0120 4z" fill="#d4af37"/></svg>',
  rings: '<svg class="ico" viewBox="0 0 32 32"><circle cx="12" cy="19" r="8" fill="none" stroke="#e9c46a" stroke-width="3"/><circle cx="20" cy="19" r="8" fill="none" stroke="currentColor" stroke-width="3"/><path d="M14 6l2-3 2 3-2 3z" fill="#9ad3ff"/></svg>'
};
const LICON = {
  rings: '<circle cx="9" cy="14" r="5.5"/><circle cx="15" cy="14" r="5.5"/><path d="M10.5 5l1.5-2 1.5 2-1.5 2z"/>',
  mehndi: '<path d="M8 21v-8.5a1.5 1.5 0 013 0V8a1.5 1.5 0 013 0v4-5a1.5 1.5 0 013 0v7l1.6-1.6a1.4 1.4 0 012 2L16 19v2"/><circle cx="13.5" cy="15.5" r="1.6"/>',
  haldi: '<path d="M3 12h18a9 9 0 01-18 0z"/><path d="M7 12c1-2 3-3 5-3s4 1 5 3"/>',
  music: '<path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
  fire: '<path d="M12 3c1.5 4 6 6 6 11a6 6 0 01-12 0c0-3 1.5-4.5 3-6 0 2 .8 3.5 2.2 3.5C10.5 8 11 5.5 12 3z"/><path d="M5 21h14"/>',
  kalash: '<path d="M8 9h8l1 3a6 6 0 01-10 0z"/><path d="M9 9c0-2 1-3 3-3s3 1 3 3M12 6V3M9 4l3 2 3-2M7 21h10l-1-3H8z"/>',
  glass: '<path d="M6 3h5l-.6 6a2 2 0 01-3.8 0zM13 3h5l-.6 6a2 2 0 01-3.8 0z"/><path d="M8.5 11v9M15.5 11v9M6 21h5M13 21h5"/>',
  moon: '<path d="M16 3a9 9 0 100 18 7.5 7.5 0 010-18z"/><path d="M18 8l.6 1.4L20 10l-1.4.6L18 12l-.6-1.4L16 10l1.4-.6z"/>',
  feast: '<path d="M3 13h18M5 13a7 7 0 0114 0M12 6V4M4 17h16"/>',
  star: '<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/>',
  baraat: '<path d="M4 17h12l2-5h-4l-2-4H7l-1 4H4z"/><circle cx="8" cy="18" r="2"/><circle cx="15" cy="18" r="2"/>',
  pray: '<path d="M12 21V9M12 9c-3 0-5-2-5-5 3 0 5 2 5 5zm0 0c3 0 5-2 5-5-3 0-5 2-5 5zM6 21h12"/>'
};
const LICON_NAMES = { rings: 'Engagement', mehndi: 'Mehendi', haldi: 'Haldi', music: 'Sangeet', fire: 'Wedding fire', kalash: 'Kalash', glass: 'Reception', moon: 'Nikah', feast: 'Feast', star: 'Celebration', baraat: 'Baraat', pray: 'Pooja' };
const licon = f => { const k = f.icon && LICON[f.icon] ? f.icon : licKey(f.name); return `<svg class="li" viewBox="0 0 24 24" aria-hidden="true">${LICON[k]}</svg>`; };
const licKey = n => { n = (n || '').toLowerCase(); return /haldi|pasupu|turmeric|manjal/.test(n) ? 'haldi' : /mehndi|mehendi|henna/.test(n) ? 'mehndi' : /sangeet|garba|dance|music|dj/.test(n) ? 'music' : /reception|party|cocktail/.test(n) ? 'glass' : /dinner|lunch|breakfast|feast|bhoj/.test(n) ? 'feast' : /nikah|walima/.test(n) ? 'moon' : /engage|ring|nichay|sagai|roka|nischay/.test(n) ? 'rings' : /baraat|procession|janavasam/.test(n) ? 'baraat' : /pooja|puja|vratham|ganesh|griha/.test(n) ? 'pray' : /kalash|kalyan|vivah|wedding|muhurt|marriage|ceremony|lagna|shaadi/.test(n) ? 'fire' : 'star'; };
const ficon = n => { n = (n || '').toLowerCase(); return /haldi|pasupu|turmeric|manjal/.test(n) ? FICON.haldi : /mehndi|mehendi|henna/.test(n) ? FICON.mehndi : /sangeet|garba|dance|music/.test(n) ? FICON.music : /reception|party|dinner/.test(n) ? FICON.glass : /nikah|walima/.test(n) ? FICON.moon : /church|engage|ring|nichay|roka/.test(n) ? FICON.rings : FICON.fire; };

/* ---------------- storage ---------------- */
const KEY = 'invitereel.v1';
const today = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const addDays = (iso, n) => { const [y, m, d] = iso.split('-').map(Number); const t = new Date(y, m - 1, d + n); return `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`; };
const future = n => addDays(today(), n);
// guest flow: opening and names, memories, the date, the video, the Mahal, all functions, RSVP, closing
const DEF_SCENES = ['cover', 'couple', 'photo', 'announce', 'date', 'video', 'venue', 'family', 'schedule', 'rsvp', 'end'];
const OFF_SCENES = ['couple', 'announce', 'family'];
const defScenes = () => DEF_SCENES.map(k => ({ k, on: !OFF_SCENES.includes(k) }));
// sample media shown until the couple uploads their own. Each template shows the set that suits it, and only that set is
// downloaded. The people in every set but 'classic' are made with AI: no real couple is shown
const SAMPLE_SETS = {
  classic: { photos: ['photo1.jpg', 'photo2.jpg', 'photo3.jpg'], video: 'video.mp4', poster: 'video-poster.jpg', mahal: 'mahal.jpg', ar: '16/9', tpls: ['gopuram', 'plane'] },
  south: { venue: 'south', tpls: ['kerala', 'telugu', 'mysore', 'bengali'] },
  north: { venue: 'palace', tpls: ['punjabi', 'rajasthani', 'marathi', 'mehndi', 'garba'] },
  garden: { venue: 'garden', tpls: ['chibi', 'lovebirds', 'bunny', 'icecream', 'pressed', 'polaroid', 'golden'] },
  nikah: { venue: 'garden', tpls: ['nikah'] },
  church: { venue: 'church', tpls: ['church'] },
  evening: { venue: 'garden', tpls: ['teddy', 'castle', 'moon', 'film', 'trailer'] }
};
const SAMPLE_FILES = {}, SAMPLES = {};
for (const [k, d] of Object.entries(SAMPLE_SETS)) {
  const id = n => `sample:${k}-${n}`, f = n => 'samples/' + n, set = { photos: [1, 2, 3].map(n => id(n)), video: id('video'), mahal: d.venue ? `sample:venue-${d.venue}` : id('mahal'), ar: d.ar || '3/4' };
  set.photos.forEach((x, i) => { SAMPLE_FILES[x] = f(d.photos ? d.photos[i] : `${k}-${i + 1}.webp`); });
  SAMPLE_FILES[set.video] = f(d.video || `${k}.mp4`); SAMPLE_FILES[set.video + '-poster'] = f(d.poster || `${k}-poster.webp`);
  SAMPLE_FILES[set.mahal] = f(d.mahal || `venue-${d.venue}.webp`);
  d.tpls.forEach(t => { SAMPLES[t] = set; }); SAMPLES[k + '*'] = set;
}
const sampleFor = tpl => SAMPLES[tpl || S.tpl] || SAMPLES['classic*'];
const isSample = id => typeof id === 'string' && id.startsWith('sample:');
const EX_ADDR = ['Lotus Hall, T Nagar, Chennai', 'Banyan Lawns, ECR, Chennai', 'Sri Lakshmi Kalyana Mandapam, Mylapore, Chennai'];
const EX_VENUES = ['Lotus Hall', 'Banyan Lawns', 'Sri Lakshmi Kalyana Mandapam'];
const sample = () => ({
  tpl: 'gopuram', lang: 'en', lang2: '', muhurtham: '6:30 AM to 7:30 AM', tz: 'Asia/Kolkata', v5: 1,
  bride: 'Meena', groom: 'Karthik', brideParents: 'Mr and Mrs Sundaram', groomParents: 'Mr and Mrs Raghavan',
  message: 'With the blessings of our elders, we would love you to be part of our new beginning.', hashtag: '#MeenaWedsKarthik',
  functions: [
    { id: 'f1', name: 'Engagement', date: future(60), time: '17:00', venue: 'Lotus Hall', address: 'Lotus Hall, T Nagar, Chennai', map: '', dress: 'Silk sarees and veshti', desc: 'Exchange of rings and blessings from both families.' },
    { id: 'f2', name: 'Mehendi and Sangeet', date: future(61), time: '18:30', venue: 'Banyan Lawns', address: 'Banyan Lawns, ECR, Chennai', map: '', dress: 'Green and yellow', desc: 'Henna, music and dance under the stars.' },
    { id: 'f3', name: 'Wedding ceremony', date: future(62), time: '06:30', venue: 'Sri Lakshmi Kalyana Mandapam', address: 'Sri Lakshmi Kalyana Mandapam, Mylapore, Chennai', map: '', dress: 'Traditional', desc: 'The Muhurtham, followed by breakfast for all guests.' },
    { id: 'f4', name: 'Reception', date: future(62), time: '19:00', venue: 'Lotus Hall', address: 'Lotus Hall, T Nagar, Chennai', map: '', dress: 'Festive', desc: 'Dinner and celebrations with family and friends.' }
  ],
  photos: [], videos: [], music: { kind: 'tone', id: 'nadaswaram', start: 0, name: 'Nadaswaram melody (built in)', vol: .9, fadeIn: 2 },
  upi: '', contact: '', speed: 1, motion: 'full', particles: 'auto',
  design: {}, lux: 1, scenes: defScenes(), media: { layout: 'auto', frame: 'auto', aspect: 'auto', tr: 'auto', per: 2.6, video: 'auto', meta: {} },
  rsvps: [
    { demo: 1, name: 'Anitha', at: Date.now() - 864e5, status: 'yes', fns: ['f1', 'f3', 'f4'], extra: 2, food: 'veg', msg: 'So happy for you both!' },
    { demo: 1, name: 'Rahul', at: Date.now() - 7e7, status: 'yes', fns: ['f2', 'f4'], extra: 1, food: 'nonveg', msg: '' },
    { demo: 1, name: 'Lakshmi aunty', at: Date.now() - 5e6, status: 'no', fns: [], extra: 0, food: 'veg', msg: 'Sorry, travelling. Blessings!' }
  ],
  wishes: [{ demo: 1, name: 'Divya', text: 'Wishing you a lifetime of love and laughter' }, { demo: 1, name: 'Arun', text: 'Congratulations, see you at the mandapam!' }, { demo: 1, name: 'Grandma', text: 'Live long and happily, my dears' }],
  sample: true
});
let S;
try { S = JSON.parse(localStorage.getItem(KEY)) || sample(); } catch (e) { S = sample(); }
// migrate older saves (v1) to the cinematic fields, keeping everything they had
function migrate() {
  S.design = S.design || {}; S.design.by = S.design.by || {};
  if (!S.lux) { S.lux = 1; S.lang = 'en'; S.lang2 = ''; S.design.by = {}; ['opening', 'plate', 'ta'].forEach(k => delete S.design[k]); if (S.sample) (S.functions || []).forEach(f => { f.name = { Nichayathartham: 'Engagement', Muhurtham: 'Wedding ceremony', 'Mehndi and Sangeet': 'Mehendi and Sangeet' }[f.name] || f.name; }); }
  if (!S.v5) { S.v5 = 1; S.scenes = defScenes(); S.photos = (S.photos || []).slice(0, 3); S.videos = (S.videos || []).slice(0, 1); delete S.guest; delete S.guestList; S.muhurtham = S.muhurtham || ''; }
  // example values that must never reach guests: an earlier version filled in a made-up UPI ID and phone number
  if (S.upi === 'meenakarthik@upi') S.upi = ''; if (S.contact === '+91 90000 00000') S.contact = '';
  // an example address left behind after the couple typed their own venue
  (S.functions || []).forEach(f => { const v = EX_ADDR.find(a => a === f.address); if (v && f.venue && !v.startsWith(f.venue)) f.address = ''; });
  S.tz = S.tz || (Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata');
  if (!Array.isArray(S.scenes)) S.scenes = defScenes();
  for (const k of DEF_SCENES) if (!S.scenes.find(s => s.k === k)) S.scenes.splice(Math.max(0, S.scenes.length - 1), 0, { k, on: !OFF_SCENES.includes(k) });
  S.rsvps = (S.rsvps || []).map(r => r.status ? r : { name: r.name, at: r.at, status: Object.keys(r.coming || {}).length ? 'yes' : 'no', fns: Object.keys(r.coming || {}), extra: Math.max(0, Math.max(0, ...Object.values(r.coming || {})) - 1), food: r.food, msg: r.msg });
  S.media = Object.assign({ layout: 'auto', frame: 'auto', aspect: 'auto', tr: 'auto', per: 2.6, video: 'auto', meta: {} }, S.media || {}); S.media.meta = S.media.meta || {};
  S.music = Object.assign({ vol: .9, fadeIn: 2 }, S.music || { kind: 'none', start: 0 });
}
migrate();
let saveT;
const DIRTY = 'invitereel.dirty'; // edits on this device that the server does not have yet: { inv, at }
const markDirty = () => { if (!SRV()) return; try { localStorage.setItem(DIRTY, JSON.stringify({ inv: BE.invId, at: Date.now() })); } catch (e) { } edits++; autoSave(); };
let edits = 0;
const saveLocal = () => { clearTimeout(saveT); saveT = null; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
const save = () => { if (GUESTLINK) return; clearTimeout(saveT); saveT = setTimeout(saveLocal, 250); Hist.push(); markDirty(); };

// undo / redo history (everything except guest replies and blessings)
window.__IR = { get S() { return S; }, get gFilm() { return typeof gFilm !== 'undefined' ? gFilm : null; } };
const Hist = {
  st: [], i: -1, t: null, lock: false,
  snap() { const { rsvps, wishes, ...rest } = S; return JSON.stringify(rest); },
  init() { this.st = [this.snap()]; this.i = 0; },
  push() { if (this.lock) return; clearTimeout(this.t); this.t = setTimeout(() => { const s = this.snap(); if (this.st[this.i] === s) return; this.st = this.st.slice(0, this.i + 1); this.st.push(s); if (this.st.length > 100) this.st.shift(); this.i = this.st.length - 1; updUndo(); }, 350); },
  apply(s) { this.lock = true; if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); const keep = { rsvps: S.rsvps, wishes: S.wishes }; S = Object.assign(JSON.parse(s), keep); migrate(); saveLocal(); markDirty(); renderBuilder(true); this.lock = false; updUndo(); },
  undo() { if (this.i > 0) { this.i--; this.apply(this.st[this.i]); toast('Undone'); } },
  redo() { if (this.i < this.st.length - 1) { this.i++; this.apply(this.st[this.i]); toast('Redone'); } }
};
function updUndo() { const u = $('#undoBtn'), r = $('#redoBtn'); if (u) u.disabled = Hist.i <= 0; if (r) r.disabled = Hist.i >= Hist.st.length - 1; }

// media in IndexedDB
const DB = (() => {
  let dbp;
  const open = () => dbp || (dbp = new Promise((res, rej) => { try { const r = indexedDB.open('invitereel', 1); r.onupgradeneeded = () => r.result.createObjectStore('media'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); } catch (e) { rej(e); } }));
  const tx = async (mode, f) => { const db = await open(); return new Promise((res, rej) => { const t = db.transaction('media', mode); const st = t.objectStore('media'); const q = f(st); t.oncomplete = () => res(q && q.result); t.onerror = () => rej(t.error); }); };
  return { put: (k, v) => tx('readwrite', s => s.put(v, k)).catch(() => { }), get: k => tx('readonly', s => s.get(k)).catch(() => null), del: k => tx('readwrite', s => s.delete(k)).catch(() => { }), keys: () => tx('readonly', s => s.getAllKeys()).catch(() => []) };
})();
const urlCache = new Map();
const REMOTE = (window.BE && BE.remote) || new Map(); // id -> URL served by the media function
const SRV = () => !!(window.BE && BE.ready && BE.user); // signed in to a connected server
const EMBED = window.IR_EMBED || null; // a downloaded invitation file
const GUESTLINK = !!(window.BE && BE.guestSlug) || !!EMBED; // opened from a guest link: never write to this device's saved invitation
const mediaURL = async id => { if (!id) return null; if (REMOTE.has(id)) return REMOTE.get(id); if (SAMPLE_FILES[id]) return SAMPLE_FILES[id]; if (urlCache.has(id)) return urlCache.get(id); const b = await DB.get(id); if (!b) return null; const u = URL.createObjectURL(b); urlCache.set(id, u); return u; };
// fill: false (default) shows the whole photo, never cropped; true crops it to the frame ("Fill the frame"). x/y = focal point
const meta = id => (S.media.meta[id] = S.media.meta[id] || { x: 50, y: 45, fill: false, cap: '' });

const lastDate = () => S.functions.map(f => f.date).filter(Boolean).sort().pop() || today();
// media is deleted 3 days after the WEDDING date (the main ceremony), in the wedding's own time zone
const weddingDate = () => (wedFn() || {}).date || lastDate();
if (window.BE) BE.weddingDate = () => weddingDate();
const deleteDate = () => addDays(weddingDate(), 3);
const todayIn = tz => { try { return new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()); } catch (e) { return today(); } };
// real = what guests see (guest link, guest view, final preview): a step the couple skipped is simply left out, never
// filled with the sample photos, video or Mahal photo. The builder's live preview still shows samples, marked "Sample".
const usePhotos = (real, tpl) => S.expired ? [] : (S.photos.length ? S.photos : real ? [] : sampleFor(tpl).photos);
const useVideo = (real, tpl) => S.expired ? null : (S.videos[0] || (real ? null : sampleFor(tpl).video));
const useMahal = (real, tpl) => S.expired ? null : (S.mahal || (real ? null : sampleFor(tpl).mahal));
const fmtDate = (iso, lang = 'en') => { if (!iso) return ''; const [y, m, d] = iso.split('-').map(Number); try { return new Date(y, m - 1, d).toLocaleDateString(lang === 'en' ? 'en-IN' : lang + '-IN', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return iso; } };
const fmtTime = (t, lang = 'en') => { if (!t) return ''; const [h, m] = t.split(':').map(Number); try { return new Date(2000, 0, 1, h, m).toLocaleTimeString(lang === 'en' ? 'en-IN' : lang + '-IN', { hour: 'numeric', minute: '2-digit' }); } catch (e) { return t; } };
const datePart = (iso, lang, o) => { if (!iso) return ''; const [y, m, d] = iso.split('-').map(Number); try { return new Date(y, m - 1, d).toLocaleDateString(lang === 'en' ? 'en-IN' : lang + '-IN', o); } catch (e) { return ''; } };

// enforce the 3-day rule on load, and clear media nobody uses any more
async function enforceDelete() {
  if (todayIn(S.tz) >= deleteDate() && (S.photos.length || S.videos.length || S.mahal || S.music.kind === 'file')) {
    for (const id of await DB.keys()) await DB.del(id);
    S.photos = []; S.videos = []; delete S.mahal; S.media.meta = {}; delete S.media.bride; delete S.media.groom; if (S.music.kind === 'file') S.music = { kind: 'none', start: 0, vol: .9, fadeIn: 2 };
    S.expired = true; save();
  }
}
async function gcMedia() { const used = new Set([...S.photos, ...S.videos, S.mahal || '', S.music.kind === 'file' ? S.music.id : '', ...S.videos.map(v => v + '-poster')]); for (const k of await DB.keys()) if (!used.has(k)) DB.del(k); }

/* ---------------- fonts ---------------- */
const loaded = new Set();
const loadFont = fam => { if (!fam || loaded.has(fam)) return; loaded.add(fam); const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=' + fam.replace(/ /g, '+') + '&display=swap'; document.head.appendChild(l); };
FONTS.forEach(loadFont);
// elegant display fonts for Indian scripts (headings, names); body uses the Noto Sans family from i18n
const LDISP = { ta: 'Tiro Tamil', hi: 'Tiro Devanagari Hindi', mr: 'Tiro Devanagari Marathi', te: 'Tiro Telugu', kn: 'Tiro Kannada', ml: 'Noto Serif Malayalam', bn: 'Tiro Bangla', gu: 'Noto Serif Gujarati', pa: 'Tiro Gurmukhi', or: 'Noto Serif Oriya', ur: 'Noto Nastaliq Urdu' };
const SCRIPTS = [[/[஀-௿]/, 'ta'], [/[ऀ-ॿ]/, 'hi'], [/[ఀ-౿]/, 'te'], [/[ಀ-೿]/, 'kn'], [/[ഀ-ൿ]/, 'ml'], [/[ঀ-৿]/, 'bn'], [/[઀-૿]/, 'gu'], [/[਀-੿]/, 'pa'], [/[଀-୿]/, 'or'], [/[؀-ۿ]/, 'ur']];
const textLangs = () => { const s = [S.bride, S.groom, S.message, S.brideParents, S.groomParents, ...S.functions.map(f => f.name + f.venue)].join(' '); return SCRIPTS.filter(([re]) => re.test(s)).map(x => x[1]); };
function fontStacks(fh, fb, langs) {
  const ls = [...new Set(langs.filter(Boolean))];
  ls.forEach(l => { loadFont(L[l]?.font); loadFont(LDISP[l]); });
  const disp = ls.map(l => LDISP[l] ? `'${LDISP[l]}'` : '').filter(Boolean), body = ls.map(l => L[l]?.font ? `'${L[l].font}'` : '').filter(Boolean);
  return { h: [`'${fh}'`, ...disp, ...body, 'serif'].join(','), b: [`'${fb}'`, ...body, 'sans-serif'].join(',') };
}
const langFont = code => L[code]?.font ? `'${L[code].font}',` : '';

/* ---------------- audio: 30 s loop with crossfade, fades, volume, ducking for videos ---------------- */
const Audio = (() => {
  let ctx, src, gain, master, analyser, cur = null, muted = false, paused = false, ducked = false;
  const tones = {
    nadaswaram: { name: 'Nadaswaram melody', notes: [62, 64, 66, 69, 71, 69, 66, 64, 62, 66, 69, 74, 71, 69, 66, 64], w: 'sawtooth', bpm: 96 },
    shehnai: { name: 'Shehnai tune', notes: [60, 62, 63, 67, 68, 67, 63, 62, 60, 63, 67, 72, 70, 68, 67, 63], w: 'square', bpm: 84 },
    piano: { name: 'Soft piano', notes: [64, 67, 71, 72, 71, 67, 64, 62, 60, 64, 67, 72, 74, 72, 67, 64], w: 'triangle', bpm: 72 },
    music_box: { name: 'Music box', notes: [76, 79, 83, 84, 83, 79, 76, 74, 72, 76, 79, 84, 86, 84, 79, 76], w: 'sine', bpm: 110 },
    veena: { name: 'Veena raga', notes: [62, 66, 67, 69, 74, 72, 69, 67, 66, 62, 64, 66, 69, 71, 69, 66], w: 'triangle', bpm: 80 },
    strings: { name: 'Cinematic strings', notes: [57, 60, 64, 67, 69, 67, 64, 60, 55, 59, 62, 67, 69, 71, 67, 62], w: 'sawtooth', bpm: 60 }
  };
  const ac = () => { if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); analyser = ctx.createAnalyser(); analyser.fftSize = 64; master.connect(analyser).connect(ctx.destination); } return ctx; };
  const synth = id => {
    const t = tones[id] || tones.nadaswaram; const beat = 60 / t.bpm; const dur = t.notes.length * beat;
    const off = new OfflineAudioContext(1, Math.ceil(44100 * dur), 44100);
    t.notes.forEach((n, i) => { const o = off.createOscillator(), g = off.createGain(); o.type = t.w; o.frequency.value = 440 * 2 ** ((n - 69) / 12); const s = i * beat; g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(.18, s + .03); g.gain.exponentialRampToValueAtTime(.001, s + beat * .95); o.connect(g).connect(off.destination); o.start(s); o.stop(s + beat); });
    const d = off.createOscillator(), dg = off.createGain(); d.frequency.value = 440 * 2 ** ((t.notes[0] - 81) / 12); dg.gain.value = .05; d.connect(dg).connect(off.destination); d.start(0); d.stop(dur);
    return off.startRendering();
  };
  // cut the chosen 30 s and crossfade its tail into its head so the loop never clicks
  const loopBuf = (buf, st) => {
    const sr = buf.sampleRate, len = Math.min(30, buf.duration - st), X = Math.min(1.5, len / 6), N = Math.floor((len - X) * sr), XN = Math.floor(X * sr), s0 = Math.floor(st * sr);
    const out = ac().createBuffer(buf.numberOfChannels, N, sr);
    for (let c = 0; c < buf.numberOfChannels; c++) { const a = buf.getChannelData(c), o = out.getChannelData(c); for (let i = 0; i < N; i++) { let v = a[s0 + i] || 0; if (i < XN) { const k = i / XN; v = v * Math.sin(k * Math.PI / 2) + (a[s0 + N + i] || 0) * Math.cos(k * Math.PI / 2); } o[i] = v; } }
    return out;
  };
  const bufCache = new Map();
  const getBuf = async m => {
    const k = m.kind + ':' + m.id + ':' + (m.kind === 'file' ? Math.round((m.start || 0) * 10) : ''); if (bufCache.has(k)) return bufCache.get(k);
    let b = null;
    if (m.kind === 'tone') b = await synth(m.id);
    else if (m.kind === 'file') { let blob = await DB.get(m.id); if (!blob && REMOTE.has(m.id)) { try { blob = await (await fetch(REMOTE.get(m.id))).blob(); } catch (e) { } } let st = m.start || 0; if (!blob && m.clip && REMOTE.has(m.clip)) { st = 0; try { blob = await (await fetch(REMOTE.get(m.clip))).blob(); } catch (e) { } } if (blob) { const full = await ac().decodeAudioData(await blob.arrayBuffer()); b = loopBuf(full, st); } }
    if (b) bufCache.set(k, b); return b;
  };
  const stopNow = () => { try { src && src.stop(); } catch (e) { } src = null; cur = null; };
  const stop = (fade = .5) => { if (!src || !ctx) return stopNow(); const s = src; const g = gain; try { g.gain.cancelScheduledValues(ctx.currentTime); g.gain.setValueAtTime(g.gain.value, ctx.currentTime); g.gain.linearRampToValueAtTime(0, ctx.currentTime + fade); s.stop(ctx.currentTime + fade + .05); } catch (e) { } src = null; cur = null; paused = false; emit(); };
  const play = async (m) => {
    if (!m || m.kind === 'none') return stop();
    const c = ac(); if (c.state === 'suspended') await c.resume();
    const buf = await getBuf(m); if (!buf) return;
    stop(.4); paused = false; ducked = false;
    src = c.createBufferSource(); src.buffer = buf; gain = c.createGain(); gain.gain.value = 0;
    src.connect(gain).connect(master); master.gain.value = m.vol ?? .9;
    src.loop = true; src.loopStart = 0; src.loopEnd = buf.duration;
    src.start(0);
    gain.gain.linearRampToValueAtTime(muted ? 0 : 1, c.currentTime + Math.max(.2, m.fadeIn ?? 2));
    cur = { m, t0: c.currentTime, st: m.kind === 'file' ? (m.start || 0) : 0, len: buf.duration };
    emit();
  };
  const pause = async (fade = .5) => { if (!src || paused) return; paused = true; gain.gain.cancelScheduledValues(ctx.currentTime); gain.gain.setValueAtTime(gain.gain.value, ctx.currentTime); gain.gain.linearRampToValueAtTime(0, ctx.currentTime + fade); emit(); await new Promise(r => setTimeout(r, fade * 1000 + 30)); if (paused) ctx.suspend(); };
  const resume = async (fade = 1) => { if (!src || !paused) return; paused = false; await ctx.resume(); gain.gain.cancelScheduledValues(ctx.currentTime); gain.gain.setValueAtTime(0, ctx.currentTime); gain.gain.linearRampToValueAtTime(muted ? 0 : 1, ctx.currentTime + fade); emit(); };
  const duck = on => { if (on && src && !paused) { ducked = true; pause(.6); } else if (!on && ducked) { ducked = false; resume(1.2); } };
  const setMuted = v => { muted = v; if (gain && ctx) gain.gain.linearRampToValueAtTime(v ? 0 : 1, ctx.currentTime + .3); emit(); };
  const setVol = v => { if (master) master.gain.value = v; };
  const pos = () => cur && ctx && !paused ? cur.st + ((ctx.currentTime - cur.t0) % cur.len) : null;
  const subs = new Set(); const emit = () => subs.forEach(f => f());
  return { play, stop, pause, resume, duck, tones, setMuted, setVol, isMuted: () => muted, playing: () => !!src && !paused, decode: async blob => ac().decodeAudioData(await blob.arrayBuffer()), pos, ac, analyser: () => analyser, on: f => (subs.add(f), () => subs.delete(f)) };
})();

/* ---------------- look: template + the couple's studio choices ---------------- */
const PALNAMES = ['Original', 'Warm sunset', 'Jewel tones', 'Soft pastel', 'Midnight', 'Complement'];
const hex2hsl = h => { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map(x => x + x).join(''); const r = parseInt(h.slice(0, 2), 16) / 255, g = parseInt(h.slice(2, 4), 16) / 255, b = parseInt(h.slice(4, 6), 16) / 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b); let H = 0, S2 = 0; const Lh = (mx + mn) / 2; if (mx !== mn) { const d = mx - mn; S2 = Lh > .5 ? d / (2 - mx - mn) : d / (mx + mn); H = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; H *= 60; } return [H, S2 * 100, Lh * 100]; };
const hsl2hex = (h, s, l) => { h = ((h % 360) + 360) % 360; s = Math.max(0, Math.min(100, s)) / 100; l = Math.max(0, Math.min(100, l)) / 100; const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))); return '#' + [f(0), f(8), f(4)].map(x => Math.round(x * 255).toString(16).padStart(2, '0')).join(''); };
const lum = h => { const [r, g, b] = [1, 3, 5].map(i => { const v = parseInt(h.replace('#', '').slice(i - 1, i + 1), 16) / 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
const fixInk = (ink, bg, need) => { let [h, s, l] = hex2hsl(ink); const dark = lum(bg) > .3; for (let i = 0; i < 40 && contrast(hsl2hex(h, s, l), bg) < need; i++) l += dark ? -2.5 : 2.5; return hsl2hex(h, s, l); };
const repair = p => { p.ink = fixInk(p.ink, p.bg, 7); p.acc = fixInk(p.acc, p.bg, 3); return p; };
function harmonies(p0) {
  const [ah, as, al] = hex2hsl(p0.acc), [bh, bs, bl] = hex2hsl(p0.bg), [ch, cs, cl] = hex2hsl(p0.acc2);
  const dark = bl < 45;
  return [
    { ...p0 },
    repair({ bg: hsl2hex(ah + 20, Math.min(80, bs + 10), dark ? 14 : 92), bg2: hsl2hex(ah + 30, 70, dark ? 22 : 97), ink: hsl2hex(ah, 50, dark ? 92 : 16), acc: hsl2hex(ah + 15, 85, dark ? 62 : 44), acc2: hsl2hex(ch + 25, 85, 58) }),
    repair({ bg: hsl2hex(ah - 30, 60, 13), bg2: hsl2hex(ah - 30, 55, 22), ink: '#fdf3dc', acc: hsl2hex(45, 75, 58), acc2: hsl2hex(ah + 150, 60, 45) }),
    repair({ bg: hsl2hex(ah, 60, 94), bg2: '#ffffff', ink: hsl2hex(ah, 35, 22), acc: hsl2hex(ah, 55, 55), acc2: hsl2hex(ch, 45, 72) }),
    repair({ bg: hsl2hex(225, 45, 10), bg2: hsl2hex(230, 40, 20), ink: '#eef1ff', acc: hsl2hex(ah, 70, 70), acc2: hsl2hex(ch, 60, 62) }),
    repair({ bg: p0.bg, bg2: p0.bg2, ink: p0.ink, acc: p0.acc, acc2: hsl2hex(ah + 180, Math.max(50, as), Math.min(65, Math.max(45, al))) })
  ];
}
function fromColour(hex, darkBg) {
  const [h, s] = hex2hsl(hex);
  return repair({ bg: hsl2hex(h, Math.min(60, s), darkBg ? 11 : 94), bg2: hsl2hex(h + 10, Math.min(55, s), darkBg ? 20 : 98), ink: hsl2hex(h, 40, darkBg ? 93 : 14), acc: hex, acc2: hsl2hex(h + 40, Math.max(55, s), 58) });
}
const FH_OPTS = ['Cinzel', 'Playfair Display', 'Cormorant Garamond', 'Great Vibes', 'Pinyon Script', 'Parisienne', 'Italiana', 'Marcellus', 'Yeseva One', 'Abril Fatface', 'Pacifico', 'Fredoka', 'Caveat', 'Bebas Neue', 'Amiri', 'Josefin Sans'];
const FB_OPTS = ['Lora', 'Nunito', 'DM Sans', 'Cormorant Garamond', 'Josefin Sans', 'Poppins', 'Mulish', 'Libre Baskerville'];
function look(t, pure) {
  const w = C.W[t.id] || {}, d = pure ? {} : (S.design || {}), by = pure ? {} : ((d.by || {})[t.id] || {});
  return {
    t, w, p: by.p || t.p, fh: by.fh || t.fh, fb: by.fb || t.fb,
    open: d.opening && d.opening !== 'auto' ? d.opening : w.open || 'zoom',
    tr: d.tr && d.tr !== 'auto' ? [d.tr] : (w.tr || ['fade']), ta: d.ta && d.ta !== 'auto' ? d.ta : (w.ta || t.la),
    amp: (d.intensity ?? 1) * (S.motion === 'less' ? 0 : 1), plate: d.plate && d.plate !== 'auto' ? d.plate : (w.plate || 'card'),
    front: d.front !== false, deco: d.deco !== false, grade: d.grade !== false, parallax: d.parallax !== false,
    ts: d.ts || 1, pos: d.pos || 'auto', cam: w.cam || ['push'], fx: w.fx || [['petals', 10]], photo: w.photo || 'cinema', frame: w.frame || 'gold'
  };
}
const tvars = (lk, langs) => { const f = fontStacks(lk.fh, lk.fb, langs); return `--t-bg:${lk.p.bg};--t-bg2:${lk.p.bg2};--t-ink:${lk.p.ink};--t-acc:${lk.p.acc};--t-acc2:${lk.p.acc2};--fh:${f.h};--fb:${f.b};--ts:${lk.ts}`; };
const darkPal = p => lum(p.bg) < .2;

// the moment a function starts, in the wedding's time zone: a guest abroad must not see a countdown to their own 6:30 AM
function startOf(f) {
  const u = Date.parse(`${f.date}T${f.time || '00:00'}:00Z`); if (isNaN(u)) return new Date(NaN);
  try {
    const off = t => { const p = {}; new Intl.DateTimeFormat('en-US', { timeZone: S.tz || 'Asia/Kolkata', hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(new Date(t)).forEach(x => { p[x.type] = +x.value; }); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - t; };
    return new Date(u - off(u - off(u)));
  } catch (e) { return new Date(`${f.date}T${f.time || '00:00'}`); }
}
function countdown() {
  const f = [...S.functions].filter(f => f.date).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).find(f => startOf(f) > new Date()) || S.functions[0];
  if (!f || !f.date) return { d: 0, h: 0, m: 0, s: 0, f };
  const ms = Math.max(0, startOf(f) - new Date());
  return { d: Math.floor(ms / 864e5), h: Math.floor(ms / 36e5) % 24, m: Math.floor(ms / 6e4) % 60, s: Math.floor(ms / 1e3) % 60, f };
}
// the main ceremony. "Wedding reception" or "Engagement ceremony" must not win over the wedding itself
const WED_RE = /muhur|muhoor|wedding|marriage|kalyan|kalyaan|thirumanam|nikah|church|vivah|vivaha|lagna|biye|shaadi|shadi|anand|pelli|திருமண|கல்யாண|முகூர்த்த|விவாக|विवाह|शादी|लग्न|పెళ్లి|వివాహ|ಮದುವೆ|ವಿವಾಹ|വിവാഹ|കല്യാണ|বিয়ে|বিবাহ|લગ્ન|ਵਿਆਹ|نکاح/i, SIDE_RE = /reception|engage|haldi|me?he?nd|sangeet|nichay|roka|sagai|வரவேற்பு|நிச்சய|रिसेप्शन|सगाई/i;
const wedFn = () => S.functions.find(f => WED_RE.test(f.name) && !SIDE_RE.test(f.name)) || S.functions.find(f => WED_RE.test(f.name));
const mainFn = () => wedFn() || S.functions[0];
const isMapsURL = u => /^https:\/\/(maps\.app\.goo\.gl|goo\.gl\/maps|(www\.)?google\.[a-z.]+\/maps|maps\.google\.[a-z.]+)\//i.test((u || '').trim());
const nv = v => (v || '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
// the one Mahal link is used for every function at the Mahal; a function somewhere else opens its own venue
const atMahal = f => { const m = mainFn(); return !f || !m || f === m || !(f.venue || f.address) || nv(f.venue || f.address) === nv(m.venue || m.address); };
const mapsLink = f => isMapsURL(S.mapLink) && atMahal(f) ? S.mapLink.trim() : f && f.map && isMapsURL(f.map) ? f.map : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent((f && (f.address || f.venue)) || '');
const hasPlace = f => !!(f.venue || f.address || (isMapsURL(S.mapLink) && atMahal(f)));
const calLink = f => {
  const [y, mo, d] = (f.date || today()).split('-').map(Number), [h, m] = (f.time || '09:00').split(':').map(Number);
  const stamp = t => `${t.getFullYear()}${pad(t.getMonth() + 1)}${pad(t.getDate())}T${pad(t.getHours())}${pad(t.getMinutes())}00`;
  const st = stamp(new Date(y, mo - 1, d, h, m)), en = stamp(new Date(y, mo - 1, d, h + 3, m)); // may end after midnight
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(`${f.name}: ${S.bride} & ${S.groom}`) + '&dates=' + st + '/' + en + '&ctz=' + encodeURIComponent(S.tz || 'Asia/Kolkata') + '&location=' + encodeURIComponent([f.venue, f.address].filter(Boolean).join(', '));
};

/* ---------------- scene catalogue ---------------- */
/* short lines shown with the wedding video, picked per template (couples can write their own) */
const VQ = {
  temple: ['Blessed by the divine, bound by love, we begin our forever.', 'With the grace of God and the blessings of our elders, two lives become one.', 'Seven steps, seven promises, one life together.', 'Two families, one sacred bond, a lifetime of togetherness.', 'Under the eyes of the gods and the love of our families, we say yes.'],
  cute: ['You and me, and a whole lot of happily ever after.', 'Two hearts, one journey, and the best is yet to come.', 'Found my favourite person. Now it is forever.', 'Our little love story is about to begin its biggest chapter.'],
  aesthetic: ['Two hearts, one promise, a lifetime of tomorrows.', 'Some moments are meant to be shared. This is ours.', 'The beginning of our always.', 'Hand in hand, under the same sky, always.', 'Love brought us here. Your blessings will carry us forward.'],
  church: ['What God has joined together, love will keep forever.', 'Two hearts, one faith, one promise for a lifetime.'],
  nikah: ['Two families, one sacred bond, a lifetime of togetherness.', 'Written in the stars, sealed with love and prayers.'],
  cinema: ['Every great story has a beginning. This is ours.', 'Coming soon to forever: our happily ever after.', 'One love story. Two families. A lifetime premiere.']
};
const vquoteDefault = t => { const L = VQ[t.id] || VQ[t.group] || VQ.aesthetic; let h = 0; for (const c of t.id) h = (h * 31 + c.charCodeAt(0)) >>> 0; return L[h % L.length]; };
const vquoteFor = t => (S.media.vquote || '').trim() || vquoteDefault(t);
const SCN = { cover: 'Opening: bride and groom', couple: 'Bride and groom portraits', announce: 'Invitation message', photo: 'Wedding memories (photos)', video: 'Wedding video', date: 'Wedding date and announcement', schedule: 'All functions', venue: 'Mahal and location', family: 'Families', rsvp: 'RSVP checklist', end: 'Closing and replay' };
const SDUR = { cover: 6, couple: 7, announce: 6.5, photo: 0, video: 0, date: 8.5, schedule: 0, venue: 9, family: 6.5, rsvp: 9, end: 8 };
const SBG = { auto: 'Template world', soft: 'Soft glow behind text', glow: 'Accent glow', plain: 'Plain colour', dark: 'Darkened' };

/* ---------------- film player: a sequence of scenes ---------------- */
let FID = 0;
class Film {
  constructor(host, opts = {}) {
    this.host = host; this.o = Object.assign({ guest: false, autoplay: true, music: false, mini: false, lang: null, opening: 'auto', startAt: 0, pure: false, player: true }, opts);
    this.i = -1; this.timer = null; this.paused = false; this.uid = ++FID; this.dead = false;
    this.pd = e => this.down(e); this.pu = e => this.up(e); this.pl = () => { if (this.hold) { this.hold = false; this.resume(); } };
    host.addEventListener('pointerdown', this.pd); host.addEventListener('pointerup', this.pu); host.addEventListener('pointerleave', this.pl);
  }
  get t() { return byId(this.o.tpl || S.tpl); }
  get lang() { return this.o.lang || S.lang || 'en'; }
  tr(k) { return (L[this.lang] || L.en)[k] || L.en[k] || ''; }
  tr2(k) { const l2 = S.lang2 && S.lang2 !== this.lang ? L[S.lang2] : null; return l2 ? (l2[k] || '') : ''; }
  async buildScenes() {
    const lk = this.lk, lang = this.lang, t = this.t, ta = lk.ta, R = C.reveal;
    const names = [S.bride || 'Bride', S.groom || 'Groom'], c = countdown(), mf = mainFn() || {};
    const g1 = C.graphemes(names[0])[0] || '', g2 = C.graphemes(names[1])[0] || '';
    const deco = k => lk.deco && lk.w.deco && lk.w.deco[k] && C.DECO[lk.w.deco[k]] ? `<div class="deco">${C.DECO[lk.w.deco[k]](lk.p)}</div>` : '';
    const sec = (txt, cls = 's-small') => txt ? `<div class="${cls}">${esc(txt)}</div>` : '';
    const out = [];
    const cfgs = (S.scenes || DEF_SCENES.map(k => ({ k, on: true }))).filter(s => s.on !== false);
    const real = !!(this.o.guest || this.o.final), photoIds = usePhotos(real, t.id).slice(0, 3), vid = useVideo(real, t.id), mahalId = useMahal(real, t.id);
    const photos = this.o.mini ? [] : (await Promise.all(photoIds.map(async id => { const u = await mediaURL(id); const m = S.media.meta[id] || {}; return u ? { u, x: m.x ?? 50, y: m.y ?? 45, z: m.fill ? (m.z || 1) : 1, fill: isSample(id) || m.fill === true, cap: m.cap } : null; }))).filter(Boolean);
    photos.forEach(p => { const im = new Image(); im.decoding = 'async'; im.src = p.u; (this.pre = this.pre || []).push(im); });
    const video = !this.o.mini && vid ? await mediaURL(vid) : null;
    const poster = !this.o.mini && vid ? await mediaURL(vid + '-poster') : null;
    const mahal = !this.o.mini && mahalId ? await mediaURL(mahalId) : null, mm = S.media.meta[mahalId] || {};
    const smp = on => on ? `<span class="smp">${esc(this.tr('sample') || 'Sample')}</span>` : '';
    const portrait = async k => { const id = S.media[k]; return id && S.photos.includes(id) ? { u: await mediaURL(id), m: S.media.meta[id] || {} } : null; };
    const pb = this.o.mini ? null : await portrait('bride'), pg = this.o.mini ? null : await portrait('groom');
    const medal = (p, g) => `<div class="medal">${p && p.u ? `<img src="${p.u}" alt="" style="object-position:${p.m.x ?? 50}% ${p.m.y ?? 50}%">` : esc(g)}</div>`;
    const titleCards = t.id === 'trailer' && lang === 'en' ? ['Two families', 'One love story', 'This season'] : null;
    let tc = 0;
    for (const cfg of cfgs) {
      const k = cfg.k; let html = '', dur = (cfg.dur || SDUR[k] || 6) * 1000, extra = {};
      if (k === 'cover') html = `<div class="s-pre">${esc(this.tr('together'))}</div><div class="s-big ta-${ta}">${R(names[0], ta)}</div><div class="s-amp">${esc(this.tr('and'))}</div><div class="s-big ta-${ta}">${R(names[1], ta, .5)}</div><div class="ornl"></div>${S.brideParents || S.groomParents ? `<div class="s-small">${esc([S.brideParents, S.groomParents].filter(Boolean).join(' · '))}</div>` : ''}${sec(this.tr2('together'))}`;
      else if (k === 'couple') html = `<div class="s-pre">${esc(this.tr('invite'))}</div><div class="couple"><div class="pp">${medal(pb, g1)}<div class="who">${esc(this.tr('bride'))}</div><div class="nm ta-hand">${R(names[0], 'hand', .4)}</div>${S.brideParents ? `<div class="par">${esc(S.brideParents)}</div>` : ''}</div><div class="heart">${ICON.heart}</div><div class="pp">${medal(pg, g2)}<div class="who">${esc(this.tr('groom'))}</div><div class="nm ta-hand">${R(names[1], 'hand', .9)}</div>${S.groomParents ? `<div class="par">${esc(S.groomParents)}</div>` : ''}</div></div>${S.hashtag ? `<div class="s-small hash">${esc(S.hashtag)}</div>` : ''}`;
      else if (k === 'announce') html = `<div class="monogram">${esc(g1)}<small style="font-size:.5em;margin:0 .2em">${esc(this.tr('and'))}</small>${esc(g2)}</div><div class="s-mid ta-word">${R(this.tr('invite'), 'word', .4)}</div>${S.message ? `<div class="s-txt">${esc(S.message)}</div>` : ''}${sec(this.tr2('invite'))}`;
      else if (k === 'photo') { if (!photos.length) continue; const ly = S.media.layout && S.media.layout !== 'auto' ? S.media.layout : lk.photo; const fr = S.media.frame && S.media.frame !== 'auto' ? S.media.frame : lk.frame; extra = { photos, ly, fr }; dur = (cfg.dur ? cfg.dur * 1000 : Math.min(30000, 1800 + photos.length * (S.media.per || 2.6) * 1000 * (ly === 'magazine' ? .7 : 1))); html = `<div class="media">${C.photoLayout(ly, photos, { frame: fr, aspect: S.media.aspect, names: `${names[0]} ${this.tr('and')} ${names[1]}`, title: this.tr('gal'), date: '', video: null })}${smp(isSample(photoIds[0]))}</div>`; }
      else if (k === 'video') { if (!video) continue; const vp = S.media.video && S.media.video !== 'auto' ? S.media.video : 'framed'; extra = { video }; dur = cfg.dur ? cfg.dur * 1000 : 12000; html = `<div class="media vmedia" data-noflip><div class="s-pre vtitle">${esc(this.tr('video') || 'Our wedding film')}</div><div class="vid ${vp}"><div class="vf"${isSample(vid) ? ` style="aspect-ratio:${sampleFor(t.id).ar}"` : ''}><video data-src="${video}" ${poster ? `poster="${poster}"` : ''} playsinline preload="metadata" controls controlslist="nodownload"></video><button type="button" class="vplay" data-act="vplay" aria-label="Play the wedding video"><svg viewBox="0 0 24 24"><path d="M8 5l12 7-12 7z" fill="currentColor"/></svg></button><button type="button" class="vfs" data-act="vfs" aria-label="Full screen"><svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" stroke="currentColor" stroke-width="2" fill="none"/></svg></button></div>${S.media.vcap ? `<div class="vcap">${esc(S.media.vcap)}</div>` : ''}</div>${S.media.vquoteOff ? '' : `<div class="vquote"><span class="vqo" aria-hidden="true">“</span><p>${esc(vquoteFor(this.t))}</p><span class="vql" aria-hidden="true"></span></div>`}${smp(isSample(vid))}${this.o.guest ? `<button type="button" class="s-link ghost vnext" data-act="next">${esc(this.tr('next') || 'Continue')}</button>` : ''}</div>`; }
      else if (k === 'date') { const wd = mf.date; html = `<div class="s-pre">${esc(this.tr('save'))}</div><div class="dnames">${esc(names[0])} <i>${esc(this.tr('and'))}</i> ${esc(names[1])}</div><div class="bigdate dreveal"><b>${esc(datePart(wd, lang, { day: 'numeric' }))}</b><span><span>${esc(datePart(wd, lang, { month: 'long' }))}</span><span>${esc(datePart(wd, lang, { year: 'numeric' }))}</span><span>${esc(datePart(wd, lang, { weekday: 'long' }))}</span></span></div><div class="dline"><span>${esc(mf.name || '')}</span><span>${esc(fmtTime(mf.time, lang))}</span></div>${S.muhurtham ? `<div class="dmuh"><small>${esc(this.tr('muhurtham') || 'Muhurtham')}</small><b>${esc(S.muhurtham)}</b></div>` : ''}${mf.venue || mf.address ? `<div class="s-small dven">${ICON.pin}${esc(mf.venue || mf.address)}</div>` : ''}<div class="cd">${['d', 'h', 'm', 's'].map(x => `<div><b data-cd="${x}">${c[x]}</b><span>${esc(this.tr(x))}</span></div>`).join('')}</div>${sec(this.tr2('save'))}`; }
      else if (k === 'schedule') { if (!S.functions.length) continue; dur = cfg.dur ? cfg.dur * 1000 : 4000 + Math.min(6, S.functions.length) * 1400; html = `<div class="s-mid">${esc(this.tr('funcs'))}</div><div class="tl">${S.functions.slice(0, 6).map(f => `<a href="${mapsLink(f)}" target="_blank" rel="noopener" data-noflip>${(f.icon && LICON[f.icon] ? `<svg class="ico li" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">${LICON[f.icon]}</svg>` : ficon(f.name))}<b>${esc(f.name)}</b><i>${esc(datePart(f.date, lang, { weekday: 'short', day: 'numeric', month: 'short' }))} · ${esc(fmtTime(f.time, lang))}</i><br><small>${esc(f.venue || f.address || '')}</small>${f.desc ? `<em>${esc(f.desc)}</em>` : ''}</a>`).join('')}</div>`; }
      else if (k === 'venue') {
        const v0 = mf; if (!v0 || !(v0.venue || v0.address)) continue;
        const others = []; S.functions.forEach(f => { const key = (f.venue || f.address || '').trim(); if (f !== v0 && key && key !== (v0.venue || v0.address || '').trim() && !others.find(o => o.key === key)) others.push({ key, f }); });
        html = `<div class="s-pre">${esc(this.tr('venue'))}</div>${mahal ? `<figure class="mahal" role="img" aria-label="${esc(v0.venue || 'Wedding venue')}">${C.pic({ u: mahal, lazy: false, x: mm.x ?? 50, y: mm.y ?? 50, z: mm.fill ? (mm.z || 1) : 1, fill: isSample(mahalId) || mm.fill === true })}${smp(isSample(mahalId))}</figure>` : ''}<div class="vcard"><b>${esc(v0.venue || v0.address)}</b><span>${esc(v0.address || '')}</span></div><div class="btnrow"><a class="s-link" href="${mapsLink(v0)}" target="_blank" rel="noopener" data-noflip>${ICON.pin}${esc(this.tr('dir'))}</a></div>${others.length ? `<div class="s-small vother">${others.slice(0, 3).map(o => `<a href="${mapsLink(o.f)}" target="_blank" rel="noopener" data-noflip>${esc(o.f.name)}: ${esc(o.key)}</a>`).join('')}</div>` : ''}`;
      }
      else if (k === 'family') { if (!S.brideParents && !S.groomParents) continue; html = `<div class="s-mid">${esc(this.tr('family'))}</div><div class="fam"><div><small>${esc(this.tr('bfam'))}</small><b>${esc(S.brideParents || '')}</b></div><div><small>${esc(this.tr('gfam'))}</small><b>${esc(S.groomParents || '')}</b></div></div><div class="s-txt">${esc(this.tr('bless'))}</div>`; }
      else if (k === 'rsvp') { if (!S.functions.length) continue; const r = (typeof myReply !== 'undefined' && myReply) || { fns: [] }; html = `<div class="s-mid">${esc(this.tr('attend'))}</div><div class="s-small">${esc(this.tr('pick'))}</div><div class="rlist">${S.functions.slice(0, 6).map(f => `<label data-noflip><input type="checkbox" data-rs="${f.id}" ${(r.fns || []).includes(f.id) ? 'checked' : ''}><span>${esc(f.name)}<small>${esc(datePart(f.date, lang, { day: 'numeric', month: 'short' }))} · ${esc(fmtTime(f.time, lang))}</small></span></label>`).join('')}</div><button type="button" class="s-link" data-act="rsvp">${esc(this.tr('confirm'))}</button>`; }
      else if (k === 'end') html = `<div class="s-big ta-${ta}">${R(this.tr('see'), ta)}</div>${sec(this.tr2('see'), 's-txt')}<div class="s-txt">${esc(names[0])} ${esc(this.tr('and'))} ${esc(names[1])}</div>${S.hashtag ? `<div class="s-small hash">${esc(S.hashtag)}</div>` : ''}<div class="btnrow"><button class="s-link" type="button" data-act="open">${esc(this.o.guest ? this.tr('open') : this.tr('replay'))}</button>${this.o.guest ? `<button class="s-link ghost" type="button" data-act="replay">${ICON.replay}${esc(this.tr('replay'))}</button>` : ''}</div>`;
      out.push({ k, html, dur, cfg, deco: deco(k), ...extra });
      if (titleCards && tc < titleCards.length && ['cover', 'couple', 'announce'].includes(k)) out.push({ k: 'titlecard', html: `<div class="s-big ta-kinetic">${R(titleCards[tc++], 'kinetic')}</div>`, dur: 2600, cfg: { k: 'titlecard', tr: 'slam' }, deco: '' });
    }
    return out;
  }
  mapArt() {
    return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="color-mix(in srgb,var(--t-bg2) 85%,#fff)"/><path d="M-10 220 C80 180 140 260 220 230 S360 170 410 200" stroke="#9ad0ec" stroke-width="22" fill="none" opacity=".7"/>${[[40, 60, 70, 50], [250, 40, 90, 60], [300, 230, 80, 50], [60, 180, 60, 40]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#b7dfa5" opacity=".7"/>`).join('')}<g stroke="#fff" stroke-linecap="round" fill="none"><path class="road" pathLength="1" d="M0 130 H400" stroke-width="12"/><path class="road" pathLength="1" d="M160 0 V300" stroke-width="10"/><path class="road" pathLength="1" d="M0 40 Q200 90 400 20" stroke-width="7"/><path class="road" pathLength="1" d="M260 300 Q280 150 400 110" stroke-width="7"/></g><g stroke="color-mix(in srgb,var(--t-acc) 50%,#999)" stroke-width="1.5" fill="none" stroke-dasharray="4 6"><path class="road" pathLength="1" d="M120 114 Q200 150 272 174"/></g></svg>`;
  }
  async render() {
    const t = this.t, lang = this.lang, rtl = L[lang]?.rtl;
    const lk = this.lk = look(t, this.o.pure || (this.o.tpl && this.o.tpl !== S.tpl));
    const langs = [lang, S.lang2, ...textLangs()];
    const scenes = this.scenes = await this.buildScenes();
    const hero = await heroPhoto(this.o.mini, !!(this.o.guest || this.o.final), t.id);
    if (this.dead) return;
    const sp = S.speed || 1, w = lk.w;
    const front = lk.front ? frontHTML(w, lk.p) : '';
    const pos = s => { const p = s.cfg.pos && s.cfg.pos !== 'auto' ? s.cfg.pos : lk.pos; return p && p !== 'auto' ? ' pos-' + p : ''; };
    const showMP = this.o.player && !this.o.mini && S.music.kind !== 'none';
    this.host.innerHTML = `<div class="notch"></div><div class="film tpl-${t.id} grp-${t.group}${w.lux ? ' lux' : ''} plate-${lk.plate}${rtl ? ' rtl' : ''}${lk.amp <= 0 || C.reduced() ? ' still' : ''}" dir="${rtl ? 'rtl' : 'ltr'}" style="${tvars(lk, langs)};font-family:var(--fb)">
      <div class="lyr back"><div class="px">${w.back ? w.back(lk.p) : ''}</div></div>
      ${hero ? `<div class="lyr hero">${C.pic({ u: hero.u, lazy: false, x: hero.m.x ?? 50, y: hero.m.y ?? 35, z: hero.fill ? (hero.m.z || 1) : 1, fill: hero.fill }, 'hpic')}</div>` : ''}
      <div class="lyr mid"><div class="px">${w.mid ? w.mid(lk.p) : art(t)}</div></div>
      ${S.motion === 'less' ? '' : '<canvas class="pfx"></canvas>'}
      <div class="scenes">${scenes.map((s, i) => `<section class="scene k-${s.k}${pos(s)}" data-i="${i}"><div class="sbg ${s.cfg.bg && s.cfg.bg !== 'auto' ? s.cfg.bg : (['schedule', 'rsvp', 'venue', 'family'].includes(s.k) ? 'soft' : '')}"></div>${s.cfg.deco === false ? '' : s.deco || ''}${s.k === 'photo' || s.k === 'video' ? s.html : `<div class="sc">${s.html}</div>`}</section>`).join('')}</div>
      <div class="lyr front"><div class="px">${front}</div></div>
      <div class="grade">${lk.grade ? C.grade(w.grade || ['vignette']) : ''}</div>
      ${this.o.mini ? '' : `<div class="bars">${scenes.map(() => '<i><b></b></i>').join('')}</div>`}
      ${this.o.mini ? '' : `<div class="ctrl"><button type="button" data-act="pp" aria-label="Pause">${ICON.pause}</button><button type="button" data-act="replay" aria-label="Replay from the opening">${ICON.replay}</button></div>`}
      ${showMP ? `<div class="mp" role="group" aria-label="Music"><button type="button" class="disc" data-act="mus" aria-label="Play or pause music"></button><canvas aria-hidden="true"></canvas><span class="nm">${esc((S.music.name || '').replace(/\.[a-z0-9]+$/i, ''))}</span><button type="button" data-act="vol" aria-label="Volume">${ICON.vol}</button><input type="range" min="0" max="1" step=".05" value="${S.music.vol ?? .9}" aria-label="Volume" data-noflip></div>` : ''}
    </div>`;
    this.film = $('.film', this.host);
    $$('.bars i', this.host).forEach((b, i) => b.style.setProperty('--dur', (scenes[i].dur / sp) + 'ms'));
    // depth: parallax and particles
    const px = $$('.lyr .px', this.film);
    this.depth = new C.Depth(this.film, [[px[0], 5], [px[1], 11], [$('.scenes', this.film), 3], [px[2], 20]], lk.parallax && !this.o.mini ? lk.amp : 0);
    const cv = $('.pfx', this.film);
    if (cv && !C.reduced()) {
      const ov = S.particles && S.particles !== 'auto' && !this.o.pure && !(this.o.tpl && this.o.tpl !== S.tpl) ? (S.particles === 'none' ? [] : [[S.particles === 'grain' ? 'dust' : S.particles, 18]]) : lk.fx;
      this.fx = new C.Particles(cv, this.o.mini ? ov.map(([k, n]) => [k, Math.ceil(n * .5)]) : ov, { ...lk.p, dark: darkPal(lk.p), fl: w.fl }, { intensity: Math.max(.3, lk.amp || .5), depth: this.depth });
      this.io = new IntersectionObserver(es => es.forEach(e => { this.visible = e.isIntersecting; if (e.isIntersecting && !this.paused) this.fx.start(); else this.fx.stop(); }), { rootMargin: '60px' });
      this.io.observe(this.film);
    }
    if (this.o.rest) { this.restIO = new IntersectionObserver(es => this.rest(!es[es.length - 1].isIntersecting), { rootMargin: '60px' }); this.restIO.observe(this.film); }
    this.film.addEventListener('click', e => this.click(e));
    this.film.addEventListener('change', e => { const c = e.target.closest('[data-rs]'); if (!c) return; if (typeof myReply !== 'undefined') { myReply = myReply || newReply(); const set = new Set(myReply.fns); if (c.checked) set.add(c.dataset.rs); else set.delete(c.dataset.rs); myReply.fns = [...set]; } this.hold2(); });
    const vr = $('.mp input', this.film); if (vr) vr.addEventListener('input', () => { S.music.vol = +vr.value; Audio.setVol(+vr.value); save(); });
    if (showMP) { const mp = $('.mp', this.film); const upd = () => mp.classList.toggle('playing', Audio.playing()); upd(); this.offAud = Audio.on(upd); this.stopWave = C.wave($('.mp canvas', this.film), Audio.analyser(), '#fff'); }
    // opening
    const mode = this.o.opening;
    if (mode && lk.open !== 'none' && C.OPEN[lk.open] && !this.o.mini) await this.opening(mode === 'tap');
    else this.go(this.o.startAt || 0, !this.o.autoplay);
  }
  async opening(waitTap) {
    const lk = this.lk, id = lk.open, O = C.OPEN[id], mf = mainFn() || {};
    const names = [S.bride || 'Bride', S.groom || 'Groom'];
    const ctx = { guest: waitTap, tap: this.tr('tap'), dear: waitTap && this.o.guest ? dearGuest(k => this.tr(k)) : '', n1: names[0], n2: names[1], i1: C.graphemes(names[0])[0] || '', i2: C.graphemes(names[1])[0] || '', together: this.tr('together'), date: '', inv: this.lang === 'en' ? 'Wedding invitation' : this.tr('together'), studio: this.lang === 'en' ? 'Two families present' : this.tr('together'), uid: this.uid, burst: (x, y, n) => this.fx && this.fx.burst(x, y, n, (this.lk.w.tap || 'gold')) };
    const op = document.createElement('div'); op.className = 'op op-' + id; op.innerHTML = O.html(ctx); this.film.appendChild(op); this.op = op;
    this.go(0, true);
    const run = async () => { op.classList.add('go'); if (C.reduced()) { await C.an(op, [{ opacity: 1 }, { opacity: 0 }], 400); } else await O.run(op, ctx); const mine = this.op === op; op.remove(); if (mine) { this.op = null; if (!this.dead) this.go(0); } };
    if (waitTap) { this.waiting = run; }
    else { await C.wait(450); if (!this.dead) await run(); }
  }
  replay() { if (this.op) return; this.i = -1; $$('.scene', this.film).forEach(s => { s.getAnimations().forEach(a => a.cancel()); s.classList.remove('on'); }); this.paused = false; this.opening(false); }
  click(e) {
    const a = e.target.closest('[data-act]'); if (!a) return; e.stopPropagation();
    const act = a.dataset.act;
    if (act === 'go' && this.waiting) { const go = this.waiting; this.waiting = null; this.started = true; if (this.o.guest) gStarted = true; if (this.o.music) Audio.play(S.music); go(); return; }
    if (act === 'pp') { this.paused ? this.resume() : this.pause(); a.innerHTML = this.paused ? ICON.play : ICON.pause; }
    if (act === 'mus') { if (Audio.playing()) Audio.pause(); else if (this.o.music || !Audio.playing()) { if (!Audio.pos() && !Audio.playing()) Audio.play(S.music); else Audio.resume(); } }
    if (act === 'vol') $('.mp', this.film).classList.toggle('vol');
    if (act === 'replay') this.replay();
    if (act === 'next') this.next();
    if (act === 'vplay') { const v = $('.scene.on video', this.film); if (v) { v.muted = false; v.play().catch(() => { v.muted = true; v.play().catch(() => { }); }); } }
    if (act === 'vfs') { const v = $('.scene.on video', this.film); if (v) { if (v.requestFullscreen) v.requestFullscreen().catch(() => { }); else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen(); } }
    if (act === 'open') { if (this.o.onOpen) this.o.onOpen(); else this.replay(); }
    if (act === 'rsvp') { if (this.o.onRsvp) this.o.onRsvp(); else { toast('Guests confirm here, then fill the reply form'); } }
    if (act === 'pin') { const v = this.scenes[this.i].vs?.[+a.dataset.v]; if (!v) return; const f = v.f, card = $('.scene.on .vcard', this.film); card.innerHTML = `<b>${esc(f.venue || f.address)}</b><span>${esc(f.address || '')}</span><span>${esc(f.name)} · ${esc(fmtDate(f.date, this.lang))}</span>`; const l = $$('.scene.on .btnrow a', this.film); if (l[0]) l[0].href = mapsLink(f); if (l[1]) l[1].href = calLink(f); this.hold2(); }
  }
  // home and guest page: the film rests while it is scrolled off screen (never while a video or the opening is playing)
  rest(on) {
    if (on) { if (this.paused || this.op || this.dead || document.fullscreenElement || $$('video', this.film).some(v => !v.paused && !v.muted)) return; this.pause(); this.auto = true; }
    else if (this.auto) this.resume();
  }
  hold2() { if (!this.paused) { this.pause(); const b = $('[data-act=pp]', this.film); if (b) b.innerHTML = ICON.play; } }
  go(i, hold) {
    if (!this.film || this.dead) return;
    clearTimeout(this.timer); clearInterval(this.cdT); this.stopLy && this.stopLy(); this.stopLy = null;
    const n = this.scenes.length; if (!n) return;
    const prev = this.i; this.i = ((i % n) + n) % n;
    const sc = this.scenes[this.i], els = $$('.scene', this.film), el = els[this.i], pel = prev >= 0 && prev !== this.i ? els[prev] : null;
    this.paused = this.auto = false; this.film.classList.remove('paused'); this.film.getAnimations({ subtree: true }).forEach(a => { if (a.playState === 'paused') a.play(); });
    if (pel) { pel.classList.remove('on'); $$('video', pel).forEach(v => { v.pause(); }); if (this.scenes[prev].k === 'video') Audio.duck(false); }
    el.getAnimations().forEach(a => a.cancel()); el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
    const trs = this.lk.tr, trId = sc.cfg.tr && sc.cfg.tr !== 'auto' ? sc.cfg.tr : trs[this.i % trs.length];
    if (pel || this.i > 0) C.transition(this.film, pel, el, trId, S.speed || 1);
    const cam = this.lk.cam[this.i % this.lk.cam.length];
    C.camera([[$('.lyr.back', this.film), .5], [$('.lyr.mid', this.film), 1], [$('.lyr.front', this.film), 1.5]], cam, sc.dur / (S.speed || 1), this.lk.amp);
    this.film.classList.toggle('dimworld', ['schedule', 'rsvp', 'venue', 'family', 'date'].includes(sc.k)); this.film.classList.toggle('heroon', ['cover', 'end', 'announce'].includes(sc.k));
    $$('.bars i', this.film).forEach((b, k) => { b.className = k < this.i ? 'dn' : ''; });
    if (hold) { this.paused = true; return; }
    const bar = $$('.bars i', this.film)[this.i]; if (bar) { void bar.offsetWidth; bar.className = 'run'; }
    if (sc.k === 'photo') { const st = this.startPhoto; this.startPhoto = undefined; this.stopLy = C.runLayout(el, sc.ly, sc.photos, { start: st, per: (S.media.per || 2.6) * 1000 / (S.speed || 1), tr: S.media.tr, paused: () => this.paused }); }
    if (sc.k === 'video') {
      const v = $('video', el), box = $('.vf', el);
      if (v) {
        if (v.dataset.src) { v.src = v.dataset.src; v.removeAttribute('data-src'); }
        v.onloadedmetadata = () => { if (v.videoWidth && box) box.style.aspectRatio = `${v.videoWidth} / ${v.videoHeight}`; };
        if (v.readyState >= 1) v.onloadedmetadata();
        v.onplay = () => { el.classList.add('vplaying'); if (!v.muted) Audio.duck(true); if (this.o.guest) { clearTimeout(this.timer); this.vhold = true; } };
        v.onpause = () => { el.classList.remove('vplaying'); Audio.duck(false); };
        v.onended = () => { Audio.duck(false); el.classList.remove('vplaying'); if (this.o.guest) { this.vhold = false; } else this.next(); };
        if (this.o.guest) {
          // guests watch the real video with its own controls; the film waits on this screen until they move on
          v.currentTime = 0; v.muted = false; this.timer = null; this.left = 1e9;
          const bar = $$('.bars i', this.film)[this.i]; if (bar) bar.className = '';
          return;
        }
        v.muted = true; v.currentTime = 0; v.play().catch(() => { });
      }
    }

    if (sc.k === 'date') this.cdT = setInterval(() => { const c = countdown(); $$('[data-cd]', el).forEach(b => { const v = String(c[b.dataset.cd]); if (b.textContent !== v) { b.textContent = v; b.classList.remove('flip'); void b.offsetWidth; b.classList.add('flip'); } }); }, 1000);
    // preload next scene's media
    const nx = $$('.scene', this.film)[(this.i + 1) % n]; if (nx) $$('img[data-src]', nx).slice(0, 3).forEach(im => { im.src = im.dataset.src; im.removeAttribute('data-src'); });
    this.left = sc.dur / (S.speed || 1); this.t0 = Date.now();
    this.timer = setTimeout(() => this.next(), this.left);
  }
  jump(k) {
    if (this.waiting) { const go = this.waiting; this.waiting = null; this.started = true; if (this.o.guest) gStarted = true; if (this.o.music) Audio.play(S.music); }
    if (this.op) { this.op.remove(); this.op = null; }
    const ix = this.scenes ? this.scenes.findIndex(s => s.k === k) : -1; if (ix < 0) return false;
    this.go(ix); return true;
  }
  next() { if (this.op) return; if (this.i === this.scenes.length - 1) { if (this.o.loop !== false) this.go(0); return; } this.go(this.i + 1); }
  prev() { if (this.op) return; this.go(this.i - 1); }
  pause() { if (this.paused || !this.film) return; this.paused = true; clearTimeout(this.timer); this.left -= Date.now() - this.t0; this.film.classList.add('paused'); this.film.getAnimations({ subtree: true }).forEach(a => a.pause()); this.fx && this.fx.stop(); $$('video', this.film).forEach(v => v.pause()); }
  resume() { if (!this.paused || !this.film) return; this.paused = this.auto = false; this.t0 = Date.now(); this.film.classList.remove('paused'); this.film.getAnimations({ subtree: true }).forEach(a => a.play()); this.fx && this.visible !== false && this.fx.start(); const onVid = this.o.guest && this.scenes[this.i]?.k === 'video'; if (!onVid) this.timer = setTimeout(() => this.next(), Math.max(200, this.left)); const v = $('.scene.on video', this.film); if (v && !onVid) v.play().catch(() => { }); }
  down(e) { if (e.target.closest('[data-act],a,input,label,video,[data-noflip]')) return; this.dx = e.clientX; this.hT = setTimeout(() => { this.hold = true; this.pause(); }, 350); }
  up(e) {
    if (e.target.closest('[data-act],a,input,label,video,[data-noflip]')) return;
    clearTimeout(this.hT);
    if (this.hold) { this.hold = false; this.resume(); return; }
    if (this.o.mini || !this.film) return;
    const r = this.film.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
    if (this.waiting) { const go = this.waiting; this.waiting = null; this.started = true; if (this.o.guest) gStarted = true; if (this.o.music) Audio.play(S.music); this.fx && this.fx.burst(fx, fy, 30, this.lk.w.tap); go(); return; }
    if (this.op) return;
    this.fx && this.fx.burst(fx, fy, 18, this.lk.w.tap);
    if (this.paused) { this.resume(); const b = $('[data-act=pp]', this.film); if (b) b.innerHTML = ICON.pause; }
    if (fx < .3) this.prev(); else this.next();
  }
  destroy() { this.dead = true; clearTimeout(this.timer); this.restIO && this.restIO.disconnect(); clearInterval(this.cdT); this.stopLy && this.stopLy(); this.depth && this.depth.stop(); this.fx && this.fx.destroy(); this.io && this.io.disconnect(); this.offAud && this.offAud(); this.stopWave && this.stopWave(); if (this.scenes && this.scenes[this.i]?.k === 'video') Audio.duck(false); this.host.removeEventListener('pointerdown', this.pd); this.host.removeEventListener('pointerup', this.pu); this.host.removeEventListener('pointerleave', this.pl); }
}

/* small looping preview for grids: world layers + names, CSS motion only */
function frontHTML(w, p) {
  if (!w.front) return '';
  return ['top', 'bottom', 'left', 'right', 'tl', 'tr', 'bl', 'br'].map(k => { let f = w.front[k], m = ''; if (f === 'mirror') { f = k === 'right' ? w.front.left : w.front.tl; m = ' mir'; } return f ? `<div class="fr-${k}${m}">${f(p)}</div>` : ''; }).join('');
}
// the couple photo shown behind the cover and closing scenes
async function heroPhoto(mini, real, tpl) {
  if (mini || S.design.hero === false || S.expired) return null;
  const id = [S.media.cover, S.media.bride, ...usePhotos(real, tpl)].find(x => x && (S.photos.includes(x) || (!real && isSample(x))));
  const u = id && await mediaURL(id), m = S.media.meta[id] || {}; return u ? { u, m, fill: isSample(id) || m.fill === true } : null;
}
function miniHTML(t) {
  const lk = look(t, true), w = lk.w;
  const front = frontHTML(w, lk.p);
  return `<div class="notch"></div><div class="film mf${w.lux ? ' lux' : ''} plate-${lk.plate}" style="${tvars(lk, ['en'])}"><div class="lyr back"><div class="px">${w.back ? w.back(lk.p) : ''}</div></div><div class="lyr mid"><div class="px">${w.mid ? w.mid(lk.p) : art(t)}</div></div><div class="scenes"><section class="scene on" style="justify-content:flex-start;padding-top:26%"><div class="sc" style="padding:3cqw 4cqw;gap:.6cqh"><div class="s-mid ta-${lk.ta === 'hand' || lk.ta === 'kinetic' || lk.ta === 'word' ? 'rise' : lk.ta}" style="font-size:9cqw">${C.reveal('Meena', 'rise')}</div><div class="s-amp" style="font-size:5cqw">&amp;</div><div class="s-mid ta-rise" style="font-size:9cqw">${C.reveal('Karthik', 'rise', .5)}</div></div></section></div><div class="lyr front"><div class="px">${front}</div></div><div class="grade">${C.grade((w.grade || []).filter(g => g !== 'grain' && g !== 'flicker'))}</div></div>`;
}
const pauseObs = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('paused-all', !e.isIntersecting)), { rootMargin: '60px' });

/* ---------------- toast & sparkles ---------------- */
const toast = m => { const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = m; document.body.appendChild(d); setTimeout(() => d.remove(), 2700); };
let lastSpark = 0;
document.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const now = Date.now(); if (now - lastSpark < 45) return; lastSpark = now;
  const s = document.createElement('i'); s.className = 'spark';
  s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;background:${['#ff9f1c', '#ff4f8b', '#ffd166'][now % 3]};--x:${rnd(-24, 24)}px;--y:${rnd(10, 40)}px`;
  document.body.appendChild(s); setTimeout(() => s.remove(), 800);
});
// page petals
$('#bgfx').innerHTML = Array.from({ length: 6 }, (_, k) => { const c = ['#d9d6cf', '#e6e2da', '#cfcac0', '#ebe8e2'][k % 4]; return `<i style="left:${rnd(0, 100)}%;--s:${rnd(9, 17)}px;--dx:${rnd(-90, 90)}px;--r:${rnd(120, 420)}deg;animation-duration:${rnd(18, 34)}s;animation-delay:${-rnd(0, 34)}s"><svg viewBox="-12 -12 24 24">${[0, 72, 144, 216, 288].map(a => `<ellipse rx="4.3" ry="7" transform="rotate(${a}) translate(0 -5.6)" fill="${c}"/>`).join('')}<circle r="2.4" fill="#b9b3a7"/></svg></i>`; }).join('');

/* ---------------- HOME ---------------- */
let heroFilm, heroIdx = 0;
function renderHome() {
  const showcase = ['gopuram', 'mysore', 'chibi', 'kerala', 'trailer', 'castle', 'garba', 'golden', 'nikah', 'polaroid', 'telugu', 'moon', 'marathi', 'plane'];
  const hp = $('#heroPhone');
  heroFilm?.destroy();
  heroFilm = new Film(hp, { tpl: showcase[heroIdx % showcase.length], lang: 'en', loop: false, player: false, rest: true, onOpen: () => { heroIdx++; renderHome(); } });
  heroFilm.next = function () { if (this.i === this.scenes.length - 1) { heroIdx++; renderHome(); return; } this.go(this.i + 1); };
  heroFilm.render();
  $('#heroName').textContent = byId(showcase[heroIdx % showcase.length]).name;
}
$('#heroNext').addEventListener('click', () => { heroIdx++; renderHome(); });
$('#marq').innerHTML = (T.map(t => t.name).join(' • ') + ' • ').repeat(2).split(' • ').filter(Boolean).map(x => `<span>${esc(x)} ♥</span>`).join('');

/* ---------------- TEMPLATES ---------------- */
let tFilter = 'all';
function renderTemplates() {
  const groups = ['all', ...Object.keys(GROUPS)];
  $('#tchips').innerHTML = groups.map(g => `<button class="chip" type="button" data-g="${g}" aria-pressed="${g === tFilter}">${g === 'all' ? 'All designs' : GROUPS[g]}</button>`).join('');
  const grid = $('#tgrid');
  if (!grid.dataset.built) {
    grid.innerHTML = T.map((t, i) => `<article class="tcard" data-g="${t.group}"><div class="phone paused-all" data-tpl="${t.id}" role="button" tabindex="0" aria-label="Preview ${esc(t.name)}">${miniHTML(t)}</div><div class="row"><h3>${esc(t.name)}</h3><span class="num">#${i + 1}</span></div><small>${esc(GROUPS[t.group])}</small><button class="btn sm ghost" type="button" data-use="${t.id}">Use this</button></article>`).join('');
    $$('.phone', grid).forEach(p => pauseObs.observe(p));
    grid.dataset.built = 1;
  }
  $$('.tcard', grid).forEach(c => c.hidden = !(tFilter === 'all' || c.dataset.g === tFilter));
}
$('#tchips').addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (!b) return; tFilter = b.dataset.g; renderTemplates(); });
$('#tgrid').addEventListener('click', e => {
  const u = e.target.closest('[data-use]'); if (u) { useTpl(u.dataset.use); return; }
  const p = e.target.closest('[data-tpl]'); if (p) openPreview(p.dataset.tpl);
});
$('#tgrid').addEventListener('keydown', e => { const p = e.target.closest('[data-tpl]'); if (p && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openPreview(p.dataset.tpl); } });
function useTpl(id) { S.tpl = id; save(); step = 1; try { localStorage.setItem('invitereel.step', 1); } catch (e) { } if (!hasAccount()) { try { localStorage.setItem('invitereel.pendingTpl', id); } catch (e) { } }
  if (location.hash === '#create') { pushStep(1); renderBuilder(); } else location.hash = 'create'; toast(byId(id).name + ' selected'); }
let dlgFilm;
function openPreview(id, final) {
  $('#dlg').classList.toggle('final', !!final); $('#dlgUse').textContent = final ? 'Open the guest page' : 'Use this template';
  const d = $('#dlg'); $('#dlgUse').dataset.use = id;
  dlgFilm?.destroy(); dlgFilm = new Film($('#dlgPhone'), final ? { final: true } : { tpl: id }); dlgFilm.render();
  d.showModal ? d.showModal() : d.setAttribute('open', '');
}
$('#dlgUse').addEventListener('click', e => { const fin = $('#dlg').classList.contains('final'); $('#dlg').close(); if (!fin && !e.target.dataset.use) return; if (fin) location.hash = 'invite'; else useTpl(e.target.dataset.use); });
$('#dlgClose').addEventListener('click', () => { dlgFilm?.destroy(); $('#dlg').close(); });
$('#dlg').addEventListener('close', () => dlgFilm?.destroy());

/* ---------------- BUILDER (studio) ---------------- */
const PANES = ['Template', 'Couple', 'Functions', 'Photos and video', 'Music', 'Scenes', 'Colours and motion', 'Finish'];
const ORDER = [0, 1, 2, 3, 4, 7]; // the main path; panes 5 and 6 are optional, opened from Finish
const STEPS = ORDER.map(i => PANES[i]);
const SICON = ['tpl', 'heart', 'clock', 'photo', 'music', 'film', 'custom', 'check'];
let step = (() => { const n = +localStorage.getItem('invitereel.step'); return n >= 0 && n <= 7 ? n : 0; })(), prevFilm, prevT, prevFirst = true, lastPrev = {};
// each builder step is a history entry, so the phone's Back button goes to the previous step, not out of the app
const pushStep = pi => { try { localStorage.setItem('invitereel.step', pi); } catch (e) { } if (location.hash === '#create' && (history.state || {}).step !== pi) history.pushState({ step: pi }, '', '#create'); };
addEventListener('popstate', e => { if (location.hash === '#create' && e.state && typeof e.state.step === 'number' && $('#create').classList.contains('on') && e.state.step !== step) { step = e.state.step; try { localStorage.setItem('invitereel.step', step); } catch (x) { } renderSteps(); window.scrollTo({ top: 0 }); } });
// guided editor: one option at a time, what it changes, its controls, live preview, save, back and next
const STEP_INFO = [
  ['Choose the look of your whole invitation. Your details stay when you switch.', 'cover'],
  ['Names, families, the message for guests, the language, and your WhatsApp number.', 'cover'],
  ['Every function with its date, time and venue name, and one Google Maps link for the Mahal.', 'schedule'],
  ['Your 2 or 3 wedding photos, the wedding video and the Mahal photo. Samples show until you add yours.', 'photo'],
  ['A song from your phone (pick the 30 seconds that loop) or a built-in tune.', 'cover'],
  ['Optional: the order of the screens, which ones show, and how long each plays.', null],
  ['Optional: colours, fonts, the opening, motion and the floating flowers.', 'cover'],
  ['Preview it, download it, or share it on WhatsApp.', 'end']
];
let doneSteps = new Set(JSON.parse(localStorage.getItem('invitereel.done') || '[]'));
const NAVI = { back: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>', next: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>' };
const SVGI = k => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${{ tpl: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>', heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.5-7 10-7 10z"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', photo: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/>', music: '<path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>', film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M10 9l5 3-5 3z"/>', custom: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 000 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2.5-1.5H18a3 3 0 003-3"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>', check: '<path d="M4 12l5 5L20 6"/>' }[k]}</svg>`;
function renderSteps() {
  const pos = ORDER.indexOf(step), extra = pos < 0;
  $('#steps').innerHTML = ORDER.map((pi, i) => `<button type="button" data-step="${pi}" ${pi === step ? 'aria-current="step"' : ''} class="${doneSteps.has(pi) ? 'done' : ''}"><span class="sn">${doneSteps.has(pi) && pi !== step ? SVGI('check') : SVGI(SICON[pi])}</span><span class="sl">${esc(PANES[pi])}</span></button>`).join('');
  $('#guide').innerHTML = extra ? `<div class="gtop"><span class="gcount">Optional</span><b class="gtitle">${esc(PANES[step])}</b></div><p class="gwhat">${esc(STEP_INFO[step][0])}</p>`
    : `<div class="gtop"><span class="gcount">Step ${pos + 1} of ${ORDER.length}</span><div class="gprog" role="progressbar" aria-valuemin="1" aria-valuemax="${ORDER.length}" aria-valuenow="${pos + 1}"><i style="width:${(pos + 1) / ORDER.length * 100}%"></i></div></div><p class="gwhat">${esc(STEP_INFO[step][0])}</p>`;
  const nextP = extra ? 7 : ORDER[pos + 1];
  $('#stepNav').innerHTML = extra ? `<button class="btn ghost" type="button" data-goto="7">${NAVI.back}Back to Finish</button><span class="saved" id="savedMark"></span>`
    : `<button class="btn ghost" type="button" data-nav="-1" ${pos === 0 ? 'disabled' : ''} aria-label="Back">${NAVI.back}<span>Back</span></button><span class="saved" id="savedMark">Saved automatically</span>${nextP !== undefined ? `<button class="btn" type="button" id="stepNext"><span>Next: ${esc(PANES[nextP])}</span>${NAVI.next}</button>` : `<button class="btn" type="button" id="finPreview2">${SVGI('film')}<span>Watch full preview</span></button>`}`;
  if (STEP_INFO[step][1]) { lastPrev = { scene: STEP_INFO[step][1] }; if (prevFilm && prevFilm.scenes) previewScene(STEP_INFO[step][1], true); }
  $$('#create .pane').forEach((p, i) => p.classList.toggle('on', i === step));
  if (step === 7) renderShare();
  $('#steps [aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  if (step === 4) renderMusic(); if (step === 5) renderScenes(); if (step === 6) renderStudio();
}
$('#steps').addEventListener('click', e => { const b = e.target.closest('[data-step]'); if (b && +b.dataset.step !== step) goStep(+b.dataset.step); });
const setMark = (t, cls) => { const m = $('#savedMark'); if (m) { m.textContent = t; m.className = 'saved' + (cls ? ' ' + cls : ''); } };
// moving on never waits for the internet: the step changes at once and saving goes on behind it
const goStep = pi => { doneSteps.add(step); localStorage.setItem('invitereel.done', JSON.stringify([...doneSteps])); saveLocal(); if (SRV()) { if (!BE.invId) edits++; autoSave(50); } step = pi; pushStep(pi); renderSteps(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
$('#stepNav').addEventListener('click', e => {
  if (e.target.closest('#stepNext')) { const pos = ORDER.indexOf(step); goStep(ORDER[pos + 1]); }
  if (e.target.closest('#finPreview2')) openPreview(S.tpl, true);
});
$('#create').addEventListener('click', e => {
  const n = e.target.closest('[data-nav]'); if (n) { const pos = ORDER.indexOf(step); goStep(ORDER[Math.max(0, pos + +n.dataset.nav)]); return; }
  const g = e.target.closest('[data-goto]'); if (g) goStep(+g.dataset.goto);
});
// live preview: re-renders quickly and stays on the scene being edited
const prevShown = () => { const ph = $('#prevPhone'); return !!(ph && ph.offsetParent); };
const isPhone = () => matchMedia('(max-width:900px)').matches;
// phones: the live preview sits in the page at the top of the form and scrolls away with it. While it is off screen it
// is paused, and edits only mark it out of date: it is rebuilt once it is back in view (this kept phones from hanging)
let prevOnScreen = true, prevDirty = null, prevAutoPaused = false, prevTok = 0;
const sideIO = new IntersectionObserver(es => es.forEach(e => {
  prevOnScreen = e.isIntersecting;
  if (!prevOnScreen) { if (prevFilm && !prevFilm.paused) { prevFilm.pause(); prevAutoPaused = true; } return; }
  if (prevDirty) { const o = prevDirty; prevDirty = null; refreshPreview({ ...o, now: true }); }
  else if (prevFilm && prevAutoPaused) { prevAutoPaused = false; prevFilm.resume(); }
}), { rootMargin: '80px' });
function placePreview() {
  const side = $('.side'), guide = $('#guide'); if (!side || !guide) return;
  if (isPhone()) { if (side.previousElementSibling !== guide) guide.after(side); }
  else if (side.parentElement !== $('.builder')) $('.builder').appendChild(side);
}
const dropHost = h => { if (h && h.parentNode) h.parentNode.removeChild(h); };
const refreshPreview = (opts = {}) => {
  clearTimeout(prevT);
  if (opts.scene) lastPrev = { scene: opts.scene, start: opts.start };
  prevT = setTimeout(() => {
    placePreview();
    if (!prevShown()) { prevFilm?.destroy(); prevFilm = null; return; }
    if (isPhone() && !prevOnScreen && !opts.reveal) { prevDirty = { ...(prevDirty || {}), ...opts }; return; }
    const keepK = prevFilm && prevFilm.scenes && prevFilm.scenes[prevFilm.i] ? prevFilm.scenes[prevFilm.i].k : null;
    const tok = ++prevTok, oldHost = $('#prevPhone'), old = prevFilm, side = oldHost.parentElement;
    if (!old || !oldHost.querySelector('.film')) { // first showing: nothing to blink from, draw straight away
      $$('.phone.pbuf', side).forEach(dropHost);
      const f0 = prevFilm = new Film(oldHost, { opening: prevFirst || opts.opening ? 'auto' : false, player: true }); prevFirst = false; prevAutoPaused = false;
      f0.render().then(() => { if (f0 !== prevFilm) return; if (opts.start >= 0) f0.startPhoto = opts.start; if (opts.scene) previewScene(opts.scene, true); if (opts.reveal) revealPreview(); });
      return;
    }
    // build the new preview behind the old one and swap only when it is ready, so edits never make it blink
    $$('.phone.pbuf', side).forEach(dropHost);
    const nh = document.createElement('div'); nh.className = oldHost.className + ' pbuf';
    nh.style.cssText = `position:absolute;left:${oldHost.offsetLeft}px;top:${oldHost.offsetTop}px;width:${oldHost.offsetWidth}px;height:${oldHost.offsetHeight}px;margin:0;opacity:0;pointer-events:none;z-index:2`;
    side.appendChild(nh);
    const nf = new Film(nh, { opening: prevFirst || opts.opening ? 'auto' : false, player: true });
    prevFirst = false; prevAutoPaused = false;
    nf.render().then(async () => {
      if (tok !== prevTok) { nf.destroy(); dropHost(nh); return; }
      if (opts.start >= 0) nf.startPhoto = opts.start;
      await Promise.race([Promise.all([...nh.querySelectorAll('img[src]')].slice(0, 8).map(im => im.decode ? im.decode().catch(() => { }) : 0)), new Promise(r => setTimeout(r, 700))]);
      if (tok !== prevTok) { nf.destroy(); dropHost(nh); return; }
      old?.destroy(); dropHost(oldHost); nh.removeAttribute('style'); nh.classList.remove('pbuf'); nh.id = 'prevPhone'; prevFilm = nf;
      if (opts.scene) previewScene(opts.scene, true); else if (keepK && !opts.opening && nf.scenes) { const ix = nf.scenes.findIndex(x => x.k === keepK); if (ix > 0) nf.go(ix); }
      if (opts.reveal) revealPreview();
    });
    if ($('#dlg').open && dlgFilm && !dlgFilm.o.tpl) { const o = { opening: false, final: dlgFilm.o.final }; dlgFilm.destroy(); dlgFilm = new Film($('#dlgPhone'), o); dlgFilm.render(); }
  }, opts.now ? 0 : 260);
};
// after an upload, bring the live preview into view so the new photo is seen in its transition
function revealPreview() { const ph = $('#prevPhone'); if (!ph) return; const r = ph.getBoundingClientRect(); if (r.width && (r.bottom < 60 || r.top > innerHeight - 120)) ph.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: isPhone() ? 'start' : 'center' }); ph.classList.remove('justadded'); void ph.offsetWidth; ph.classList.add('justadded'); }
const sceneOff = k => (S.scenes.find(s => s.k === k) || {}).on === false;
function previewScene(k, quiet) { if (!prevFilm || !prevFilm.scenes) return; const ix = prevFilm.scenes.findIndex(s => s.k === k); if (ix >= 0) prevFilm.go(ix); else if (!quiet) toast(sceneOff(k) ? 'This screen is switched off. Switch it on to see it.' : 'Nothing to show on this screen yet: add its details first.'); }

function renderBuilder(fromHistory) {
  renderSteps();
  const mg = $('#tplMinis');
  if (!mg.dataset.built) { mg.innerHTML = T.map(t => `<button type="button" class="mini" data-tpl="${t.id}"><div class="phone paused-all">${miniHTML(t)}</div><span>${esc(t.name)}</span><small>${esc(C.W[t.id]?.mood || '')}</small></button>`).join(''); $$('.phone', mg).forEach(p => pauseObs.observe(p)); mg.dataset.built = 1; }
  $$('.mini', mg).forEach(b => b.setAttribute('aria-pressed', b.dataset.tpl === S.tpl));
  $$('[data-f]').forEach(el => { const v = S[el.dataset.f]; if (el.type === 'checkbox') el.checked = !!v; else if (fromHistory || document.activeElement !== el) el.value = v ?? ''; });
  $('#langSel').innerHTML = langOpts(S.lang); $('#lang2Sel').innerHTML = '<option value="">None</option>' + langOpts(S.lang2);
  lastTag = autoTag(); checkContact(); $('#mapErr').hidden = true;
  renderFuncs(!!fromHistory); renderMedia(); renderMusic(); renderShare(); renderScenes(); renderStudio(); renderVersions();
  renderBuilderNote();
  updUndo();
  refreshPreview(fromHistory ? {} : {});
}
$('#tplMinis').addEventListener('click', e => { const b = e.target.closest('[data-tpl]'); if (!b) return; S.tpl = b.dataset.tpl; save(); $$('#tplMinis .mini').forEach(x => x.setAttribute('aria-pressed', x === b)); renderStudio(); refreshPreview({ opening: true }); });
const autoTag = () => { const c = v => (v || '').replace(/[^\p{L}\p{M}\p{N}]+/gu, ''); return S.bride && S.groom ? `#${c(S.bride)}Weds${c(S.groom)}` : ''; };
let lastTag = '';
const waNumber = v => { const r = checkPhone(v); if (r.phone) return '91' + r.phone; const d = String(v || '').replace(/\D/g, ''); return /^\s*\+/.test(v || '') && !/^\s*\+\s*91/.test(v) && d.length >= 8 && d.length <= 15 ? d : ''; };
const okUpi = v => /^[\w.\-]{2,}@[a-z][\w.\-]+$/i.test((v || '').trim());
function checkContact() {
  $('#contactErr').hidden = !(S.contact || '').trim() || !!waNumber(S.contact);
  $('#upiErr').hidden = !(S.upi || '').trim() || okUpi(S.upi);
}
document.addEventListener('input', e => {
  const el = e.target.closest('[data-f]'); if (!el) return;
  S[el.dataset.f] = el.type === 'checkbox' ? el.checked : el.type === 'range' ? +el.value : el.value; S.sample = false; save();
  const k = el.dataset.f;
  if (k === 'bride' || k === 'groom') { if (S.hashtag && S.hashtag === lastTag) { S.hashtag = autoTag(); $('[data-f=hashtag]').value = S.hashtag; } lastTag = autoTag(); }
  // the message has its own screen, which is off until there is a message of their own to show
  if (k === 'message') { const a = S.scenes.find(x => x.k === 'announce'); if (a && a.on === false && !a.set && S.message.trim()) { a.on = true; renderScenes(); } }
  if (k === 'contact' || k === 'upi') checkContact();
  if (el.dataset.f === 'lang' || el.dataset.f === 'lang2') loadFont(L[el.value]?.font);
  refreshPreview();
});

/* studio: design settings in S.design, per-template palette and fonts in S.design.by[tpl] */
const byT = () => (S.design.by[S.tpl] = S.design.by[S.tpl] || {});
const opts = (obj, sel, auto) => (auto ? `<option value="auto" ${sel === 'auto' || !sel ? 'selected' : ''}>${esc(auto)}</option>` : '') + Object.entries(obj).map(([k, v]) => `<option value="${k}" ${k === sel ? 'selected' : ''}>${esc(typeof v === 'string' ? v : v.name)}</option>`).join('');
function renderStudio() {
  const t = byId(S.tpl), lk = look(t), d = S.design, w = C.W[t.id] || {};
  $('#stTpl').textContent = `${t.name}: ${w.mood || ''}`;
  const pals = harmonies(t.p), cur = JSON.stringify(lk.p);
  $('#palettes').innerHTML = pals.map((p, i) => `<button type="button" class="pal" data-pal="${i}" aria-pressed="${JSON.stringify(p) === cur}" aria-label="${PALNAMES[i]}"><span style="background:${p.bg}"></span><span style="background:${p.bg2}"></span><span style="background:${p.acc}"></span><span style="background:${p.acc2}"></span><span style="background:${p.ink}"></span><small>${PALNAMES[i]}</small></button>`).join('');
  $('#pcAcc').value = lk.p.acc;
  $('#fhSel').innerHTML = [...new Set([t.fh, ...FH_OPTS])].map(f => `<option ${f === lk.fh ? 'selected' : ''}>${f}</option>`).join('');
  $('#fbSel').innerHTML = [...new Set([t.fb, ...FB_OPTS])].map(f => `<option ${f === lk.fb ? 'selected' : ''}>${f}</option>`).join('');
  $('#opSel').innerHTML = `<option value="auto">Template default (${esc(C.OPEN[w.open]?.name || '')})</option>` + Object.entries(C.OPEN).map(([k, v]) => `<option value="${k}" ${d.opening === k ? 'selected' : ''}>${esc(v.name)}</option>`).join('') + `<option value="none" ${d.opening === 'none' ? 'selected' : ''}>No opening</option>`;
  $('#trSel').innerHTML = opts(C.TR, d.tr || 'auto', 'Template mix (' + (w.tr || []).map(x => C.TR[x]?.name).join(', ') + ')');
  $('#taSel').innerHTML = opts(C.TA, d.ta || 'auto', 'Template default (' + (C.TA[w.ta] || '') + ')');
  $('#plSel').innerHTML = `<option value="auto">Template default (${w.plate || 'card'})</option>` + C.PLATES.map(p => `<option ${d.plate === p ? 'selected' : ''} value="${p}">${({ lux: 'Classic card', luxarch: 'Arched card', luxpaper: 'Fine paper', luxline: 'Gold lines', luxglass: 'Frosted glass' })[p] || p[0].toUpperCase() + p.slice(1)}</option>`).join('');
  $$('[data-d]').forEach(el => { const k = el.dataset.d, v = d[k]; if (el.type === 'checkbox') el.checked = v !== false; else if (el.tagName === 'SELECT') { if (v != null) el.value = v; else if (!el.querySelector('[selected]')) el.value = el.options[0]?.value; } else if (document.activeElement !== el) el.value = v ?? el.defaultValue; });
  $('#intVal').textContent = Math.round((d.intensity ?? 1) * 100) + '%'; $('#tsVal').textContent = Math.round((d.ts ?? 1) * 100) + '%';
}
document.addEventListener('input', e => {
  const el = e.target.closest('[data-d]'); if (!el) return;
  S.design[el.dataset.d] = el.type === 'checkbox' ? el.checked : el.type === 'range' ? +el.value : el.value; save();
  $('#intVal').textContent = Math.round((S.design.intensity ?? 1) * 100) + '%'; $('#tsVal').textContent = Math.round((S.design.ts ?? 1) * 100) + '%';
  refreshPreview({ opening: el.dataset.d === 'opening' });
});
$('#palettes').addEventListener('click', e => { const b = e.target.closest('[data-pal]'); if (!b) return; const p = harmonies(byId(S.tpl).p)[+b.dataset.pal]; if (+b.dataset.pal === 0) delete byT().p; else byT().p = p; save(); renderStudio(); refreshPreview(); });
$('#pcApply').addEventListener('click', () => { byT().p = fromColour($('#pcAcc').value, $('#pcDark').checked); save(); renderStudio(); refreshPreview(); toast('Palette made from your colour, with text contrast checked'); });
$('#fhSel').addEventListener('change', e => { loadFont(e.target.value); byT().fh = e.target.value; save(); refreshPreview(); });
$('#fbSel').addEventListener('change', e => { loadFont(e.target.value); byT().fb = e.target.value; save(); refreshPreview(); });
$('#stReset').addEventListener('click', () => { delete S.design.by[S.tpl]; S.design = { by: S.design.by }; save(); renderStudio(); refreshPreview(); toast('Back to the template’s own design'); });
$('#replayOp').addEventListener('click', () => refreshPreview({ opening: true, now: true }));
$('#undoBtn').addEventListener('click', () => Hist.undo());
$('#redoBtn').addEventListener('click', () => Hist.redo());
$('#replayBtn').addEventListener('click', () => refreshPreview({ opening: true, now: true }));
document.addEventListener('keydown', e => { if (!$('#create').classList.contains('on') || !(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 'z') return; if (e.target.closest('input[type=text],input:not([type]),textarea')) return; e.preventDefault(); e.shiftKey ? Hist.redo() : Hist.undo(); });
document.addEventListener('keydown', e => { if (!$('#create').classList.contains('on') || !(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 'y') return; e.preventDefault(); Hist.redo(); });

/* saved design versions (kept on this device) */
const VKEY = 'invitereel.designs';
const getV = () => { try { return JSON.parse(localStorage.getItem(VKEY)) || []; } catch (e) { return []; } };
const setV = v => { try { localStorage.setItem(VKEY, JSON.stringify(v)); } catch (e) { toast('Could not save on this device'); } };
function renderVersions() {
  const v = getV();
  $('#versions').innerHTML = v.length ? v.map((x, i) => `<div class="ver"><span><b>${esc(x.name)}</b><small>${esc(byId(x.data.tpl).name)} · ${new Date(x.at).toLocaleString()}</small></span><button class="btn sm" type="button" data-vapply="${i}">Apply</button><button class="iconbtn" type="button" data-vdel="${i}" aria-label="Delete ${esc(x.name)}">${ICON.x}</button></div>`).join('') : '<small class="mute">No saved versions yet.</small>';
}
$('#saveVer').addEventListener('click', () => { const name = $('#verName').value.trim() || `${byId(S.tpl).name} ${getV().length + 1}`; const v = getV(); v.unshift({ name, at: Date.now(), data: JSON.parse(JSON.stringify({ tpl: S.tpl, design: S.design, scenes: S.scenes, media: { ...S.media, meta: undefined }, particles: S.particles, speed: S.speed, motion: S.motion })) }); setV(v.slice(0, 30)); $('#verName').value = ''; renderVersions(); toast('Version saved'); });
$('#versions').addEventListener('click', e => {
  const a = e.target.closest('[data-vapply]'), d = e.target.closest('[data-vdel]');
  if (a) { const x = getV()[+a.dataset.vapply]; if (!x) return; const meta2 = S.media.meta; Object.assign(S, x.data); S.media = Object.assign({}, x.data.media, { meta: meta2, bride: S.media.bride, groom: S.media.groom }); migrate(); save(); renderBuilder(); toast('Applied ' + x.name); }
  if (d) { const v = getV(); v.splice(+d.dataset.vdel, 1); setV(v); renderVersions(); }
});

/* scene builder */
function renderScenes() {
  const box = $('#sceneList'); if (box.contains(document.activeElement) && document.activeElement.type !== 'checkbox') return;
  box.innerHTML = S.scenes.map((s, i) => `<div class="srow ${s.on === false ? 'off' : ''}" data-si="${i}">
    <button type="button" class="grip" aria-label="Drag to reorder ${esc(SCN[s.k])}">${ICON.grip}</button>
    <label class="sw"><input type="checkbox" data-sk="on" ${s.on !== false ? 'checked' : ''}><span><b>${i + 1}. ${esc(SCN[s.k])}</b><small>${esc(sceneNote(s))}</small></span></label>
    <div class="sbtns"><button type="button" class="iconbtn" data-smove="-1" aria-label="Move up">${ICON.left.replace('<svg', '<svg style="transform:rotate(90deg)"')}</button><button type="button" class="iconbtn" data-smove="1" aria-label="Move down">${ICON.right.replace('<svg', '<svg style="transform:rotate(90deg)"')}</button><button type="button" class="btn sm ghost" data-sprev>Preview</button><button type="button" class="btn sm ghost" data-sedit aria-expanded="false">Edit</button></div>
    <div class="sopts" hidden>
      <label>Duration <small><span data-sdv>${s.dur ? s.dur + ' s' : 'Auto'}</span></small><input type="range" min="0" max="30" step=".5" value="${s.dur || 0}" data-sk="dur"></label>
      <label>Transition into this scene<select data-sk="tr">${opts(C.TR, s.tr || 'auto', 'Template default')}</select></label>
      <label>Background<select data-sk="bg">${opts(SBG, s.bg || 'auto')}</select></label>
      <label>Text position<select data-sk="pos">${opts({ auto: 'Studio setting', top: 'Top', center: 'Centre', bottom: 'Bottom' }, s.pos || 'auto')}</select></label>
      <label class="chk"><input type="checkbox" data-sk="deco" ${s.deco !== false ? 'checked' : ''}> Decorations in this scene</label>
    </div></div>`).join('');
}
const sceneNote = s => ({ photo: S.photos.length ? `${S.photos.length} photos` : 'Shows once you add photos', video: S.videos.length ? 'Your video, music pauses while it plays' : 'Shows once you add a video', family: S.brideParents || S.groomParents ? 'Parents’ names' : 'Add parents’ names to show it', schedule: `${S.functions.length} functions on a timeline`, venue: 'Animated map, taps open Google Maps', rsvp: 'Guests tick the functions they will attend' }[s.k] || '');
$('#sceneList').addEventListener('input', e => {
  const r = e.target.closest('[data-si]'), k = e.target.dataset.sk; if (!r || !k) return; const s = S.scenes[+r.dataset.si];
  if (k === 'on' || k === 'deco') s[k] = e.target.checked; else if (k === 'dur') { s.dur = +e.target.value || 0; $('[data-sdv]', r).textContent = s.dur ? s.dur + ' s' : 'Auto'; } else s[k] = e.target.value;
  if (k === 'on') { s.set = 1; r.classList.toggle('off', !e.target.checked); }
  save(); refreshPreview({ scene: s.k });
});
$('#sceneList').addEventListener('click', e => {
  const r = e.target.closest('[data-si]'); if (!r) return; const i = +r.dataset.si;
  const mv = e.target.closest('[data-smove]'); if (mv) { const j = i + +mv.dataset.smove; if (j < 0 || j >= S.scenes.length) return; [S.scenes[i], S.scenes[j]] = [S.scenes[j], S.scenes[i]]; save(); renderScenes(); refreshPreview({ scene: S.scenes[j].k }); return; }
  if (e.target.closest('[data-sprev]')) { const k = S.scenes[i].k, there = prevFilm && prevFilm.scenes && prevFilm.scenes.some(x => x.k === k); previewScene(k); if (there) revealPreview(); return; }
  const ed = e.target.closest('[data-sedit]'); if (ed) { const o = $('.sopts', r); o.hidden = !o.hidden; ed.setAttribute('aria-expanded', !o.hidden); }
});
sortable($('#sceneList'), '.srow', '.grip', order => { S.scenes = order.map(i => S.scenes[i]); save(); renderScenes(); refreshPreview(); });
$('#scReset').addEventListener('click', () => { S.scenes = defScenes(); save(); renderScenes(); refreshPreview(); toast('Back to the usual screens and order'); });

// pointer-based drag to reorder (works with touch); calls done(newOrderOfOldIndexes)
function sortable(box, item, handle, done) {
  let drag = null;
  box.addEventListener('pointerdown', e => {
    const h = e.target.closest(handle); if (!h) return; const it = h.closest(item); if (!it) return;
    e.preventDefault(); drag = { it, y0: e.clientY, x0: e.clientX }; it.classList.add('dragging'); box.setPointerCapture(e.pointerId);
  });
  box.addEventListener('pointermove', e => {
    if (!drag) return; const items = $$(item, box).filter(x => x !== drag.it);
    drag.it.style.transform = `translate(${e.clientX - drag.x0}px,${e.clientY - drag.y0}px)`;
    const over = items.find(x => { const r = x.getBoundingClientRect(); return e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom; });
    if (over) { const r = over.getBoundingClientRect(), before = (box.classList.contains('thumbs') ? e.clientX < r.left + r.width / 2 : e.clientY < r.top + r.height / 2); const old = drag.it.getBoundingClientRect(); box.insertBefore(drag.it, before ? over : over.nextSibling); const nw = drag.it.getBoundingClientRect(); drag.x0 += nw.left - old.left; drag.y0 += nw.top - old.top; drag.it.style.transform = `translate(${e.clientX - drag.x0}px,${e.clientY - drag.y0}px)`; }
  });
  const end = () => { if (!drag) return; drag.it.classList.remove('dragging'); drag.it.style.transform = ''; drag = null; done($$(item, box).map(x => +(x.dataset.si ?? x.dataset.pi))); };
  box.addEventListener('pointerup', end); box.addEventListener('pointercancel', end);
}

// functions editor
const PRESET = ['Engagement', 'Haldi', 'Mehendi', 'Sangeet', 'Muhurtham', 'Wedding ceremony', 'Nikah', 'Reception', 'Church ceremony', 'Baraat', 'Nichayathartham'];
const datePast = f => !!f.date && f.date < todayIn(S.tz);
function renderFuncs(force) {
  const box = $('#funcs');
  // don't redraw under the couple's typing; a focused button (the X just tapped) must not block the redraw
  const ae = document.activeElement; if (box.contains(ae) && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName) && !force) return;
  box.innerHTML = S.functions.map((f, i) => `<div class="fcard" data-fi="${i}"><div class="fhead"><span class="fic">${licon(f)}</span><b>${esc(f.name || 'New function')}</b><button class="iconbtn x" type="button" data-del="${i}" aria-label="Remove ${esc(f.name)}">${ICON.x}</button></div>
    <div class="two"><label>Function name<input list="fpre" data-ff="name" value="${esc(f.name)}"></label><label>Venue name<input data-ff="venue" value="${esc(f.venue)}" placeholder="Mahal name"></label></div>
    <label>Venue address <small>optional, shown to guests</small><input data-ff="address" value="${esc(f.address || '')}" placeholder="Street, area, city"></label>
    <div class="two"><label>Date<input type="date" data-ff="date" value="${esc(f.date)}" required></label><label>Start time<input type="time" data-ff="time" value="${esc(f.time)}"></label></div><small class="err" data-dateerr ${datePast(f) ? '' : 'hidden'}>This date has already passed. Please check it.</small>
    <label>Description <small>optional</small><textarea data-ff="desc" maxlength="200" rows="2">${esc(f.desc || '')}</textarea></label>
    <div class="two"><label>Dress code <small>optional</small><input data-ff="dress" value="${esc(f.dress)}"></label><label>Icon<select data-ff="icon"><option value="">Automatic (${esc(LICON_NAMES[licKey(f.name)])})</option>${Object.keys(LICON).map(k => `<option value="${k}" ${f.icon === k ? 'selected' : ''}>${LICON_NAMES[k]}</option>`).join('')}</select></label></div></div>`).join('') + `<datalist id="fpre">${PRESET.map(p => `<option value="${p}">`).join('')}</datalist>`;
  const ml = $('#mapLinkIn'); if (document.activeElement !== ml) ml.value = S.mapLink || '';
}
$('#funcs').addEventListener('input', e => {
  const c = e.target.closest('[data-fi]'), k = e.target.dataset.ff; if (!c || !k) return; const f = S.functions[+c.dataset.fi]; if (!f) return;
  // a half-typed year (0002, 0020...) is not a date yet: it must not be saved, or the deletion date would be in the past
  if (k === 'date' && e.target.value && +e.target.value.slice(0, 4) < 2000) return;
  f[k] = e.target.value;
  // the example address belongs to the example venue: it goes as soon as the couple types their own venue
  if (k === 'venue' && EX_ADDR.includes(f.address)) { f.address = ''; $('[data-ff=address]', c).value = ''; }
  // update the card in place. Redrawing it here used to swallow the tap on the X or Add button
  if (k === 'name' || k === 'icon') { $('.fhead b', c).textContent = f.name || 'New function'; $('.fic', c).innerHTML = licon(f); $('[data-ff=icon]', c).options[0].textContent = `Automatic (${LICON_NAMES[licKey(f.name)]})`; }
  if (k === 'date') $('[data-dateerr]', c).hidden = !datePast(f);
  S.sample = false; save(); refreshPreview();
});
$('#funcs').addEventListener('change', renderBuilderNote);
$('#mapLinkIn').addEventListener('input', e => { const v = e.target.value.trim(); $('#mapErr').hidden = !v || isMapsURL(v); S.mapLink = v && isMapsURL(v) ? v : ''; save(); });
$('#funcs').addEventListener('click', e => { const d = e.target.closest('[data-del]'); if (!d) return; const i = +d.dataset.del, f = S.functions[i]; if (!f) return; S.functions.splice(i, 1); save(); renderFuncs(true); refreshPreview(); renderBuilderNote(); toast(`${f.name || 'Function'} removed. Undo brings it back.`); });
$('#addFunc').addEventListener('click', () => {
  const m = mainFn() || {}, used = S.functions.map(f => f.name);
  S.functions.push({ id: 'f' + Date.now(), name: PRESET.find(p => !used.includes(p) && !(p === 'Muhurtham' && wedFn())) || '', date: m.date || lastDate(), time: '18:00', venue: m.venue || '', address: m.address || '', map: '', dress: '', desc: '' });
  save(); renderFuncs(true); refreshPreview(); const c = $$('#funcs .fcard').pop(), i = $('[data-ff=name]', c); c.scrollIntoView({ behavior: 'smooth', block: 'center' }); i.focus({ preventScroll: true }); i.select();
});
function renderBuilderNote() {
  $('#delNote').innerHTML = `${ICON.info}<span>Photos, videos and your music clip are deleted automatically on <b>${esc(fmtDate(deleteDate()))}</b>, 3 days after the wedding day (${esc(fmtDate(weddingDate()))}, ${esc(S.tz || 'local')} time). Download your copies before then.</span>`;
}

// photos & videos
async function resizeImage(file) {
  try {
    const bmp = await createImageBitmap(file); const sc = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas'); c.width = Math.round(bmp.width * sc); c.height = Math.round(bmp.height * sc);
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    return await new Promise(r => c.toBlob(b => r(b || file), 'image/webp', .82));
  } catch (e) { return file; }
}
// first frame of a video as a light poster image, so the film shows something before the clip loads
async function videoPoster(file) {
  try {
    const u = URL.createObjectURL(file), v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'auto'; v.src = u;
    await new Promise((res, rej) => { v.onloadeddata = res; v.onerror = rej; setTimeout(rej, 8000); });
    v.currentTime = Math.min(1, (v.duration || 2) / 3); await new Promise(r => { v.onseeked = r; setTimeout(r, 2500); });
    const sc = Math.min(1, 960 / Math.max(v.videoWidth, v.videoHeight)), c = document.createElement('canvas'); c.width = Math.round(v.videoWidth * sc); c.height = Math.round(v.videoHeight * sc);
    c.getContext('2d').drawImage(v, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
    return await new Promise(r => c.toBlob(b => r(b), 'image/webp', .75));
  } catch (e) { return null; }
}
// smart framing: find where the faces are, so the gentle zoom and the round portraits centre on them.
// Uses the browser's face detector where there is one, otherwise a light skin-tone search on a tiny copy of the photo.
async function focalPoint(blob) {
  const cl = v => Math.round(Math.max(12, Math.min(88, v)));
  try {
    const bmp = await createImageBitmap(blob), bw = bmp.width, bh = bmp.height;
    if ('FaceDetector' in window) {
      try {
        const fs = await new window.FaceDetector({ fastMode: true, maxDetectedFaces: 8 }).detect(bmp);
        if (fs.length) { let x0 = 1e9, y0 = 1e9, x1 = 0, y1 = 0; fs.forEach(f => { const b = f.boundingBox; x0 = Math.min(x0, b.x); y0 = Math.min(y0, b.y); x1 = Math.max(x1, b.x + b.width); y1 = Math.max(y1, b.y + b.height); }); bmp.close && bmp.close(); return { x: cl((x0 + x1) / 2 / bw * 100), y: cl((y0 + y1) / 2 / bh * 100), fp: 1, _w: bw, _h: bh }; }
      } catch (e) { }
    }
    const sc = 72 / Math.max(bw, bh), w = Math.max(8, Math.round(bw * sc)), h = Math.max(8, Math.round(bh * sc));
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(bmp, 0, 0, w, h); bmp.close && bmp.close();
    const d = g.getImageData(0, 0, w, h).data, G = 8, gw = Math.ceil(w / G), gh = Math.ceil(h / G), cell = new Float32Array(gw * gh); let skin = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4, r = d[i], gg = d[i + 1], b = d[i + 2], Y = .299 * r + .587 * gg + .114 * b, cb = 128 - .1687 * r - .3313 * gg + .5 * b, cr = 128 + .5 * r - .4187 * gg - .0813 * b;
      if (Y > 50 && Y < 245 && cr > 136 && cr < 175 && cb > 82 && cb < 128 && r > gg && r > b) { cell[(y / G | 0) * gw + (x / G | 0)]++; skin++; }
    }
    // too little skin (no people) or far too much (a warm colour cast, a saree or wall in skin-like tones): keep the centre
    if (skin < w * h * .015 || skin > w * h * .3) return { x: 50, y: 45, fp: 1, _w: bw, _h: bh };
    let best = -1, bx = 0, by = 0;
    for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) { let v = 0; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const X = x + i, Yy = y + j; if (X >= 0 && Yy >= 0 && X < gw && Yy < gh) v += cell[Yy * gw + X] * (i || j ? .5 : 1); } v *= 1.15 - y / gh * .3; if (v > best) { best = v; bx = x; by = y; } }
    // centroid of the skin around the densest spot, nudged up a little (faces sit above necks and hands), blended toward the centre
    let sx = 0, sy = 0, n = 0; const R = Math.max(w, h) * .28, cx0 = (bx + .5) * G, cy0 = (by + .5) * G;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if ((x - cx0) ** 2 + (y - cy0) ** 2 > R * R) continue; const i = (y * w + x) * 4, r = d[i], gg = d[i + 1], b = d[i + 2], Y = .299 * r + .587 * gg + .114 * b, cb = 128 - .1687 * r - .3313 * gg + .5 * b, cr = 128 + .5 * r - .4187 * gg - .0813 * b; if (Y > 50 && Y < 245 && cr > 136 && cr < 175 && cb > 82 && cb < 128 && r > gg && r > b) { sx += x; sy += y; n++; } }
    const fx = n ? sx / n / w * 100 : 50, fy = n ? sy / n / h * 100 - 4 : 45;
    return { x: cl(fx * .8 + 50 * .2), y: cl(fy * .8 + 45 * .2), fp: 1, _w: bw, _h: bh };
  } catch (e) { return { x: 50, y: 45, fp: 1 }; }
}
const focal = async b => { const { _w, _h, ...fp } = await focalPoint(b); if (_w && Math.max(_w, _h) < 700) setTimeout(() => toast('This photo is quite small, so it may look a little soft. A larger photo looks sharper.'), 2900); return fp; };
const isImg = f => /^image\//.test(f.type) || (!f.type && /\.(jpe?g|png|webp|gif|heic|heif)$/i.test(f.name));
const isVid = f => /^video\//.test(f.type) || (!f.type && /\.(mp4|mov|webm|m4v|3gp)$/i.test(f.name));
const canShow = async b => { try { const bm = await createImageBitmap(b); bm.close && bm.close(); return true; } catch (e) { return false; } };
async function addFiles(files, kind, replaceId) {
  let added = 0, lastPhoto = -1;
  for (const f of files) {
    if (kind === 'photo') {
      if (!isImg(f)) { toast('Please choose a photo (JPG or PNG)'); continue; } if (!replaceId && S.photos.length >= 3) { toast('Up to 3 photos: replace one instead'); break; }
      const b = await resizeImage(f); if (!(await canShow(b))) { toast('This photo format cannot be shown. Please choose a JPG or PNG.'); continue; } const id = 'p' + Date.now() + Math.random().toString(36).slice(2, 6); await DB.put(id, b);
      const fp = await focal(b);
      if (replaceId) { const ix = S.photos.indexOf(replaceId); S.photos[ix] = id; S.media.meta[id] = { cap: meta(replaceId).cap || '', fill: false, ...fp }; delete S.media.meta[replaceId]; ['bride', 'groom'].forEach(k => { if (S.media[k] === replaceId) S.media[k] = id; }); if (editId === replaceId) editId = id; }
      else { S.photos.push(id); Object.assign(meta(id), fp); }
      lastPhoto = S.photos.indexOf(id); added++;
    } else if (kind === 'mahal') {
      if (!isImg(f)) { toast('Please choose a photo of the Mahal (JPG or PNG)'); continue; } const b = await resizeImage(f); if (!(await canShow(b))) { toast('This photo format cannot be shown. Please choose a JPG or PNG.'); continue; } const id = 'h' + Date.now(); await DB.put(id, b); S.mahal = id; Object.assign(meta(id), await focal(b)); added++; break;
    } else {
      if (!isVid(f)) { toast('Please choose a video file'); continue; } if (!replaceId && S.videos.length >= 1) replaceId = S.videos[0]; if (f.size > 25e6) { toast('Video is too big: keep it under 25 MB (about 1 minute of 720p)'); continue; }
      const id = 'v' + Date.now(); await DB.put(id, f); const pst = await videoPoster(f); if (pst) await DB.put(id + '-poster', pst);
      if (replaceId) S.videos[S.videos.indexOf(replaceId)] = id; else S.videos.push(id); added++;
    }
    if (replaceId) break;
  }
  if (!added) return;
  S.expired = false; save(); renderMedia(); refreshPreview({ scene: kind === 'photo' ? 'photo' : kind === 'mahal' ? 'venue' : 'video', start: lastPhoto, reveal: added > 0 }); if (added) toast(kind === 'photo' ? 'Added: here is how it looks in the invitation' : replaceId ? 'Replaced' : added + ' added');
}
let editId = null, slotTarget = null;
const slotCard = (u, o) => `<div class="slot ${o.sample ? 'is-sample' : ''} ${o.cls || ''}" ${o.attrs || ''}>${u ? (o.video ? `<video src="${u}" ${o.poster ? `poster="${o.poster}"` : ''} muted playsinline preload="metadata"></video>` : (o.whole ? `<img class="bgblur" src="${u}" alt="" aria-hidden="true" draggable="false"><img class="whole" src="${u}" alt="${esc(o.alt)}" draggable="false">` : `<img src="${u}" alt="${esc(o.alt)}" style="object-position:${o.x ?? 50}% ${o.y ?? 50}%;${o.z > 1 ? `scale:${o.z};transform-origin:${o.x ?? 50}% ${o.y ?? 50}%;` : ''}" draggable="false">`)) : `<div class="slot-empty">${ICON.up}<span>${esc(o.alt)}</span></div>`}${o.sample ? '<span class="smp">Sample</span>' : ''}${o.n ? `<span class="tn">${o.n}</span>` : ''}<div class="slot-acts">${o.acts}</div></div>`;
const LYICON = {"auto": "<rect x=\"6\" y=\"8\" width=\"28\" height=\"34\" rx=\"2\"/><path d=\"M14 25h12M20 19v12\"/>", "arch": "<path d=\"M4 40V22a5 5 0 0110 0v18zM15 40V16a5 5 0 0110 0v24zM26 40V22a5 5 0 0110 0v18z\"/>", "columns": "<rect x=\"4\" y=\"12\" width=\"9\" height=\"28\"/><rect x=\"15.5\" y=\"9\" width=\"9\" height=\"34\"/><rect x=\"27\" y=\"12\" width=\"9\" height=\"28\"/>", "sideby": "<rect x=\"4\" y=\"9\" width=\"17\" height=\"32\"/><rect x=\"23\" y=\"9\" width=\"13\" height=\"15\"/><rect x=\"23\" y=\"26\" width=\"13\" height=\"15\"/>", "cascade": "<rect x=\"4\" y=\"6\" width=\"18\" height=\"13\"/><rect x=\"11\" y=\"18\" width=\"18\" height=\"13\"/><rect x=\"18\" y=\"30\" width=\"18\" height=\"13\"/>", "ovals": "<ellipse cx=\"13\" cy=\"11\" rx=\"9\" ry=\"6\"/><ellipse cx=\"27\" cy=\"25\" rx=\"9\" ry=\"6\"/><ellipse cx=\"13\" cy=\"39\" rx=\"9\" ry=\"6\"/>", "fan": "<rect x=\"13\" y=\"14\" width=\"14\" height=\"20\" transform=\"rotate(-14 20 40)\"/><rect x=\"13\" y=\"12\" width=\"14\" height=\"20\"/><rect x=\"13\" y=\"14\" width=\"14\" height=\"20\" transform=\"rotate(14 20 40)\"/>", "collage": "<rect x=\"4\" y=\"6\" width=\"22\" height=\"16\" transform=\"rotate(-3 15 14)\"/><rect x=\"20\" y=\"20\" width=\"16\" height=\"12\" transform=\"rotate(4 28 26)\"/><rect x=\"7\" y=\"31\" width=\"20\" height=\"12\"/>", "stack": "<rect x=\"9\" y=\"8\" width=\"22\" height=\"15\" transform=\"rotate(-6 20 15)\"/><rect x=\"9\" y=\"17\" width=\"22\" height=\"15\" transform=\"rotate(4 20 24)\"/><rect x=\"9\" y=\"27\" width=\"22\" height=\"15\"/>", "polaroid": "<rect x=\"5\" y=\"8\" width=\"14\" height=\"17\"/><rect x=\"21\" y=\"14\" width=\"14\" height=\"17\"/><rect x=\"9\" y=\"27\" width=\"14\" height=\"17\"/>", "reel": "<rect x=\"4\" y=\"8\" width=\"32\" height=\"34\"/><path d=\"M4 19h32M4 31h32M8 8v34M32 8v34\"/>", "frame3d": "<path d=\"M8 10l22-3v36l-22-3z\"/>", "cinema": "<rect x=\"3\" y=\"14\" width=\"34\" height=\"22\"/>", "circle": "<circle cx=\"20\" cy=\"25\" r=\"14\"/><circle cx=\"20\" cy=\"25\" r=\"10\"/>", "filmstrip": "<rect x=\"4\" y=\"12\" width=\"32\" height=\"26\"/><path d=\"M4 16h32M4 34h32M14 16v18M26 16v18\"/>", "magazine": "<rect x=\"4\" y=\"8\" width=\"20\" height=\"34\"/><rect x=\"26\" y=\"8\" width=\"10\" height=\"16\"/><rect x=\"26\" y=\"26\" width=\"10\" height=\"16\"/>", "floating": "<rect x=\"5\" y=\"9\" width=\"12\" height=\"15\" transform=\"rotate(-8 11 16)\"/><rect x=\"22\" y=\"14\" width=\"13\" height=\"16\" transform=\"rotate(6 28 22)\"/><rect x=\"10\" y=\"28\" width=\"13\" height=\"14\"/>", "split": "<rect x=\"4\" y=\"8\" width=\"15\" height=\"34\"/><rect x=\"21\" y=\"8\" width=\"15\" height=\"34\"/>"};
function renderLyPick(lk) {
  const cur = S.media.layout || 'auto', keys = ['auto', 'arch', 'columns', 'sideby', 'cascade', 'collage', 'stack', 'fan', 'ovals', 'polaroid', 'reel', 'frame3d', 'circle', 'filmstrip', 'magazine', 'floating', 'split', 'cinema'];
  $('#lyPick').innerHTML = keys.filter(k => k === 'auto' || C.LAYOUTS[k]).map(k => `<button type="button" class="lyt" data-ly="${k}" aria-pressed="${k === cur}" title="${esc(k === 'auto' ? 'Template default: ' + (C.LAYOUTS[lk.photo] || '') : C.LAYOUTS[k])}"><svg viewBox="0 0 40 50" fill="none" stroke="currentColor" stroke-width="1.3">${LYICON[k] || LYICON.auto}</svg><span>${esc(k === 'auto' ? 'Template' : C.LAYOUTS[k])}</span></button>`).join('');
}
// photos added before smart framing get their focal point (faces) found once, quietly
let fpBusy = false;
async function backfillFocal() {
  if (fpBusy) return; fpBusy = true;
  try {
    let changed = false;
    for (const id of [...S.photos, S.mahal].filter(Boolean)) { const m = S.media.meta[id]; if (!m || m.fp || m.fill) continue; const b = await DB.get(id); if (!b) continue; const { _w, _h, ...fp } = await focalPoint(b); if ((m.x ?? 50) === 50 && (m.y ?? 50) === 50) Object.assign(m, fp); else m.fp = 1; changed = true; }
    if (changed) { save(); refreshPreview(); }
  } finally { fpBusy = false; }
}
async function renderMedia() {
  backfillFocal();
  const own = S.photos.length > 0, ids = own ? S.photos : sampleFor().photos;
  const cards = [];
  for (let i = 0; i < 3; i++) {
    const id = ids[i], u = id ? await mediaURL(id) : null, m = id ? (S.media.meta[id] || {}) : {};
    if (id && !isSample(id)) cards.push(slotCard(u, { alt: `Photo ${i + 1}`, n: i + 1, x: m.x, y: m.y, z: m.z, whole: !m.fill, cls: editId === id ? 'sel' : '', attrs: `data-pi="${i}"`, acts: `<button type="button" class="btn sm" data-slot="photo" data-rep="${id}">Replace</button><button type="button" class="btn sm ghost" data-pedit="${id}">Adjust</button>${i ? `<button type="button" class="iconbtn" data-pmove="-1" aria-label="Move earlier">${ICON.left}</button>` : ''}<button type="button" class="iconbtn" data-rm="${id}" aria-label="Remove photo ${i + 1}">${ICON.x}</button>` }));
    else if (id) cards.push(slotCard(u, { alt: `Sample photo ${i + 1}`, n: i + 1, sample: true, attrs: `data-pi="${i}"`, acts: `<button type="button" class="btn sm" data-slot="photo">Upload your photo</button>` }));
    else cards.push(slotCard(null, { alt: 'Add another photo', attrs: `data-pi="${i}"`, acts: `<button type="button" class="btn sm" data-slot="photo">Upload</button>` }));
  }
  $('#photoSlots').innerHTML = cards.join('');
  const vid = S.videos[0] || sampleFor().video, vu = await mediaURL(vid), vp = await mediaURL(vid + '-poster');
  $('#videoSlot').innerHTML = slotCard(vu, { video: true, poster: vp, alt: 'Wedding video', sample: isSample(vid), cls: 'wide', acts: isSample(vid) ? `<button type="button" class="btn sm" data-slot="video">Upload your video</button>` : `<button type="button" class="btn sm" data-slot="video" data-rep="${vid}">Replace</button><button type="button" class="iconbtn" data-rm="${vid}" aria-label="Remove video">${ICON.x}</button>` });
  const mid = S.mahal || sampleFor().mahal, mu = await mediaURL(mid), m2 = S.media.meta[mid] || {};
  $('#mahalSlot').innerHTML = slotCard(mu, { alt: 'Mahal photograph', sample: isSample(mid), cls: 'wide', x: m2.x, y: m2.y, z: m2.fill ? m2.z : 1, whole: !isSample(mid) && !m2.fill, acts: isSample(mid) ? `<button type="button" class="btn sm" data-slot="mahal">Upload the Mahal photo</button>` : `<button type="button" class="btn sm" data-slot="mahal">Replace</button><button type="button" class="btn sm ghost" data-pedit="${mid}">Adjust</button><button type="button" class="iconbtn" data-rm="${mid}" aria-label="Remove Mahal photo">${ICON.x}</button>` });
  $('#mediaCount').textContent = `${S.photos.length} of 3 photos, ${S.videos.length} of 1 video and ${S.mahal ? 1 : 0} of 1 Mahal photo uploaded. Anything you skip is left out of your invitation: guests never see the samples (marked "Sample" here only).`;
  $('#privOk').checked = !!S.privacyOk;
  const t = byId(S.tpl), lk = look(t);
  $('#lySel').innerHTML = opts(C.LAYOUTS, S.media.layout, `Template default (${C.LAYOUTS[lk.photo]})`); renderLyPick(lk);
  $('#frSel').innerHTML = Object.entries(C.FRAMES).map(([k, v]) => `<option value="${k}" ${k === (S.media.frame || 'auto') ? 'selected' : ''}>${esc(k === 'auto' ? `Template default (${C.FRAMES[lk.frame] || lk.frame})` : v)}</option>`).join('');
  $('#arSel').innerHTML = opts(C.ASPECT, S.media.aspect || 'auto');
  $('#mtSel').innerHTML = opts(C.MTR, S.media.tr || 'auto');
  $('#vpSel').value = S.media.video || 'auto'; $('#perIn').value = S.media.per || 2.6; $('#perVal').textContent = (S.media.per || 2.6) + ' s'; $('#vcapIn').value = S.media.vcap || ''; $('#vqIn').value = S.media.vquote || ''; $('#vqIn').placeholder = vquoteDefault(t); $('#vqOff').checked = !!S.media.vquoteOff;
  renderEditor();
}
async function renderEditor() {
  const box = $('#pEdit');
  if (!editId || !(S.photos.includes(editId) || S.mahal === editId)) { box.hidden = true; editId = null; return; }
  const m = meta(editId), u = await mediaURL(editId); box.hidden = false;
  const fill = m.fill === true, z = fill ? (m.z || 1) : 1, isM = S.mahal === editId;
  box.innerHTML = `<div class="cropwrap"><div class="crop ${isM ? 'wide' : ''} ${fill ? '' : 'whole'}" id="cropBox" title="${fill ? 'Drag the photo to move it inside the frame' : 'Drag to choose the zoom point (or pick Fill the frame to crop)'}">${fill ? '' : `<img class="bgblur" src="${u}" alt="" aria-hidden="true" draggable="false">`}<img class="cimg" src="${u}" alt="Photo being edited" draggable="false" style="${fill ? `object-position:${m.x}% ${m.y}%;scale:${z};transform-origin:${m.x}% ${m.y}%;object-fit:cover` : 'object-fit:contain'}"><span class="crop-grid" aria-hidden="true"></span>${fill ? '' : `<span class="crop-dot" style="left:${m.x}%;top:${m.y}%" aria-hidden="true"></span>`}<span class="crop-hint">${fill ? 'Drag to move' : 'Whole photo shown'}</span></div>
      <label class="zoomin" ${fill ? '' : 'hidden'}>Zoom <input type="range" id="zoomIn" min="1" max="3" step=".05" value="${z}"></label>
      <div class="nudge">${[['up', 0, -5, 'M12 19V5M6 11l6-6 6 6'], ['left', -5, 0, 'M19 12H5M11 6l-6 6 6 6'], ['center', 'c', 'c', 'M12 12m-3 0a3 3 0 106 0a3 3 0 10-6 0'], ['right', 5, 0, 'M5 12h14M13 6l6 6-6 6'], ['down', 0, 5, 'M12 5v14M6 13l6 6 6-6']].map(([n, dx, dy, d]) => `<button type="button" class="iconbtn" data-nudge="${dx},${dy}" aria-label="${n === 'center' ? 'Centre the photo' : 'Move ' + n}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="${d}"/></svg></button>`).join('')}</div></div>
    <div class="ped"><b>${isM ? 'Mahal photograph' : 'Photo ' + (S.photos.indexOf(editId) + 1)}</b><small class="mute">${fill ? 'Drag the photo inside the frame, or use the arrows, and zoom in to fill it the way you like.' : 'Your whole photo is shown in every frame, never cropped, with a soft blurred copy filling the edges. Faces are found automatically; drag to change the point the gentle zoom moves toward.'} Photos are never stretched.</small>
      ${isM ? '' : `<label>Caption<input id="capIn" value="${esc(m.cap || '')}" maxlength="80" placeholder="e.g. Our first trip together"></label>`}
      <div class="seg">${[['whole', 'Show whole photo'], ['fill', 'Fill the frame (crops edges)']].map(([k, l]) => `<button type="button" data-fit="${k}" aria-pressed="${(fill ? 'fill' : 'whole') === k}">${l}</button>`).join('')}</div>
      ${isM ? '' : `<div class="lylabel" style="margin:0">Also use this photo as <small class="mute">shown on the portraits screen</small></div><div class="seg">${[['bride', 'Bride portrait'], ['groom', 'Groom portrait']].map(([k, l]) => `<button type="button" data-role="${k}" aria-pressed="${S.media[k] === editId}">${l}</button>`).join('')}</div>`}
      <div style="display:flex;gap:8px;flex-wrap:wrap"><label class="btn sm ghost" style="display:inline-flex">Replace photo<input type="file" accept="image/*" id="repIn" hidden></label><button type="button" class="btn sm" id="pDone">Done</button></div></div>`;
}
// photo framing: drag inside the frame (object-position), zoom with the slider (CSS scale around the same point)
function applyCrop(live) {
  if (!editId) return; const m = meta(editId), z = m.z || 1, img = $('#cropBox .cimg');
  if (!m.fill) { const dot = $('#cropBox .crop-dot'); if (dot) { dot.style.left = m.x + '%'; dot.style.top = m.y + '%'; } if (!live) { save(); refreshPreview({ scene: S.mahal === editId ? 'venue' : 'photo', start: S.photos.indexOf(editId) }); } return; }
  if (img) { img.style.objectPosition = `${m.x}% ${m.y}%`; img.style.scale = z; img.style.transformOrigin = `${m.x}% ${m.y}%`; }
  const th = S.mahal === editId ? $('#mahalSlot img:not(.bgblur)') : $(`#photoSlots [data-pi="${S.photos.indexOf(editId)}"] img:not(.bgblur)`);
  if (th) { th.style.objectPosition = `${m.x}% ${m.y}%`; th.style.scale = z > 1 ? z : ''; th.style.transformOrigin = `${m.x}% ${m.y}%`; }
  if (!live) { save(); refreshPreview({ scene: S.mahal === editId ? 'venue' : 'photo' }); }
}
let cropDrag = null;
$('#mediaPane').addEventListener('pointerdown', e => {
  const cb = e.target.closest('#cropBox'); if (!cb || !editId) return;
  e.preventDefault(); cb.setPointerCapture(e.pointerId);
  const m = meta(editId), r = cb.getBoundingClientRect();
  cropDrag = { x0: e.clientX, y0: e.clientY, mx: m.x, my: m.y, w: r.width, h: r.height, l: r.left, t: r.top, z: m.z || 1, whole: !m.fill };
  if (cropDrag.whole) { m.x = Math.round(Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100))); m.y = Math.round(Math.max(0, Math.min(100, (e.clientY - r.top) / r.height * 100))); applyCrop(true); }
  cb.classList.add('dragging');
});
$('#mediaPane').addEventListener('pointermove', e => {
  if (!cropDrag || !editId) return; const m = meta(editId), k = 1.6 / cropDrag.z;
  if (cropDrag.whole) { m.x = Math.round(Math.max(0, Math.min(100, (e.clientX - cropDrag.l) / cropDrag.w * 100))); m.y = Math.round(Math.max(0, Math.min(100, (e.clientY - cropDrag.t) / cropDrag.h * 100))); applyCrop(true); return; }
  m.x = Math.round(Math.max(0, Math.min(100, cropDrag.mx - (e.clientX - cropDrag.x0) / cropDrag.w * 100 * k)));
  m.y = Math.round(Math.max(0, Math.min(100, cropDrag.my - (e.clientY - cropDrag.y0) / cropDrag.h * 100 * k)));
  applyCrop(true);
});
const endCrop = () => { if (!cropDrag) return; cropDrag = null; $('#cropBox')?.classList.remove('dragging'); applyCrop(); };
$('#mediaPane').addEventListener('pointerup', endCrop); $('#mediaPane').addEventListener('pointercancel', endCrop);
const SLOT_IN = { photo: '#slotPhotoIn', video: '#slotVideoIn', mahal: '#slotMahalIn' };
Object.entries(SLOT_IN).forEach(([k, sel]) => $(sel).addEventListener('change', e => { const fs = [...e.target.files]; if (fs.length) addFiles(fs, k, slotTarget || undefined); e.target.value = ''; slotTarget = null; }));
$('#privOk').addEventListener('change', e => { S.privacyOk = e.target.checked; save(); });
$('#mediaPane').addEventListener('click', e => {
  const sl = e.target.closest('[data-slot]');
  if (sl) {
    slotTarget = sl.dataset.rep || null;
    if (sl.dataset.slot === 'photo') { if (!slotTarget && S.photos.length >= 3) { toast('You have 3 photos already. Tap Replace on the one you want to change.'); return; } $('#slotPhotoIn').multiple = !slotTarget; }
    $(SLOT_IN[sl.dataset.slot]).click(); return;
  }
  const r = e.target.closest('[data-rm]');
  if (r) { const id = r.dataset.rm; if (S.mahal === id) delete S.mahal; S.photos = S.photos.filter(x => x !== id); S.videos = S.videos.filter(x => x !== id); ['bride', 'groom'].forEach(k => { if (S.media[k] === id) delete S.media[k]; }); if (editId === id) editId = null; save(); renderMedia(); refreshPreview(); toast('Removed. Undo brings it back.'); return; }
  const mv = e.target.closest('[data-pmove]'); if (mv) { const i = +mv.closest('[data-pi]').dataset.pi, j = i + +mv.dataset.pmove; if (j < 0 || j >= S.photos.length) return; [S.photos[i], S.photos[j]] = [S.photos[j], S.photos[i]]; save(); renderMedia(); refreshPreview({ scene: 'photo' }); return; }
  const ed = e.target.closest('[data-pedit]'); if (ed) { editId = ed.dataset.pedit; renderMedia(); $('#pEdit').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return; }
  const fit = e.target.closest('[data-fit]'); if (fit && editId) { const m = meta(editId); m.fill = fit.dataset.fit === 'fill'; delete m.fit; save(); renderEditor(); renderMedia(); refreshPreview({ scene: S.mahal === editId ? 'venue' : 'photo', start: S.photos.indexOf(editId) }); return; }
  const role = e.target.closest('[data-role]'); if (role && editId) { const k = role.dataset.role; S.media[k] = S.media[k] === editId ? undefined : editId; save();
    const cs = S.scenes.find(x => x.k === 'couple'); if (S.media[k] && cs && cs.on === false) { cs.on = true; save(); renderScenes(); toast('Portrait added, and the portraits screen is now switched on'); }
    renderMedia(); refreshPreview({ scene: 'couple' }); return; }
  if (e.target.closest('#pDone')) { editId = null; renderMedia(); return; }
  const lyb = e.target.closest('[data-ly]'); if (lyb) { S.media.layout = lyb.dataset.ly; $('#lySel').value = S.media.layout; save(); renderLyPick(look(byId(S.tpl))); refreshPreview({ scene: 'photo' }); return; }
  const nd = e.target.closest('[data-nudge]'); if (nd && editId) { const m = meta(editId), [dx, dy] = nd.dataset.nudge.split(','); if (dx === 'c') { m.x = 50; m.y = 50; } else { m.x = Math.max(0, Math.min(100, m.x + +dx)); m.y = Math.max(0, Math.min(100, m.y + +dy)); } applyCrop(); return; }
});
$('#mediaPane').addEventListener('input', e => {
  if (e.target.id === 'zoomIn' && editId) { meta(editId).z = +e.target.value; applyCrop(true); clearTimeout(window.__zT); window.__zT = setTimeout(() => applyCrop(), 250); }
  if (e.target.id === 'capIn' && editId) { meta(editId).cap = e.target.value; save(); refreshPreview({ scene: 'photo' }); }
  const m = { lySel: 'layout', frSel: 'frame', arSel: 'aspect', mtSel: 'tr', vpSel: 'video' }[e.target.id]; if (m) { S.media[m] = e.target.value; save(); if (m === 'layout') renderLyPick(look(byId(S.tpl))); refreshPreview({ scene: m === 'video' ? 'video' : 'photo' }); }
  if (e.target.id === 'perIn') { S.media.per = +e.target.value; $('#perVal').textContent = S.media.per + ' s'; save(); refreshPreview({ scene: 'photo' }); }
  if (e.target.id === 'vqIn') { S.media.vquote = e.target.value; save(); refreshPreview({ scene: 'video' }); }
  if (e.target.id === 'vqOff') { S.media.vquoteOff = e.target.checked; save(); refreshPreview({ scene: 'video' }); }
  if (e.target.id === 'vcapIn') { S.media.vcap = e.target.value; save(); refreshPreview({ scene: 'video' }); }
});
$('#mediaPane').addEventListener('change', e => { if (e.target.id === 'repIn' && e.target.files[0] && editId) addFiles([e.target.files[0]], S.mahal === editId ? 'mahal' : 'photo', editId); });

// music
let waveBuf = null, waveId = null;
function renderMusic() {
  $('#tracks').innerHTML = Object.entries(Audio.tones).map(([id, t]) => `<button type="button" class="track" data-tone="${id}" aria-pressed="${S.music.kind === 'tone' && S.music.id === id}"><span class="eq"><i></i><i></i><i></i></span><span style="flex:1;text-align:start"><b>${t.name}</b><br><small class="mute">Built in, free to use</small></span></button>`).join('') + `<button type="button" class="track" data-tone="none" aria-pressed="${S.music.kind === 'none'}"><span style="flex:1;text-align:start"><b>No music</b></span></button>`;
  const has = S.music.kind === 'file';
  $('#trim').hidden = !has;
  $('#musicName').textContent = has ? S.music.name : 'No song uploaded yet';
  $('#volIn').value = S.music.vol ?? .9; $('#fadeIn').value = S.music.fadeIn ?? 2; $('#fadeVal').textContent = (S.music.fadeIn ?? 2) + ' s';
  if (has && waveId !== S.music.id) waveBuf = null;
  if (has && !waveBuf) DB.get(waveId = S.music.id).then(b => { if (!b) { $('#trim').hidden = true; $('#musicName').textContent = `${S.music.name}: your 30 seconds are saved. To pick a different part, upload the song again on this device.`; return; } return Audio.decode(b).then(buf => { waveBuf = buf; drawWave(); }); }).catch(() => toast('Could not read that audio file'));
  else if (has) drawWave();
}
$('#tracks').addEventListener('click', e => { const b = e.target.closest('[data-tone]'); if (!b) return; const id = b.dataset.tone; const keep = { vol: S.music.vol ?? .9, fadeIn: S.music.fadeIn ?? 2 }; S.music = id === 'none' ? { kind: 'none', start: 0, ...keep } : { kind: 'tone', id, start: 0, name: Audio.tones[id].name, ...keep }; save(); renderMusic(); refreshPreview(); if (id !== 'none') Audio.play(S.music); else Audio.stop(); });
$('#musicFile').addEventListener('change', async e => {
  const f = e.target.files[0]; if (!f) return;
  if (!f.type.startsWith('audio/') && !/\.(mp3|m4a|wav|ogg|aac)$/i.test(f.name)) { toast('Pick an audio file'); return; }
  try {
    const buf = await Audio.decode(f.slice(0)); waveBuf = buf;
    const id = 'm' + Date.now(); await DB.put(id, f);
    S.music = { kind: 'file', id, name: f.name, start: Math.max(0, Math.min(buf.duration - 30, buf.duration * .3)), dur: buf.duration, vol: S.music.vol ?? .9, fadeIn: S.music.fadeIn ?? 2 }; waveId = id; save(); renderMusic(); refreshPreview(); toast(buf.duration > 30 ? 'Now drag the box to pick your 30 seconds' : 'Song added');
  } catch (err) { toast('Could not read that audio file'); }
  e.target.value = '';
});
function drawWave() {
  const cv = $('#wave'), box = $('#waveBox'); if (!waveBuf || !cv) return;
  const w = box.clientWidth, h = box.clientHeight, dpr = devicePixelRatio || 1; cv.width = w * dpr; cv.height = h * dpr;
  const c = cv.getContext('2d'); c.scale(dpr, dpr); c.clearRect(0, 0, w, h);
  const data = waveBuf.getChannelData(0), step = Math.floor(data.length / w), col = getComputedStyle(document.body).getPropertyValue('--mute') || '#999';
  c.fillStyle = col.trim() || '#999';
  for (let x = 0; x < w; x++) { let mx = 0; for (let k = 0; k < step; k += 16) mx = Math.max(mx, Math.abs(data[x * step + k] || 0)); const bh = Math.max(2, mx * h * .9); c.fillRect(x, (h - bh) / 2, 1, bh); }
  const dur = waveBuf.duration, sel = $('#waveSel');
  sel.style.left = (S.music.start / dur * 100) + '%'; sel.style.width = (Math.min(30, dur) / dur * 100) + '%';
  $('#trimLabel').textContent = `Loop: ${fmtSec(S.music.start)} to ${fmtSec(Math.min(dur, S.music.start + 30))} of ${fmtSec(dur)}`;
}
const fmtSec = s => `${Math.floor(s / 60)}:${pad(Math.floor(s % 60))}`;
{
  const sel = $('#waveSel'), box = $('#waveBox'); let drag = null;
  const move = x => { if (!waveBuf) return; const r = box.getBoundingClientRect(), dur = waveBuf.duration; let st = ((x - r.left) / r.width) * dur - drag; st = Math.max(0, Math.min(dur - Math.min(30, dur), st)); S.music.start = st; drawWave(); };
  box.addEventListener('pointerdown', e => { if (!waveBuf) return; const r = box.getBoundingClientRect(), dur = waveBuf.duration, at = ((e.clientX - r.left) / r.width) * dur; drag = e.target === sel ? at - S.music.start : 15; box.setPointerCapture(e.pointerId); move(e.clientX); });
  box.addEventListener('pointermove', e => drag !== null && move(e.clientX));
  box.addEventListener('pointerup', () => { if (drag === null) return; drag = null; save(); Audio.play(S.music); });
  $('#waveBox').addEventListener('keydown', e => { if (!waveBuf) return; const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; e.preventDefault(); S.music.start = Math.max(0, Math.min(waveBuf.duration - 30, S.music.start + d)); drawWave(); save(); });
  $('#loopPlay').addEventListener('click', () => Audio.play(S.music));
  $('#loopStop').addEventListener('click', () => Audio.stop());
  const head = $('#waveHead'); setInterval(() => { const p = Audio.pos(); if (p !== null && waveBuf && S.music.kind === 'file') { head.hidden = false; head.style.left = (p / waveBuf.duration * 100) + '%'; } else head.hidden = true; }, 100);
  addEventListener('resize', () => waveBuf && drawWave());
  $('#volIn').addEventListener('input', e => { S.music.vol = +e.target.value; Audio.setVol(S.music.vol); save(); });
  $('#fadeIn').addEventListener('input', e => { S.music.fadeIn = +e.target.value; $('#fadeVal').textContent = S.music.fadeIn + ' s'; save(); });
}

// language selects
const langOpts = sel => Object.entries(L).map(([k, v]) => `<option value="${k}" ${k === sel ? 'selected' : ''}>${v.n}</option>`).join('');
$('#langSel').innerHTML = langOpts(S.lang); $('#lang2Sel').innerHTML = '<option value="">None</option>' + langOpts(S.lang2);

// share
function renderShare() {
  const base = liveLink();
  $('#liveNote').innerHTML = base ? `<b>Your guest link is on.</b> Anyone with the link sees your invitation, and every change you make here shows on it. <button type="button" class="btn sm ghost" id="unpub">Turn the link off</button>` : SRV() ? '<b>Not shared yet.</b> Tap Share on WhatsApp to turn on your guest link. Until then only you can see this invitation.' : '';
  $('#liveNote').hidden = !SRV(); renderCheck();
  renderNames(); $('#linkRow').hidden = !base; $('#shareLink').value = base; $('#copyShare').dataset.copy = base;
  $('#finShareHint').textContent = SRV() ? 'Sends your guest link. Replies come to your Replies page' : 'Sends the invitation file on WhatsApp';
  $('#privOk2').checked = !!S.privacyOk2;
  const q = $('#qr'); q.innerHTML = ''; q.hidden = !(base && window.QRCode);
  if (base && window.QRCode) { try { new QRCode(q, { text: base, width: 150, height: 150, colorDark: '#111111', colorLight: '#ffffff' }); } catch (e) { } }
}
const liveLink = () => SRV() && BE.slug && BE.published ? BE.guestLink() : '';
// guests invited by name. The list stays on this device: the invitation itself is readable by every guest, so names never go in it
const GKEY = 'invitereel.guests';
const guestNames = () => { try { return (JSON.parse(localStorage.getItem(GKEY)) || {})[BE.invId] || []; } catch (e) { return []; } };
const setGuestNames = l => { try { localStorage.setItem(GKEY, JSON.stringify({ [BE.invId]: l })); } catch (e) { toast('Could not keep the list on this device'); } renderNames(); };
const openWa = text => { const u = 'https://wa.me/?text=' + encodeURIComponent(text); if (!window.open(u, '_blank')) location.href = u; };
function renderNames() {
  const box = $('#nameBox'); box.hidden = !liveLink(); if (box.hidden) return;
  const l = guestNames(), sent = l.filter(g => g.sent).length;
  $('#nameCount').textContent = l.length ? `${sent} of ${l.length} sent` : '';
  $('#nameList').innerHTML = l.map((g, i) => `<li><span><b>${esc(g.n)}</b>${g.sent ? '<small>Sent</small>' : ''}</span><button type="button" class="btn sm ${g.sent ? 'ghost' : ''}" data-gsend="${i}">${g.sent ? 'Send again' : 'Send'}</button><button type="button" class="btn sm ghost" data-copy="${esc(BE.guestLink(g.n))}">Copy</button><button type="button" class="btn sm ghost" data-gdel="${i}" aria-label="Remove ${esc(g.n)}">×</button></li>`).join('');
}
$('#nameForm').addEventListener('submit', e => {
  e.preventDefault(); const l = guestNames(), seen = new Set(l.map(g => g.n.toLowerCase()));
  const add = $('#nameIn').value.split(/[\n;]+/).map(n => n.replace(/\s+/g, ' ').trim().slice(0, 60)).filter(n => n && !seen.has(n.toLowerCase()) && seen.add(n.toLowerCase()));
  if (!add.length) { toast($('#nameIn').value.trim() ? 'Already in your list' : 'Type a guest’s name first'); return; }
  $('#nameIn').value = ''; setGuestNames([...add.map(n => ({ n })), ...l]);
});
$('#nameList').addEventListener('click', e => {
  const s = e.target.closest('[data-gsend]'), d = e.target.closest('[data-gdel]'), l = guestNames();
  if (d) { l.splice(+d.dataset.gdel, 1); setGuestNames(l); return; }
  if (!s || needAgree()) return;
  const g = l[+s.dataset.gsend]; if (!g) return;
  g.sent = Date.now(); setGuestNames(l); autoSave(0);
  openWa(`Dear ${g.n}, ${S.bride} & ${S.groom} invite you to their wedding. Open your invitation: ${BE.guestLink(g.n)}`);
});
const nudge = (el, msg) => { toast(msg); el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.classList.add('shake'); setTimeout(() => el.classList.remove('shake'), 700); return true; };
// what still looks unfinished before it goes to guests. must: cannot be right; the rest the couple may confirm as correct
function leftovers() {
  const E = sample(), out = [], add = (step, text, must) => out.push({ step, text, must });
  if (!(S.bride || '').trim() || !(S.groom || '').trim()) add(1, 'Add the names of the bride and the groom', true);
  else if (S.bride === E.bride && S.groom === E.groom) add(1, 'The names are still our example (Meena and Karthik)');
  if (S.brideParents === E.brideParents || S.groomParents === E.groomParents) add(1, 'Parents’ names are still our example');
  if (S.hashtag === E.hashtag && S.bride !== E.bride) add(1, 'The hashtag is still our example');
  if ((S.contact || '').trim() && !waNumber(S.contact)) add(1, 'Your WhatsApp number does not look right', true);
  if (!SRV() && !(S.contact || '').trim()) add(1, 'Add your WhatsApp number: replies from a shared file come there');
  if ((S.upi || '').trim() && !okUpi(S.upi)) add(1, 'Your UPI ID does not look right', true);
  if (!S.functions.length) add(2, 'Add at least the wedding function', true);
  else {
    if (S.functions.some(f => !f.date)) add(2, 'A function has no date', true);
    if (S.functions.some(datePast)) add(2, 'A function has a date that has already passed');
    if (S.functions.some(f => EX_VENUES.includes(f.venue))) add(2, 'Functions still have our example venues. Check the dates and times too');
    if (S.functions.some(f => !(f.venue || f.address || '').trim())) add(2, 'A function has no venue');
  }
  return out;
}
const leftSig = l => l.map(x => x.text).join('|');
function renderCheck() {
  const l = leftovers(), box = $('#preCheck'), soft = l.filter(x => !x.must); box.hidden = !l.length || S.checkedOk === leftSig(l); if (box.hidden) return;
  box.innerHTML = `<b>Check before you send</b><ul>${l.map(x => `<li><span>${esc(x.text)}</span><button type="button" class="btn sm ghost" data-goto="${x.step}">Fix</button></li>`).join('')}</ul>${soft.length === l.length ? '<button type="button" class="btn sm" id="checkOk">These are correct, keep them</button>' : ''}`;
}
const needAgree = () => {
  renderCheck(); if (!$('#preCheck').hidden) return nudge($('#preCheck'), 'Please check these details first');
  return S.privacyOk2 ? false : nudge($('#create .finish .agree'), 'Please tick the privacy box first');
};
$('#preCheck').addEventListener('click', e => { if (e.target.closest('#checkOk')) { S.checkedOk = leftSig(leftovers()); save(); renderCheck(); toast('Thank you. You can share it now.'); } });
$('#liveNote').addEventListener('click', async e => {
  const b = e.target.closest('#unpub'); if (!b) return;
  if (!confirm('Turn the guest link off? Guests who open it will not see your invitation until you share it again.')) return;
  b.disabled = true; try { await serverSave({ publish: false }); toast('The guest link is off'); } catch (err) { toast('Could not turn it off: ' + err.message); } renderShare();
});
const blobToData = b => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(b); });
// one self-contained file: the app's code and styles, the invitation details and every photo, video and song inside
function cleanBody() {
  const c = document.body.cloneNode(true);
  c.querySelectorAll('script, .toast, .spark, .op, dialog[open]').forEach(n => n.tagName === 'DIALOG' ? n.removeAttribute('open') : n.remove());
  c.querySelectorAll('.phone, #tgrid, #hgal, #tplMinis, #hfilms, #bgfx, #marq, #funcs, #photoSlots, #videoSlot, #mahalSlot, #sceneList, #nameList, #dTable, #adminBody, #reviewBody').forEach(n => { n.innerHTML = ''; n.removeAttribute('data-built'); });
  c.querySelectorAll('.view.on').forEach(n => n.classList.remove('on'));
  c.className = '';
  return c.innerHTML;
}
async function buildInviteFile() {
  const ids = [...usePhotos(true), useVideo(true), useMahal(true), S.music.kind === 'file' ? S.music.id : null].filter(Boolean);
  const vid = useVideo(true); if (vid && (SAMPLE_FILES[vid + '-poster'] || await DB.get(vid + '-poster'))) ids.push(vid + '-poster');
  const media = {};
  for (const id of ids) { let b = await DB.get(id); if (!b) { const u = SAMPLE_FILES[id] || REMOTE.get(id); if (u) b = await (await fetch(u)).blob(); } if (b) media[id] = await blobToData(b); }
  const css = await Promise.all([...document.querySelectorAll('link[rel=stylesheet][href^="css/"]')].map(l => fetch(l.getAttribute('href')).then(r => r.text())));
  const js = await Promise.all(['js/templates.js', 'js/worlds.js', 'js/luxe.js', 'js/cinema.js', 'js/i18n.js', 'js/app.js'].map(u => fetch(u).then(r => r.text())));
  const data = { ...S, rsvps: [], wishes: [], sample: false, privacyOk: true }; delete data.expired;
  const safe = t => t.replace(/<\/(script|style)/gi, '<\\/$1');
  const fonts = document.querySelector('link[href*="fonts.googleapis"]')?.outerHTML || '';
  const names = `${S.bride || ''} & ${S.groom || ''}`;
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(names)}: wedding invitation</title>${fonts}<style>${safe(css.join('\n'))}</style></head><body>${safe(cleanBody())}<script>window.IR_EMBED=${safe(JSON.stringify({ S: data, media }))};</script>${js.map(t => `<script>${safe(t)}</script>`).join('')}</body></html>`;
  return new File([html], `${(S.bride || 'our')}-${(S.groom || 'wedding')}-invitation.html`.toLowerCase().replace(/[^a-z0-9.-]+/g, '-'), { type: 'text/html' });
}
async function downloadInvite() {
  if (needAgree()) return null;
  toast('Preparing your invitation…');
  try { const f = await buildInviteFile(); const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); toast('Downloaded: ' + f.name); return f; }
  catch (err) { toast('Could not prepare the file: ' + err.message); return null; }
}
$('#finDownload').addEventListener('click', downloadInvite);
$('#finPreview').addEventListener('click', () => openPreview(S.tpl, true));
$('#finShare').addEventListener('click', async () => {
  if (needAgree()) return;
  const names = `${S.bride} & ${S.groom}`;
  if (SRV()) {
    const btn = $('#finShare'), send = link => openWa(`${names} invite you to their wedding. Open the invitation: ${link}`);
    if (liveLink()) { autoSave(0); send(liveLink()); return; }
    if (btn.disabled) return; btn.disabled = true; $('#finShareHint').textContent = 'Getting your guest link ready…';
    try { await serverSave({ publish: true }); renderShare(); send(liveLink()); }
    catch (err) { renderShare(); toast('Could not turn on your guest link: ' + err.message + '. Please try again.'); }
    finally { btn.disabled = false; }
    return;
  }
  toast('Preparing your invitation…');
  try {
    const f = await buildInviteFile();
    if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: `${names}: wedding invitation`, text: `${names} invite you to their wedding. Open the file to watch the invitation.` }); return; }
  } catch (err) { if (err && err.name === 'AbortError') return; }
  const f = await downloadInvite(); if (f) setTimeout(() => toast('Downloaded. In WhatsApp, tap the clip icon, choose Document and send the file.'), 1500);
});
document.addEventListener('click', async e => {
  const c = e.target.closest('[data-copy]'); if (!c) return;
  try { await navigator.clipboard.writeText(c.dataset.copy); toast(c.id === 'copyShare' ? 'Link copied' : 'Copied'); } catch (err) { toast(c.dataset.copy); }
});

$('#privOk2').addEventListener('change', e => { S.privacyOk2 = e.target.checked; save(); });
/* ---------------- GUEST INVITATION ---------------- */
let gFilm, gLang, gStarted = false;
// the guest a personal link was made out to
const guestTo = () => (window.BE && BE.guestName) || '';
const dearGuest = tr => guestTo() ? `${tr('dear')} ${guestTo()}` : '';
let gCdT;
function renderGCount(tr) {
  const box = $('#gCount'), c0 = countdown(), f = c0.f; clearInterval(gCdT);
  box.hidden = !f || !f.date || !(startOf(f) > new Date()); if (box.hidden) return;
  box.innerHTML = `<div class="gcd" role="timer" aria-live="off">${['d', 'h', 'm', 's'].map(k => `<span><b data-gcd="${k}">${c0[k]}</b><small>${esc(tr(k))}</small></span>`).join('')}</div><p><b>${esc(f.name)}</b> · ${esc(fmtDate(f.date, gLang))}</p>`;
  gCdT = setInterval(() => {
    if (!$('#invite').classList.contains('on')) { clearInterval(gCdT); return; }
    const c = countdown(); if (c.f !== f || !(startOf(f) > new Date())) { renderGCount(tr); return; } // this one has begun: count to the next
    $$('[data-gcd]', box).forEach(b => { const v = String(c[b.dataset.gcd]); if (b.textContent !== v) b.textContent = v; });
  }, 1000);
}
async function renderGuest() {
  gLang = gLang || S.lang;
  const tr = k => (L[gLang] || L.en)[k] || L.en[k];
  const t = byId(S.tpl);
  document.documentElement.style.setProperty('--gfont', langFont(gLang));
  const langs = [S.lang, S.lang2].filter((v, i, a) => v && a.indexOf(v) === i);
  $('#ownBar').hidden = GUESTLINK;
  $('#gLang').hidden = langs.length < 2; $('#gLang').innerHTML = langs.map(l => `<button type="button" data-gl="${l}" aria-pressed="${l === gLang}">${L[l].n}</button>`).join('');
  gFilm?.destroy();
  gFilm = new Film($('#gPhone'), { guest: true, music: true, rest: true, lang: gLang, loop: false, opening: gStarted ? false : 'tap', onOpen: () => $('#gFuncs').scrollIntoView({ behavior: 'smooth' }), onRsvp: () => { renderRsvp(tr); $('#gRsvp').scrollIntoView({ behavior: 'smooth' }); setTimeout(() => $('#rName')?.focus({ preventScroll: true }), 700); } });
  if (gStarted) gFilm.started = true;
  await gFilm.render();
  const g = $('#guestBody'); g.dir = L[gLang]?.rtl ? 'rtl' : 'ltr'; g.style.fontFamily = langFont(gLang) + '"DM Sans",sans-serif';
  g.style.setProperty('--brand', t.p.acc === '#fff3e0' ? t.p.bg : t.p.acc);
  $('#gMsg').hidden = !(S.message || '').trim() && !guestTo(); $('#gMsg').innerHTML = `${guestTo() ? `<h2 class="gdear">${esc(dearGuest(tr))}</h2>` : ''}<p>${esc(S.message || '')}</p><b>${esc(S.bride)} ${esc(tr('and'))} ${esc(S.groom)}</b>`;
  renderGCount(tr);
  $('#gFuncs').hidden = !S.functions.length;
  $('#gFuncs').innerHTML = `<h2>${ICON.cal}${esc(tr('funcs'))}</h2>` + S.functions.map((f, i) => `<article class="ev" style="--evc:${i % 2 ? t.p.acc2 : t.p.acc}"><h3><span class="fic">${licon(f)}</span>${esc(f.name)}</h3><div class="when">${esc(fmtDate(f.date, gLang))} · ${esc(fmtTime(f.time, gLang))}</div>${f.desc ? `<p class="desc">${esc(f.desc)}</p>` : ''}
    ${hasPlace(f) ? `<a class="venue" href="${mapsLink(f)}" target="_blank" rel="noopener">${ICON.pin}<span><b>${esc(f.venue || f.address || tr('mahal') || 'Mahal location')}</b>${restOfAddress(f) ? `<small>${esc(restOfAddress(f))}</small>` : ''}</span></a>` : ''}
    ${f.dress ? `<div><b>${esc(tr('dress'))}:</b> ${esc(f.dress)}</div>` : ''}
    <div class="acts">${hasPlace(f) ? `<a class="btn sm" href="${mapsLink(f)}" target="_blank" rel="noopener">${esc(tr('dir'))}</a>` : ''}<a class="btn sm ghost" href="${calLink(f)}" target="_blank" rel="noopener">${esc(tr('cal'))}</a></div></article>`).join('');
  renderRsvp(tr);
  renderGBar(tr);
  const ph = (await Promise.all(S.photos.map(mediaURL))).filter(Boolean), vs = (await Promise.all(S.videos.map(mediaURL))).filter(Boolean);
  $('#gGal').hidden = !ph.length && !vs.length && !S.expired;
  $('#gGal').innerHTML = `<h2>${esc(tr('gal'))}</h2>` + (S.expired && !ph.length ? `<div class="expired">${esc(tr('expired'))}</div>` : `<div class="gal">${ph.map(u => `<img src="${u}" alt="" data-lb="img">`).join('')}${vs.map(u => `<video src="${u}" muted playsinline data-lb="video"></video>`).join('')}</div>`);
  const rvo = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rvo.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
  $$('#guestBody .gsec').forEach(sec => { sec.classList.add('rv'); sec.classList.remove('in'); rvo.observe(sec); });
  $('#gWishTitle').textContent = tr('wishes'); $('#wishIn').placeholder = tr('wish'); $('#wishBtn').textContent = tr('post');
  $('#wishForm').hidden = !!EMBED; $('#wishForm').parentElement.hidden = !!EMBED && !S.wishes.length;
  renderWall();
  $('#gGift').hidden = !S.upi && !S.contact;
  $('#gGift').innerHTML = `<h2>${esc(S.upi ? tr('gift') : tr('contact'))}</h2><div class="gift"><div class="qr" id="gQr"></div><div>${S.upi ? `<p><b>UPI:</b> ${esc(S.upi)}</p><button class="btn sm ghost" type="button" data-copy="${esc(S.upi)}">Copy UPI ID</button>` : ''}${S.contact ? `<p style="margin-top:12px"><b>${esc(tr('contact'))}:</b> ${waNumber(S.contact) ? `<a href="https://wa.me/${waNumber(S.contact)}" target="_blank" rel="noopener">WhatsApp ${esc(S.contact)}</a>` : esc(S.contact)}</p>` : ''}</div></div>`;
  $('#gQr').hidden = !S.upi || !window.QRCode; if (!window.QRCode) { } else if (S.upi) try { new QRCode($('#gQr'), { text: `upi://pay?pa=${S.upi}&pn=${encodeURIComponent(S.bride + ' ' + S.groom)}`, width: 150, height: 150 }); } catch (e) { }
}
// the address without the venue name in front of it, which is already the line above
const restOfAddress = f => { const v = (f.venue || '').trim(), a = (f.address || '').trim(); if (!v || !a) return ''; return a.toLowerCase().startsWith(v.toLowerCase()) ? a.slice(v.length).replace(/^[\s,.-]+/, '') : a; };
// fixed bottom bar for guests: invitation, photos, video, and the Mahal straight in Google Maps
function renderGBar(tr) {
  const mf = mainFn() || {}, has = k => gFilm && gFilm.scenes && gFilm.scenes.some(s => s.k === k);
  const B = [['cover', tr('home') || 'Invitation', '<path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z" stroke="currentColor" stroke-width="1.8" fill="none"/>'], ['photo', tr('gal'), '<rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="9" cy="10" r="2" fill="currentColor"/><path d="M4 18l6-6 4 4 3-3 4 4" stroke="currentColor" stroke-width="1.8" fill="none"/>'], ['video', tr('video') || 'Video', '<rect x="3" y="6" width="13" height="12" rx="2" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M16 10l5-3v10l-5-3" stroke="currentColor" stroke-width="1.8" fill="none"/>']];
  $('#gBar').innerHTML = B.filter(([k]) => k === 'cover' || has(k)).map(([k, l, ic]) => `<button type="button" data-gb="${k}"><svg viewBox="0 0 24 24" aria-hidden="true">${ic}</svg><span>${esc(l)}</span></button>`).join('') + (S.functions.length && !noReply() ? `<button type="button" data-grsvp><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M8 12l3 3 5-6" stroke="currentColor" stroke-width="1.8" fill="none"/></svg><span>${esc(tr('reply') || 'Reply')}</span></button>` : '') + (hasPlace(mf) ? `<a href="${mapsLink(mf)}" target="_blank" rel="noopener" class="gb-map"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON.pin.replace(/<\/?svg[^>]*>/g, '')}</svg><span>${esc(tr('mahal') || 'Mahal location')}</span></a>` : '');
}
$('#gBar').addEventListener('click', e => { if (e.target.closest('[data-grsvp]')) { $('#gRsvp').scrollIntoView({ behavior: 'smooth', block: 'start' }); return; } const b = e.target.closest('[data-gb]'); if (!b || !gFilm) return; $('#gPhone').scrollIntoView({ behavior: 'smooth', block: innerWidth <= 560 ? 'start' : 'center' }); gFilm.jump(b.dataset.gb); $$('#gBar [data-gb]').forEach(x => x.toggleAttribute('aria-current', x === b)); });
$('#gLang').addEventListener('click', e => { const b = e.target.closest('[data-gl]'); if (!b) return; gLang = b.dataset.gl; renderGuest(); });
let myReply = null;
const newReply = () => ({ name: guestTo(), status: '', fns: [], extra: 0, food: 'veg', msg: '' });
// guest reply: 1 attendance checklist, 2 name (required), 3 confirm. Saved for the couple's dashboard only.
// a downloaded invitation sends replies on WhatsApp, so without the couple's number there is nowhere to send one
const noReply = () => !!EMBED && !waNumber(S.contact);
const POLICY = EMBED ? 'https://warahgroup.github.io/WEDDING-INVITATION-APP/privacy.html' : 'privacy.html';
function renderRsvp(tr) {
  const r = myReply || newReply();
  const box = $('#gRsvp'); box.hidden = noReply(); if (box.hidden) return;
  if (!r.sent && !r.status && r.fns.length) r.status = 'yes';
  if (r.sent) { box.innerHTML = `<h2>${esc(tr('attend'))}</h2><div class="rsvp done"><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="36" fill="var(--brand)"/><path class="ckmark" d="M24 41l11 11 22-24" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/></svg><b>${EMBED ? esc(`Almost done, ${r.name}: press send in WhatsApp`) : `${esc(tr('thanks'))} ${esc(r.name)}`}</b><small class="mute">${esc(r.status === 'yes' ? `${tr('coming') || 'Coming'}: ${S.functions.filter(f => r.fns.includes(f.id)).map(f => f.name).join(', ')}${r.extra ? ` (+${r.extra})` : ''}` : (tr('notc') || 'Not coming'))}</small><button class="btn ghost sm" type="button" id="rsvpEdit">${esc(tr('change'))}</button></div>`; $('#rsvpEdit').onclick = () => { myReply.sent = false; renderRsvp(tr); }; return; }
  box.innerHTML = `<h2>${esc(tr('attend'))}</h2><form class="rsvp" id="rsvpForm" novalidate>
    <ol class="rsteps"><li>${esc(tr('pick'))}</li><li>${esc(tr('name'))}</li><li>${esc(tr('confirm'))}</li></ol>
    <div class="seg rstat" role="radiogroup" aria-label="${esc(tr('attend'))}">${[['yes', tr('yes') || 'Yes, I will attend'], ['no', tr('notc')]].map(([k, l]) => `<button type="button" role="radio" data-st="${k}" aria-checked="${r.status === k}" aria-pressed="${r.status === k}">${esc(l)}</button>`).join('')}</div>
    <fieldset class="rfns" ${r.status === 'no' ? 'disabled hidden' : ''}>${S.functions.length ? `<legend class="mute">${esc(tr('pick'))}</legend>` : ''}
    ${S.functions.map(f => `<label class="ck ${r.fns.includes(f.id) ? 'on' : ''}"><input type="checkbox" data-fid="${f.id}" ${r.fns.includes(f.id) ? 'checked' : ''}><span class="lab">${esc(f.name)}<small>${esc(fmtDate(f.date, gLang))} · ${esc(fmtTime(f.time, gLang))}</small></span></label>`).join('')}
    <label class="extra">${esc(tr('extra') || 'People coming with you')}<span class="step"><button type="button" data-x="-1" aria-label="Fewer">−</button><b id="rExtra">${r.extra}</b><button type="button" data-x="1" aria-label="More">+</button></span></label></fieldset>
    <label><span>${esc(tr('name'))} <small class="req">*</small></span><input id="rName" required maxlength="80" value="${esc(r.name)}" autocomplete="name" aria-required="true"><small class="err" id="rErr" hidden>${esc(tr('nameReq') || 'Please enter your name so the couple knows who replied.')}</small></label>
    <div class="rfood" ${r.status === 'no' ? 'hidden' : ''}><b>${esc(tr('food'))}</b><div class="seg" style="margin-top:6px">${['veg', 'nonveg'].map(k => `<button type="button" data-food="${k}" aria-pressed="${r.food === k}">${esc(tr(k))}</button>`).join('')}</div></div>
    <label>${esc(tr('msg'))}<textarea id="rMsg" maxlength="500">${esc(r.msg)}</textarea></label>
    <small class="mute">${EMBED ? 'Your reply opens in WhatsApp for you to send to the couple.' : 'Your name and reply are shared only with the couple.'} <a href="${POLICY}" target="_blank" rel="noopener">Privacy policy</a></small>
    <button class="btn" type="submit">${esc(tr('send'))}</button></form>`;
  myReply = r;
  const f = $('#rsvpForm');
  const sync = () => { $('.rfns', f).hidden = $('.rfns', f).disabled = r.status === 'no'; $('.rfood', f).hidden = r.status === 'no'; $$('[data-st]', f).forEach(b => { b.setAttribute('aria-pressed', b.dataset.st === r.status); b.setAttribute('aria-checked', b.dataset.st === r.status); }); };
  f.addEventListener('click', e => {
    const st = e.target.closest('[data-st]'), x = e.target.closest('[data-x]'), fd = e.target.closest('[data-food]');
    if (st) { r.status = st.dataset.st; if (r.status === 'yes' && !r.fns.length) r.fns = S.functions.map(fn => fn.id); if (r.status === 'yes') $$('[data-fid]', f).forEach(c => { c.checked = r.fns.includes(c.dataset.fid); c.closest('.ck').classList.toggle('on', c.checked); }); sync(); return; }
    if (x) { r.extra = Math.max(0, Math.min(20, r.extra + +x.dataset.x)); $('#rExtra').textContent = r.extra; return; }
    if (fd) { r.food = fd.dataset.food; $$('[data-food]', f).forEach(b => b.setAttribute('aria-pressed', b === fd)); }
  });
  f.addEventListener('change', e => { const c = e.target.closest('[data-fid]'); if (!c) return; const set = new Set(r.fns); c.checked ? set.add(c.dataset.fid) : set.delete(c.dataset.fid); r.fns = [...set]; c.closest('.ck').classList.toggle('on', c.checked); if (r.fns.length && !r.status) { r.status = 'yes'; sync(); } });
  f.addEventListener('input', e => { if (e.target.id === 'rName') $('#rErr').hidden = true; });
  f.addEventListener('submit', async e => {
    e.preventDefault();
    r.name = $('#rName').value.trim().slice(0, 80);
    if (r.name.length < 2) { $('#rErr').hidden = false; $('#rName').focus(); return; }
    if (!r.status) r.status = r.fns.length ? 'yes' : '';
    if (!r.status) { toast(tr('pick')); $('.rstat', f).classList.add('shake'); setTimeout(() => $('.rstat', f)?.classList.remove('shake'), 700); return; }
    if (r.status === 'yes' && !r.fns.length && S.functions.length) { toast(tr('pick')); return; }
    r.msg = $('#rMsg').value.trim().slice(0, 500); r.at = Date.now();
    const rec = { name: r.name, at: r.at, status: r.status, fns: r.status === 'yes' ? [...r.fns] : [], extra: r.status === 'yes' ? r.extra : 0, food: r.food, msg: r.msg };
    // the couple looking at their own guest page: nothing is sent or counted
    if (!GUESTLINK && SRV()) { toast('This is only your preview. Replies your guests send from the link appear on your Replies page.'); return; }
    const sb = $('button[type=submit]', f); if (sb.disabled) return; sb.disabled = true;
    try {
      if (window.BE && BE.guestSlug) await BE.submitRsvp(BE.guestSlug, rec);
      else if (EMBED) { const to = waNumber(S.contact); const fnN = rec.fns.map(id => (S.functions.find(f => f.id === id) || {}).name).filter(Boolean).join(', '); const txt = `RSVP for ${S.bride} & ${S.groom}\nName: ${rec.name}\n${rec.status === 'yes' ? `Coming: ${fnN}${rec.extra ? `\nWith me: ${rec.extra}` : ''}${rec.food ? `\nFood: ${rec.food === 'veg' ? 'Veg' : 'Non-veg'}` : ''}` : 'Sorry, cannot come'}${rec.msg ? `\nMessage: ${rec.msg}` : ''}`; const u = `https://wa.me/${to}?text=${encodeURIComponent(txt)}`; if (!window.open(u, '_blank')) location.href = u; }
      else { S.rsvps = S.rsvps.filter(x => !x.demo); const ix = S.rsvps.findIndex(x => x.name.toLowerCase() === rec.name.toLowerCase()); if (ix >= 0) S.rsvps[ix] = rec; else S.rsvps.push(rec); save(); }
    } catch (err) { sb.disabled = false; toast(netMsg(err, 'Your reply was not sent.')); return; }
    r.sent = true; renderRsvp(tr); const bx = $('#gRsvp').getBoundingClientRect(); confetti(bx.left + bx.width / 2, bx.top + 60);
  });
}
const netMsg = (err, what) => err instanceof TypeError || !err.message ? `${what} Please check your internet and try again.` : err.message;
function confetti(x, y) {
  for (let i = 0; i < 30; i++) { const s = document.createElement('i'); s.className = 'spark'; s.style.cssText = `left:${x}px;top:${y}px;width:9px;height:12px;border-radius:2px;background:${['#ff4f8b', '#ffb627', '#3a86ff', '#06d6a0'][i % 4]};--x:${rnd(-160, 160)}px;--y:${rnd(-140, 120)}px;animation-duration:1.2s`; document.body.appendChild(s); setTimeout(() => s.remove(), 1300); }
}
function renderWall() {
  $('#wall').innerHTML = S.wishes.slice().reverse().map(w => `<div class="bless"><b>${esc(w.name)}</b>${esc(w.text)}</div>`).join('');
  $('#wall').hidden = !S.wishes.length;
}
$('#wishForm').addEventListener('submit', async e => {
  e.preventDefault(); const v = $('#wishIn').value.trim(), b = $('#wishBtn'); if (!v || b.disabled) return;
  if (!GUESTLINK && SRV()) { toast('This is only your preview. Blessings your guests post from the link appear here.'); return; }
  const w = { name: (myReply && myReply.name) || guestTo() || 'Guest', text: v.slice(0, 140) };
  if (GUESTLINK) { b.disabled = true; try { await BE.postWish(BE.guestSlug, w.name, w.text); } catch (err) { toast(netMsg(err, 'Your blessing was not posted.')); return; } finally { b.disabled = false; } }
  S.wishes.push(w); save(); $('#wishIn').value = ''; renderWall(); toast('♥');
});
document.addEventListener('click', e => {
  const m = e.target.closest('[data-lb]'); if (!m) return;
  const d = $('#lb'); $('#lbBody').innerHTML = m.dataset.lb === 'video' ? `<video src="${m.src}" controls autoplay playsinline></video>` : `<img src="${m.src}" alt="">`; d.showModal();
});
$('#lb').addEventListener('click', e => { if (e.target.id === 'lb' || e.target.closest('[data-close]')) { $('#lbBody').innerHTML = ''; $('#lb').close(); } });

/* ---------------- DASHBOARD (couple's replies: private to the owner) ---------------- */
let dq = '', dst = 'all', dfn = 'all';
const people = r => r.status === 'yes' ? 1 + (r.extra || 0) : 0;
async function dashRsvps() { return SRV() ? (BE.invId ? await BE.listRsvps(BE.invId) : []) : S.rsvps; }
let srvWishes = null;
const hideSim = () => { const b = document.getElementById('simBox'); if (b) b.hidden = SRV(); };
async function renderDash() {
  hideSim(); let all; try { all = await dashRsvps(); srvWishes = SRV() ? (BE.invId ? await BE.listWishes(BE.invId) : []) : null; } catch (err) { toast('Could not load replies: ' + err.message); all = []; srvWishes = SRV() ? [] : null; }
  const demo = all.some(r => r.demo) || (srvWishes || S.wishes).some(w => w.demo);
  $('#dState').hidden = false; $('#dState').innerHTML = demo ? '<span><b>These replies are examples</b> so you can see how the page looks. They disappear when the first real reply comes in.</span>' : SRV() && !liveLink() ? '<span><b>Your invitation is not shared yet</b>, so guests cannot reply. Open Finish and tap Share on WhatsApp.</span><button type="button" class="btn sm" data-finish>Go to Finish</button>' : ''; if (!$('#dState').innerHTML) $('#dState').hidden = true;
  $('#dangerBox').hidden = !(SRV() && BE.invId);
  const yes = all.filter(r => r.status === 'yes'), no = all.filter(r => r.status === 'no');
  const heads = yes.reduce((a, r) => a + people(r), 0), declined = no.length;
  const dd = deleteDate(), daysLeft = Math.round((new Date(dd) - new Date(todayIn(S.tz))) / 864e5);
  $('#kpis').innerHTML = [[all.length, 'replies'], [yes.length, 'confirmed replies'], [heads, 'confirmed attendees'], [declined, 'declined'], [Math.max(0, daysLeft), 'days until media is deleted']].map(([n, l]) => `<div class="kpi"><b>${n}</b>${l}</div>`).join('');
  const per = S.functions.map(f => ({ f, n: yes.filter(r => (r.fns || []).includes(f.id)).reduce((a, r) => a + people(r), 0), g: yes.filter(r => (r.fns || []).includes(f.id)).length }));
  const mx = Math.max(1, ...per.map(x => x.n));
  $('#dBars').innerHTML = per.map(({ f, n, g }) => `<div class="barrow"><span><b>${esc(f.name)}</b><br><small class="mute">${esc(fmtDate(f.date))} · ${g} replies</small></span><div class="tr"><i style="width:${n / mx * 100}%"></i></div><b>${n}</b></div>`).join('');
  const q = dq.toLowerCase();
  const rows = [...all].filter(r => (dst === 'all' || r.status === dst) && (dfn === 'all' || (r.fns || []).includes(dfn)) && (!q || r.name.toLowerCase().includes(q) || (r.msg || '').toLowerCase().includes(q))).sort((a, b) => b.at - a.at);
  $('#dFilters').innerHTML = `<input type="search" id="dq" placeholder="Search guest names or messages" value="${esc(dq)}" aria-label="Search replies"><select id="dst" aria-label="Filter by status"><option value="all">All replies</option><option value="yes" ${dst === 'yes' ? 'selected' : ''}>Attending</option><option value="no" ${dst === 'no' ? 'selected' : ''}>Declined</option></select><select id="dfn" aria-label="Filter by function"><option value="all">All functions</option>${S.functions.map(f => `<option value="${f.id}" ${dfn === f.id ? 'selected' : ''}>${esc(f.name)}</option>`).join('')}</select><small class="mute">${rows.length} of ${all.length}</small>`;
  $('#dTable').innerHTML = `<table><thead><tr><th>Guest</th><th>Status</th><th>Functions</th><th>With them</th><th>Food</th><th>Replied</th><th>Message</th></tr></thead><tbody>${rows.map(r => `<tr><td><b>${esc(r.name)}</b></td><td><span class="pill ${r.status}">${r.status === 'yes' ? 'Attending' : 'Declined'}</span></td><td>${esc(S.functions.filter(f => (r.fns || []).includes(f.id)).map(f => f.name).join(', ') || '–')}</td><td>${r.status === 'yes' ? '+' + (r.extra || 0) : '–'}</td><td>${esc(r.food === 'nonveg' ? 'Non-veg' : 'Veg')}</td><td><small>${new Date(r.at).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })}</small></td><td>${esc(r.msg || '')}</td></tr>`).join('') || `<tr><td colspan="7" class="mute">${all.length ? 'No replies match.' : 'No replies yet. They appear here as soon as a guest answers.'}</td></tr>`}</tbody></table>`;
  $('#dWishes').innerHTML = (srvWishes || S.wishes).map((w, i) => `<tr><td><b>${esc(w.name)}</b></td><td>${esc(w.text)}</td><td><button class="btn sm ghost" type="button" data-wdel="${i}">Hide</button></td></tr>`).join('') || '<tr><td class="mute">No blessings yet.</td></tr>';
  $('#dDel').innerHTML = `${ICON.info}<span>Photos, the video, the Mahal photo and the music clip will be deleted on <b>${esc(fmtDate(dd))}</b>, 3 days after the wedding on ${esc(fmtDate(weddingDate()))} (${esc(S.tz)} time). Replies and blessings stay so you can thank your guests.</span>`;
  dashRows = rows;
}
let dashRows = [];
$('#dFilters').addEventListener('input', e => { if (e.target.id === 'dq') { dq = e.target.value; clearTimeout(window.__dqT); window.__dqT = setTimeout(() => { renderDash().then(() => { const i = $('#dq'); i.focus(); i.setSelectionRange(i.value.length, i.value.length); }); }, 200); } });
$('#dFilters').addEventListener('change', e => { if (e.target.id === 'dst') dst = e.target.value; if (e.target.id === 'dfn') dfn = e.target.value; renderDash(); });
$('#dWishes').addEventListener('click', async e => { const b = e.target.closest('[data-wdel]'); if (!b) return; if (srvWishes) { try { await BE.hideWish(srvWishes[+b.dataset.wdel].id); toast('Hidden from guests'); } catch (err) { toast(err.message); } } else { S.wishes.splice(+b.dataset.wdel, 1); save(); } renderDash(); });
$('#csv').addEventListener('click', async () => {
  let all; try { all = await dashRsvps(); } catch (err) { toast('Could not load replies: ' + err.message); return; } if (!all.length) { toast('No replies to copy yet'); return; } const rows = [['Guest', 'Status', ...S.functions.map(f => f.name), 'People with them', 'Food', 'Replied at', 'Message'], ...all.map(r => [r.name, r.status === 'yes' ? 'Attending' : 'Declined', ...S.functions.map(f => (r.fns || []).includes(f.id) ? people(r) : 0), r.extra || 0, r.status === 'yes' ? (r.food === 'nonveg' ? 'Non-veg' : 'Veg') : '', new Date(r.at).toLocaleString('en-IN'), r.msg])];
  const csv = rows.map(r => r.map(v => { const t = String(v ?? '').replace(/\s+/g, ' ').trim(); return /^[=+\-@]/.test(t) ? "'" + t : t; }).join('\t')).join('\n'); // tabs: pastes into separate columns
  try { await navigator.clipboard.writeText(csv); toast('Guest list copied: paste into Excel or Sheets'); } catch (e) { saveBlob(new Blob(['\ufeff' + csv], { type: 'text/tab-separated-values' }), 'guest-replies.tsv'); toast('Guest list downloaded'); }
});
const saveBlob = (b, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 8000); };
$('#dlAll').addEventListener('click', async e => {
  const btn = e.currentTarget, ids = [...S.photos.map((id, i) => [id, 'photo-' + (i + 1)]), ...S.videos.map(id => [id, 'wedding-video']), ...(S.mahal ? [[S.mahal, 'mahal']] : [])];
  if (!ids.length) { toast('You have not added photos or a video yet'); return; } if (btn.disabled) return;
  btn.disabled = true; let n = 0; toast('Getting your files…');
  // files on the server are fetched first: a plain link to them would open the photo and leave this page
  for (const [id, name] of ids) { try { let b = await DB.get(id); if (!b && REMOTE.has(id)) { const r = await fetch(REMOTE.get(id)); if (r.ok) b = await r.blob(); } if (!b) continue; const ext = (b.type.split('/')[1] || (id[0] === 'v' ? 'mp4' : 'jpg')).replace('jpeg', 'jpg').replace('quicktime', 'mov').split(';')[0]; saveBlob(b, `${name}.${ext}`); n++; await new Promise(r => setTimeout(r, 350)); } catch (err) { } }
  btn.disabled = false; toast(n === ids.length ? `Downloaded ${n} ${n === 1 ? 'file' : 'files'}` : `Downloaded ${n} of ${ids.length} files. Please try again for the rest.`);
});
$('#dState').addEventListener('click', e => { if (e.target.closest('[data-finish]')) openStep(7); });
const openStep = n => { step = n; try { localStorage.setItem('invitereel.step', n); } catch (e) { } location.hash = 'create'; };
// start again on this device with the example invitation
const freshStart = () => { S = sample(); localStorage.removeItem(GKEY); if (SRV()) { S.rsvps = []; S.wishes = []; } migrate(); waveBuf = null; urlCache.clear(); prevFirst = true; doneSteps = new Set(); step = 0; localStorage.removeItem('invitereel.done'); localStorage.removeItem('invitereel.step'); localStorage.removeItem(DIRTY); clearTimeout(autoT); edits = savedEdits = 0; saveLocal(); Hist.init(); };
$('#delInv').addEventListener('click', async e => {
  const b = e.currentTarget; if (b.disabled || !confirm('Delete this invitation for good? The guest link stops working, and the photos, video, music, guest replies and blessings are deleted. This cannot be undone.')) return;
  b.disabled = true; clearTimeout(autoT);
  try { await saveQ; await BE.deleteInvitation(); for (const id of await DB.keys()) await DB.del(id); freshStart(); toast('Your invitation is deleted'); renderDash(); }
  catch (err) { toast('Could not delete it: ' + err.message + '. Please try again.'); }
  b.disabled = false;
});
$('#resetAll').addEventListener('click', async () => { if (!confirm('Remove everything you entered on this device and go back to the example?')) return; for (const id of [...S.photos, ...S.videos, S.music.id]) if (id) await DB.del(id); S = sample(); migrate(); waveBuf = null; urlCache.clear(); prevFirst = true; save(); toast('Reset to the sample invitation'); route(); });
$('#simulate').addEventListener('click', async () => { if (!confirmBox.checked) { toast('Tick the box first'); return; } const keep = S.functions.map(f => f.date); S.functions.forEach(f => f.date = addDays(today(), -5)); await enforceDelete(); S.functions.forEach((f, i) => f.date = keep[i]); save(); toast('Media deleted as if the wedding was 5 days ago'); renderDash(); });
const confirmBox = $('#simConfirm');

/* ---------------- router ---------------- */
/* ---------------- SERVER: sync, sign-in gate, account, admin and review pages ---------------- */
// upload what is new, remove what is gone; the music is uploaded only as the chosen 30-second clip
// one save at a time, in order: two at once could create the invitation twice
let saveQ = Promise.resolve(), autoT, savedEdits = 0;
const setClip = () => { if (S.music.kind === 'file' && S.music.id) S.music.clip = `music-${S.music.id}-${Math.round((S.music.start || 0) * 10)}`; else delete S.music.clip; };
async function syncMedia() {
  if (!SRV() || !BE.mediaReady) return 0; // photo/video storage not connected yet: files stay on this device
  if (!BE.remote.size) await BE.loadMediaMap();
  const want = [...S.photos.map(id => ['photo', id]), ...S.videos.map(id => ['video', id]), ...(S.mahal ? [['mahal', S.mahal]] : [])];
  const clip = S.music.clip, mus = { ...S.music }, keep = new Set([...want.map(w => w[1]), clip].filter(Boolean));
  let n = 0;
  for (const cid of [...BE.remote.keys()]) if (!keep.has(cid)) await BE.removeMedia(cid);
  for (const [kind, id] of want) if (!BE.remote.has(id)) { const b = await DB.get(id); if (b) { setMark('Uploading…', 'busy'); await BE.upload(S, b, kind, id, kind !== 'photo'); n++; } }
  if (clip && !BE.remote.has(clip)) { const b = await DB.get(mus.id); if (b) { setMark('Uploading…', 'busy'); await BE.upload(S, await BE.clipWav(b, mus.start || 0), 'music', clip, true); n++; } }
  return n;
}
// details first, so a slow or failed upload never costs the couple their text; publishing last, when the files are there
function serverSave(o = {}) {
  const run = async () => {
    if (!SRV()) return;
    const upTo = edits; setMark('Saving…', 'busy');
    try {
      setClip(); await BE.saveInvitation(S); const n = await syncMedia();
      if (o.publish !== undefined) await BE.saveInvitation(S, { publish: o.publish });
      savedEdits = Math.max(savedEdits, upTo);
      if (edits === upTo) { try { localStorage.removeItem(DIRTY); localStorage.setItem('invitereel.owner', BE.user.id); } catch (e) { } setMark('Saved'); }
      if (n) toast(n === 1 ? 'Uploaded' : n + ' files uploaded');
    } catch (err) { setMark('Not saved online yet. We will try again.', 'bad'); if (SRV()) { clearTimeout(autoT); autoT = setTimeout(() => autoSave(0), 20000); } throw err; }
  };
  const p = saveQ.then(run); saveQ = p.catch(() => { }); return p;
}
let saveErr = '';
function autoSave(ms = 1500) {
  if (!SRV()) return; clearTimeout(autoT);
  autoT = setTimeout(() => { if (savedEdits >= edits) return; serverSave().then(() => { saveErr = ''; if (step === 7) renderShare(); }).catch(err => { if (err.message !== saveErr) { saveErr = err.message; toast('Saved on this device, but not online yet: ' + err.message); } }); }, ms);
}
document.addEventListener('visibilitychange', () => { if (document.hidden && !GUESTLINK) { if (saveT) saveLocal(); if (savedEdits < edits) autoSave(0); } });
addEventListener('pagehide', () => { if (!GUESTLINK && saveT) saveLocal(); });
addEventListener('online', () => { if (savedEdits < edits) autoSave(0); });

const GICON = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.2l7.9 6.2C12.4 13.7 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.6c0-1.6-.1-3.1-.4-4.6H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.8c4.3-4 6.9-9.9 6.9-17.1z"/><path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.2C.9 16.5 0 20.1 0 24s.9 7.5 2.6 10.8l7.9-6.2z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.8c-2.1 1.4-4.8 2.3-8.5 2.3-6.3 0-11.6-4.2-13.5-10l-7.9 6.2C6.6 42.6 14.6 48 24 48z"/></svg>';
function showGate(v) {
  const sec = $('#' + v); if (!sec) return;
  sec.querySelector('.gate-wrap')?.remove(); sec.classList.add('gated');
  sec.insertAdjacentHTML('afterbegin', `<div class="gate-wrap band"><div class="gate"><h2>Sign in to continue</h2><p class="mute">Your invitations, photos, videos and guest replies are kept in your own account. Only you can see and change them.</p>${BE.authError ? `<p class="err">${esc(BE.authError)}</p>` : ''}<button type="button" class="btn gbtn" data-signin="#${v}">${GICON}<span>Continue with Google</span></button><small class="mute">By continuing you agree to the <a href="#privacy">privacy policy</a>.</small></div></div>`);
}
function renderAcct() {
  const a = $('#acct'); if (!a) return;
  if (!window.BE || !BE.ready) { $('#navAdmin').hidden = true; const ac = account(); a.innerHTML = ac ? `<span class="who">${esc(ac.name.split(' ')[0])}</span><button type="button" class="btn sm ghost" id="signOutLocal">Sign out</button>` : '<a class="btn sm" href="#signup">Sign up free</a>'; return; }
  a.innerHTML = BE.user ? `${BE.user.avatar ? `<img src="${esc(BE.user.avatar)}" alt="" referrerpolicy="no-referrer">` : ''}<span class="who" title="${esc(BE.user.email)}">${esc((BE.user.name || '').split(' ')[0])}</span><button type="button" class="btn sm ghost" id="signOut">Sign out</button>` : `<button type="button" class="btn sm" data-signin="#create">Sign in</button>`;
  $('#footAdmin').hidden = $('#navAdmin').hidden = BE.role !== 'admin'; $('#navReview').hidden = !['admin', 'reviewer'].includes(BE.role);
}
document.addEventListener('click', async e => {
  const si = e.target.closest('[data-signin]'); if (si && window.BE && BE.ready) { const af = sessionStorage.getItem('invitereel.after'); sessionStorage.removeItem('invitereel.after'); BE.signIn(si.id === 'haveAcc' && af ? af : si.dataset.signin); return; }
  if (e.target.closest('#signOutLocal')) { localStorage.removeItem(ACC_KEY); localStorage.removeItem('invitereel.lastView'); toast('Signed out'); location.hash = 'home'; renderAcct(); return; }
  const so = e.target.closest('#signOut'); if (so) {
    if (so.disabled) return; so.disabled = true; so.textContent = 'Signing out…';
    // save first, then clear this device, so the next person who signs in here does not see this invitation
    if (savedEdits < edits) { try { await serverSave(); } catch (err) { if (!confirm('Your latest changes could not be saved online. Sign out anyway and lose them?')) { renderAcct(); return; } } }
    localStorage.removeItem('invitereel.lastView'); const keep = BE.user; await BE.signOut(); if (keep) { for (const id of await DB.keys()) await DB.del(id); freshStart(); localStorage.removeItem(KEY); localStorage.removeItem('invitereel.owner'); localStorage.removeItem('invitereel.designs'); localStorage.removeItem(ACC_KEY); } toast('Signed out'); location.hash = 'home'; location.reload(); }
});

async function renderAdmin() {
  const box = $('#adminBody');
  if (!window.BE || !BE.ready) { box.innerHTML = `<div class="mode-note"><div><b>The admin page switches on with Google sign-in.</b><p>Here you will see every user with their name and mobile number, give the Content Review Admin role, read custom design requests (₹299), and watch the automatic photo and video deletion. Until the server is connected, there are no accounts to show.</p></div></div>`; return; }
  if (!BE.user) { showGate('admin'); return; }
  box.innerHTML = '<p class="mute">Loading…</p>';
  try {
    const [users, st, reqs] = await Promise.all([BE.adminUsers(), BE.deletionStatus(), BE.customRequests().catch(() => [])]);
    const c = st.counts || {};
    const when = t => t ? new Date(t).toLocaleString() : '—';
    box.innerHTML = `<section><h2>Users and roles</h2><p class="mute">Content Review Admins can read invitation text only: no photos, videos, guest replies, editing or user management. The database enforces this.</p>
      <div class="tablewrap"><table><thead><tr><th>Name</th><th>Email</th><th>Mobile</th><th>Invitations</th><th>Joined</th><th>Role</th></tr></thead><tbody>${users.map(u => `<tr><td>${esc(u.name || '')}</td><td>${esc(u.email || '')}</td><td>${u.phone ? '+91 ' + esc(fmtPhone(u.phone)) : ''}</td><td>${u.invitations}</td><td>${esc(new Date(u.created_at).toLocaleDateString())}</td><td><select data-role="${u.id}" aria-label="Role for ${esc(u.email || '')}" ${u.id === BE.user.id ? 'disabled' : ''}>${[['user', 'Couple (user)'], ['reviewer', 'Content Review Admin'], ['admin', 'Main admin']].map(([k, l]) => `<option value="${k}" ${u.role === k ? 'selected' : ''}>${l}</option>`).join('')}</select></td></tr>`).join('')}</tbody></table></div></section>
      <section><h2>Custom design requests (₹299)</h2>${reqs.length ? `<div class="tablewrap"><table><thead><tr><th>When</th><th>Name</th><th>Mobile</th><th>Wedding</th><th>Request</th></tr></thead><tbody>${reqs.map(r => `<tr><td>${esc(new Date(r.created_at).toLocaleString())}</td><td>${esc(r.name)}</td><td><a href="https://wa.me/91${esc(r.phone)}" target="_blank" rel="noopener">+91 ${esc(fmtPhone(r.phone))}</a></td><td>${esc(r.wedding_date || '')}</td><td>${esc(r.message)}</td></tr>`).join('')}</tbody></table></div>` : '<p class="mute">No requests yet.</p>'}</section>
      <section><h2>Media deletion</h2><p class="mute">Photos, videos, Mahal photos and music clips are deleted at 00:00 on the third day after each wedding, in the wedding's time zone. The job runs every hour. Text and replies are kept.</p>
      <div class="kpis">${[[c.active || 0, 'files active'], [st.due_now || 0, 'due now'], [c.deleted || 0, 'deleted'], [c.failed || 0, 'failed']].map(([n, l]) => `<div class="kpi"><b>${n}</b>${l}</div>`).join('')}</div>
      <p>Next deletion due: <b>${esc(when(st.next_due))}</b></p>
      <div class="row"><button type="button" class="btn" id="runDel" ${BE.mediaReady ? '' : 'disabled title="Media storage is not connected yet"'}>Run deletion now</button><button type="button" class="btn ghost" id="retryDel" ${(c.failed || 0) ? '' : 'disabled'}>Retry failed deletions</button></div>
      ${(st.failed || []).length ? `<h3>Failed</h3><div class="tablewrap"><table><thead><tr><th>Kind</th><th>Was due</th><th>Attempts</th><th>Error</th></tr></thead><tbody>${st.failed.map(f => `<tr><td>${esc(f.kind)}</td><td>${esc(when(f.delete_at))}</td><td>${f.attempts}</td><td>${esc(f.error || '')}</td></tr>`).join('')}</tbody></table></div>` : ''}
      <h3>Recent runs</h3><div class="tablewrap"><table><thead><tr><th>Started</th><th>By</th><th>Found</th><th>Deleted</th><th>Failed</th><th>Note</th></tr></thead><tbody>${(st.runs || []).map(r => `<tr><td>${esc(when(r.started_at))}</td><td>${esc(r.trigger)}</td><td>${r.found}</td><td>${r.deleted}</td><td>${r.failed}</td><td>${esc(r.note || '')}</td></tr>`).join('') || '<tr><td colspan="6" class="mute">No runs yet</td></tr>'}</tbody></table></div></section>`;
  } catch (err) { box.innerHTML = `<p class="mode-note">${esc(/not allowed/i.test(err.message) ? 'This page is for the main admin only.' : err.message)}</p>`; }
}
$('#adminBody').addEventListener('change', async e => { const s2 = e.target.closest('[data-role]'); if (!s2) return; if (!confirm(`Change this person's role to ${s2.options[s2.selectedIndex].text}?`)) { renderAdmin(); return; } try { await BE.setRole(s2.dataset.role, s2.value); toast('Role updated'); } catch (err) { toast(err.message); renderAdmin(); } });
$('#adminBody').addEventListener('click', async e => {
  if (e.target.closest('#runDel')) { try { const r = await BE.runDeletion(); toast(`Deletion run: ${r.deleted} deleted, ${r.failed} failed`); } catch (err) { toast(err.message); } renderAdmin(); }
  if (e.target.closest('#retryDel')) { try { const n = await BE.retryFailed(); toast(`${n} files queued again`); } catch (err) { toast(err.message); } renderAdmin(); }
});

let rvQ = '';
async function renderReview() {
  const box = $('#reviewBody');
  if (!window.BE || !BE.ready) { box.innerHTML = '<p class="mode-note">The review page needs the server.</p>'; return; }
  if (!BE.user) { showGate('review'); return; }
  try {
    const rows = await BE.review(rvQ);
    const ev = e => `<li><b>${esc(e.name || '')}</b> · ${esc(fmtDate(e.date))} ${esc(e.time || '')} · ${esc(e.venue || '')}${e.address ? ` (${esc(e.address)})` : ''}${e.dress ? ` · Dress: ${esc(e.dress)}` : ''}${e.description ? `<br><span class="mute">${esc(e.description)}</span>` : ''}</li>`;
    box.innerHTML = `<input type="search" id="rvQ" placeholder="Search names, venues or words" value="${esc(rvQ)}" aria-label="Search invitation text"><p class="mute">${rows.length} invitations. Text only: photos, videos, guest replies and contact details of the account owner are not available here.</p>` + rows.map(r => `<article class="rv-card"><h3>${esc(r.bride || '')} &amp; ${esc(r.groom || '')} <small class="mute">${r.published ? 'Published' : 'Draft'} · updated ${esc(new Date(r.updated_at).toLocaleDateString())}</small></h3><dl>
      <dt>Bride's family</dt><dd>${esc(r.bride_family || '—')}</dd><dt>Groom's family</dt><dd>${esc(r.groom_family || '—')}</dd>
      <dt>Wedding date</dt><dd>${esc(fmtDate(r.wedding_date))}</dd><dt>Muhurtham</dt><dd>${esc(r.muhurtham || '—')}</dd>
      <dt>Message</dt><dd>${esc(r.message || '—')}</dd><dt>Hashtag</dt><dd>${esc(r.hashtag || '—')}</dd>
      <dt>Contact shown to guests</dt><dd>${esc(r.contact || '—')}</dd><dt>Gift UPI</dt><dd>${esc(r.gift_upi || '—')}</dd>
      <dt>Video caption</dt><dd>${esc(r.video_caption || '—')}</dd><dt>Photo captions</dt><dd>${(r.photo_captions || []).map(esc).join(' · ') || '—'}</dd>
      <dt>Events</dt><dd><ul>${(r.events || []).map(ev).join('')}</ul></dd></dl></article>`).join('');
  } catch (err) { box.innerHTML = `<p class="mode-note">${esc(/not allowed/i.test(err.message) ? 'This page is for Content Review Admins only.' : err.message)}</p>`; }
}
let rvT; $('#reviewBody').addEventListener('input', e => { if (e.target.id !== 'rvQ') return; rvQ = e.target.value; clearTimeout(rvT); rvT = setTimeout(async () => { await renderReview(); const i = $('#rvQ'); i.focus(); i.setSelectionRange(i.value.length, i.value.length); }, 300); });

// guest link (#i/<code>): load the published invitation from the server, never from this device
async function loadGuestLink() {
  let inv = null, down = false; try { inv = await BE.loadGuest(BE.guestSlug); } catch (e) { down = true; }
  if (!inv) {
    $$('.view').forEach(v => v.classList.toggle('on', v.id === 'invite')); $('#gPhone').hidden = $('#gBar').hidden = $('#gLang').hidden = $('#ownBar').hidden = true;
    $('#guestBody').innerHTML = down ? '<div class="gate"><h2>The invitation could not be loaded</h2><p class="mute">Please check your internet connection and try again.</p><button type="button" class="btn" onclick="location.reload()">Try again</button></div>' : '<div class="gate"><h2>Invitation not found</h2><p class="mute">The link may be incomplete, or the couple has turned it off. Please ask the couple to send it again.</p></div>'; return false;
  }
  const d = inv.data || {};
  if (d.music && d.music.kind === 'file') d.music = d.music.clip && REMOTE.has(d.music.clip) ? { ...d.music, id: d.music.clip, start: 0 } : { kind: 'none', start: 0 };
  S = Object.assign(sample(), d, { rsvps: [], wishes: (inv.wishes || []).reverse(), sample: false, expired: !!inv.media_expired });
  ['photos', 'videos'].forEach(k => { S[k] = (S[k] || []).filter(id => REMOTE.has(id)); });
  if (S.mahal && !REMOTE.has(S.mahal)) delete S.mahal;
  migrate();
  return true;
}

/* ---------------- ACCOUNT: name and mobile number, then Google ---------------- */
const ACC_KEY = 'invitereel.account';
const account = () => { try { return JSON.parse(localStorage.getItem(ACC_KEY)); } catch (e) { return null; } };
const hasAccount = () => window.BE && BE.ready ? !!BE.user : !!account();
// Indian mobile numbers: 10 digits starting 6 to 9; refuses repeated, sequential and patterned fillers
function checkPhone(raw) {
  let d = String(raw || '').replace(/\D/g, '');
  if (d.length === 12 && d.startsWith('91')) d = d.slice(2); else if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
  if (d.length !== 10) return { err: 'Enter your 10-digit mobile number.' };
  if (!/^[6-9]/.test(d)) return { err: 'Indian mobile numbers start with 6, 7, 8 or 9.' };
  const uniq = new Set(d).size;
  if (uniq <= 2) return { err: 'That does not look like a real mobile number.' };
  if ('01234567890123456789'.includes(d) || '98765432109876543210'.includes(d)) return { err: 'That does not look like a real mobile number.' };
  if (/^(\d{2,5})\1+$/.test(d) || /(\d)\1{6,}/.test(d)) return { err: 'That does not look like a real mobile number.' };
  return { phone: d };
}
const fmtPhone = d => d ? d.slice(0, 5) + ' ' + d.slice(5) : '';
const phoneMask = el => el.addEventListener('input', () => { const d = el.value.replace(/\D/g, '').slice(0, 10); el.value = d.length > 5 ? d.slice(0, 5) + ' ' + d.slice(5) : d; });
phoneMask($('#auPhone')); phoneMask($('#cuPhone'));
function renderSignup() {
  const a = account() || {};
  if (!$('#auName').value) $('#auName').value = a.name || '';
  if (!$('#auPhone').value && a.phone) $('#auPhone').value = fmtPhone(a.phone);
  const live = window.BE && BE.ready;
  $('#authForm .gbtn span').textContent = live ? 'Continue with Google' : 'Continue';
  $('#authForm .gbtn svg').style.display = live ? '' : 'none';
  $('#auNote').textContent = live ? 'Next, choose your Google account. We never post anything for you.' : 'Google sign-in is being switched on. Until then, your details and your invitation are kept on this device only.';
  $('#haveAccRow').hidden = !live;
  if (window.BE && BE.authError) $('#auNote').textContent = BE.authError;
}
$('#authForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('#auName').value.trim().replace(/\s+/g, ' '), ph = checkPhone($('#auPhone').value), ok = $('#auOk').checked;
  $('#auNameErr').hidden = name.length >= 2 && /[a-zऀ-෿]/i.test(name); $('#auPhoneErr').hidden = !ph.err; $('#auPhoneErr').textContent = ph.err || ''; $('#auOkErr').hidden = ok;
  if (!$('#auNameErr').hidden || ph.err || !ok) { ($('#authForm .err:not([hidden])')?.previousElementSibling || $('#auName')).focus?.(); return; }
  const acc = { name, phone: ph.phone, at: Date.now() };
  localStorage.setItem(ACC_KEY, JSON.stringify(acc)); S.privacyOk = true;
  const back = sessionStorage.getItem('invitereel.after') || '#create'; sessionStorage.removeItem('invitereel.after');
  if (window.BE && BE.ready) { localStorage.setItem('invitereel.pendingDetails', JSON.stringify(acc)); BE.signIn(back); return; }
  if (!S.bride || S.sample) { /* keep the sample so they can see how it looks */ }
  toast('Welcome, ' + name.split(' ')[0]); location.hash = back.slice(1);
});

/* ---------------- CUSTOM DESIGN REQUEST (₹299) ---------------- */
$('#customForm').addEventListener('submit', async e => {
  e.preventDefault();
  const name = $('#cuName').value.trim(), ph = checkPhone($('#cuPhone').value), msg = $('#cuMsg').value.trim(), date = $('#cuDate').value;
  const err = name.length < 2 ? 'Please enter your name.' : ph.err ? ph.err : msg.length < 5 ? 'Please tell us a little about the design you want.' : '';
  $('#cuErr').hidden = !err; $('#cuErr').textContent = err; if (err) return;
  const C0 = window.IR_CONFIG || {}, sb = $('#customForm button[type=submit]'); if (sb.disabled) return; sb.disabled = true; $('#cuNote').textContent = '';
  try {
    if (window.BE && BE.ready) { await BE.submitCustom({ name, phone: ph.phone, date, msg, tpl: S.tpl }); $('#cuNote').textContent = 'Thank you! Your request is in. We will message you on WhatsApp soon.'; $('#customForm').reset(); return; }
    const to = String(C0.adminWhatsApp || '').replace(/\D/g, '');
    if (to) { window.open(`https://wa.me/${to.length === 10 ? '91' + to : to}?text=${encodeURIComponent(`Custom design request (₹299)\nName: ${name}\nMobile: +91 ${fmtPhone(ph.phone)}${date ? `\nWedding date: ${date}` : ''}\nTemplate I like: ${byId(S.tpl).name}\nWhat I would like: ${msg}`)}`, '_blank'); $('#cuNote').textContent = 'WhatsApp opened with your request. Press send there, and we will get back to you.'; return; }
    $('#cuErr').hidden = false; $('#cuErr').textContent = 'Requests open soon. Please try again later.';
  } catch (err2) { $('#cuErr').hidden = false; $('#cuErr').textContent = netMsg(err2, 'Your request was not sent.'); } finally { sb.disabled = false; }
});
function renderCustom() { const a = account(); if (a) { if (!$('#cuName').value) $('#cuName').value = a.name; if (!$('#cuPhone').value) $('#cuPhone').value = fmtPhone(a.phone); } }

/* ---------------- HOME: gallery strip, section index, phone menu ---------------- */
function renderHomeGallery() {
  const g = $('#hgal'); if (g.dataset.built) return;
  const pick = ['gopuram', 'chibi', 'kerala', 'mysore', 'polaroid', 'trailer', 'telugu', 'golden'].filter(id => T.find(t => t.id === id));
  g.innerHTML = pick.map(id => { const t = byId(id); return `<button type="button" class="hcard" data-tpl="${t.id}"><div class="phone paused-all">${miniHTML(t)}</div><b>${esc(t.name)}</b><small>${esc(GROUPS[t.group])}</small></button>`; }).join('');
  $$('.phone', g).forEach(p => pauseObs.observe(p)); g.dataset.built = 1;
}
// short films, one for each kind of wedding: a still picture until it is on screen, and never playing on devices found to be slow
// or when the visitor asked for less motion or less data
const STYLES = [['south', 'South Indian', 'kerala'], ['north', 'North Indian', 'rajasthani'], ['garden', 'Garden', 'chibi'], ['nikah', 'Nikah', 'nikah'], ['church', 'Church', 'church'], ['evening', 'Evening reception', 'moon']];
const slowHere = () => { try { return !!sessionStorage.getItem('invitereel.calm'); } catch (e) { return false; } };
const calmFilms = () => matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData) || slowHere();
const filmObs = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
  const v = e.target; if (e.isIntersecting && !calmFilms()) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => { }); } else v.pause();
}), { threshold: .6 }) : null;
function renderHomeFilms() {
  const g = $('#hfilms'); if (g.dataset.built) return; g.dataset.built = 1;
  g.innerHTML = STYLES.map(([k, l, tpl]) => { const id = SAMPLES[k + '*'].video; return `<button type="button" class="hfilm" data-tpl="${tpl}"><video data-src="${SAMPLE_FILES[id]}" poster="${SAMPLE_FILES[id + '-poster']}" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video><b>${esc(l)}</b><small>${esc(byId(tpl).name)}</small></button>`; }).join('');
  if (filmObs) $$('video', g).forEach(v => filmObs.observe(v));
}
$('#hfilms').addEventListener('click', e => { const b = e.target.closest('[data-tpl]'); if (b) openPreview(b.dataset.tpl); });
$('#hgal').addEventListener('click', e => { const b = e.target.closest('[data-tpl]'); if (b) openPreview(b.dataset.tpl); });
$('#hidx').addEventListener('click', e => { const a = e.target.closest('a[href^="#h-"]'); if (!a) return; e.preventDefault(); const t = document.getElementById(a.getAttribute('href').slice(1)); const y = t.getBoundingClientRect().top + scrollY - ($('nav.top').offsetHeight + $('#hidx').offsetHeight + 6); window.scrollTo({ top: y, behavior: 'smooth' }); });
const hObs = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) $$('#hidx a').forEach(a => a.toggleAttribute('aria-current', a.getAttribute('href') === '#' + en.target.id)); }), { rootMargin: '-45% 0px -50% 0px' }) : null;
$$('#home .hsec').forEach(sct => hObs && hObs.observe(sct));
addEventListener('scroll', () => { document.body.classList.toggle('scrolled', scrollY > 40); }, { passive: true });
$('#menuBtn').addEventListener('click', () => { const open = !document.body.classList.contains('menu-open'); document.body.classList.toggle('menu-open', open); $('#menuBtn').setAttribute('aria-expanded', open); });
$('#navLinks').addEventListener('click', e => { if (e.target.closest('a')) { document.body.classList.remove('menu-open'); $('#menuBtn').setAttribute('aria-expanded', 'false'); } });

const VIEWS = ['home', 'templates', 'create', 'invite', 'dashboard', 'privacy', 'admin', 'review', 'signup', 'custom'];
function route() {
  let v = GUESTLINK ? 'invite' : VIEWS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home';
  if (!GUESTLINK && ['create', 'dashboard', 'invite'].includes(v) && !hasAccount()) { sessionStorage.setItem('invitereel.after', '#' + v); history.replaceState(null, '', '#signup'); v = 'signup'; }
  // already signed in (for example after pressing Back past the sign-in): skip the sign-up page
  if (!GUESTLINK && v === 'signup' && hasAccount()) { const back = sessionStorage.getItem('invitereel.after') || '#create'; sessionStorage.removeItem('invitereel.after'); history.replaceState(null, '', back); v = back.slice(1); }
  if (location.hash.startsWith('#h-')) return;
  if (!EMBED && !GUESTLINK && /^#i\/[a-z0-9-]{6,60}(\/|$)/.test(location.hash)) { location.reload(); return; } // a guest link pasted into an open tab
  if (!EMBED && GUESTLINK && location.hash.split('/')[1] !== BE.guestSlug) { location.reload(); return; } // leaving a guest link
  if (!GUESTLINK && ['create', 'dashboard'].includes(v)) { try { localStorage.setItem('invitereel.lastView', v); } catch (e) { } }
  if (v === 'create' && history.state && typeof history.state.step === 'number') step = history.state.step;
  else if (v === 'create' && !history.state) history.replaceState({ step }, '', '#create');
  const gated = window.BE && BE.ready && !BE.user && ['admin', 'review'].includes(v);
  $$('.view').forEach(el => el.classList.toggle('on', el.id === v));
  $$('nav.top .links a').forEach(a => a.toggleAttribute('aria-current', a.getAttribute('href') === '#' + v) || a.removeAttribute('aria-current'));
  $$('nav.top .links a').forEach(a => a.getAttribute('href') === '#' + v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  document.body.classList.toggle('guest-mode', v === 'invite');
  [heroFilm, prevFilm, gFilm].forEach(f => f?.destroy());
  if (v !== 'invite' && v !== 'create') Audio.stop();
  if (v === 'home') { renderHome(); renderHomeFilms(); renderHomeGallery(); }
  if (v === 'signup') renderSignup();
  if (v === 'custom') renderCustom();
  if (v === 'templates') renderTemplates();
  $$('.view.gated').forEach(x => { x.classList.remove('gated'); x.querySelector('.gate-wrap')?.remove(); });
  if (gated) { showGate(v); } else if (v === 'create') renderBuilder();
  if (v === 'invite') { gLang = null; gStarted = false; if (!GUESTLINK && SRV()) { myReply = null; if (BE.invId) BE.listWishes(BE.invId).then(w => { S.wishes = w; renderWall(); }).catch(() => { }); } renderGuest(); }
  if (!gated && v === 'dashboard') renderDash();
  if (v === 'admin') renderAdmin();
  if (v === 'review') renderReview();
  renderAcct();
  document.body.classList.toggle('has-gbar', v === 'invite');
  window.scrollTo(0, 0);
}
addEventListener('hashchange', route);
// slow device check: if the page stays under about 28 pictures a second for 4 seconds, the background artwork goes still
// (names, photos, transitions and floating flowers keep moving). Remembered until the tab is closed
(() => {
  const root = document.documentElement, KEY = 'invitereel.calm';
  try { if (sessionStorage.getItem(KEY)) { root.classList.add('lite'); return; } } catch (e) { }
  if (root.classList.contains('lite')) return;
  let last = 0, d = [], slow = 0, from = performance.now() + 3000;
  const tick = t => {
    const gap = t - last; last = t;
    if (t < from || gap > 1000) d = []; // still loading, or back from another tab
    else if (d.push(gap) && d.reduce((a, x) => a + x, 0) > 2000) {
      d.sort((a, b) => a - b); slow = d[d.length >> 1] > 36 ? slow + 1 : 0; d = [];
      if (slow > 1) { root.classList.add('lite'); try { sessionStorage.setItem(KEY, 1); } catch (e) { } return; }
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();
if (EMBED) $('nav.top .logo').addEventListener('click', e => e.preventDefault());
matchMedia('(max-width:900px)').addEventListener?.('change', () => refreshPreview({ now: true }));
if ($('.side')) sideIO.observe($('.side'));
(async () => {
  document.body.classList.toggle('guest-link', GUESTLINK);
  if (EMBED) {
    for (const [id, du] of Object.entries(EMBED.media || {})) { try { REMOTE.set(id, URL.createObjectURL(await (await fetch(du)).blob())); } catch (e) { } }
    S = Object.assign(sample(), EMBED.S, { rsvps: [], wishes: [], sample: false }); migrate(); route(); return;
  }
  if (GUESTLINK) { if (await loadGuestLink()) route(); return; }
  if (window.BE && BE.ready) {
    await BE.init();
    if (BE.user) {
      const pd = localStorage.getItem('invitereel.pendingDetails'); if (pd) { try { const d = JSON.parse(pd); await BE.saveDetails(d.name, d.phone); localStorage.removeItem('invitereel.pendingDetails'); } catch (e) { toast('Could not save your mobile number: ' + e.message); } }
      try {
        if (!BE.invId) { const mine = await BE.myInvitations(); if (mine.length) BE.invId = mine[0].id; }
        const owner = localStorage.getItem('invitereel.owner'); if (owner && owner !== BE.user.id) { for (const id of await DB.keys()) await DB.del(id); freshStart(); } // someone else used this device before
        if (BE.invId) {
          let d; try { d = await BE.loadInvitation(BE.invId); } catch (e) { if (!/not found/.test(e.message)) throw e; BE.forget(); }
          // edits made here that never reached the server (closed too soon, no internet) win over the older copy
          let dirty = null; try { dirty = JSON.parse(localStorage.getItem(DIRTY)); } catch (e) { }
          const mine = d && dirty && owner === BE.user.id && dirty.inv === BE.invId && dirty.at > Date.parse(BE.updatedAt || 0);
          if (mine) edits++; else if (d) { S = Object.assign(sample(), d); localStorage.removeItem(DIRTY); }
          if (d) S.sample = false;
        }
        S.rsvps = []; S.wishes = []; if (BE.published) S.privacyOk2 = true; migrate();
        localStorage.setItem('invitereel.owner', BE.user.id);
        const pt = localStorage.getItem('invitereel.pendingTpl'); if (pt) { localStorage.removeItem('invitereel.pendingTpl'); if (T.some(t => t.id === pt) && S.tpl !== pt) { S.tpl = pt; edits++; } }
        saveLocal(); if (edits && BE.invId) autoSave(500);
      } catch (err) { toast('Could not load your invitation: ' + err.message); }
    }
  }
  // reopening the site (no page in the address): a signed-in couple goes straight back to where they were
  if (!location.hash && hasAccount()) { const lv = localStorage.getItem('invitereel.lastView'); if (lv === 'create' || lv === 'dashboard') history.replaceState(lv === 'create' ? { step } : null, '', '#' + lv); }
  await enforceDelete(); await gcMedia(); Hist.init(); route();
})();
}
