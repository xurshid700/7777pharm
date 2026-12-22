{
// ---------- FILIALLAR: manzil, shahobcha raqami (no), mo'ljal (m), ish vaqti (h) va telefonni (t) shu yerda o'zgartiring ----------
const branches = [
  {no:6, n:['Aviasozlar','Авиасозлар'], d:['Yashnobod','Яшнабад'], a:['6-Birlashgan tor ko‘chasi, 3','пр-д 6-й Бирлашган, 3'], m:['«Antey» do‘koni, 4-shahar shifoxonasi','магазин «Антей», горбольница №4'], h:'08:00–23:00'},
  {no:1, n:['Lisunova-2','Лисунова-2'], d:['Yashnobod','Яшнабад'], a:['Aviasozlar-2 mavzesi, Aviasozlar ko‘chasi, 41','м-в Авиасозлар-2, ул. Авиасозлар, 41'], m:['«Aviasozlar» buyum bozori, 165-bog‘cha','вещевой рынок «Авиасозлар», детсад №165'], h:'08:00–22:00', t:'+998 71 294 43 44'},
  {no:2, n:['Lisunova-4','Лисунова-4'], d:['Yashnobod','Яшнабад'], a:['Birlashgan ko‘chasi, 53','ул. Бирлашган, 53'], m:['«Antey» do‘koni, 4-shahar shifoxonasi','магазин «Антей», горбольница №4'], h:'08:00–24:00'},
  {no:3, n:['Qorasuv-1','Карасу-1'], d:['Mirzo Ulug‘bek','Мирзо-Улугбек'], a:['Qorasuv-1 mavzesi, Gulsaroy ko‘chasi, 62','м-в Карасу-1, ул. Гульсарой, 62'], m:['Qorasuv dehqon bozori','базар «Корасу»'], h:'08:00–24:00'},
  {n:['Qorasuv-2','Карасу-2'], d:['Mirzo Ulug‘bek','Мирзо-Улугбек'], a:['Qorasuv-2 mavzesi, Mingbuloq ko‘chasi, 36A','м-в Карасу-2, ул. Мингбулак, 36А'], m:['«Korzinka» supermarketi','супермаркет «Корзинка»'], h:'08:00–23:00'},
  {n:['Chilonzor-1','Чиланзар-1'], d:['Chilonzor','Чиланзар'], a:['Chilonzor-1 mavzesi, Chilonzor ko‘chasi, 59','кв-л Чиланзар-1, ул. Чиланзарская, 59'], m:['212-bog‘cha','детсад №212'], h:'09:00–18:00'},
  {no:7, n:['Chilonzor-6','Чиланзар-6'], d:['Chilonzor','Чиланзар'], a:['Chilonzor-6 mavzesi, Cho‘ponota ko‘chasi, 44/38','кв-л Чиланзар-6, ул. Чапаната, 44/38'], m:['Operetta teatri, 285-bog‘cha','Театр оперетты, детсад №285'], h:'08:00–23:00'},
  {no:4, n:['Shirin','Ширин'], d:['Uchtepa','Учтепа'], a:['Chilonzor-23 mavzesi, Lutfiy ko‘chasi, 42','кв-л Чиланзар-23, ул. Лутфи, 42'], m:['Shirin chorrahasi','перекресток Ширин'], h:'08:00–22:00', t:'+998 71 271 54 47'},
  {n:['Globus Mall','Глобус Молл'], d:['Uchtepa','Учтепа'], a:['Zargarlik ko‘chasi, 10A/2','ул. Заргарлик, 10А/2'], m:['«Gavhar» restorani','ресторан «Гавхар»'], h:'08:00–23:00'},
  {no:8, n:['Yunusobod-15','Юнусабад-15'], d:['Yunusobod','Юнусабад'], a:['Yunusobod-15 mavzesi, Yunus ota ko‘chasi','кв-л Юнусабад-15, ул. Юнус-Ота'], m:['«Toshkent» savdo markazi, «Bahor» restorani','ТЦ «Ташкент», ресторан «Бахор»'], h:'08:00–22:00', t:'+998 71 223 66 55'},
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
let L = 0, cur = 0;
try { if (localStorage.lang === 'ru') L = 1 } catch {}

// ---------- Uch farmasevt ----------
const claims = [
  [['Arzon narx','Доступные цены'],['Kerakli dori hamyonbop narxda','Нужные лекарства по карману каждому']],
  [['Kafolatli sifat','Гарантия качества'],['Dorilarimiz sifati kafolatlangan','Качество наших лекарств гарантировано']],
  [['Qulay joylashuv','Удобно рядом'],['Uyingizga yaqin dorixonalar','Аптеки недалеко от вашего дома']]
];
const plus = (x,y,s,f) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-4-10h8v6h6v8H4v6h-8V4h-6v-8h6z" fill="${f}"/>`;
const atlas = (id,a,b,c) => `<pattern id="${id}" width="26" height="34" patternUnits="userSpaceOnUse"><rect width="26" height="34" fill="${a}"/><path d="M13 1q9 15 0 32-9-17 0-32z" fill="${b}"/><path d="M13 9q4 8 0 16-4-8 0-16z" fill="${c}"/><path d="M0 1q6 15 0 32zM26 1q-6 15 0 32z" fill="${c}"/></pattern>`;
function person(k) {
  const hair = '#2b1a18', skin = ['#f3bf95','#e5a878','#f6c8a2'][k], dark = ['#dfa076','#cb8a5c','#e2a981'][k], man = k === 1;
  const back = man ? `<path d="M108 150V108q0-40 52-40t52 40v42z" fill="${hair}"/>`
    : k ? `<path d="M104 128q-6-62 56-62t56 62q2 60 22 96-40 26-78 14-38 12-78-14 20-36 22-96z" fill="${hair}"/>`
        : `<path d="M106 150q-8-84 54-84t54 84l-8 26h-92z" fill="${hair}"/>`;
  const front = man ? `<path d="M111 128q-2-16 4-26h90q6 10 4 26l-7-14H118z" fill="${hair}"/>`
    : `<path d="M110 142q-2-44 50-46 52 2 50 46-6-26-32-32-10 10-32 10-26 0-36 22z" fill="${hair}"/>`;
  const cap = ['#1c2540','#14181f','#8f1330'][k], trim = ['#ffd35c','#ffffff','#ffd35c'][k];
  const motif = [132,160,188].map(x => `<path d="M${x} 66q12 9 3 21-3 5-8 3 4-3 2-8-7-8 3-16z" fill="${trim}"/>`).join('');
  const doppi = `<path d="M108 104l7-42q45-16 90 0l7 42q-52-14-104 0z" fill="${cap}"/><path d="M186 57q10 1 19 5l7 42q-10-3-20-5z" fill="#000" opacity=".22"/>${motif}<path d="M108 104q52-14 104 0l-1-9q-51-13-102 0z" fill="${trim}"/>`;
  const braids = k ? '' : [[104,1],[216,-1]].map(([x,d]) => [0,1,2,3,4,5,6].map(j => `<ellipse cx="${x-d*(6-j*1.2)}" cy="${166+j*21}" rx="${12-j*.7}" ry="14" fill="${j%2?'#3d2724':hair}"/>`).join('') + `<circle cx="${x+d*3}" cy="312" r="7" fill="#d9284a"/>`).join('');
  const eye = x => `<ellipse cx="${x}" cy="143" rx="9" ry="7.500" fill="#fff"/><circle cx="${x+1}" cy="143" r="5.500" fill="#3a2018"/><circle cx="${x+3}" cy="141" r="1.800" fill="#fff"/><path d="M${x-10} 141q10-11 20 0" fill="none" stroke="${hair}" stroke-width="${man?2.5:4}" stroke-linecap="round"/>`;
  const face = `<ellipse cx="110" cy="146" rx="8" ry="13" fill="${dark}"/><ellipse cx="210" cy="146" rx="8" ry="13" fill="${dark}"/>
<path d="M110 122q0-32 50-32t50 32v26q0 52-50 60-50-8-50-60z" fill="${skin}"/><path d="M184 94q26 6 26 28v26q0 52-50 60 34-24 34-64 0-32-10-50z" fill="${dark}" opacity=".35"/>
<g class="eyes">${eye(139)}${eye(181)}</g>
<path d="M127 127q12-8 23-2M170 125q11-6 23 2" fill="none" stroke="${hair}" stroke-width="${man?6:4}" stroke-linecap="round"/>
<path d="M160 146q-7 15 2 17" fill="none" stroke="${dark}" stroke-width="3.500" stroke-linecap="round"/>
<ellipse cx="128" cy="166" rx="9" ry="6" fill="#e8745f" opacity=".32"/><ellipse cx="192" cy="166" rx="9" ry="6" fill="#e8745f" opacity=".32"/>
<path d="M141 176q19 7 38 0-4 18-19 18t-19-18z" fill="${man?'#8a3a30':'#c22645'}"/><path d="M146 178q14 4 28 0-3 7-14 7t-14-7z" fill="#fff"/>
${man ? `<path d="M160 169q-9-6-24 7 14 5 24 0 10 5 24 0-15-13-24-7z" fill="${hair}"/>` : '<circle cx="109" cy="163" r="4" fill="#ffd35c"/><circle cx="211" cy="163" r="4" fill="#ffd35c"/>'}`;
  const fill = man ? '#3aa7b0' : `url(#at${k})`;
  const item = [
    '<g transform="rotate(10 258 196)"><path d="M224 176l34-28 34 28v64h-68z" fill="#d9284a"/><path d="M276 163l16 13v64h-16z" fill="#8f1330" opacity=".4"/><circle cx="258" cy="172" r="6" fill="#07727f"/><text x="258" y="218" text-anchor="middle" font-family="Golos Text,sans-serif" font-weight="600" font-size="21" fill="#fff">so‘m</text></g>',
    `<path d="M258 142q20 14 38 14 2 58-38 82-40-24-38-82 18 0 38-14z" fill="#ffd35c"/><path d="M258 142q20 14 38 14 2 58-38 82z" fill="#e0a21c" opacity=".55"/><path d="M240 188l13 14 24-27" fill="none" stroke="#06323b" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`,
    '<path d="M258 242q-36-40-36-64a36 36 0 0 1 72 0q0 24-36 64z" fill="#d9284a"/><path d="M258 142a36 36 0 0 1 36 36q0 24-36 64 16-34 16-62 0-28-16-38z" fill="#8f1330" opacity=".4"/><circle cx="258" cy="178" r="19" fill="#fff"/>' + plus(258,178,1.2,'#07727f')
  ][k];
  return `<defs>${atlas('at'+k, k?'#6b2a86':'#d9284a', '#ffd35c', k?'#d9284a':'#07727f')}</defs>${back}
<path d="M136 186h48v56h-48z" fill="${dark}"/>
<path d="M14 344q0-78 74-98l48-20q24 18 48 0l48 20q74 20 74 98z" fill="#fff"/><path d="M232 246q74 20 74 98h-52q4-62-22-98z" fill="#cfe3e4"/>
<path d="M134 226q26 22 52 0l-26 92z" fill="${fill}"/>${man?'<path d="M153 246h14l-3 12 6 40-10 20-10-20 6-40z" fill="#06323b"/>':''}
<path d="M134 224l-22 14 10 32-10 6 48 62V318zM186 224l22 14-10 32 10 6-48 62V318z" fill="#eaf4f4" stroke="#bcd5d7" stroke-width="2" stroke-linejoin="round"/>
<g transform="translate(-18 4)"><path d="M66 290h48v40H66z" fill="#eaf4f4" stroke="#bcd5d7" stroke-width="2"/>${plus(77,309,.7,'#d9284a')}<text x="98" y="314" text-anchor="middle" font-family="Unbounded,sans-serif" font-weight="800" font-size="8" fill="#07727f">7777</text></g>
${face}${front}${doppi}${braids}
<g class="item">${item}<path d="M286 352L262 284" stroke="#bcd5d7" stroke-width="54" stroke-linecap="round"/><path d="M286 352L262 284" stroke="#fff" stroke-width="49" stroke-linecap="round"/><path d="M240 262q0-22 8-26h22q12 6 10 26-20 12-40 0z" fill="${skin}"/><path d="M248 238v14M256 236v15M264 236v15" stroke="${dark}" stroke-width="2.500" stroke-linecap="round"/><path d="M237 268q21-12 46-6l2 12q-26-6-46 6z" fill="#eaf4f4" stroke="#bcd5d7" stroke-width="2"/></g>`;
}
// ---------- Logo atrofida aylanuvchi narsalar ----------
{
  const pill = (a,b) => `<g transform="rotate(-35 30 30)"><rect x="4" y="18" width="52" height="24" rx="12" fill="${a}"/><path d="M30 18h14a12 12 0 0 1 0 24H30z" fill="${b}"/><rect x="12" y="22" width="32" height="4" rx="2" fill="#fff" opacity=".6"/></g>`;
  const things = [
    pill('#fff','#d9284a'),
    '<rect x="16" y="16" width="30" height="42" rx="6" fill="#ffb01f"/><rect x="21" y="5" width="20" height="12" rx="3" fill="#06323b"/><rect x="16" y="29" width="30" height="17" fill="#fff"/>'+plus(31,37.5,.6,'#d9284a'),
    '<circle cx="30" cy="30" r="18" fill="#fff"/><path d="M17 30h26" stroke="#bcd5d7" stroke-width="4"/>',
    '<path d="M30 52Q4 34 8 19q6-14 22-1 16-13 22 1 4 15-22 33z" fill="#d9284a"/><path d="M14 22q2-6 8-5" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>',
    pill('#ffd35c','#3aa7b0'),
    '<path d="M50 8Q6 8 10 48q36 4 40-40z" fill="#5cc48a"/><path d="M8 54Q22 34 42 18" stroke="#1d7f4b" stroke-width="3.500" fill="none"/>',
    '<rect x="8" y="14" width="46" height="34" rx="4" fill="#f28aa0"/><rect x="44" y="14" width="10" height="34" rx="3" fill="#06323b" opacity=".2"/>'+plus(27,31,1,'#fff'),
    '<circle cx="30" cy="30" r="13" fill="#ffd35c"/><path d="M20 30h20" stroke="#e0a21c" stroke-width="3"/>'
  ];
  const rings = [['min(43vw,350px)',26,[0,3,1,6]],['min(58vw,520px)',38,[4,2,5,7,0]]];
  $('orbit').innerHTML = rings.map(([r,t,ix]) => `<u style="--r:${r}"></u>` + ix.map((n,j) => `<i style="--r:${r};--t:${t}s;--d:${-t*j/ix.length}s;--a:${360*j/ix.length}deg;--w:clamp(34px,5vw,62px)"><svg viewBox="0 0 60 60"><g transform="translate(30 30) scale(1 1.92) translate(-30 -30)">${things[n]}</g></svg></i>`).join('')).join('');
}

const texts = [...document.querySelectorAll('[data-ru]')];
texts.forEach(e => e.dataset.uz = e.textContent);

function render() {
  document.documentElement.lang = L ? 'ru' : 'uz';
  document.title = L ? 'Сеть аптек 7777' : '7777 Dorixonalar tarmog‘i';
  texts.forEach(e => e.textContent = L ? e.dataset.ru : e.dataset.uz);
  $('lang').textContent = L ? 'O‘zbekcha' : 'Русский';
  $('lang').setAttribute('aria-label', L ? 'O‘zbek tili' : 'Русский язык');
  $('goods').innerHTML = goods.map((g,i) => `<li><svg viewBox="0 0 150 150" aria-hidden="true"><rect width="150" height="150" rx="28" fill="${tints[i]}"/><ellipse cx="78" cy="126" rx="42" ry="6" fill="#06323b" opacity=".15"/>${g[2]}</svg><h3>${g[0][L]}</h3><p>${g[1][L]}</p></li>`).join('');
  $('team').innerHTML = claims.map((c,i) => `<li><svg viewBox="0 0 320 340" aria-hidden="true" style="--b:${i*-.9}s">${person(i)}</svg><div><h2>${c[0][L]}</h2><p>${c[1][L]}</p></div></li>`).join('');
  const ds = [...new Map(branches.map(b => [b.d[0], b.d[L]]))];
  document.querySelector('.pick').append($('card'));
  $('list').innerHTML = ds.map(([k,v]) => `<div><h3>${v}${L?'ский район':' tumani'}</h3>${branches.map((b,i) => b.d[0]===k ? `<button type="button" data-i="${i}" aria-pressed="${i===cur}">${b.n[L]}${b.no ? `, №${b.no}` : ''}</button>` : '').join('')}</div>`).join('');
  show();
}
const phone = matchMedia('(max-width:820px)');
function isOpen(h) {
  const [H,M] = new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Tashkent',hour:'2-digit',minute:'2-digit'}).split(':').map(Number);
  const [a,b] = h.split('–').map(t => { const [x,y] = t.split(':').map(Number); return x*60+y });
  return H*60+M >= a && H*60+M < b;
}
function show() {
  const b = branches[cur], t = b.t || main, open = isOpen(b.h), q = encodeURIComponent('Ташкент, ' + b.a[1]);
  const w = L ? ['Аптека','Адрес','Ориентир','Режим работы, ежедневно','Телефон','Позвонить','Открыть на карте','Сейчас открыто','Сейчас закрыто','район','-я аптека сети']
              : ['Dorixona','Manzil','Mo‘ljal','Ish tartibi, har kuni','Telefon','Qo‘ng‘iroq qilish','Xaritada ochish','Hozir ochiq','Hozir yopiq','tumani','-shahobcha'];
  document.querySelectorAll('#list button').forEach(e => e.setAttribute('aria-pressed', +e.dataset.i === cur));
  const card = $('card');
  card.innerHTML = `<header><h3>${b.n[L]}</h3><p>${b.no ? b.no + w[10] + ', ' : ''}${b.d[L]}${L?'ский':''} ${w[9]}</p></header>
<dl><div><dt>${w[1]}</dt><dd>${b.a[L]}</dd></div><div><dt>${w[2]}</dt><dd>${b.m[L]}</dd></div><div><dt>${w[3]}</dt><dd>${b.h}<span class="st${open?'':' off'}">${open?w[7]:w[8]}</span></dd></div><div><dt>${w[4]}</dt><dd>${t}</dd></div></dl>
<div class="go"><a class="btn" href="${tel(t)}">${w[5]}</a><a class="btn line" href="https://yandex.uz/maps/?text=${q}" target="_blank" rel="noopener">${w[6]}</a></div>`;
  if (phone.matches) document.querySelector(`#list [data-i="${cur}"]`).after(card); else document.querySelector('.pick').append(card);
}
phone.onchange = show;
$('list').onclick = e => { const b = e.target.closest('button'); if (b) { cur = +b.dataset.i; show(); const c = $('card'); c.style.animation = 'none'; c.offsetWidth; c.style.animation = '' } };
$('intro').onclick = () => $('intro').remove();
$('intro').onanimationend = e => e.animationName === 'open' && $('intro').remove();
$('lang').onclick = () => { L = 1 - L; try { localStorage.lang = L ? 'ru' : 'uz' } catch {} render() };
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
