import { fetchPlaces, el, badge, type Place } from '../lib/directory';

const $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!;
const form = $<HTMLFormElement>('#search-form'), input = $<HTMLInputElement>('#search-input');
const selCat = $<HTMLSelectElement>('#filter-category'), selDist = $<HTMLSelectElement>('#filter-district');
const hint = $('#search-hint'), grid = $('#results-grid'), empty = $('#results-empty'), emptyTitle = $('#empty-title'), emptyText = $('#empty-text');
const catCards = [...document.querySelectorAll<HTMLButtonElement>('.cat-card')];
const distCards = [...document.querySelectorAll<HTMLButtonElement>('.district-card')];
const catEmpty = $('#category-empty');
let places: Place[] = []; let loaded = false;
const norm = (s: string) => s.trim().toLocaleLowerCase('th');
const PIN = 'M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10zM12 11.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4z';

function renderResults() {
  const q = norm(input.value), c = selCat.value, d = selDist.value;
  const list = places.filter(p => (!c || p.category?.slug === c) && (!d || p.district?.slug === d) &&
    (!q || norm([p.name_th, p.name_en, p.category?.name_th, p.district?.name_th, p.address_th].filter(Boolean).join(' ')).includes(q)));
  grid.replaceChildren();
  if (!list.length) {
    empty.hidden = false;
    if (!places.length) { emptyTitle.textContent = 'ระบบกำลังเปิดรับข้อมูลธุรกิจ'; emptyText.textContent = 'ขณะนี้ยังไม่มีรายการธุรกิจที่ผ่านการตรวจสอบและพร้อมเผยแพร่ เราจะเพิ่มรายการเมื่อข้อมูลมีแหล่งที่มาและผ่านการตรวจสอบแล้วเท่านั้น'; }
    else { emptyTitle.textContent = 'ไม่พบธุรกิจที่ตรงกับตัวกรอง'; emptyText.textContent = 'ลองเปลี่ยนคำค้น หมวดหมู่ หรืออำเภอ'; }
    return;
  }
  empty.hidden = true;
  for (const p of list) {
    const card = el('article', 'biz-card');
    const thumb = el('div', 'biz-thumb'); thumb.setAttribute('aria-hidden', 'true');
    thumb.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="${PIN}"/></svg>`;
    const body = el('div', 'biz-body');
    body.append(badge(p.status), el('h3', undefined, p.name_th),
      el('p', 'biz-meta', [p.category?.name_th, p.district?.name_th].filter(Boolean).join(' · ')));
    if (p.address_th) body.append(el('p', 'biz-addr', p.address_th));
    const a = el('a', 'biz-link', 'ดูรายละเอียด →'); a.href = `/business/?slug=${encodeURIComponent(p.slug)}`;
    body.append(a); card.append(thumb, body); grid.append(card);
  }
}

function applyText() {
  const q = norm(input.value); let shown = 0;
  catCards.forEach(cd => { const m = !q || norm(cd.dataset.search ?? '').includes(q); cd.hidden = !m; if (m) shown++; });
  distCards.forEach(cd => { cd.hidden = !!q && !norm(cd.dataset.search ?? '').includes(q); });
  catEmpty.hidden = shown !== 0 || !q;
  hint.textContent = q ? `พบ ${shown} หมวดหมู่ที่ตรงกับคำค้น · ค้นหาได้จากชื่อธุรกิจ หมวดหมู่ และอำเภอ` : 'ค้นหาจาก 12 หมวดหมู่ และ 12 อำเภอ · รายชื่อธุรกิจจะแสดงเมื่อมีข้อมูลที่ตรวจสอบแล้ว';
  if (loaded) renderResults();
}
function syncActive() {
  catCards.forEach(cd => cd.classList.toggle('active', !!selCat.value && cd.dataset.slug === selCat.value));
  distCards.forEach(cd => cd.classList.toggle('active', !!selDist.value && cd.dataset.slug === selDist.value));
}
const goDiscover = () => document.getElementById('discover')!.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });

input.addEventListener('input', applyText);
[selCat, selDist].forEach(s => s.addEventListener('change', () => { syncActive(); renderResults(); }));
form.addEventListener('submit', e => { e.preventDefault(); applyText(); goDiscover(); });
catCards.forEach(cd => cd.addEventListener('click', () => { selCat.value = selCat.value === cd.dataset.slug ? '' : cd.dataset.slug!; syncActive(); renderResults(); goDiscover(); }));
distCards.forEach(cd => cd.addEventListener('click', () => { selDist.value = selDist.value === cd.dataset.slug ? '' : cd.dataset.slug!; syncActive(); renderResults(); goDiscover(); }));

fetchPlaces().then(r => { places = r.places; loaded = true; renderResults(); });
