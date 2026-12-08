// CoffeeWorld Pitch — Art Deco film
// Each shot draws the frame at time t using the deco engine + CoffeeWorld images.
import * as D from './engine/deco.js';
import * as T from './engine/type.js';
import * as B from './engine/bulbs.js';
import * as TL from './timeline.js';

const Tm = TL.T;
export const DUR = TL.DUR;

// ---------- images ----------
const imgs = {};
const loadImg = (k, src) => new Promise(r => { const i = new Image(); i.onload = () => { imgs[k] = i; r(); }; i.onerror = () => r(); i.src = src; });

export async function init() {
  await Promise.all([
    loadImg('beans',    '/@film/assets/coffee_beans.png'),
    loadImg('barista',  '/@film/assets/hero_banner.png'),
    loadImg('prod1',    '/@film/assets/products_1.png'),
    loadImg('prod2',    '/@film/assets/products_2.png'),
    loadImg('homepage', '/@film/assets/homepage_full.png'),
    loadImg('product5', '/@film/assets/product_5.png'),
    loadImg('product6', '/@film/assets/product_6.png'),
    loadImg('product8', '/@film/assets/product_8.png'),
    loadImg('product9', '/@film/assets/product_9.png'),
  ]);
}

// ---------- helpers ----------
const W = 1920, H = 1080;
const fill = (g, c) => { g.fillStyle = c; g.fillRect(0, 0, W, H); };

function drawImageInFrame(g, img, cx, cy, fw, fh, p) {
  if (!img) return;
  const e = D.eio(p);
  const sw = fw * e, sh = fh * e;
  if (sw < 1 || sh < 1) return;
  g.save();
  g.beginPath();
  g.roundRect(cx - sw / 2, cy - sh / 2, sw, sh, 12);
  g.clip();
  const ar = img.width / img.height, fr = sw / sh;
  let dw, dh;
  if (ar > fr) { dh = sh; dw = sh * ar; } else { dw = sw; dh = sw / ar; }
  g.drawImage(img, cx - dw / 2, cy - dh / 2, dw, dh);
  g.restore();
  D.gline(g, [
    [cx - sw / 2, cy - sh / 2], [cx + sw / 2, cy - sh / 2],
    [cx + sw / 2, cy + sh / 2], [cx - sw / 2, cy + sh / 2]
  ], { w: 3, closed: true, glow: 0.6, sheen: D.seg(p, 0.3, 1) });
}

// ---------- shots ----------

function titleShot(g, t) {
  fill(g, D.C.black);
  const p = D.seg(t, 0, Tm.titleHit);
  D.sunburst(g, W / 2, H / 2, { rays: 48, r0: 0, r1: 1400, mode: 'wedges', part: D.ss(p) });
  const sp = D.seg(t, 0.3, Tm.titleHit);
  D.archFrame(g, W / 2, H / 2 + 300, 800, 500, { rings: 2, gap: 8, part: D.ss(sp), burst: false });
  const tp = D.seg(t, 0.8, Tm.titleHit);
  if (tp > 0) {
    T.titleBar(g, 'COFFEEWORLD', W / 2, H / 2 - 80, { p: D.ss(tp), size: 110, sub: 'O melhor café do mundo' });
  }
  const sheen = D.seg(t, Tm.titleHit, Tm.archOpen);
  if (sheen > 0) {
    g.save(); g.globalAlpha = 0.7;
    const sx = D.lerp(-200, W + 200, sheen);
    D.beam(g, sx, H / 2, 300, 1080, D.C.goldHi, 0.3);
    g.restore();
  }
}

function doorTransition(g, t, t0, t1) {
  const p = D.eio(D.seg(t, t0, t1));
  for (const sd of [-1, 1]) {
    const w = (W / 2) * (1 - p);
    if (w < 1) continue;
    g.save();
    g.fillStyle = D.C.ink;
    if (sd < 0) g.fillRect(0, 0, w, H);
    else g.fillRect(W - w, 0, w, H);
    g.restore();
    const ex = sd < 0 ? w : W - w;
    D.gline(g, [[ex, 0], [ex, H]], { w: 3, glow: 0.8 });
  }
  if (p < 0.4) {
    D.glow(g, W / 2, H / 2, 600, '#ffd8a0', 0.4 * (1 - p / 0.4), 2);
  }
}

