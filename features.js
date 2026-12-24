/* सेटिङ र पढेको ठाउँ सम्झना */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
const load = (k, d) => { try { return JSON.parse(localStorage.getItem('stotra-' + k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem('stotra-' + k, JSON.stringify(v)); } catch {} };

/* १. सेटिङ सम्झने */
changeFont(load('font', fIdx) - fIdx);
changeScrollSpeed(load('speed', autoScrollSpeed) - autoScrollSpeed);
document.addEventListener('click', () => { save('font', fIdx); save('speed', autoScrollSpeed); });
window.addEventListener('pagehide', () => { save('font', fIdx); save('speed', autoScrollSpeed); });

const blocks = $$('.mantra-block');
const tabOf = b => b.closest('.stotra-section').id.slice(4);
const tabBtn = k => $$('#tabNav .tab-btn').find(b => b.dataset.tab === k);

function go(id) {
  const b = document.getElementById(id);
  if (!b || !b.classList.contains('mantra-block')) return;
  showTab(tabOf(b), tabBtn(tabOf(b)));
  setTimeout(() => b.scrollIntoView({ block: 'center' }), 250);
}

/* पढेको ठाउँ सम्झने */
let timer;
window.addEventListener('scroll', () => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    const b = blocks.find(x => x.offsetParent && x.id && x.getBoundingClientRect().bottom > innerHeight / 2);
    if (b) save('place', { id: b.id, y: scrollY });
  }, 400);
}, { passive: true });

const place = load('place', null);
window.addEventListener('load', () => {
  if (location.hash) go(location.hash.slice(1));
  else if (place && place.y > 300) go(place.id);
});
window.addEventListener('hashchange', () => go(location.hash.slice(1)));
})();
