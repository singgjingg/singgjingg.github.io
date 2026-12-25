// Projects live in projects.js. This file draws them and runs the drawing pad.
const $ = s => document.querySelector(s);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n };
const TYPES = [['all', 'All'], ['web', 'Web and cloud'], ['game', 'Games'], ['lab', 'Robots and AI'], ['3d', '3D maps'], ['animation', 'Cartoons']];
// Shown first under All. The rest follow, grouped by type.
const FEATURED = ['library-management', 'mnist-digits', 'sing-portfolio'];
const small = src => src.replace(/\.webp$/, '-s.webp');

const title = (tag, p) => { const h = el(tag, {}, p.title); if (p.km) h.append(el('span', { className: 'km', lang: 'km', textContent: p.km })); return h };

const typeOrder = p => TYPES.findIndex(t => t[0] === p.type);
// Things that move once, when they first come into view.
const seen = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach((e, i) => { e.target.style.setProperty('--n', i); e.target.classList.add('seen'); seen.unobserve(e.target) }), { threshold: .15 });
for (const n of document.querySelectorAll('main h2, .scene, .path, .path li, .sign')) seen.observe(n);

function show(type) {
  const rank = p => FEATURED.includes(p.id) ? FEATURED.indexOf(p.id) - FEATURED.length : typeOrder(p);
  const found = PROJECTS.filter(p => type === 'all' || p.type === type);
  if (type === 'all') found.sort((a, b) => rank(a) - rank(b));
  $('#grid').replaceChildren(...found.map(p => el('li', { className: p.video ? 'film' : '' }, el('a', { href: '#' + p.id },
    el('img', { loading: 'lazy', alt: '', width: 800, height: 450, src: small(p.images[0]) }),
    title('h3', p), el('p', { textContent: p.summary })))));
  for (const li of $('#grid').children) seen.observe(li);
  $('#count').textContent = `${found.length} projects shown`;
  for (const b of $('#filters').children) b.setAttribute('aria-pressed', b.dataset.type === type);
}
$('#filters').append(...TYPES.map(([type, label]) => {
  const n = PROJECTS.filter(p => type === 'all' || p.type === type).length;
  const b = el('button', { type: 'button', textContent: `${label} ${n}`, onclick: () => show(type) });
  b.dataset.type = type; return b;
}));
show('all');

// A project opens from its #address, so every project can be linked to and the Back button closes it.
const box = $('#project');
// A removed video keeps downloading unless its address is cleared.
const stopVideo = () => { const v = $('#p-body video'); if (v) { v.removeAttribute('src'); v.load() } };
function openFromHash() {
  const p = PROJECTS.find(p => '#' + p.id === location.hash);
  if (!p) { if (box.open) box.close(); return }
  const stage = el('div', { className: 'stage' }), thumbs = el('div', { className: 'thumbs' });
  const media = [...(p.video ? [{ video: p.video, img: p.images[0] }] : []), ...p.images.map(img => ({ img }))];
  const pick = i => {
    const m = media[i];
    stopVideo();
    stage.replaceChildren(m.video
      ? el('video', { src: m.video, poster: m.img, controls: true, muted: true, playsInline: true, autoplay: !matchMedia('(prefers-reduced-motion: reduce)').matches })
      : el('img', { src: m.img, alt: `Picture ${i + 1} of ${media.length} from ${p.title}` }));
    [...thumbs.children].forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  };
  thumbs.append(...media.map((m, i) => {
    const b = el('button', { type: 'button', onclick: () => pick(i) }, el('img', { src: small(m.img), alt: '' }));
    b.setAttribute('aria-label', m.video ? 'Watch the video' : `Show picture ${i + 1}`); return b;
  }));
  if (media.length) pick(0);
  const h = title('h2', p); h.id = 'p-title';
  const text = el('div', { className: 'text' }, h, el('p', { className: 'sum', textContent: p.summary }), el('p', { textContent: p.details }),
    el('p', {}, el('strong', { textContent: 'Made with: ' }), p.tech.join(', ')),
    el('p', {}, el('strong', { textContent: 'Status: ' }), p.status + (p.year ? `, ${p.year}` : '')));
  if (p.url) text.append(el('a', { className: 'go', href: p.url, target: '_blank', rel: 'noopener', textContent: p.urlText }));
  stopVideo();
  $('#p-body').replaceChildren(...(media.length ? [stage] : []), ...(p.video ? [el('p', { className: 'note', textContent: 'This video has no sound.' })] : []), ...(media.length > 1 ? [thumbs] : []), text);
  if (!box.open) box.showModal();
  box.scrollTop = 0;
}
box.addEventListener('close', () => {
  if (box.open) return; // the event arrives late: another project was opened already
  stopVideo();
  $('#p-body').replaceChildren();
  if (PROJECTS.some(p => '#' + p.id === location.hash)) history.replaceState(null, '', location.pathname + location.search);
});
box.addEventListener('click', e => { if (e.target === box) box.close() });
$('#close').onclick = () => box.close();
addEventListener('hashchange', openFromHash);
openFromHash();