function beansShot(g, t) {
  fill(g, D.C.black);
  const local = D.seg(t, Tm.cafeEnter, Tm.barista);
  D.sunburst(g, W / 2, H / 2, { rays: 36, r1: 1200, mode: 'lines', rot: t * 0.02 });
  D.archFrame(g, W / 2, H - 100, 1200, 600, { rings: 3, gap: 6, part: 1, fill: D.C.ink });
  const imgP = D.ss(D.seg(t, Tm.cafeEnter + 0.3, Tm.beans + 1));
  drawImageInFrame(g, imgs.beans, W / 2, H / 2 - 20, 700, 500, imgP);
  const pushZ = 1 + local * 0.03;
  g.save();
  g.translate(W / 2, H / 2);
  g.scale(pushZ, pushZ);
  g.translate(-W / 2, -H / 2);
  g.restore();
}

function baristaShot(g, t) {
  fill(g, D.C.black);
  D.sunburst(g, W / 2, H / 2, { rays: 24, r1: 900, mode: 'wedges', rot: -t * 0.015 });
  D.archFrame(g, W / 2, H / 2 + 200, 1000, 500, { rings: 2, gap: 10, part: 1 });
  const p = D.ss(D.seg(t, Tm.barista, Tm.barista + 1.5));
  drawImageInFrame(g, imgs.barista, W / 2, H / 2, 900, 400, p);
  const sp = D.ss(D.seg(t, Tm.barista + 0.5, Tm.barista + 2));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
    const r = 480;
    D.sparkle(g, W / 2 + Math.cos(a) * r, H / 2 + Math.sin(a) * r, 15, D.C.gold2, sp);
  }
}

function productsShot(g, t) {
  fill(g, D.C.black);
  D.sunburst(g, W / 2, H / 2, { rays: 60, r1: 1400, mode: 'lines', rot: t * 0.01 });
  const frames = [
    { img: 'prod1', cx: W / 4, cy: H / 2, w: 380, h: 380, delay: 0 },
    { img: 'prod2', cx: W * 3 / 4, cy: H / 2, w: 380, h: 380, delay: 0.4 },
    { img: 'product5', cx: W / 2 - 300, cy: H / 2 + 50, w: 280, h: 280, delay: 0.8 },
    { img: 'product6', cx: W / 2 + 300, cy: H / 2 + 50, w: 280, h: 280, delay: 1.2 },
  ];
  for (const f of frames) {
    const p = D.ss(D.seg(t, Tm.products + f.delay, Tm.products + f.delay + 1));
    drawImageInFrame(g, imgs[f.img], f.cx, f.cy, f.w, f.h, p);
  }
  D.archFrame(g, W / 2, H - 50, 1600, 100, { rings: 1, gap: 4, part: 1, fill: D.C.ink });
}

function dialShot(g, t) {
  fill(g, D.C.black);
  const local = D.seg(t, Tm.dial, Tm.app);
  D.sunburst(g, W / 2, H / 2, { rays: 24, r1: 800, mode: 'wedges' });
  T.dial(g, W / 2, H / 2, 280, local, {
    labels: ['Proteicos', 'Favoritos', 'Clássicos', 'Especiais', 'Doces']
  });
  D.archFrame(g, W / 2, H / 2 + 400, 600, 150, { rings: 1, part: 1 });
}

function appShot(g, t) {
  fill(g, D.C.black);
  D.sunburst(g, W / 2, H / 2, { rays: 48, r1: 1000, mode: 'lines', rot: -t * 0.008 });
  const p = D.ss(D.seg(t, Tm.app, Tm.app + 2));
  if (imgs.homepage) {
    const fw = 500 * p, fh = 700 * p;
    g.save();
    g.beginPath();
    g.roundRect(W / 2 - fw / 2, H / 2 - fh / 2, fw, fh, 20);
    g.clip();
    const dh = fh, dw = dh * (imgs.homepage.width / imgs.homepage.height);
    g.drawImage(imgs.homepage, W / 2 - dw / 2, H / 2 - fh / 2, dw, dh);
    g.restore();
    D.gline(g, [
      [W / 2 - fw / 2, H / 2 - fh / 2], [W / 2 + fw / 2, H / 2 - fh / 2],
      [W / 2 + fw / 2, H / 2 + fh / 2], [W / 2 - fw / 2, H / 2 + fh / 2]
    ], { w: 4, closed: true, glow: 0.8, sheen: D.seg(t, Tm.app + 1, Tm.app + 3), double: true });
  }
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const r = 420;
    D.sparkle(g, W / 2 + Math.cos(a + t * 0.3) * r, H / 2 + Math.sin(a + t * 0.3) * r, 12, D.C.gold1, 1);
  }
}

