(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PHONE = '919866404076', MAIL = 'emmargastech@gmail.com';
$('#yr').textContent = new Date().getFullYear();

const menu = $('#menu'), nav = $('#nav');
const toggle = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.onclick = () => toggle(!nav.classList.contains('open'));
nav.addEventListener('click', e => e.target.closest('a') && toggle(false));

$$('[data-service]').forEach(a => a.addEventListener('click', () => { $('#service').value = a.dataset.service; }));

const shots = $$('.shot');
$$('.filters button').forEach(b => b.onclick = () => {
  $$('.filters button').forEach(x => x.setAttribute('aria-pressed', x === b));
  shots.forEach(s => s.hidden = b.dataset.f !== 'all' && s.dataset.c !== b.dataset.f);
});

const lb = $('#lb'); let list = [], i = 0;
const show = n => {
  i = (n + list.length) % list.length;
  const s = list[i], im = $('img', lb);
  im.src = $('img', s).src; im.alt = s.dataset.cap;
  $('figcaption', lb).textContent = `${s.dataset.cap} (${i + 1}/${list.length})`;
};
shots.forEach(s => s.onclick = () => { list = shots.filter(x => !x.hidden); show(list.indexOf(s)); lb.showModal(); });
lb.addEventListener('click', e => {
  const a = e.target.dataset.a;
  if (a === 'x' || e.target === lb) lb.close(); else if (a === 'p') show(i - 1); else if (a === 'n') show(i + 1);
});
lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); });

const rows = $$('tbody tr'), q = $('#q'), t = $('#t');
const filter = () => {
  const s = q.value.trim().toLowerCase(); let n = 0;
  rows.forEach(r => { r.hidden = !((!t.value || r.dataset.t === t.value) && r.textContent.toLowerCase().includes(s)); if (!r.hidden) n++; });
  $('#count').textContent = `${n} project${n === 1 ? '' : 's'}`;
};
q.oninput = t.onchange = filter; filter();

$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const text = `New enquiry from website\nName: ${d.get('name')}\nMobile: ${d.get('phone')}\nArea: ${d.get('area') || '-'}\nService: ${d.get('service')}\nDetails: ${d.get('msg') || '-'}`;
  if (e.submitter && e.submitter.value === 'mail')
    location.href = `mailto:${MAIL}?subject=${encodeURIComponent('Website enquiry: ' + d.get('service'))}&body=${encodeURIComponent(text)}`;
  else window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
});

if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -5% 0px' });
  $$('.reveal').forEach(el => io.observe(el));
}
})();
