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
  [['Dori vositalari','Лекарства'],['Retsept bilan va retseptsiz','По рецепту и без рецепта'], 'dori'],
  [['Vitaminlar','Витамины'],['Kattalar va bolalar uchun','Для взрослых и детей'], 'vitamin'],
  [['Ona va bola','Мама и малыш'],['Parvarish va oziqlantirish','Уход и питание'], 'bola'],
  [['Tibbiy buyumlar','Медтехника'],['Termometr, tonometr, bog‘lov','Термометры, тонометры, бинты'], 'tonometr'],
  [['Gigiyena va parvarish','Гигиена и уход'],['Teri, soch va tish uchun','Для кожи, волос и зубов'], 'parvarish']
];
const $ = id => document.getElementById(id);
const tel = t => 'tel:' + t.replace(/[^+\d]/g,'');
let L = 0, cur = 0;
try { if (localStorage.lang === 'ru') L = 1 } catch {}

// ---------- Effektlar: shaffof kapsulalar va yorug'lik zarralari ----------
{
  const cap = (k,a,b,c) => `<svg viewBox="0 0 200 84"><defs>
<linearGradient id="a${k}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>
<linearGradient id="w${k}" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".55" stop-color="#dfe4ff"/><stop offset="1" stop-color="#8d98e0"/></linearGradient>
<linearGradient id="h${k}" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
<path d="M42 4h62v76H42A38 38 0 0 1 42 4z" fill="url(#w${k})"/><path d="M98 2h60a40 40 0 0 1 0 80H98z" fill="url(#a${k})"/><path d="M98 2h5v80h-5z" fill="#000" opacity=".16"/>
<rect x="30" y="11" width="138" height="17" rx="8.500" fill="url(#h${k})"/><path d="M40 72q60 7 120 0" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
  // x%, y%, kenglik, burchak, xiralik, harakat vaqti, rang
  const set = [[2,12,150,-28,0,9,0],[84,2,118,34,0,11,1],[93,58,168,-18,0,10,2],[-6,66,110,22,2,12,1],[20,-6,64,48,3,8,2],[101,96,60,-50,3,9,0],[108,24,60,15,4,13,0]];
  const col = [['#ff9db0','#e3173e','#85001c'],['#b4c6ff','#3f62ff','#1220a0'],['#ffe9a3','#ffb400','#b06a00']];
  $('caps').innerHTML = set.map(([x,y,w,r,bl,t,c],i) => `<i style="left:${x}%;top:${y}%;--w:${w}px;--r:${r}deg;--t:${t}s;--b:${bl}px;--z:${i%3+1}">${cap(i,...col[c])}</i>`).join('');

  const hero = $('hero'), cv = $('sky'), g = cv.getContext('2d'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let W, H, dots = [], seen = true;
  const size = () => { W = cv.width = hero.clientWidth; H = cv.height = hero.clientHeight;
    dots = Array.from({length: Math.min(70, W/14|0)}, () => ({x:Math.random()*W, y:Math.random()*H, r:.8+Math.random()*2.4, v:.12+Math.random()*.4, p:Math.random()*7})) };
  const draw = t => {
    g.clearRect(0,0,W,H);
    for (const d of dots) {
      d.y -= d.v; if (d.y < -5) { d.y = H+5; d.x = Math.random()*W }
      g.globalAlpha = .25 + .45*Math.abs(Math.sin(t/1400 + d.p));
      g.fillStyle = '#c9d4ff'; g.beginPath(); g.arc(d.x + Math.sin(t/2600+d.p)*14, d.y, d.r, 0, 7); g.fill();
    }
    if (seen && !calm) requestAnimationFrame(draw);
  };
  const ro = new ResizeObserver(size); ro.observe(hero); size(); draw(0);
  const io = new IntersectionObserver(([e]) => { const was = seen; seen = e.isIntersecting; if (seen && !was && !calm) requestAnimationFrame(draw) }); io.observe(hero);
  if (!calm && matchMedia('(hover:hover)').matches) hero.onpointermove = e => { $('caps').style.setProperty('--x', e.clientX/innerWidth - .5); $('caps').style.setProperty('--y', e.clientY/innerHeight - .5) };
}

const texts = [...document.querySelectorAll('[data-ru]')];
texts.forEach(e => e.dataset.uz = e.textContent);

function render() {
  document.documentElement.lang = L ? 'ru' : 'uz';
  document.title = L ? 'Сеть аптек 7777 Pharm' : '7777 Pharm dorixonalar tarmog‘i';
  texts.forEach(e => e.textContent = L ? e.dataset.ru : e.dataset.uz);
  $('lang').textContent = L ? 'O‘zbekcha' : 'Русский';
  $('lang').setAttribute('aria-label', L ? 'O‘zbek tili' : 'Русский язык');
  $('goods').innerHTML = goods.map(g => `<li><img src="img/${g[2]}.webp" width="560" height="700" loading="lazy" alt=""><div><h3>${g[0][L]}</h3><p>${g[1][L]}</p></div></li>`).join('');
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

render();
}