let cwSign = null;
function signShot(g, t) {
  fill(g, D.C.black);
  if (!cwSign) cwSign = B.buildSign('COFFEEWORLD', { size: 160, spacing: 12 });
  const times = [];
  for (let i = 0; i < 11; i++) times.push(Tm.signStart + i * TL.B);
  const lit = B.litSequence(t, times, { flash: 1.6, chaseFrom: Tm.signDone - 1, chaseSpeed: 0.04 });
  D.sunburst(g, W / 2, H / 2, { rays: 36, r1: 1200, mode: 'wedges', rot: 0 });
  B.drawSign(g, cwSign, W / 2 - cwSign.w * 0.9 / 2, H / 2 - 60, 0.9, { lit });
  if (t > Tm.signDone - 0.5) {
    const chase = D.seg(t, Tm.signDone - 0.5, Tm.signDone);
    D.glow(g, W / 2, H / 2, 800, '#ffe6a3', 0.3 * chase, 2.5);
  }
}

function revealShot(g, t) {
  fill(g, D.C.black);
  const zoom = 1 + D.seg(t, Tm.reveal, Tm.doors0) * 0.15;
  g.save();
  g.translate(W / 2, H / 2);
  g.scale(1 / zoom, 1 / zoom);
  g.translate(-W / 2, -H / 2);
  D.sunburst(g, W / 2, H / 2, { rays: 72, r1: 2000 * zoom, mode: 'wedges' });
  D.archFrame(g, W / 2, H - 200, 1400, 800, { rings: 3, gap: 8, part: 1, fill: D.C.ink });
  if (cwSign) B.drawSign(g, cwSign, W / 2 - cwSign.w * 0.6 / 2, 180, 0.6, { lit: B.litAll(1) });
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const r = 600 * zoom;
    D.sparkle(g, W / 2 + Math.cos(a + t * 0.5) * r, H / 2 + Math.sin(a + t * 0.5) * r, 20, D.C.goldHi, 1);
  }
  g.restore();
}

function endCardShot(g, t) {
  fill(g, D.C.ink);
  const p = D.ss(D.seg(t, Tm.card, Tm.card + 1));
  D.archFrame(g, W / 2, H / 2 + 200, 700, 400, { rings: 2, gap: 8, part: p });
  T.titleBar(g, 'COFFEEWORLD', W / 2, H / 2 - 60, { p, size: 80, sub: 'O melhor café do mundo está aqui' });
  if (p > 0.5) {
    const tp = D.ss((p - 0.5) * 2);
    T.goldText(g, 'coffeeworld.com', W / 2, H / 2 + 180, { size: 32, font: 'Josefin Sans', sheen: D.seg(t, Tm.card + 1.5, Tm.card + 2.5) });
    T.goldText(g, '© 2026', W / 2, H / 2 + 230, { size: 24, font: 'Josefin Sans' });
  }
}

// ---------- subtitle overlay ----------
function drawSubtitle(g, t) {
  for (const s of TL.SUBS) {
    const p = D.seg(t, s.t, s.t + 0.4);
    const out = D.seg(t, s.t + s.dur - 0.4, s.t + s.dur);
    if (t >= s.t && t <= s.t + s.dur) {
      T.subtitleCard(g, s.text, { p: D.ss(p), out: D.ss(out) });
    }
  }
}

// ---------- shot list ----------
const SHOTS = [
  [0, Tm.cafeEnter, titleShot],
  [Tm.cafeEnter, Tm.barista, beansShot],
  [Tm.barista, Tm.products, baristaShot],
  [Tm.products, Tm.dial, productsShot],
  [Tm.dial, Tm.app, dialShot],
  [Tm.app, Tm.signStart, appShot],
  [Tm.signStart, Tm.reveal, signShot],
  [Tm.reveal, Tm.doors0, revealShot],
  [Tm.doors0, DUR + 1, endCardShot],
];

const DOORS = [
  [Tm.archOpen, Tm.cafeEnter],
  [Tm.barista - 0.5, Tm.barista],
  [Tm.products - 0.5, Tm.products],
  [Tm.signStart - 0.5, Tm.signStart],
];

export function renderFilm(g, t) {
  const shot = SHOTS.find(s => t < s[1]) || SHOTS[SHOTS.length - 1];
  shot[2](g, t);
  for (const [t0, t1] of DOORS) {
    if (t >= t0 && t < t1 + 0.3) doorTransition(g, t, t0, t1);
  }
  drawSubtitle(g, t);
}

export function events() {
  const ev = [];
  for (const s of TL.SUBS) {
    ev.push({ t: s.t, type: 'sub', text: s.text, dur: s.dur });
  }
  ev.push({ t: 0, type: 'fx', name: 'clarinet_gliss' });
  ev.push({ t: Tm.titleHit, type: 'fx', name: 'orchestra_hit' });
  for (const [t0] of DOORS) ev.push({ t: t0, type: 'fx', name: 'door_open' });
  for (let i = 0; i < 11; i++) ev.push({ t: Tm.signStart + i * TL.B, type: 'fx', name: 'bulb_on' });
  return ev;
}
