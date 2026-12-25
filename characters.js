// Sing's cartoon characters, drawn live on a canvas. Drawings come from cartoon-studio (engine.js and each cast.js).
(() => {
'use strict';
const TAU = Math.PI * 2, lerp = (a, b, t) => a + (b - a) * t, INK = '#141414';
function shape(c, d, fill, lw = 4) { const p = new Path2D(d); c.fillStyle = fill; c.fill(p); if (lw) { c.lineWidth = lw; c.strokeStyle = INK; c.stroke(p) } }
function oval(c, x, y, rx, ry, fill, lw = 4, rot = 0) { c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, TAU); if (fill) { c.fillStyle = fill; c.fill() } if (lw) { c.lineWidth = lw; c.strokeStyle = INK; c.stroke() } }
function rect(c, x, y, w, h, fill, lw = 0) { c.fillStyle = fill; c.fillRect(x, y, w, h); if (lw) { c.lineWidth = lw; c.strokeStyle = INK; c.strokeRect(x, y, w, h) } }
function line(c, pts, w, col = INK) { c.lineCap = c.lineJoin = 'round'; c.lineWidth = w; c.strokeStyle = col; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.stroke() }
function limb(c, a, m, b, w, col) { for (const [lw, s] of [[w + 7, INK], [w, col]]) { c.lineCap = 'round'; c.lineWidth = lw; c.strokeStyle = s; c.beginPath(); c.moveTo(...a); c.quadraticCurveTo(...m, ...b); c.stroke() } }
function eye(c, x, y, r, lid, look, skin) {
  c.save(); c.beginPath(); c.ellipse(x, y, r, r * 1.1, 0, 0, TAU); c.fillStyle = '#fff'; c.fill(); c.clip();
  oval(c, x + look[0] * r * .4, y + look[1] * r * .4, r * .56, r * .6, INK, 0);
  oval(c, x + look[0] * r * .4 + r * .2, y + look[1] * r * .4 - r * .22, r * .17, r * .17, '#fff', 0);
  const cover = [0, .5, 1][lid] * r * 2.2;
  if (lid) { rect(c, x - r, y - r * 1.1, r * 2, cover, skin); line(c, [[x - r, y - r * 1.1 + cover - 2], [x + r, y - r * 1.1 + cover - 2]], 4) }
  c.restore(); oval(c, x, y, r, r * 1.1, null, 4);
}
const BROW = { calm: [0, 0], angry: [12, -10], worried: [-14, 6], up: [-14, -12] };
function brows(c, x, y, w, kind, col) { const [i, o] = BROW[kind]; for (const s of [-1, 1]) line(c, [[s * (x - w), y + i], [s * (x + w), y + o]], 9, col) }
function mouth(c, x, y, m, mood, k = 1) {
  if (m === 0) { c.beginPath(); c.moveTo(x - 17 * k, y); c.quadraticCurveTo(x, y + mood * 11 * k, x + 17 * k, y); c.lineWidth = 5; c.strokeStyle = INK; c.lineCap = 'round'; c.stroke(); return }
  const h = (m === 1 ? 7 : 17) * k; oval(c, x, y, 18 * k, h, '#7a1f2b', 4);
  if (m > 1) oval(c, x, y + h * .45, 10 * k, h * .4, '#e8707a', 0);
}
function krama(c, d, x0, x1, y0, y1) { const p = new Path2D(d); c.save(); c.fillStyle = '#fff'; c.fill(p); c.clip(p); for (let x = x0; x < x1; x += 14) rect(c, x, y0, 7, y1 - y0, 'rgba(208,32,48,.75)'); for (let y = y0; y < y1; y += 14) rect(c, x0, y, x1 - x0, 7, 'rgba(208,32,48,.75)'); c.restore(); c.lineWidth = 4; c.strokeStyle = INK; c.stroke(p) }
function arms(c, sx, sy, pose, w, col, sleeve, hand) {
  [[-1, pose[0], pose[1]], [1, pose[2], pose[3]]].forEach(([s, m, b]) => {
    const a = [s * sx, sy]; limb(c, a, m, b, w, col);
    if (sleeve) limb(c, a, a, [lerp(a[0], m[0], .55), lerp(a[1], m[1], .55)], w + 8, sleeve);
    oval(c, ...b, w * .72, w * .72, hand || col, 4);
  });
}

/* ---------- characters: feet at 0,0 ---------- */
function buffalo(c, o) {
  const skin = '#66738c', dark = '#46506a', fl = o.flap || 0;
  for (const s of [-1, 1]) { limb(c, [s * 38, -50], [s * 38, -30], [s * 38, -18], 38, skin); shape(c, `M${s * 38 - 25},-22 h50 l5,22 h-60Z`, '#2c2c34') }
  oval(c, 0, -112, 86, 80, skin); oval(c, 0, -98, 54, 56, '#8c98ae', 0);
  arms(c, 70, -150, o.arms || [[-108, -120], [-92, -72], [108, -120], [92, -72]], 30, skin, null, '#2c2c34');
  krama(c, 'M-72,-196 C-40,-160 40,-160 72,-196 L66,-160 C30,-134 -30,-134 -66,-160Z', -80, 80, -200, -130);
  c.save(); c.translate(0, -272); c.rotate(o.tilt || 0);
  for (const s of [-1, 1]) { c.save(); c.scale(s, 1); shape(c, 'M50,-62 C120,-84 176,-52 186,-146 C226,-50 160,4 72,-22Z', '#eadfc2'); oval(c, 112, 6, 34, 17, skin, 4, .3); c.restore() }
  shape(c, 'M-86,-50 C-60,-98 60,-98 86,-50 C100,0 84,60 70,80 C50,112 -50,112 -70,80 C-84,60 -100,0 -86,-50Z', skin);
  shape(c, 'M-34,-76 C-30,-122 -8,-108 -4,-92 C4,-124 32,-112 32,-76 C14,-56 -14,-56 -34,-76Z', dark);
  oval(c, 0, 62, 74, 42, '#d9b8b3'); for (const s of [-1, 1]) oval(c, s * 28, 48, 9, 12, INK, 0, s * .4);
  for (const s of [-1, 1]) eye(c, s * 38, -14, 26, Math.max(o.lid, o.wide ? 0 : 1), o.look || [0, .3], skin);
  brows(c, 38, -52, 20, o.brow || 'calm', INK); mouth(c, 0, 82, o.mouth, o.mood ?? .6, 1.1);
  c.restore();
}
function catfish(c, o) {
  const skin = '#75687f', dark = '#574c63', pale = '#e9dccb', up = (o.bucket ? 26 : 0) - (o.dive || 0), w = o.sway || 0, fin = o.fin ?? 0;
  if (o.bucket) { oval(c, 0, -92, 92, 20, o.bucket === 2 ? '#1f5f9c' : '#6d7678'); oval(c, 0, -88, 84, 14, '#9fc7c4', 0) }
  c.save(); if (o.bucket) { c.beginPath(); c.rect(-400, -600, 800, 512); c.clip() } c.translate(0, -up);
  if (!o.bucket) shape(c, 'M-12,-30 C-60,-34 -74,2 -62,18 C-40,10 -20,8 0,-4 C20,8 40,10 62,18 C74,2 60,-34 12,-30Z', dark);
  shape(c, 'M-20,-196 C-14,-250 30,-256 46,-226 C40,-212 30,-200 24,-192Z', dark);
  for (const s of [-1, 1]) { c.save(); c.translate(s * 66, -96); c.scale(s, 1); c.rotate(-fin); shape(c, 'M0,-16 C34,-22 62,-4 66,22 C44,18 18,24 0,12Z', dark); c.restore() }
  shape(c, 'M-78,-150 C-86,-84 -54,-32 -16,-16 L16,-16 C54,-32 86,-84 78,-150Z', skin); shape(c, 'M-46,-122 C-48,-78 -28,-42 0,-32 C28,-42 48,-78 46,-122Z', pale, 0);
  c.translate(0, -152); c.rotate(o.tilt || 0);
  for (const s of [-1, 1]) for (const [x, y, u, v, p, q] of [[84, 0, 150, -66, 212, -22], [82, 14, 150, 24, 186, 76], [34, 34, 60, 70, 92, 96]]) { c.lineCap = 'round'; c.lineWidth = 6; c.strokeStyle = '#c9b6cf'; c.beginPath(); c.moveTo(s * x, y); c.quadraticCurveTo(s * u, v + w * 5, s * (p + w * 3), q - w * 9); c.stroke() }
  shape(c, 'M-134,8 C-126,-34 -62,-58 0,-58 C62,-58 126,-34 134,8 C124,42 60,52 0,52 C-60,52 -124,42 -134,8Z', skin); shape(c, 'M-116,24 C-64,38 64,38 116,24 C92,45 46,49 0,49 C-46,49 -92,45 -116,24Z', pale, 0);
  for (const s of [-1, 1]) { oval(c, s * 60, -30, 27, 26, skin, 0); eye(c, s * 60, -30, 23, o.lid, o.look || [0, 0], skin); oval(c, s * 11, -14, 3, 3, INK, 0) }
  brows(c, 60, -68, 18, o.brow || 'calm', o.old ? '#f4f0f6' : INK); mouth(c, 0, 18, o.mouth, o.mood ?? .5, 1.9);
  c.restore();
  if (o.bucket === 2) { shape(c, 'M-94,-92 C-60,-72 60,-72 94,-92 L76,-4 C40,8 -40,8 -76,-4Z', '#3f93dc'); shape(c, 'M-80,-78 L-60,-74 L-48,2 L-64,-2Z', '#8cc4f2', 0); c.beginPath(); c.moveTo(-90, -74); c.quadraticCurveTo(0, -52, 90, -74); c.lineWidth = 5; c.strokeStyle = '#2a6fb0'; c.stroke() }
}
function gecko(c, o) {
  const skin = '#86aebf', dark = '#6a94a8', spot = '#ec7a34', belly = '#dcebe9';
  shape(c, 'M-30,-22 C-90,-8 -132,-30 -118,-66 C-112,-84 -88,-78 -92,-62 C-98,-40 -66,-38 -28,-54Z', dark); for (const [x, y] of [[-108, -58], [-98, -34], [-68, -28]]) oval(c, x, y, 6, 5, spot, 0);
  for (const s of [-1, 1]) { oval(c, s * 34, -18, 27, 20, skin); for (const a of [-14, 0, 14]) oval(c, s * 44 + a, -5, 9, 7, dark, 3) }
  shape(c, 'M-42,-12 C-54,-70 -36,-112 0,-112 C36,-112 54,-70 42,-12 C20,2 -20,2 -42,-12Z', skin); oval(c, 0, -46, 27, 40, belly, 0); for (const [x, y] of [[-40, -56], [40, -60], [-36, -84], [37, -86], [-38, -30], [39, -32]]) oval(c, x, y, 6, 7, spot, 0);
  arms(c, 36, -84, [[-62, -58], [-44, -34], [62, -58], [44, -34]], 14, skin, null, dark);
  c.save(); c.translate(0, -140); c.rotate(o.tilt || 0);
  shape(c, 'M-104,8 C-110,-26 -72,-52 0,-52 C72,-52 110,-26 104,8 C98,46 50,60 0,60 C-50,60 -98,46 -104,8Z', skin); shape(c, 'M-92,26 C-60,46 60,46 92,26 C74,52 40,59 0,59 C-40,59 -74,52 -92,26Z', belly, 0);
  for (const [x, y, r] of [[0, -34, 9], [-20, -16, 6], [22, -14, 7], [-90, 6, 6], [90, 4, 6], [0, 0, 5]]) oval(c, x, y, r, r * .8, spot, 0);
  for (const s of [-1, 1]) {
    const x = s * 54, y = -30, [a, b] = o.look || [0, 0]; oval(c, x, y, 33, 33, skin); c.save(); c.beginPath(); c.arc(x, y, 25, 0, TAU); c.clip(); rect(c, x - 26, y - 26, 52, 52, '#f6c838'); oval(c, x + a * 9, y + b * 9, 6, 19, INK, 0); oval(c, x + a * 9 + 6, y - 9, 4, 4, '#fff', 0);
    const lid = [0, .5, 1][Math.max(o.lid, o.flat ? 1 : 0)] * 52; if (lid) { rect(c, x - 26, y - 26, 52, lid, dark); line(c, [[x - 26, y - 27 + lid], [x + 26, y - 27 + lid]], 4) } c.restore(); oval(c, x, y, 25, 25, null, 4); oval(c, s * 9, 12, 2.6, 2, INK, 0);
  }
  mouth(c, 0, 33, o.mouth, o.mood ?? -.2, 1.5); c.restore();
}
function frog(c, o) {
  const skin = '#6fb544', pale = '#d8ecae';
  for (const s of [-1, 1]) { oval(c, s * 58, -28, 34, 26, skin, 4, s * .5); oval(c, s * 66, -7, 32, 9, skin) }
  oval(c, 0, -46, 58, 46, skin); oval(c, 0, -36, 38, 32, pale, 0); for (const s of [-1, 1]) { limb(c, [s * 34, -52], [s * 42, -28], [s * 26, -10], 13, skin); oval(c, s * 24, -7, 18, 8, skin) }
  c.save(); c.translate(0, -108); c.rotate(o.tilt || 0);
  for (const s of [-1, 1]) oval(c, s * 40, -42, 33, 33, skin);
  oval(c, 0, 0, 84, 50, skin); oval(c, 0, 24, 58, 22, pale, 0);
  for (const s of [-1, 1]) { oval(c, s * 40, -34, 30, 24, skin, 0); eye(c, s * 40, -44, 24, o.lid, o.look || [0, 0], skin); oval(c, s * 8, -12, 3, 3, INK, 0); oval(c, s * 64, 8, 10, 6, '#f29a86', 0) }
  brows(c, 40, -82, 16, o.brow || 'calm', INK); mouth(c, 0, 16, o.mouth, o.mood ?? .5, 1.7);
  c.restore();
}
function boy(c, o) {
  const skin = '#d99a63', shirt = '#f5b935', pants = '#3f6f8f', A = o.arms, hair = '#231a18', cap = '#2fa9a0';
  if (!o.sit) for (const s of [-1, 1]) { limb(c, [s * 24, -56], [s * 25, -34], [s * 25, -16], 21, skin); oval(c, s * 29, -7, 24, 10, '#5b3b2a') }
  shape(c, 'M-45,-100 L45,-100 L53,-38 L6,-38 L0,-56 L-6,-38 L-53,-38Z', pants); shape(c, 'M-36,-170 L36,-170 L50,-90 L-50,-90Z', shirt); shape(c, 'M-44,-126 L44,-126 L46,-112 L-46,-112Z', '#fff6dc', 0);
  arms(c, 38, -152, A, 18, skin, shirt);
  c.save(); c.translate(0, -252); c.rotate(o.tilt || 0);
  for (const s of [-1, 1]) oval(c, s * 100, 14, 16, 21, skin);
  shape(c, 'M80,-84 C130,-104 168,-82 160,-58 C138,-62 112,-58 96,-46Z', '#1f7f78');
  shape(c, 'M-98,-24 C-102,-98 102,-98 98,-24 C106,44 68,88 0,88 C-68,88 -106,44 -98,-24Z', skin);
  shape(c, 'M-103,8 C-110,-24 -104,-46 -92,-52 L-78,-40 L-88,-8Z', hair); shape(c, 'M103,8 C110,-24 104,-46 92,-52 L78,-40 L88,-8Z', hair);
  shape(c, 'M-16,-112 C-26,-142 -4,-140 0,-126 C10,-148 32,-134 18,-110Z', hair);
  shape(c, 'M-104,-34 C-110,-126 110,-126 104,-34 C64,-54 -64,-54 -104,-34Z', cap); shape(c, 'M-32,-48 C-32,-84 32,-84 32,-48Z', hair); line(c, [[-33, -51], [33, -51]], 8); line(c, [[-31, -51], [31, -51]], 4, '#fff');
  for (const s of [-1, 1]) { eye(c, s * 41, 12, 29, o.lid, o.look || [0, 0], skin); }
  brows(c, 41, -28, 19, o.brow || 'calm', hair); line(c, [[-2, 38], [5, 46], [-3, 48]], 3); mouth(c, 0, 66, o.mouth, o.mood ?? .4);
  c.restore();
}
const worm = (c, k = 1, col = '#274a9c') => {                 // the "dragon", drawn with a ballpoint pen
  c.save(); c.scale(k, k); c.lineCap = c.lineJoin = 'round'; c.strokeStyle = col; c.lineWidth = 5; c.beginPath(); c.moveTo(-62, 10); c.bezierCurveTo(-48, -26, -28, -22, -20, 2); c.bezierCurveTo(-10, 28, 10, 26, 18, 0); c.bezierCurveTo(24, -20, 40, -26, 54, -12); c.stroke();
  c.beginPath(); c.moveTo(-62, 10); c.bezierCurveTo(-46, -8, -36, -6, -30, 10); c.bezierCurveTo(-14, 42, 20, 38, 30, 8); c.bezierCurveTo(34, -4, 44, -2, 54, 4); c.stroke();
  oval(c, 62, -5, 15, 14, null, 0); c.beginPath(); c.ellipse(62, -5, 15, 14, 0, 0, TAU); c.stroke(); oval(c, 58, -9, 2.6, 2.6, col, 0); oval(c, 68, -9, 2.6, 2.6, col, 0); c.lineWidth = 3; c.beginPath(); c.arc(63, -4, 6, .3, 2.6); c.stroke();
  for (const [x, y] of [[-42, -6], [-14, 18], [12, 20], [34, -8]]) line(c, [[x - 3, y - 5], [x + 2, y + 6]], 2.4, col); c.restore();
};
const LOCKS = [[58, -52, 22, [104, -92], [82, -2]], [-58, -52, 24, [-66, -138], [-82, -6]], [42, -66, 27, [134, -140], [66, -16]], [-38, -68, 28, [-18, -182], [-52, -20]], [22, -76, 30, [112, -188], [34, -14]], [-10, -78, 32, [52, -216], [-8, -20]]];
const hair = (c, up) => {
  shape(c, 'M-74,-26 C-84,-78 -50,-98 0,-98 C50,-98 84,-78 74,-26 L60,-46 L-60,-46Z', '#4a2c1a');
  for (let [x, y, w, a, b] of LOCKS) { w *= lerp(1.35, 1, up); y -= lerp(14, 0, up); const tx = lerp(b[0], a[0], up), ty = lerp(b[1], a[1], up), mx = (x + tx) / 2, my = (y + ty) / 2 - lerp(16, 8, up), dx = w * .75; shape(c, `M${x - w},${y} Q${mx - dx - 10},${my - 16} ${tx},${ty} Q${mx + dx + 6},${my + 14} ${x + w},${y + 4} Q${x},${y + 14} ${x - w},${y}Z`, '#ff9d1e'); line(c, [[lerp(x, mx, .35), lerp(y, my, .35) - 2], [lerp(mx, tx, .45) - 4, lerp(my, ty, .45)]], 4.5, '#ffcf62') }
  if (up > .3) shape(c, 'M-76,-24 C-80,-50 -64,-62 -50,-64 L-34,-48 L-18,-66 L0,-50 L18,-66 L34,-48 L50,-64 C64,-62 80,-50 76,-24 L62,-44 L-62,-44Z', '#4a2c1a', 3);
};
function rider(c, o) {
  const skin = '#d9995f', A = o.arms, on = t => [0, 1].map(i => (1 - t) ** 2 * [38, -176][i] + 2 * t * (1 - t) * A[2][i] + t * t * A[3][i]), turn = t => { const [p, q] = [on(t - .06), on(t + .06)]; return Math.atan2(q[1] - p[1], q[0] - p[0]) };   // a point on his arm, and its direction
  if (!o.sit) for (const s of [-1, 1]) { limb(c, [s * 18, -94], [s * 22, -50], [s * 22, -18], 23, '#33456f'); shape(c, `M${s * 21 - 9},-58 l18,3 l-2,9 l-17,-2Z`, skin, 2.5); oval(c, s * 26, -7, 23, 10, '#d6402f') }
  shape(c, 'M-34,-190 L34,-190 L36,-88 L-36,-88Z', '#fff'); rect(c, -36, -98, 72, 11, '#3a2a22', 3); rect(c, -8, -100, 16, 15, '#f3c53c', 3);
  for (const s of [-1, 1]) { shape(c, `M${s * 12},-194 L${s * 42},-190 L${s * 46},-94 L${s * 22},-94Z`, '#2a2b36'); for (const y of [-166, -140, -114]) oval(c, s * 36, y, 3, 3, '#cfd4de', 0) }
  c.beginPath(); c.moveTo(-18, -190); c.quadraticCurveTo(0, -132, 18, -190); c.lineWidth = 11; c.strokeStyle = INK; c.stroke(); c.lineWidth = 6; c.strokeStyle = '#ffcf33'; c.stroke();
  arms(c, 38, -176, A, 17, skin); { const [x, y] = on(.84), a = turn(.84) + Math.PI / 2; line(c, [[x - Math.cos(a) * 8, y - Math.sin(a) * 8], [x + Math.cos(a) * 8, y + Math.sin(a) * 8]], 10, '#2a2b36') }
  if (o.tattoo !== 0) { c.save(); c.translate(...on(.3)); c.rotate(turn(.3)); if (o.tattoo === 'wet') oval(c, 0, 0, 13, 5, 'rgba(39,74,156,.45)', 0); else worm(c, .26); c.restore() }
  c.save(); c.translate(0, -272); c.rotate(o.tilt || 0);
  for (const s of [-1, 1]) oval(c, s * 68, 0, 13, 18, skin); oval(c, 70, 18, 6, 6, '#ffcf33', 3);
  shape(c, 'M-66,-40 C-66,-86 66,-86 66,-40 C70,20 38,78 0,96 C-38,78 -70,20 -66,-40Z', skin);
  for (const s of [-1, 1]) eye(c, s * 28, -2, 24, o.lid, o.look || [0, 0], skin);
  line(c, [[-2, 30], [6, 38], [-3, 40]], 3); for (const x of [-16, -9, 9, 16]) line(c, [[x, 47], [x * 1.35, 53]], 2.4); mouth(c, 0, 66, o.mouth, o.mood ?? .4, .82);
  hair(c, o.hair ?? 1);
  brows(c, 28, -38, 15, o.brow || 'calm', INK);
  c.restore();
}
/* ---------- the six characters: options, and the box they fill [left, top, right, bottom] including outline, breathing, hop and whisker sway ---------- */
const CAST = {
  buffalo: { draw: buffalo, box: [-212, -451, 212, 12], look: ([x, y]) => [x, .3 + y * .6] },   // his lids are always half down, so his pupils stay low enough to see
  catfish: { draw: catfish, box: [-227, -296, 227, 14], o: { bucket: 2 } },
  gecko: { draw: gecko, box: [-131, -228, 115, 11], look: ([x, y]) => [x, y * .6] },             // tall pupils
  frog: { draw: frog, box: [-108, -218, 108, 11] },
  boy: { draw: boy, box: [-126, -416, 171, 12], o: { arms: [[-70, -122], [-56, -86], [70, -122], [56, -86]] } },
  rider: { draw: rider, box: [-94, -516, 144, 12], o: { arms: [[-92, -140], [-40, -112], [92, -140], [40, -112]] } },
};
const FRAME = 1000 / 24, OUTLINE = 6, HOP = 14, all = new Map();   // canvas -> its character
const still = matchMedia('(prefers-reduced-motion: reduce)');
const mk = () => document.createElement('canvas').getContext('2d');
let pointer, raf = 0, last = 0;

function resize(a) {
  const { cv } = a, r = Math.min(devicePixelRatio || 1, 2), w = Math.round(cv.clientWidth * r), h = Math.round(cv.clientHeight * r);
  if (!w || !h) return;                                     // hidden: the ResizeObserver calls again when it shows
  for (const c of [cv, a.L.canvas, a.S.canvas]) if (c.width !== w || c.height !== h) { c.width = w; c.height = h }
  draw(a, performance.now());
}
function draw(a, now) {
  const { cv, g, L, S, who } = a, w = cv.width, h = cv.height, [x0, y0, x1, y1] = who.box, k = Math.min((w - 2) / (x1 - x0), (h - 2) / (y1 - y0));
  if (k <= 0 || !a.L.canvas.width) return;
  const o = { lid: 0, mouth: a.open ? 2 : 0, sway: 0, ...who.o }; let hop = 0, breath = 0;
  if (!still.matches) {
    const b = Math.floor((now - a.blink) / FRAME), t = now - a.said;
    if (b >= 9) a.blink = now + 1800 + Math.random() * 4200; else if (b >= 0) o.lid = [1, 1, 2, 2, 2, 2, 2, 1, 1][b];
    if (now < a.until) o.mouth = [0, 1, 2, 1][Math.floor(t / (FRAME * 2)) % 4];
    if (t < 320) hop = Math.sin(t / 320 * Math.PI) * HOP;
    breath = Math.sin(now / 620 + a.phase); o.sway = Math.sin(now / 460 + a.phase); o.fin = o.sway * .12;
    if (pointer) {
      const r = cv.getBoundingClientRect(), dx = pointer[0] - r.left - r.width / 2, dy = pointer[1] - r.top - r.height * .4, d = Math.max(Math.hypot(dx, dy), 160);
      a.look = [lerp(a.look[0], dx / d, .35), lerp(a.look[1], dy / d, .35)];
    }
  } else a.look = [0, 0];
  o.look = who.look ? who.look(a.look) : a.look;
  L.setTransform(1, 0, 0, 1, 0, 0); L.clearRect(0, 0, w, h);
  L.setTransform(k * (1 - breath * .005), 0, 0, k * (1 + breath * .01), w / 2 - (x0 + x1) / 2 * k, h - 1 - (y1 + hop) * k); who.draw(L, o);
  // thick outline: stamp a black copy around the drawing, then the drawing on top
  S.globalCompositeOperation = 'copy'; S.drawImage(L.canvas, 0, 0); S.globalCompositeOperation = 'source-in'; S.fillStyle = INK; S.fillRect(0, 0, w, h);
  g.clearRect(0, 0, w, h);
  for (let i = 0; i < 20; i++) g.drawImage(S.canvas, Math.cos(i / 20 * TAU) * OUTLINE * k, Math.sin(i / 20 * TAU) * OUTLINE * k);
  g.drawImage(L.canvas, 0, 0);
}
function tick(now) {
  raf = 0; const live = [...all.values()].filter(a => a.on);
  if (still.matches || document.hidden || !live.length) return;
  raf = requestAnimationFrame(tick);
  if (now - last < FRAME) return;
  last = Math.max(last + FRAME, now - FRAME); live.forEach(a => draw(a, now));
}
const wake = () => { raf ||= requestAnimationFrame(tick) };

const sizes = new ResizeObserver(es => es.forEach(e => resize(all.get(e.target))));
const views = new IntersectionObserver(es => { es.forEach(e => all.get(e.target).on = e.isIntersecting); wake() });
const point = e => { pointer = [e.clientX, e.clientY] };
addEventListener('pointermove', point, { passive: true }); addEventListener('pointerdown', point, { passive: true });
addEventListener('resize', () => all.forEach(resize));      // page zoom changes the pixel ratio but not the CSS size
document.addEventListener('visibilitychange', wake);
still.addEventListener('change', () => { all.forEach(a => draw(a, performance.now())); wake() });

// The canvas needs its size from CSS.
window.Characters = { mount(cv, name) {
  const who = CAST[name]; if (!cv || !who) return { talk() {} };
  const a = { cv, who, g: cv.getContext('2d'), L: mk(), S: mk(), on: true, look: [0, 0], phase: Math.random() * TAU, blink: performance.now() + 600 + Math.random() * 4000, said: -1e9, until: 0, open: false, timer: 0 };
  all.set(cv, a); resize(a); sizes.observe(cv); views.observe(cv); wake();
  return { talk(ms) {
    a.said = performance.now(); a.until = a.said + ms;
    if (!still.matches) return wake();
    clearTimeout(a.timer); a.open = true; draw(a, a.said); a.timer = setTimeout(() => { a.open = false; draw(a, performance.now()) }, ms);
  } };
} };
})();
