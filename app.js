{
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
const name = b => L ? `Филиал №${b.no}` : `${b.no}-filial`;
try { if (localStorage.lang === 'ru') L = 1 } catch {}

// ---------- Effektlar: yorug'lik zarralari ----------
{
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
  document.querySelector('.pick').append($('card'));
  $('card').hidden = !branches.length;
  if (!branches.length) {
    $('list').innerHTML = `<p class="none">${L ? 'Список аптек обновляется. Справочная' : 'Dorixonalar ro‘yxati yangilanmoqda. Ma’lumotnoma'}: <a href="${tel(main)}">${main}</a></p>`;
    return;
  }
  $('list').innerHTML = regions.map((g,r) => `<div><h3>${g[L]}</h3>${branches.map((b,i) => b.r===r ? `<button type="button" data-i="${i}" aria-pressed="${i===cur}"><b>${name(b)}, ${b.d[L]}</b>${b.a[L].replace(/[^\s,]*-[^\s,]+/g,'<span>$&</span>')}</button>` : '').join('')}</div>`).join('');
  show();
}
const phone = matchMedia('(max-width:820px)');
function isOpen(h) {
  const [H,M] = new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Tashkent',hour:'2-digit',minute:'2-digit'}).split(':').map(Number);
  const [a,b] = h.split('–').map(t => { const [x,y] = t.split(':').map(Number); return x*60+y });
  return H*60+M >= a && H*60+M < b;
}
function show() {
  const b = branches[cur], t = b.t || main, open = isOpen(hours);
  const w = L ? ['Адрес','Режим работы, ежедневно',b.t ? 'Телефон' : 'Справочная','Позвонить','Открыть на карте','Сейчас открыто','Сейчас закрыто']
              : ['Manzil','Ish tartibi, har kuni',b.t ? 'Telefon' : 'Ma’lumotnoma','Qo‘ng‘iroq qilish','Xaritada ochish','Hozir ochiq','Hozir yopiq'];
  document.querySelectorAll('#list button').forEach(e => e.setAttribute('aria-pressed', +e.dataset.i === cur));
  const card = $('card');
  card.innerHTML = `<header><h3>${name(b)}</h3><p>${b.r ? (L?'Навоийская область, ':'Navoiy viloyati filiali, ') : (L?'Ташкент, ':'Toshkent shahri, ')}${b.d[L]}</p></header>
<dl><div><dt>${w[0]}</dt><dd>${b.a[L]}</dd></div><div><dt>${w[1]}</dt><dd>${hours}<span class="st${open?'':' off'}">${open?w[5]:w[6]}</span></dd></div><div><dt>${w[2]}</dt><dd>${t}</dd></div></dl>
<div class="go"><a class="btn" href="${tel(t)}">${w[3]}</a><a class="btn line" href="https://maps.google.com/maps?q=${b.g}&ll=${b.g}&z=16" target="_blank" rel="noopener">${w[4]}</a></div>`;
  if (phone.matches) document.querySelector(`#list [data-i="${cur}"]`).after(card); else document.querySelector('.pick').append(card);
}
phone.onchange = () => branches.length && show();
$('list').onclick = e => { const b = e.target.closest('button'); if (b) { cur = +b.dataset.i; show(); const c = $('card'); c.style.animation = 'none'; c.offsetWidth; c.style.animation = '' } };
$('intro').onclick = () => $('intro').remove();
$('intro').onanimationend = e => e.animationName === 'fade' && $('intro').remove();
$('lang').onclick = () => { L = 1 - L; try { localStorage.lang = L ? 'ru' : 'uz' } catch {} render() };
$('year').textContent = new Date().getFullYear();

render();
}
