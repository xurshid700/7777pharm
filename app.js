{
// ---------- FILIALLAR: manzil, mo'ljal (m), ish vaqti (h) va telefonni (t) shu yerda o'zgartiring ----------
const branches = [
  {n:['Aviasozlar','Авиасозлар'], d:['Yashnobod','Яшнабад'], a:['6-Birlashgan tor ko‘chasi, 3','пр-д 6-й Бирлашган, 3'], m:['«Antey» do‘koni, 4-shahar shifoxonasi','магазин «Антей», горбольница №4'], h:'08:00–23:00'},
  {n:['Lisunova-2','Лисунова-2'], d:['Yashnobod','Яшнабад'], a:['Aviasozlar-2 mavzesi, Aviasozlar ko‘chasi, 41','м-в Авиасозлар-2, ул. Авиасозлар, 41'], m:['«Aviasozlar» buyum bozori, 165-bog‘cha','вещевой рынок «Авиасозлар», детсад №165'], h:'08:00–22:00', t:'+998 71 294 43 44'},
  {n:['Lisunova-4','Лисунова-4'], d:['Yashnobod','Яшнабад'], a:['Birlashgan ko‘chasi, 53','ул. Бирлашган, 53'], m:['«Antey» do‘koni, 4-shahar shifoxonasi','магазин «Антей», горбольница №4'], h:'08:00–24:00'},
  {n:['Qorasuv-1','Карасу-1'], d:['Mirzo Ulug‘bek','Мирзо-Улугбек'], a:['Qorasuv-1 mavzesi, Gulsaroy ko‘chasi, 62','м-в Карасу-1, ул. Гульсарой, 62'], m:['Qorasuv dehqon bozori','базар «Корасу»'], h:'08:00–24:00'},
  {n:['Qorasuv-2','Карасу-2'], d:['Mirzo Ulug‘bek','Мирзо-Улугбек'], a:['Qorasuv-2 mavzesi, Mingbuloq ko‘chasi, 36A','м-в Карасу-2, ул. Мингбулак, 36А'], m:['«Korzinka» supermarketi','супермаркет «Корзинка»'], h:'08:00–23:00'},
  {n:['Chilonzor-1','Чиланзар-1'], d:['Chilonzor','Чиланзар'], a:['Chilonzor-1 mavzesi, Chilonzor ko‘chasi, 59','кв-л Чиланзар-1, ул. Чиланзарская, 59'], m:['212-bog‘cha','детсад №212'], h:'09:00–18:00'},
  {n:['Chilonzor-6','Чиланзар-6'], d:['Chilonzor','Чиланзар'], a:['Chilonzor-6 mavzesi, Cho‘ponota ko‘chasi, 44/38','кв-л Чиланзар-6, ул. Чапаната, 44/38'], m:['Operetta teatri, 285-bog‘cha','Театр оперетты, детсад №285'], h:'08:00–23:00'},
  {n:['Shirin','Ширин'], d:['Uchtepa','Учтепа'], a:['Chilonzor-23 mavzesi, Lutfiy ko‘chasi, 42','кв-л Чиланзар-23, ул. Лутфи, 42'], m:['Shirin chorrahasi','перекресток Ширин'], h:'08:00–22:00', t:'+998 71 271 54 47'},
  {n:['Globus Mall','Глобус Молл'], d:['Uchtepa','Учтепа'], a:['Zargarlik ko‘chasi, 10A/2','ул. Заргарлик, 10А/2'], m:['«Gavhar» restorani','ресторан «Гавхар»'], h:'08:00–23:00'},
  {n:['Yunusobod-15','Юнусабад-15'], d:['Yunusobod','Юнусабад'], a:['Yunusobod-15 mavzesi, Yunus ota ko‘chasi','кв-л Юнусабад-15, ул. Юнус-Ота'], m:['«Toshkent» savdo markazi, «Bahor» restorani','ТЦ «Ташкент», ресторан «Бахор»'], h:'08:00–22:00', t:'+998 71 223 66 55'},
  {n:['Beltepa','Белтепа'], d:['Olmazor','Алмазар'], a:['Beltepa mavzesi, Farobiy ko‘chasi, 29','м-в Белтепа, ул. Фароби, 29'], m:['«Ko‘k-Saroy» diagnostika markazi','диагностический центр «Ko‘k-Saroy»'], h:'09:00–18:00'},
  {n:['Ko‘kcha Darvoza','Кукча Дарвоза'], d:['Shayxontohur','Шайхонтохур'], a:['Ko‘kcha Darvoza ko‘chasi, 11/2','ул. Кукча Дарвоза, 11/2'], m:['1-shahar shifoxonasi','горбольница №1'], h:'08:00–23:00'}
];
const main = '+998 55 503 03 03';
const goods = [
  [['Dori vositalari','Лекарства'],['Retsept bilan va retseptsiz','По рецепту и без рецепта'],
   '<rect x="38" y="44" width="54" height="74" rx="8" fill="#d9284a"/><rect x="46" y="26" width="38" height="20" rx="4" fill="#06323b"/><rect x="38" y="66" width="54" height="30" fill="#fff"/><path d="M61 71h8v6h6v8h-6v6h-8v-6h-6v-8h6z" fill="#d9284a"/><path d="M78 44h6a8 8 0 0 1 8 8v58a8 8 0 0 1-8 8h-6z" fill="#06323b" opacity=".18"/>'],
  [['Vitaminlar','Витамины'],['Kattalar va bolalar uchun','Для взрослых и детей'],
   '<g transform="rotate(-38 75 75)"><rect x="25" y="54" width="100" height="42" rx="21" fill="#fff"/><path d="M75 54h29a21 21 0 0 1 0 42H75z" fill="#ffb01f"/><rect x="40" y="61" width="66" height="7" rx="3.500" fill="#fff" opacity=".7"/></g>'],
  [['Ona va bola','Мама и малыш'],['Parvarish va oziqlantirish','Уход и питание'],
   '<path d="M62 22q13-14 26 0l3 16H59z" fill="#ffb01f"/><rect x="52" y="38" width="46" height="13" rx="4" fill="#07727f"/><rect x="50" y="51" width="50" height="74" rx="13" fill="#fff"/><path d="M50 78h50v34a13 13 0 0 1-13 13H63a13 13 0 0 1-13-13z" fill="#ffe9b0"/><path d="M58 66h12M58 80h18M58 94h12M58 108h18" stroke="#07727f" stroke-width="3"/>'],
  [['Tibbiy buyumlar','Медтехника'],['Termometr, tonometr, bog‘lov','Термометры, тонометры, бинты'],
   '<rect x="24" y="36" width="102" height="78" rx="14" fill="#fff"/><rect x="34" y="46" width="60" height="58" rx="6" fill="#06323b"/><path d="M39 76h12l6-16 9 30 7-14h16" fill="none" stroke="#ffd35c" stroke-width="4" stroke-linejoin="round"/><circle cx="110" cy="62" r="8" fill="#d9284a"/><circle cx="110" cy="88" r="8" fill="#07727f"/>'],
  [['Gigiyena va parvarish','Гигиена и уход'],['Teri, soch va tish uchun','Для кожи, волос и зубов'],
   '<path d="M52 24h46l-6 76H58z" fill="#fff"/><path d="M80 24h18l-6 76H80z" fill="#06323b" opacity=".12"/><path d="M55 58h40l-2 22H57z" fill="#d9284a"/><rect x="58" y="100" width="34" height="22" rx="4" fill="#07727f"/>']
];
const $ = id => document.getElementById(id);
const tel = t => 'tel:' + t.replace(/[^+\d]/g,'');
const tints = ['#bfe6e4','#ffe08a','#f9c3cd','#a9d6ea','#ffd0a6'];
let L = 0, district = '';
try { if (localStorage.lang === 'ru') L = 1 } catch {}

const texts = [...document.querySelectorAll('[data-ru]')];
texts.forEach(e => e.dataset.uz = e.textContent);

function render() {
  const w = L ? {all:'Все',near:'Ориентир',map:'На карте'} : {all:'Hammasi',near:'Mo‘ljal',map:'Xaritada'};
  document.documentElement.lang = L ? 'ru' : 'uz';
  document.title = L ? 'Сеть аптек 7777' : '7777 Dorixonalar tarmog‘i';
  texts.forEach(e => e.textContent = L ? e.dataset.ru : e.dataset.uz);
  $('lang').textContent = L ? 'O‘zbekcha' : 'Русский';
  $('lang').setAttribute('aria-label', L ? 'O‘zbek tili' : 'Русский язык');
  $('goods').innerHTML = goods.map((g,i) => `<li><svg viewBox="0 0 150 150" aria-hidden="true"><rect width="150" height="150" rx="28" fill="${tints[i]}"/><ellipse cx="78" cy="126" rx="42" ry="6" fill="#06323b" opacity=".15"/>${g[2]}</svg><h3>${g[0][L]}</h3><p>${g[1][L]}</p></li>`).join('');
  const ds = [...new Map(branches.map(b => [b.d[0], b.d[L]]))];
  $('chips').innerHTML = [['',w.all],...ds].map(([k,v]) => `<button type="button" data-k="${k}" aria-pressed="${k===district}">${v}</button>`).join('');
  $('list').innerHTML = branches.filter(b => !district || b.d[0]===district).map(b => {
    const q = encodeURIComponent('Ташкент, ' + b.a[1]), t = b.t || main;
    return `<li><h3>${b.n[L]}</h3><strong>${b.h}</strong><p>${b.d[L]}${L?'ский район':' tumani'}, ${b.a[L]}</p><p class="near">${w.near}: ${b.m[L]}</p><div><a href="${tel(t)}">${t}</a><a href="https://yandex.uz/maps/?text=${q}" target="_blank" rel="noopener">${w.map}</a></div></li>`;
  }).join('');
}
$('lang').onclick = () => { L = 1 - L; try { localStorage.lang = L ? 'ru' : 'uz' } catch {} render() };
$('chips').onclick = e => { const b = e.target.closest('button'); if (b) { district = b.dataset.k; render(); document.querySelector(`#chips [data-k="${district}"]`).focus() } };
$('copy').onclick = async () => {
  let ok = true; try { await navigator.clipboard.writeText(main) } catch { ok = false }
  $('copy').textContent = ok ? (L ? 'Номер скопирован' : 'Nusxalandi') : main;
  setTimeout(() => $('copy').textContent = $('copy').dataset[L ? 'ru' : 'uz'], 2000);
};
$('year').textContent = new Date().getFullYear();

// ---------- Peshtaxta rasmi ----------
const R = (x,y,w,h,f,r=0,o='') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${o}/>`;
const cross = (x,y,s,f) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-4-10h8v6h6v8H4v6h-8V4h-6v-8h6z" fill="${f}"/>`;
const pal = ['#d9284a','#ffb01f','#07727f','#ffffff','#f28aa0','#3aa7b0'];
let shelf = '';
[262,342,422].forEach((base,row) => {
  let x = 92, i = row*3;
  while (x < 388) {
    const k = i%4, c = pal[(i*5+row)%6], w = [26,40,22,34][k], h = [50,36,58,44][k];
    if (x+w > 392) break;
    shelf += k%2 ? R(x,base-h,w,h,c,2)+R(x+w-8,base-h,8,h,'#06323b',0,'opacity=".14"')+cross(x+w/2-3,base-h/2,.7,c==='#ffffff'?'#d9284a':'#fff')
                 : R(x+w/2-6,base-h-8,12,10,'#06323b',2)+R(x,base-h,w,h,c,6)+R(x,base-h*.6,w,h*.32,c==='#ffffff'?'#bfe6e4':'#fff')+R(x+w-7,base-h,7,h,'#06323b',3,'opacity=".14"');
    x += w+9; i++;
  }
  shelf += R(82,base,316,8,'#a8642f')+R(82,base+8,316,5,'#06323b',0,'opacity=".15"');
});
let tiles = '';
for (let y=0;y<13;y++) for (const x of [43,637]) tiles += `<g transform="translate(${x} ${170+y*28})"><rect x="-8" y="-8" width="16" height="16" fill="#3aa7b0"/><rect x="-8" y="-8" width="16" height="16" fill="#3aa7b0" transform="rotate(45)"/><circle r="4" fill="#ffd35c"/></g>`;
let awn = '';
for (let i=0;i<14;i++) { const x=34+i*43.7; awn += `<path d="M${x+4} 146h41l${i<7?-2:2} 46a21 17 0 0 1-43 0z" fill="${i%2?'#fff':'#d9284a'}"/>`; }
$('shop').innerHTML = `
<defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="#fff3cd"/><stop offset="1" stop-color="#ffdf8c"/></linearGradient><linearGradient id="s" x2="0" y2="1"><stop stop-color="#07727f"/><stop offset="1" stop-color="#1b98a0"/></linearGradient></defs>
<circle cx="560" cy="110" r="190" fill="#1b8995"/>
<path d="M-80 520V300h60v-50h50v270zM650 520V240h60v60h90v220z" fill="#0a6470"/>
${R(20,40,640,480,'#f6fbfa',10)}${R(20,150,46,370,'#0b5f6b')}${R(614,150,46,370,'#0b5f6b')}${tiles}
${R(66,160,548,360,'#e3f1ef')}
${R(34,40,612,104,'#06323b',8)}
<text x="386" y="118" text-anchor="middle" font-family="Unbounded,sans-serif" font-weight="800" font-size="78" fill="#fff" textLength="330" lengthAdjust="spacingAndGlyphs">7777</text>
${cross(140,92,3.6,'#d9284a')}
${R(74,176,332,290,'#06323b',6)}${R(82,184,316,274,'url(#g)')}${shelf}
<path d="M82 184h90L82 330zM230 184h40L110 458H82v-20z" fill="#fff" opacity=".28"/>
${R(66,466,348,54,'#0b5f6b')}${R(66,466,348,8,'#3aa7b0')}
${R(438,176,150,344,'#06323b',6)}${R(448,186,130,334,'url(#g)')}
${R(448,350,130,14,'#a8642f')}${R(448,364,130,156,'#c98146')}
<circle cx="514" cy="268" r="25" fill="#3a2420"/><path d="M470 350q2-54 44-54t44 54z" fill="#fff"/><path d="M503 296h22l-11 20z" fill="#e9a878"/><rect x="505" y="282" width="18" height="18" fill="#e9a878"/><ellipse cx="514" cy="272" rx="17" ry="20" fill="#f3b98b"/><path d="M495 270q2-24 22-22 18 2 16 24-8-12-20-13-10 2-18 11z" fill="#3a2420"/><path d="M506 280q8 7 16 0" fill="none" stroke="#a84b3c" stroke-width="2.500" stroke-linecap="round"/><circle cx="507" cy="270" r="2" fill="#06323b"/><circle cx="521" cy="270" r="2" fill="#06323b"/>${cross(538,332,.8,'#d9284a')}
<path d="M448 186h60L448 300z" fill="#fff" opacity=".3"/>${R(566,340,7,60,'#06323b',3)}
<path d="M34 144h612v18H34z" fill="#06323b" opacity=".25"/>${awn}<path d="M66 196h548v14H66z" fill="#06323b" opacity=".12"/>
${R(-1600,520,3600,60,'#06323b')}${R(430,508,166,14,'#cfdedd',3)}
<path d="M598 470h50l-7 50h-36z" fill="#d9284a"/><path d="M632 470h16l-7 50h-12z" fill="#06323b" opacity=".2"/>
<path d="M622 472q-40-30-34-74 32 22 34 74zM624 472q-10-60 6-98 18 44-6 98zM624 472q4-46 42-66 2 42-42 66z" fill="#2f9e62"/><path d="M624 472q-2-60 6-98 18 44-6 98z" fill="#1d7f4b"/>`;
render();
}
