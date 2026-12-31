(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PHONE = '919866404076', MAIL = 'emmargastech@gmail.com';
$('#yr').textContent = new Date().getFullYear();

const menu = $('#menu'), nav = $('#nav');
const toggle = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.onclick = () => toggle(!nav.classList.contains('open'));
nav.addEventListener('click', e => e.target.closest('a') && toggle(false));

$$('[data-service]').forEach(a => a.addEventListener('click', () => { $('#service').value = a.dataset.service; const seg = a.closest('.seg'); if (seg) $('#segment').selectedIndex = [...seg.parentNode.children].indexOf(seg); }));

if (!$('#form')) return; // guide pages only need the menu

const shots = $$('.shot'), more = $('#more');
let cat = 'all', all = false;
const gallery = () => {
  let n = 0;
  shots.forEach(s => { const match = cat === 'all' || s.dataset.c === cat; if (match) n++; s.hidden = !match || (!all && n > 9); });
  more.hidden = all || n <= 9;
};
$$('.filters button').forEach(b => b.onclick = () => {
  $$('.filters button').forEach(x => x.setAttribute('aria-pressed', x === b));
  cat = b.dataset.f; all = false; gallery();
});
more.onclick = () => { all = true; gallery(); };
gallery();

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
  $('#count').textContent = document.documentElement.lang === 'te' ? `${n} ప్రాజెక్టులు` : `${n} project${n === 1 ? '' : 's'}`;
};
q.oninput = t.onchange = filter; filter();

const sort = $('#sort'), body = $('tbody');
const year = r => Math.max(0, ...(r.cells[3].textContent.match(/\d{4}/g) || []).map(Number));
const original = [...rows];
sort.onchange = () => {
  const by = {
    new: (a, b) => year(b) - year(a),
    old: (a, b) => (year(a) || 9999) - (year(b) || 9999),
    client: (a, b) => a.cells[1].textContent.localeCompare(b.cells[1].textContent),
    type: (a, b) => a.dataset.t.localeCompare(b.dataset.t) || year(b) - year(a)
  }[sort.value];
  body.append(...[...original].sort(by));
  $('.table').scrollTop = 0;
};

$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const text = `New enquiry from website\nName: ${d.get('name')}\nMobile: ${d.get('phone')}\nCustomer type: ${d.get('segment')}\nArea: ${d.get('area') || '-'}\nService: ${d.get('service')}\nDetails: ${d.get('msg') || '-'}`;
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
