// Dori qidiruvi. Ma'lumot: qoldiq.json (7777 dasturi har 30 daqiqada yangilaydi). Filiallar: ../filiallar.js
let L = 0; try { if (localStorage.lang === 'ru') L = 1 } catch {}
const $ = id => document.getElementById(id), T = (u, r) => L ? r : u;
let D = null, ITEMS = [], natija = [], ko = 30;
const fil = n => branches.find(b => b.no === n);
const filNom = n => T(`${n}-filial`, `Филиал №${n}`);
const pul = n => n.toLocaleString('ru-RU').replace(/\u00a0/g, ' ') + T(" so'm", ' сум');
const esc = s => s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* --- yozuvni bir xil ko'rinishga keltirish: kirill/lotin, katta/kichik, o'xshash harflar --- */
const KIR = {а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'e',ж:'j',з:'z',и:'i',й:'i',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'h',ц:'s',ч:'ch',ш:'sh',щ:'sh',ъ:'',ы:'i',ь:'',э:'e',ю:'iu',я:'ia',ў:'u',қ:'k',ғ:'g',ҳ:'h',і:'i'};
function norm(s) {
  s = s.toLowerCase().replace(/[‘’'`ʻʼ]/g, '').replace(/[а-яёўқғҳі]/g, c => KIR[c] ?? c);
  s = s.replace(/qu/g, 'kv').replace(/x/g, 'h').replace(/ph/g, 'f').replace(/w/g, 'v').replace(/q/g, 'k').replace(/c(?!h)/g, 's').replace(/[yj]/g, 'i')
       .replace(/(\d)([a-z])|([a-z])(\d)/g, '$1$3 $2$4').replace(/(\d)([a-z])|([a-z])(\d)/g, '$1$3 $2$4')
       .replace(/([a-z])\1+/g, '$1').replace(/(\d),(\d)/g, '$1.$2');
  return s.replace(/[^a-z0-9.]+/g, ' ').trim();
}
function lev(a, b) {   // farq 1 tagacha (bitta harf xato)
  if (Math.abs(a.length - b.length) > 1) return 2;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  if (i === a.length && i === b.length) return 0;
  const A = a.slice(i + 1), B = b.slice(i + 1);
  return (A === B || a.slice(i) === B || A === b.slice(i) || (a[i] === b[i+1] && a[i+1] === b[i] && a.slice(i+2) === b.slice(i+2))) ? 1 : 2;
}
function mos(qt, nt) {     // so'z mosligi: 3 - aynan, 2 - boshi mos, 1 - bitta harf xato
  let best = 0;
  for (const w of nt) {
    if (w === qt) return 3;
    if (/^\d/.test(qt)) continue;               // son aynan mos bo'lishi kerak: 100 ≠ 1000
    if (w.startsWith(qt)) best = Math.max(best, 2);
    else if (qt.length >= 4 && (lev(qt, w.slice(0, qt.length)) < 2 || lev(qt, w) < 2)) best = Math.max(best, 1);
  }
  return best;
}
function qidir(q) {
  const qt = norm(q).split(' ').filter(Boolean); if (!qt.length) return [];
  const f = +$('fil').value || 0, r = [], nq = qt.join(' ');
  for (const it of ITEMS) {
    if (f && !it.f.some(x => x[0] === f)) continue;
    let s = 0, ok = true;
    for (const t of qt) { const m = mos(t, it.nt); if (!m) { ok = false; break } s += m }
    if (ok) { const ns = it.nt.join(' '); r.push([s * 10 + (ns.startsWith(nq) ? 40 : ns.includes(' ' + nq) ? 20 : 0) + (it.nt[0].startsWith(qt[0]) ? 5 : 0) + Math.min(it.f.length, 15) / 10, it]) }
  }
  return r.sort((a, b) => b[0] - a[0]).map(x => x[1]);
}
/* --- ko'rsatish --- */
function sonYozuv(q) {
  if (q > D.c) return `<span class="q kop">${T(D.c + ' tadan ko‘p', 'больше ' + D.c + ' шт.')}</span>`;
  const t = (+q.toFixed(3)).toString().replace('.', ',');
  return `<span class="q oz">${T(t + ' ta', t + ' шт.')}</span>`;
}
function belgila(nom, q) {
  const qt = norm(q).split(' ').filter(t => t.length > 1 && !/^\d/.test(t)); if (!qt.length) return esc(nom);
  return nom.split(/(\s+)/).map(w => qt.some(t => norm(w).startsWith(t)) ? `<mark>${esc(w)}</mark>` : esc(w)).join('');
}
function karta(it, q) {
  const f = +$('fil').value || 0;
  const rows = it.f.filter(x => !f || x[0] === f).map(([n, p, s]) => [n, p, s, fil(n)]).filter(x => x[3])
    .sort((a, b) => (b[2] > D.c) - (a[2] > D.c) || a[0] - b[0]);
  const min = Math.min(...rows.map(x => x[1])), max = Math.max(...rows.map(x => x[1]));
  const li = rows.map(([n, p, s, b], i) => {
    const [la, lo] = b.g.split(','), t = b.t || main;
    return `<li class="${i >= 3 ? 'yop' : ''}"><div class="joy"><b>${filNom(n)}, ${esc(b.d[L])}</b><span>${esc(b.a[L])}</span></div>
<div class="son"><b>${pul(p)}</b>${sonYozuv(s)}</div>
<div class="go"><a class="ya" href="https://yandex.uz/maps/?rtext=~${la},${lo}&rtt=auto" target="_blank" rel="noopener"><i></i>Yandex Navigator</a><a class="gm" href="https://www.google.com/maps/dir/?api=1&destination=${la},${lo}" target="_blank" rel="noopener"><i></i>Google Maps</a><a class="tl" href="tel:${t.replace(/[^+\d]/g, '')}"><i></i>${T("Qo'ng'iroq", 'Позвонить')}</a></div></li>`
  }).join('');
  const narx = min === max ? pul(min) : T(`${pul(min)} dan`, `от ${pul(min)}`);
  return `<li class="dori"><h2>${belgila(it.n, q)}</h2>${it.m ? `<div class="ish">${esc(it.m)}</div>` : ''}<span class="min">${narx} · ${T(rows.length + ' ta filialda bor', 'есть в ' + rows.length + ' филиалах')}</span>
<ul class="fl">${li}</ul>${rows.length > 3 ? `<button type="button" class="koproq">${T(`Yana ${rows.length - 3} ta filial`, `Ещё ${rows.length - 3} филиала`)}</button>` : ''}</li>`;
}
function chiz() {
  const q = $('q').value.trim(); $('toz').hidden = !q;
  if (!D) return;
  if (norm(q).length < 2) { natija = []; $('nat').innerHTML = ''; $('yana').hidden = true; $('holat').textContent = T('Kamida 2 ta harf yozing.', 'Введите хотя бы 2 буквы.'); return }
  natija = qidir(q);
  $('holat').innerHTML = natija.length ? T(`${natija.length} ta dori topildi`, `Найдено: ${natija.length}`)
    : `${T('Bunday dori topilmadi.', 'Такое лекарство не найдено.')}<span class="yoq">${T("Nomini qisqaroq yozib ko'ring yoki dorixonaga qo'ng'iroq qiling: ", 'Попробуйте написать короче или позвоните в аптеку: ')}<a href="tel:${main.replace(/[^+\d]/g, '')}">${main}</a></span>`;
  $('nat').innerHTML = natija.slice(0, ko).map(it => karta(it, q)).join('');
  $('yana').hidden = natija.length <= ko;
}
function vaqtYoz() {
  if (!D) return;
  const v = new Date(D.v + ':00+05:00'), eski = Date.now() - v > 6 * 3600e3;
  const s = v.toLocaleString('ru-RU', {timeZone: 'Asia/Tashkent', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit'}).replace(',', '');
  $('vaqt').className = eski ? 'eski' : ''; $('vaqt').textContent = T(`Qoldiq ${s} holatiga`, `Наличие на ${s}`) + (eski ? T(', eskirgan bo‘lishi mumkin', ', могло измениться') : '');
}
function til() {
  document.documentElement.lang = L ? 'ru' : 'uz';
  for (const e of document.querySelectorAll('[data-ru]')) { e.dataset.uz ??= e.textContent; e.textContent = L ? e.dataset.ru : e.dataset.uz }
  const q = $('q'); q.dataset.phUz ??= q.placeholder; q.placeholder = L ? q.dataset.phRu : q.dataset.phUz;
  $('toz').setAttribute('aria-label', T('Tozalash', 'Очистить'));
  $('lang').textContent = L ? 'O‘zbekcha' : 'Русский'; $('lang').setAttribute('aria-label', L ? 'O‘zbek tili' : 'Русский язык');
  const v = $('fil').value;
  $('fil').innerHTML = `<option value="">${T('Hamma filiallar', 'Все филиалы')}</option>` + branches.filter(b => !D || D.f[b.no]).map(b => `<option value="${b.no}">${filNom(b.no)}, ${esc(b.d[L])}</option>`).join('');
  $('fil').value = v; vaqtYoz(); chiz();
}
let tm;
$('q').oninput = () => { clearTimeout(tm); ko = 30; tm = setTimeout(() => { chiz(); const u = new URL(location); $('q').value.trim() ? u.searchParams.set('q', $('q').value.trim()) : u.searchParams.delete('q'); history.replaceState(null, '', u) }, 150) };
$('f').onsubmit = e => { e.preventDefault(); $('q').blur(); chiz() };
$('toz').onclick = () => { $('q').value = ''; $('q').oninput(); $('q').focus() };
$('fil').onchange = () => { ko = 30; chiz() };
$('yana').onclick = () => { ko += 30; chiz() };
$('nat').onclick = e => { const b = e.target.closest('.koproq'); if (b) { b.closest('.dori').classList.add('och'); b.remove() } };
$('lang').onclick = () => { L = 1 - L; try { localStorage.lang = L ? 'ru' : 'uz' } catch {} til() };
$('q').value = new URL(location).searchParams.get('q') || '';
$('holat').textContent = T('Yuklanmoqda...', 'Загрузка...'); til();
fetch('qoldiq.json?' + Math.floor(Date.now() / 300000)).then(r => { if (!r.ok) throw 0; return r.json() }).then(d => {
  D = d; ITEMS = d.d.map(([n, m, f]) => ({n, m, f, nt: norm(n + ' ' + m).split(' ')}));
  til(); if (!$('q').value) $('q').focus();
}).catch(() => { $('holat').textContent = T("Ma'lumot yuklanmadi. Sahifani yangilang yoki dorixonaga qo'ng'iroq qiling: ", 'Не удалось загрузить данные. Обновите страницу или позвоните: ') + main });
