// Projects live in projects.js. This file draws them.
const $ = s => document.querySelector(s);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n };
const TYPES = [['all', 'All'], ['web', 'Web and cloud'], ['game', 'Games'], ['lab', 'Robots and AI'], ['3d', '3D maps'], ['animation', 'Cartoons']];
// Shown first under All. The rest follow, grouped by type.
const FEATURED = ['library-management', 'mnist-digits', 'sing-portfolio'];
// Line icons, one for each type.
const ICONS = {
  all: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  web: 'M3 5h18v14H3zM3 9.500h18M6 7.200v.1M8.500 7.200v.1',
  game: 'M7 8h10a5 5 0 0 1 4 8q-2 2-4-1H7q-2 3-4 1a5 5 0 0 1 4-8zM8 10v3M6.500 11.500h3M15 11.500v.1M17.500 11.500v.1',
  lab: 'M5 9h14v10H5zM12 9V5M9.500 13v1M14.500 13v1M2.500 12.500v3M21.500 12.500v3M12 4.500v.1',
  '3d': 'M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9',
  home: 'M4 11l8-7 8 7v9h-5.500v-6h-5v6H4z',
  about: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 7 0 0 1 16 0',
  contact: 'M3 5h18v14H3zM3 6l9 7 9-7',
  animation: 'M3 5h18v14H3zM7 5v14M17 5v14M3 9.700h4M3 14.300h4M17 9.700h4M17 14.300h4',
};
const icon = type => { const s = el('span', { className: 'icon' }); s.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[type]}"/></svg>`; return s };
const small = src => src.replace(/\.webp$/, '-s.webp');

const title = (tag, p) => { const h = el(tag, {}, p.title); if (p.km) h.append(el('span', { className: 'km', lang: 'km', textContent: p.km })); return h };

const typeOrder = p => TYPES.findIndex(t => t[0] === p.type);
// Things that move once, when they first come into view.
const seen = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach((e, i) => { e.target.style.setProperty('--n', i); e.target.classList.add('seen'); seen.unobserve(e.target) }), { threshold: .15 });
for (const n of document.querySelectorAll('main h2, .scene, .path, .path li, .sign')) seen.observe(n);

let shown = [];
const uses = (p, skill) => p.tech.some(t => (t + ' ').toLowerCase().startsWith(skill.toLowerCase() + ' '));

function show(type, skill) {
  const rank = p => FEATURED.includes(p.id) ? FEATURED.indexOf(p.id) - FEATURED.length : typeOrder(p);
  const found = PROJECTS.filter(p => skill ? uses(p, skill) : type === 'all' || p.type === type);
  shown = found;
  if (type === 'all') found.sort((a, b) => rank(a) - rank(b));
  $('#grid').replaceChildren(...found.map((p, i) => {
    const lead = !i && type === 'all', kind = [icon(p.type), TYPES[typeOrder(p)][1]];
    const row = (name, ...value) => el('span', { className: 'row' }, el('strong', { textContent: name }), el('span', {}, ...value));
    return el('li', { className: (p.video ? 'film' : '') + (lead ? ' lead' : '') }, el('a', { href: '#' + p.id },
      el('img', { loading: 'lazy', alt: '', width: 800, height: 450, src: lead ? p.images[0] : small(p.images[0]) }),
      title('h3', p), el('p', { textContent: p.summary }), ...(lead ? [el('p', { textContent: p.details })] : []),
      // The strip at the bottom is the information box of a drawing.
      el('span', { className: 'plate' }, ...(lead
        ? [row('Type', ...kind), row('Made with', p.tech.join(', ')), row('Status', p.status)]
        : [el('span', {}, ...kind), el('span', { textContent: p.tech.slice(0, 2).join(', ') })]))));
  }));
  for (const li of $('#grid').children) seen.observe(li);
  // Phones list the first few projects; the style sheet hides the rest until this is pressed.
  $('#more').hidden = $('#grid').classList.toggle('open', found.length <= 8);
  $('#more').textContent = `Show all ${found.length} projects`;
  $('#count').textContent = found.length + (found.length === 1 ? ' project ' : ' projects ') + (skill ? `made with ${skill}` : 'shown');
  $('#count').className = skill ? 'made' : 'sr';
  for (const b of $('#filters').children) b.setAttribute('aria-pressed', b.dataset.type === type);
}
$('#more').onclick = () => {
  const next = [...$('#grid').children].find(li => !li.offsetHeight);
  $('#grid').classList.add('open'); $('#more').hidden = true;
  next?.firstChild.focus({ preventScroll: true });
};
$('#filters').append(...TYPES.map(([type, label]) => {
  const n = PROJECTS.filter(p => type === 'all' || p.type === type).length;
  const b = el('button', { type: 'button', onclick: () => show(type) }, icon(type), `${label} ${n}`);
  b.dataset.type = type; return b;
}));
show('all');

// On phones the menu is a bar at the bottom that marks the section on screen.
const tabs = [...document.querySelectorAll('.top nav a')];
for (const a of tabs) a.prepend(icon(a.dataset.icon));
const here = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) for (const a of tabs) a.setAttribute('aria-current', a.hash === '#' + (e.target.id || 'top')) }, { rootMargin: '-50% 0px' });
for (const s of document.querySelectorAll('.hero, #work, #about, #contact')) here.observe(s);

// Extra text is folded on phones and always open on bigger screens.
const phone = matchMedia('(max-width: 520px)');
const fold = () => { for (const d of document.querySelectorAll('.about details')) d.open = !phone.matches };
phone.addEventListener('change', fold);
fold();

// A skill that some project uses becomes a button that shows those projects.
for (const li of document.querySelectorAll('.skills > div:not(.certs) li')) {
  const skill = li.textContent;
  if (!PROJECTS.some(p => uses(p, skill))) continue;
  li.replaceChildren(el('button', { type: 'button', textContent: skill, onclick: () => { show('', skill); $('#work').scrollIntoView(); $('#count').focus({ preventScroll: true }) } }));
}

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
  const list = shown.includes(p) ? shown : PROJECTS, at = list.indexOf(p);
  $('.steps').hidden = list.length < 2;
  for (const [id, word, step] of [['#prev', 'Previous', -1], ['#next', 'Next', 1]]) {
    const to = list.at((at + step) % list.length);
    $(id).replaceChildren(el('span', { textContent: word }), ' ' + to.title);
    // Replacing the address keeps the Back button closing the project in one press.
    $(id).onclick = () => { history.replaceState(null, '', '#' + to.id); openFromHash() };
  }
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

$('#sky').onclick = () => $('#sky').setAttribute('aria-pressed', $('#scene').classList.toggle('night'));

$('#copy').onclick = async () => {
  const say = t => { $('#copy').textContent = t; setTimeout(() => { $('#copy').textContent = 'Copy address' }, 2000) };
  try { await navigator.clipboard.writeText($('.mail').textContent); say('Copied') } catch { say('Could not copy') }
};
