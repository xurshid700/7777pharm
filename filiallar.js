// Filiallar: bosh sahifa (app.js) va dori qidiruvi (qidiruv/) ikkalasi shu fayldan oladi
// ---------- FILIALLAR: no - raqami, r - hudud (0 Toshkent, 1 Navoiy), d - tuman, a - manzil, g - xaritadagi nuqta, t - telefon (bo'lmasa umumiy ma'lumotnoma chiqadi) ----------
const hours = '08:00–23:50';
const regions = [['Toshkent shahri filiallari','Филиалы в Ташкенте'], ['Navoiy viloyati filiallari','Филиалы в Навоийской области']];
const branches = [
  {no:1, r:0, d:['Yashnobod tumani', 'Яшнабадский район'], a:['2-Aviasozlar dahasi, 41-uy, 200-xonadon', 'массив Авиасозлар-2, дом 41, кв. 200'], g:'41.285515,69.346690', t:'+998 71 294 43 44'},
  {no:2, r:0, d:['Yashnobod tumani', 'Яшнабадский район'], a:['Birlashgan ko‘chasi, 53-uy', 'ул. Бирлашган, дом 53'], g:'41.289010,69.346968', t:'+998 71 296 43 03'},
  {no:3, r:0, d:['Mirzo Ulug‘bek tumani', 'Мирзо-Улугбекский район'], a:['Sultoniya MFY, Gulsara ko‘chasi, 69', 'махалля Султония, ул. Гульсара, 69'], g:'41.334961,69.370448', t:'+998 71 265 53 16'},
  {no:4, r:0, d:['Uchtepa tumani', 'Учтепинский район'], a:['23-mavze, 42-uy', '23-й квартал, дом 42'], g:'41.282484,69.181192', t:'+998 71 271 54 47'},
  {no:5, r:0, d:['Chilonzor tumani', 'Чиланзарский район'], a:['Katta Chilonzor-1 MFY, 1-mavze, 59-uy, 2-xonadon', 'махалля Катта Чиланзар-1, 1-й квартал, дом 59, кв. 2'], g:'41.285005,69.225975', t:'+998 71 277 99 92'},
  {no:6, r:0, d:['Yashnobod tumani', 'Яшнабадский район'], a:['Birlashgan 6-tor ko‘chasi, 3-uy', '6-й проезд Бирлашган, дом 3'], g:'41.288725,69.348014', t:'+998 71 296 61 90'},
  {no:7, r:0, d:['Shayxontohur tumani', 'Шайхантахурский район'], a:['Sarxumdon MFY, Qoratosh mavzesi, 10-uy', 'махалля Сархумдон, массив Караташ, дом 10'], g:'41.322304,69.219664', t:'+998 95 196 77 00'},
  {no:8, r:0, d:['Yunusobod tumani', 'Юнусабадский район'], a:['O‘zbekiston Mustaqilligi MFY, 15-mavze, 49-A uy', 'махалля Узбекистон Мустакиллиги, 15-й квартал, дом 49А'], g:'41.374434,69.305526', t:'+998 71 223 66 55'},
  {no:9, r:0, d:['Olmazor tumani', 'Алмазарский район'], a:['Shifokorlar MFY, Farobiy ko‘chasi, 504-uy', 'махалля Шифокорлар, ул. Фароби, дом 504'], g:'41.348623,69.174128', t:'+998 95 170 99 00'},
  {no:10, r:0, d:['Shayxontohur tumani', 'Шайхантахурский район'], a:['Farobiy ko‘chasi, 29-uy', 'ул. Фароби, дом 29'], g:'41.348413,69.174752', t:'+998 95 195 17 70'},
  {no:11, r:0, d:['Shayxontohur tumani', 'Шайхантахурский район'], a:['Beltepa MFY, Farobiy ko‘chasi, 25-uy', 'махалля Белтепа, ул. Фароби, дом 25'], g:'41.348363,69.173387', t:'+998 95 198 11 00'},
  {no:12, r:0, d:['Mirzo Ulug‘bek tumani', 'Мирзо-Улугбекский район'], a:['Shukur Burxonov MFY, Qorasuv-2 dahasi, 18-A uy', 'махалля Шукур Бурханов, массив Карасу-2, дом 18А'], g:'41.331473,69.365225', t:'+998 77 018 12 00'},
  {no:13, r:1, d:['Karmana tumani', 'Карманинский район'], a:['Mirsaid Baxrom MFY, Toshkent ko‘chasi, 10-A uy', 'махалля Мирсаид Бахром, ул. Ташкентская, дом 10А'], g:'40.147222,65.356881', t:'+998 70 012 13 00'},
  {no:14, r:1, d:['Navoiy shahri', 'город Навои'], a:['4A-daha, I. Karimov ko‘chasi, 56-uy, G-blok', 'микрорайон 4А, ул. И. Каримова, дом 56, блок Г'], g:'40.092433,65.380199', t:'+998 70 015 14 00'},
  {no:15, r:0, d:['Uchtepa tumani', 'Учтепинский район'], a:['Shirin MFY, Shayxzoda ko‘chasi, 1-uy', 'махалля Ширин, ул. Шайхзода, дом 1'], g:'41.271855,69.178631', t:'+998 70 017 16 00'}
];
const main = '+998 55 503 03 03';
