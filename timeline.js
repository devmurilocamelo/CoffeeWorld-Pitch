// CoffeeWorld Pitch — timeline (single source of truth)
// 38s Art Deco pitch at 120 BPM foxtrot
export const BPM = 120, B = 60 / BPM, BAR = 4 * B;

export const bt = k => k * B;

// Section boundaries (seconds)
export const T = {
  gold:      0,
  titleHit:  bt(4),
  archOpen:  bt(5),
  cafeEnter: bt(6),
  beans:     bt(12),
  barista:   bt(20),
  products:  bt(28),
  dial:      bt(38),
  app:       bt(44),
  signStart: bt(52),
  signDone:  bt(64),
  reveal:    bt(68),
  doors0:    bt(72),
  doors1:    bt(73),
  card:      bt(73),
};

export const DUR = +(T.card + 3).toFixed(3);

export const SEC = [
  { id: 'T', t0: 0, t1: T.cafeEnter, name: 'title' },
  { id: 'B', t0: T.cafeEnter, t1: T.barista, name: 'beans & café' },
  { id: 'R', t0: T.barista, t1: T.products, name: 'barista' },
  { id: 'P', t0: T.products, t1: T.app, name: 'products' },
  { id: 'A', t0: T.app, t1: T.signStart, name: 'app' },
  { id: 'S', t0: T.signStart, t1: T.reveal, name: 'sign' },
  { id: 'V', t0: T.reveal, t1: T.doors0, name: 'reveal' },
  { id: 'E', t0: T.doors0, t1: DUR, name: 'end' },
];

// Subtitle lines
export const SUBS = [
  { t: T.cafeEnter,  dur: 3,   text: 'Bem-vindo ao CoffeeWorld' },
  { t: T.beans,      dur: 3,   text: 'Dos melhores grãos do mundo' },
  { t: T.barista,    dur: 3.5, text: 'Preparados com maestria artesanal' },
  { t: T.products,   dur: 3,   text: 'Sabores que surpreendem' },
  { t: T.dial,       dur: 2.5, text: 'Para todos os gostos' },
  { t: T.app,        dur: 3,   text: 'Peça de onde estiver' },
  { t: T.signStart + 2, dur: 4, text: 'COFFEEWORLD' },
  { t: T.reveal,     dur: 3.5, text: 'Feito aqui. Apreciado pelo mundo inteiro.' },
];