// Characters: decoration that talks when pointed at.
for (const c of document.querySelectorAll('[data-char]')) {
  const who = window.Characters && Characters.mount(c, c.dataset.char);
  if (who) c.parentElement.addEventListener('pointerenter', () => who.talk(900));
}

// The boat builds itself when it comes into view, and again when it is pressed.
$('#boat').onclick = () => { for (const a of $('#boat').getAnimations({ subtree: true })) if (a.animationName === 'build') { a.cancel(); a.play() } };

$('#copy').onclick = async () => {
  const say = t => { $('#copy').textContent = t; setTimeout(() => { $('#copy').textContent = 'Copy address' }, 2000) };
  try { await navigator.clipboard.writeText($('.mail').textContent); say('Copied') } catch { say('Could not copy') }
};

// Drawing pad: the same pen as the logo.
const pad = $('#pad'), pen = pad.getContext('2d'), lines = [];
let now = null, color = '#000000';
const width = () => $('.logo svg').getBoundingClientRect().width / 300 * 7;
function redraw() {
  const r = pad.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
  pad.width = r.width * d; pad.height = r.height * d;
  pen.setTransform(d, 0, 0, d, 0, 0); pen.lineCap = pen.lineJoin = 'round';
  for (const l of lines) {
    pen.strokeStyle = l.color; pen.lineWidth = l.w; pen.beginPath(); pen.moveTo(...l.pts[0]);
    for (const p of l.pts) pen.lineTo(...p);
    pen.stroke();
  }
}
const at = e => { const r = pad.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] };
pad.addEventListener('pointerdown', e => {
  if (e.button || now) return;
  pad.setPointerCapture(e.pointerId);
  now = { color, w: Math.max(3, width()), pts: [at(e)], id: e.pointerId };
  lines.push(now); $('#wipe').disabled = false;
});
pad.addEventListener('pointermove', e => {
  if (!now || e.pointerId !== now.id) return;
  const from = now.pts.at(-1), to = at(e); now.pts.push(to);
  pen.strokeStyle = now.color; pen.lineWidth = now.w; pen.beginPath(); pen.moveTo(...from); pen.lineTo(...to); pen.stroke();
});
pad.addEventListener('pointerup', e => { if (now?.id === e.pointerId) { now = null; redraw() } });
// The browser took the touch over to scroll the page, so that was not a drawing.
pad.addEventListener('pointercancel', e => { if (now?.id === e.pointerId) { lines.pop(); now = null; redraw(); $('#wipe').disabled = !lines.length } });
for (const b of document.querySelectorAll('[data-pen]')) {
  b.style.setProperty('--pen', b.dataset.pen);
  b.onclick = () => { color = b.dataset.pen; for (const o of document.querySelectorAll('[data-pen]')) o.setAttribute('aria-pressed', o === b) };
}
$('#wipe').onclick = () => { lines.length = 0; $('#wipe').disabled = true; redraw() };
new ResizeObserver(redraw).observe(pad);
