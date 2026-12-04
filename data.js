/* Trip data. hrs: { day: 'hours' } = open, null = closed that day, a missing day = not confirmed. */
window.TRIP = (function () {
  'use strict';

  var P = {
    /* ----- transport and hotels ----- */
    bts:     { name: 'Аэропорт Братиславы (BTS)', lat: 48.1700, lon: 17.1995, hub: true, g: 'Letisko M. R. Štefánika Bratislava' },
    hlst:    { name: 'Bratislava hlavná stanica', lat: 48.1586, lon: 17.1065, hub: true, g: 'Bratislava hlavná stanica' },
    hbf:     { name: 'Wien Hauptbahnhof', lat: 48.1852, lon: 16.3761, hub: true, g: 'Wien Hauptbahnhof' },
    marrols: { name: "Marrol's Boutique Hotel", kind: 'отель', area: 'Братислава', lat: 48.1413, lon: 17.1128, g: "Marrol's Boutique Hotel, Tobrucká 4, Bratislava" },
    mercure: { name: 'Mercure Wien Zentrum', kind: 'отель', area: 'Innere Stadt', lat: 48.2107, lon: 16.3757, g: 'Mercure Wien Zentrum, Fleischmarkt 1a, Wien' },
    schwed:  { name: 'Метро Schwedenplatz (U1, U4)', lat: 48.2118, lon: 16.3780, g: 'Schwedenplatz U-Bahn, Wien' },
    hietz:   { name: 'Метро Hietzing (U4)', lat: 48.1876, lon: 16.3050, g: 'Hietzing U-Bahn, Wien' },
    u4s:     { name: 'Метро Schönbrunn (U4)', lat: 48.1861, lon: 16.3189, g: 'Schönbrunn U-Bahn, Wien' },

    /* ----- Bratislava sights ----- */
    cumil:     { cat: 'sight', sec: 'sight', city: 'ba', free: 1, r: 4.6, rc: 15443, why: 'Самая фотографируемая точка города: бронзовый рабочий выглядывает из люка. Детям нравится искать и другие статуи в старом городе.', name: 'Čumil', kind: 'скульптура', area: 'Старый город', lat: 48.1432, lon: 17.1076, g: 'Čumil, Bratislava' },
    michalska: { cat: 'sight', sec: 'sight', city: 'ba', free: 1, r: 4.7, rc: 1738, why: 'Единственные сохранившиеся городские ворота XIV века, под ними начинается главная пешеходная улица.', name: 'Michalská brána', kind: 'городские ворота', area: 'Старый город', lat: 48.1452, lon: 17.1067, g: 'Michalská brána, Bratislava' },
    hrad:      { cat: 'sight', sec: 'sight', city: 'ba', free: 1, r: 4.5, rc: 64076, why: 'Лучший вид на Дунай и город. Двор и террасы открыты бесплатно, вечером замок подсвечен.', name: 'Братиславский Град', kind: 'замок', area: 'Град', lat: 48.1421, lon: 17.1001, g: 'Bratislavský hrad' },
    modry:     { cat: 'sight', sec: 'sight', city: 'ba', free: 1, r: 4.6, rc: 14392, why: 'Церковь цвета незабудки в стиле модерн, пять минут от вашего отеля. Хватит десяти минут до завтрака.', name: 'Голубая церковь', kind: 'церковь', area: 'Братислава', lat: 48.1436, lon: 17.1167, g: 'Modrý kostolík, Bratislava' },

    /* ----- Vienna sights ----- */
    graben:  { name: 'Graben и Kohlmarkt', kind: 'иллюминация', area: 'Innere Stadt', lat: 48.2088, lon: 16.3696, g: 'Graben, Wien' },
    hofburg: { cat: 'sight', sec: 'sight', city: 'wien', free: 1, r: 4.7, rc: 61077, why: 'Зимняя резиденция Габсбургов. Через дворы можно пройти насквозь бесплатно, это короткий путь от Грабена к музеям.', name: 'Хофбург, Michaelerplatz', kind: 'дворец', area: 'Innere Stadt', lat: 48.2079, lon: 16.3666, g: 'Michaelerplatz, Wien' },
    zoo:     { cat: 'sight', sec: 'sight', r: 4.7, rc: 62544, why: 'Один из лучших зоопарков Европы: панды, белые медведи, тропический дом. Работает все праздничные дни.', name: 'Зоопарк Шёнбрунн', kind: 'зоопарк', area: 'Hietzing', city: 'wien', lat: 48.1822, lon: 16.3035, g: 'Tiergarten Schönbrunn',
               note: 'Последний вход в 16:00, большинство павильонов закрывается в 16:00.',
               hrs: { 23: '9:00–16:30', 24: '9:00–16:30', 25: '9:00–16:30', 26: '9:00–16:30' } },
    palace:  { cat: 'sight', sec: 'sight', r: 4.7, rc: 189013, why: 'Самое посещаемое место Вены, 189 тысяч отзывов. Парк и двор бесплатные; внутрь с детьми идти необязательно.', name: 'Дворец Шёнбрунн', kind: 'дворец', area: 'Hietzing', city: 'wien', lat: 48.1848, lon: 16.3122, g: 'Schloss Schönbrunn, Wien',
               note: 'В программе не стоит. Если захочется внутрь: билеты онлайн на время.',
               hrs: { 23: '8:30–17:00', 24: '8:30–17:00', 25: '8:30–17:30', 26: '8:30–17:30' } },
    hdm:     { cat: 'sight', sec: 'sight', r: 4.6, rc: 35442, why: 'Акулы и черепахи над головой, обезьянки без клеток в тропическом зале и вид с крыши. Открыт в Рождество.', name: 'Haus des Meeres', kind: 'океанариум', area: 'Mariahilf', city: 'wien', lat: 48.1976, lon: 16.3529, g: 'Haus des Meeres, Wien',
               note: 'Онлайн-билет даёт вход по времени без очереди.',
               hrs: { 23: '9:00–20:00', 24: '9:00–18:00', 25: '9:00–20:00', 26: '9:00–20:00' } },
    rad:     { cat: 'sight', sec: 'sight', r: 4.5, rc: 50691, why: 'Символ Вены 1897 года. Кабины закрытые и деревянные, не страшно даже младшим, сверху виден весь город.', name: 'Wiener Riesenrad', kind: 'колесо обозрения', area: 'Пратер', city: 'wien', lat: 48.2166, lon: 16.3959, g: 'Wiener Riesenrad',
               hrs: { 23: '10:00–22:15', 24: '10:00–16:45', 25: '10:00–22:15', 26: '10:00–22:15' } },
    tmw:     { cat: 'sight', sec: 'sight', r: 4.7, rc: 17611, why: 'Это и есть музей науки из ваших пожеланий: почти всё можно трогать и запускать, детям бесплатно.', name: 'Technisches Museum Wien', kind: 'музей науки и техники', area: 'Penzing', city: 'wien', lat: 48.1909, lon: 16.3180, g: 'Technisches Museum Wien',
               note: 'Детям до 19 лет бесплатно. Зона miniXplore для 3–8 лет: слот онлайн, 2,50 €. В музее есть кафе.',
               hrs: { 23: '9:00–18:00', 24: '9:00–15:00', 25: null, 26: '10:00–18:00' } },
    nhm:     { cat: 'sight', sec: 'sight', r: 4.8, rc: 44678, why: 'Самая высокая оценка среди музеев Вены. Скелеты динозавров, движущийся аллозавр, зал метеоритов.', name: 'Naturhistorisches Museum', kind: 'музей, динозавры', area: 'Innere Stadt', city: 'wien', lat: 48.2052, lon: 16.3598, g: 'Naturhistorisches Museum Wien',
               note: 'Запасной вариант на 26-е. Детям до 19 лет бесплатно.',
               hrs: { 23: '9:00–20:00', 24: '9:00–15:00', 25: null, 26: '9:00–18:00' } },
    hdmusik: { cat: 'sight', sec: 'sight', r: 4.6, rc: 11745, why: 'Музей, где можно шуметь: дирижируешь оркестром и сочиняешь вальс игральными костями. Открыт до 22:00 даже в праздники.', name: 'Haus der Musik', kind: 'музей звука', area: 'Innere Stadt', city: 'wien', lat: 48.2038, lon: 16.3732, g: 'Haus der Musik, Wien',
               note: 'Запасной вариант на случай дождя.',
               hrs: { 23: '10:00–22:00', 24: '10:00–18:00', 25: '10:00–22:00', 26: '10:00–22:00' } },

    /* ----- Christmas markets ----- */
    hlavne:  { why: 'Главная ярмарка Братиславы и единственный вечер, когда вы на неё попадаете. Отдельной оценки в Google у неё нет.', cat: 'market', sec: 'market', city: 'ba', name: 'Ярмарка на Hlavné námestie', kind: 'ярмарка', area: 'Братислава', lat: 48.1438, lon: 17.1083, g: 'Hlavné námestie, Bratislava',
               note: 'Главная ярмарка города у Старой ратуши. Башня ратуши открыта до 20:00. Закрыта 24 и 25 декабря.',
               hrs: { 22: '10:00–22:00', 23: '10:00–22:00' } },
    hviezd:  { r: 4.3, rc: 533, why: 'Семейная часть ярмарки: карусель и больше места, по дороге в отель.', cat: 'market', sec: 'market', city: 'ba', name: 'Ярмарка на Hviezdoslavovo námestie', kind: 'ярмарка', area: 'Братислава', lat: 48.1421, lon: 17.1085, g: 'Hviezdoslavovo námestie, Bratislava',
               note: 'Семейная зона с каруселью и лабиринтом. Основная часть работает до 23 декабря.',
               hrs: { 22: '10:00–22:00', 23: '10:00–22:00' } },
    rathaus: { r: 4.4, rc: 401, why: 'Самая большая ярмарка и единственная с катком. Работает все дни поездки, в сочельник до 18:30.', cat: 'market', sec: 'market', city: 'wien', name: 'Christkindlmarkt на Rathausplatz', kind: 'ярмарка', area: 'Innere Stadt', lat: 48.2103, lon: 16.3590, g: 'Wiener Christkindlmarkt, Rathausplatz, Wien',
               note: 'Главная ярмарка Вены. Каток Eistraum с дорожками через парк, карусель, детский поезд. Каток работает в те же часы.',
               hrs: { 23: '10:00–22:00', 24: '10:00–18:30', 25: '10:00–22:00', 26: '10:00–22:00' } },
    steph:   { rnote: 'оценка собора', r: 4.7, rc: 143190, why: 'Собор — главная точка Вены, а ярмарка вокруг него в трёх минутах от отеля и открыта все дни. У самой ярмарки отзывов мало: 4,3 при 16.', cat: 'market', sec: 'market', city: 'wien', name: 'Stephansdom и ярмарка у собора', kind: 'собор и ярмарка', area: 'Innere Stadt', lat: 48.2085, lon: 16.3731, g: 'Stephansdom, Wien',
               note: 'Часы указаны для ярмарки. В собор пускают 9:00–11:30 и 13:00–16:30, 25 и 26 декабря только 13:00–16:30.',
               hrs: { 23: '11:00–21:00', 24: '11:00–16:00', 25: '11:00–19:00', 26: '11:00–19:00' } },
    amhof:   { r: 4.5, rc: 201, why: 'Одна из трёх лучших по оценке ярмарок центра: меньше сувениров, больше ремёсел и еды.', cat: 'market', sec: 'market', city: 'wien', name: 'Ярмарка Am Hof', kind: 'ярмарка', area: 'Innere Stadt', lat: 48.2111, lon: 16.3677, g: 'Weihnachtsmarkt Am Hof, Wien',
               note: 'Ремёсла и хорошая еда на старинной площади.', tags: [['book', 'последний день 23 декабря']],
               hrs: { 23: '11:00–21:00', 24: null, 25: null, 26: null } },
    freyung: { r: 4.7, rc: 166, why: 'Самая высокая оценка среди ярмарок Вены. Маленькая, старинная, без толпы.', cat: 'market', sec: 'market', city: 'wien', name: 'Altwiener Christkindlmarkt, Freyung', kind: 'ярмарка', area: 'Innere Stadt', lat: 48.2116, lon: 16.3652, g: 'Altwiener Christkindlmarkt Freyung, Wien',
               note: 'Самая старая ярмарка Вены, с 1772 года. Кукольный спектакль в 10:00.', tags: [['book', 'последний день 23 декабря']],
               hrs: { 23: '10:00–21:00', 24: null, 25: null, 26: null } },
    karls:   { r: 4.5, rc: 527, why: 'Только ручная работа и органическая еда, для детей солома и мастерские. Одна из трёх лучших по оценке.', cat: 'market', sec: 'market', city: 'wien', name: 'Art Advent на Karlsplatz', kind: 'ярмарка', area: 'Wieden', lat: 48.1992, lon: 16.3708, g: 'Art Advent Karlsplatz, Wien',
               note: 'Ярмарка ремёсел перед Карлскирхе с детской программой.', tags: [['book', 'последний день 23 декабря']],
               hrs: { 23: '12:00–20:00', 24: null, 25: null, 26: null } },
    spittel: { r: 4.5, rc: 604, why: 'Лотки в узких переулках, самая атмосферная. Больше всего отзывов среди ярмарок с оценкой 4,5.', cat: 'market', sec: 'market', city: 'wien', name: 'Ярмарка на Spittelberg', kind: 'ярмарка', area: 'Neubau', lat: 48.2028, lon: 16.3554, g: 'Weihnachtsmarkt am Spittelberg, Wien',
               note: 'Лотки в узких бидермейерских переулках.', tags: [['book', 'последний день 23 декабря']],
               hrs: { 23: '14:00–21:30', 24: null, 25: null, 26: null } },
    mtp:     { r: 4.4, rc: 51, why: 'Удобно совместить с Naturhistorisches Museum: ярмарка прямо перед входом и работает 26-го.', cat: 'market', sec: 'market', city: 'wien', name: 'Weihnachtsdorf на Maria-Theresien-Platz', kind: 'ярмарка', area: 'Innere Stadt', lat: 48.2046, lon: 16.3610, g: 'Weihnachtsdorf Maria-Theresien-Platz, Wien',
               note: 'Между двумя большими музеями.',
               hrs: { 23: '11:00–21:00', 24: '11:00–16:00', 25: '11:00–19:00', 26: '11:00–19:00' } },
    markt:   { r: 4.1, rc: 701, why: 'Оценка ниже, чем у ярмарок в центре, но до неё десять минут от зоопарка и она открыта в сочельник.', cat: 'market', sec: 'market', city: 'wien', name: 'Ярмарка у дворца Шёнбрунн', kind: 'ярмарка', area: 'Hietzing', lat: 48.1858, lon: 16.3128, g: 'Weihnachtsmarkt Schloss Schönbrunn',
               note: 'В парадном дворе: каток, карусель, колесо обозрения, детский поезд и мастерская.',
               hrs: { 23: '10:00–21:00', 24: '10:00–16:00', 25: '10:00–19:00', 26: '10:00–19:00' } },
    wmarkt:  { r: 4.7, rc: 13, why: 'Стоит у подножия колеса обозрения, заходить специально не нужно. Отзывов всего 13, оценке верить рано.', cat: 'market', sec: 'market', city: 'wien', name: 'Wintermarkt у колеса обозрения', kind: 'ярмарка', area: 'Пратер', lat: 48.2171, lon: 16.3949, g: 'Wintermarkt am Riesenradplatz, Wien',
               note: 'Детский поезд и карусель. Аттракционы Пратера зимой работают не все и зависят от погоды.',
               hrs: { 23: '12:00–22:00', 24: '11:00–17:00', 25: '11:00–22:00', 26: '11:00–22:00' } },

    /* ----- food: Bratislava ----- */
    flagship: { r: 4.3, rc: 11395, why: 'Больше всего отзывов в городе. Громадный зал, где дети никому не мешают, и классические галушки.', cat: 'food', sec: 'ba', city: 'ba', ico: 'rest', days: [22], name: 'Bratislava Flagship', kind: 'ресторан', area: 'Братислава', lat: 48.1461, lon: 17.1103, g: 'Bratislava Flagship Restaurant, Námestie SNP 8',
                note: 'Огромный зал в бывшем театре, брынзовые галушки. С детьми удобнее всего.', hrs: { 22: '11:00–22:00', 23: '11:00–22:00' } },
    modra:    { r: 4.5, rc: 2014, why: 'Лучшая оценка среди словацких ресторанов с тысячами отзывов. Погребок под замком для спокойного ужина.', cat: 'food', sec: 'ba', city: 'ba', ico: 'rest', days: [22], name: 'Modrá Hviezda', kind: 'ресторан', area: 'под Градом', lat: 48.1417, lon: 17.1033, g: 'Modrá Hviezda, Beblavého 14, Bratislava',
                note: 'Уютный погребок под Градом, словацкая кухня.', tags: [['book', 'нужна бронь']], hrs: { 22: '17:30–22:00', 23: '17:30–22:00' } },
    zylinder: { r: 4.3, rc: 1770, why: 'Стоит прямо на площади с ярмаркой, пять минут от отеля. Удобно, если дети устали.', cat: 'food', sec: 'ba', city: 'ba', ico: 'rest', days: [22], name: 'Zylinder', kind: 'ресторан', area: 'Братислава', lat: 48.1419, lon: 17.1077, g: 'Zylinder Café Restaurant, Hviezdoslavovo námestie 19, Bratislava',
                note: 'Пресбургско-венская кухня прямо у ярмарки, пять минут от отеля. Обычные часы 11:00–23:00.' },

    /* ----- Christmas dinner options (availability read from booking widgets on 4 Dec, table for four) ----- */
    salm:     { r: 4.3, rc: 14039, why: 'Единственный, где есть стол на оба вечера, а оценка держится на 14 тысячах отзывов. Шумно, просторно, с детьми спокойно.', cat: 'food', sec: 'xmas', city: 'wien', ico: 'rest', days: [24, 25], name: 'Salm Bräu', kind: 'пивной ресторан', area: 'Landstraße, у Бельведера', lat: 48.1964, lon: 16.3813, g: 'Salm Bräu, Rennweg 8, Wien',
                note: 'Шумный зал при пивоварне: шницель, рёбра, детям можно не шептать. На 4 декабря единственный, где стол на четверых бронируется онлайн на оба вечера: 24-го на 17:00–17:30 (стол до 19:00), 25-го в любое время с 14:30 до 22:00. Трамвай 71, около 20 минут от отеля. Часы обычные, праздничных на сайте нет.',
                tags: [['ok', 'есть столы 24 и 25'], ['book', 'salmbraeu.com · +43 1 799 599 2']], hrs: { 23: '11:00–23:30', 24: '11:00–23:30', 25: '11:00–23:30', 26: '11:00–23:30' } },
    plachoper:{ r: 4.2, rc: 8512, why: 'Оценка чуть ниже моего порога. Оставил из-за свободного стола 25-го и расстояния: 10 минут пешком.', cat: 'food', sec: 'xmas', city: 'wien', ico: 'rest', days: [24, 25], name: 'Plachuttas Gasthaus zur Oper', kind: 'ресторан', area: 'Innere Stadt, у Оперы', lat: 48.2036, lon: 16.3711, g: 'Plachuttas Gasthaus zur Oper, Walfischgasse 5, Wien',
                note: 'Дом венского шницеля, 10 минут пешком от отеля. 25-го свободно 17:00 и 17:30 (стол до 18:30), позже только лист ожидания. 24-го свободно до 16:45, вечером лист ожидания. Бронь с гарантией картой, неявка 30 € с человека. Детские стулья есть, коляски внутрь нельзя.',
                tags: [['ok', '25-го есть 17:00–17:30'], ['book', 'plachutta.at']] },
    plachwoll:{ r: 4.3, rc: 15189, why: 'Главный адрес тафельшпица в Вене и больше всего отзывов в списке. Вечера заняты, годится на обед.', cat: 'food', sec: 'xmas', city: 'wien', ico: 'rest', days: [24, 25], name: 'Plachutta Wollzeile', kind: 'ресторан', area: 'Innere Stadt', lat: 48.2076, lon: 16.3788, g: 'Plachutta Wollzeile, Wollzeile 38, Wien',
                note: 'Главный адрес тафельшпица, пять минут от отеля. Вечера заняты: 24-го свободно только 11:30–12:00 и 15:00, на вечер лист ожидания. 25-го свободно 11:30 и 22:00. Подходит для праздничного обеда.',
                tags: [['warn', 'вечером только лист ожидания'], ['book', 'plachutta.at · +43 1 512 15 77']] },
    wwirt:    { r: 4.4, rc: 869, why: 'Хорошая оценка и рождественское меню по разумной цене. Отзывов меньше тысячи.', cat: 'food', sec: 'xmas', city: 'wien', ico: 'rest', days: [24, 25], name: 'Wiener Wirtschaft', kind: 'ресторан', area: 'Wieden', lat: 48.1952, lon: 16.3675, g: 'Wiener Wirtschaft, Wiedner Hauptstraße 27, Wien',
                note: 'Домашняя венская кухня при отеле Erzherzog Rainer, около 15 минут от отеля. Рождественское меню из четырёх блюд за 75 € с человека, детской цены нет. 24-го вход с 17:30 до 19:30. Онлайн даты закрыты, бронь по телефону.',
                tags: [['book', 'звонить: +43 1 22 111 364']], hrs: { 24: '17:30–19:30 вход' } },
    sacher:   { rnote: 'Rote Bar', r: 4.7, rc: 997, why: 'Лучшая оценка в списке и самый торжественный зал. Цена соответствующая.', cat: 'food', sec: 'xmas', city: 'wien', ico: 'rest', days: [24, 25], name: 'Hotel Sacher: Rote Bar и Grüne Bar', kind: 'ресторан', area: 'Innere Stadt, у Оперы', lat: 48.2039, lon: 16.3698, g: 'Hotel Sacher Wien, Philharmoniker Straße 4, Wien',
                note: 'Самый парадный вариант. 24-го пять блюд за 445 € с человека, 25-го четыре блюда за 325 €. Детское меню 59 € (6–12 лет). Наличие столов не проверялось.',
                tags: [['warn', 'очень дорого'], ['book', 'sacher.com']], hrs: { 24: '18:00–19:30 вход', 25: '12:30–15:00, 18:00–22:00' } },

    /* ----- food: Vienna, Innere Stadt ----- */
    lugeck:   { r: 4.3, rc: 10610, why: 'Большой зал, куда попасть проще, чем в Figlmüller той же семьи. Две минуты от отеля.', cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [23, 26], name: 'Lugeck', kind: 'ресторан', area: 'Innere Stadt', lat: 48.2097, lon: 16.3752, g: 'Lugeck, Lugeck 4, Wien',
                note: 'Просторный ресторан семьи Figlmüller с венской классикой, две минуты от отеля. На 24 и 25 декабря онлайн-бронь закрыта.', hrs: { 23: '11:30–24:00' } },
    figl:     { r: 4.3, rc: 7912, why: 'Самый известный шницель Вены. Оценка не выше соседей: идти стоит ради самого шницеля и только с бронью.', cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [23, 26], name: 'Figlmüller, Wollzeile', kind: 'ресторан', area: 'Innere Stadt', lat: 48.2092, lon: 16.3745, g: 'Figlmüller Wollzeile, Wollzeile 5, Wien',
                note: 'Тот самый шницель больше тарелки. Три минуты от отеля.', tags: [['book', 'бронь сильно заранее']], hrs: { 23: '11:00–22:30' } },
    trzes:    { r: 4.7, rc: 2854, why: 'Лучшая оценка среди быстрых перекусов: маленькие бутерброды, которые в Вене едят с 1902 года.', cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [23], name: 'Trześniewski', kind: 'быстрый перекус', area: 'Innere Stadt', lat: 48.2080, lon: 16.3702, g: 'Trześniewski, Dorotheergasse 1, Wien',
                note: 'Крошечные бутерброды с намазками, едят стоя.', hrs: { 23: '8:30–19:30', 24: null } },
    kameel:   { r: 4.3, rc: 6487, why: 'Сюда венцы заходят на бокал и мини-бутерброды с 1618 года. Рядом с ярмаркой Am Hof.', cat: 'food', sec: 'cafe', city: 'wien', ico: 'bar', days: [23], name: 'Zum Schwarzen Kameel', kind: 'бар', area: 'Innere Stadt', lat: 48.2100, lon: 16.3683, g: 'Zum Schwarzen Kameel, Bognergasse 5, Wien',
                note: 'Бокал вина и бутерброды у стойки, рядом с ярмаркой Am Hof. Скорее для взрослых.', hrs: { 23: '8:00–24:00', 24: '8:00–14:00', 25: null } },
    zanoni:   { r: 4.4, rc: 10621, why: 'Десять тысяч отзывов: главное мороженое центра, работает и зимой, две минуты от отеля.', cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [26], name: 'Zanoni & Zanoni', kind: 'джелато', area: 'Innere Stadt', lat: 48.2099, lon: 16.3745, g: 'Zanoni & Zanoni, Lugeck 7, Wien',
                note: 'Мороженое и вафли в двух минутах от отеля.', hrs: { 23: '12:00–21:00' } },

    /* ----- food: Rathaus and MuseumsQuartier ----- */
    landtmann:{ r: 4.4, rc: 22052, why: '22 тысячи отзывов при оценке 4,4: самая надёжная из больших кофеен. Стоит у катка, пускают без брони.', cat: 'food', sec: 'cafe', sec2: 'xmas', city: 'wien', ico: 'cafe', days: [24, 25], name: 'Café Landtmann', kind: 'кофейня', area: 'у Rathausplatz', lat: 48.2116, lon: 16.3615, g: 'Café Landtmann, Universitätsring 4, Wien',
                note: 'Классическая кофейня прямо у ярмарки на Rathausplatz, в меню есть шницель. С четверга по воскресенье после 11:00 столики не бронируют, так что 25-го это запасной вариант без брони, после катка. 24-го закрывается в 16:00.', hrs: { 23: '7:30–24:00', 24: '7:30–16:00', 25: '7:30–24:00' } },
    glacis:   { r: 4.4, rc: 5660, why: 'Спокойный зал и сад за MuseumsQuartier, хорошая венская кухня без туристической суеты.', cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [], name: 'Glacis Beisl', kind: 'ресторан', area: 'MuseumsQuartier', lat: 48.2034, lon: 16.3572, g: 'Glacis Beisl, Breite Gasse 4, Wien',
                note: 'Венская классика в саду MuseumsQuartier, бронь по телефону.', hrs: { 23: '12:00–24:00' } },

    /* ----- food: Mariahilf ----- */
    oceansky: { r: 4.3, rc: 4021, why: 'Сюда идут за видом на 360 градусов, а не за кухней. Удобно: это тот же дом, что и океанариум.', cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [25], name: '360° Ocean Sky', kind: 'ресторан', area: 'Mariahilf', lat: 48.1974, lon: 16.3533, g: '360° Ocean Sky, Fritz-Grünbaum-Platz 1, Wien',
                note: 'Ресторан на крыше океанариума с круговым видом на город. Заявлено «365 дней в году», билет в океанариум не нужен.', tags: [['book', 'бронь на oceansky.at']],
                hrs: { 23: '8:30–23:00', 25: '8:30–23:00', 26: '8:30–23:00' } },

    /* ----- food: Prater ----- */
    roller:   { r: 4.3, rc: 26879, why: 'Это аттракцион, а не кухня: еда съезжает к столу по рельсам. Детям запомнится.', cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [25], name: 'Rollercoaster Restaurant', kind: 'ресторан', area: 'Пратер', lat: 48.2175, lon: 16.3969, g: 'Rollercoaster Restaurant, Riesenradplatz 6, Wien',
                note: 'Еда приезжает к столу по рельсам. Детям понравится больше всего. На 25 декабря бронируется праздничное меню.', tags: [['book', 'бронь заранее']], hrs: { 23: '12:00–22:30' } },
    luftburg: { r: 4.3, rc: 8387, why: 'Заявлено «открыто каждый день», есть детская зона. Запасной вариант в Пратере.', cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [25], name: 'Luftburg Kolarik', kind: 'ресторан', area: 'Пратер', lat: 48.2131, lon: 16.4035, g: 'Luftburg Kolarik im Prater, Wien',
                note: 'Рулька и органическая кухня, детская зона. Заявлено «открыто каждый день», в праздники 11:00–23:00.', tags: [['book', 'бронь только онлайн']], hrs: { 25: '11:00–23:00', 26: '11:00–23:00' } },

    /* ----- food: Schönbrunn ----- */
    gerstner: { r: 4.4, rc: 2068, why: 'Штрудель-шоу в старой дворцовой пекарне: детям показывают, как тянут тесто, и дают попробовать.', cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [24], name: 'Gerstner в Шёнбрунне', kind: 'кафе, штрудель-шоу', area: 'Hietzing', lat: 48.1860, lon: 16.3141, g: 'Gerstner K. u. K. Hofzuckerbäcker Schloss Schönbrunn',
                note: 'Штрудель-шоу в 11:00, 12:00, 15:00 и 16:00: 19,90 € со штруделем и напитком. 24 декабря последнее шоу в 15:00.', hrs: { 23: '10:00–20:00', 24: '10:00–16:00' } },
    gloriette:{ r: 4.4, rc: 11029, why: 'Кофе с лучшим видом на дворец и город. В гору идти 20 минут, зато 11 тысяч отзывов.', cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [24], name: 'Café Gloriette', kind: 'кофейня', area: 'Hietzing', lat: 48.1783, lon: 16.3087, g: 'Café Gloriette, Schönbrunn, Wien',
                note: 'Кофейня в павильоне на холме с видом на дворец и город. Подъём занимает 20 минут. Обычно открыта с 9:00 до темноты.' },
    dommayer: { r: 4.5, rc: 3308, why: 'Лучшая оценка рядом с зоопарком: кондитерская Oberlaa в кафе с именем зала, где дебютировал Штраус-сын.', cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [24], name: 'Café Dommayer', kind: 'кондитерская', area: 'Hietzing', lat: 48.1871, lon: 16.2990, g: 'Café Dommayer, Dommayergasse 1, Wien',
                note: 'Кондитерская Oberlaa в Хитцинге, пять минут от входа в зоопарк.' },

    /* ----- added by rating: sights ----- */
    khm:      { cat: 'sight', sec: 'sight', city: 'wien', r: 4.8, rc: 36933, name: 'Kunsthistorisches Museum', kind: 'музей искусства', area: 'Innere Stadt', lat: 48.2037, lon: 16.3618, g: 'Kunsthistorisches Museum Wien',
                why: 'Одна из двух самых высоких оценок среди музеев. Брейгель и египетский зал с мумиями; детям хватит часа.', note: 'Стоит напротив Naturhistorisches Museum. До 19 лет бесплатно.' },
    wienmus:  { cat: 'sight', sec: 'sight', city: 'wien', r: 4.7, rc: 5032, name: 'Wien Museum', kind: 'музей города', area: 'Karlsplatz', lat: 48.1992, lon: 16.3731, g: 'Wien Museum Karlsplatz',
                why: 'Музей истории Вены после большой реконструкции: постоянная экспозиция бесплатная, внутри огромный кит из Пратера и макеты города.', note: 'Рядом с ярмаркой Art Advent, удобно зайти 23-го.' },
    timetr:   { cat: 'sight', sec: 'sight', city: 'wien', r: 4.6, rc: 12139, name: 'Time Travel Vienna', kind: 'аттракцион-музей', area: 'Innere Stadt', lat: 48.2082, lon: 16.3682, g: 'Time Travel Vienna, Habsburgergasse 10A',
                why: 'История города как аттракцион: 5D-кино, бункер, вальс. Около часа под крышей, выручит в дождь.', note: 'Экскурсии идут по времени, билеты онлайн.' },
    zoomk:    { cat: 'sight', sec: 'sight', city: 'wien', r: 4.6, rc: 1896, name: 'ZOOM Kindermuseum', kind: 'детский музей', area: 'MuseumsQuartier', lat: 48.2021, lon: 16.3596, g: 'ZOOM Kindermuseum, MuseumsQuartier, Wien',
                why: 'Детский музей, где всё делают руками. Лучший вариант именно для пяти и восьми лет.', note: 'Только по сеансам, места заканчиваются заранее.', tags: [['book', 'билеты только заранее']] },
    kindm:    { cat: 'sight', sec: 'sight', city: 'wien', r: 4.5, rc: 1644, name: 'Kindermuseum Schloss Schönbrunn', kind: 'детский музей', area: 'Hietzing', lat: 48.1850, lon: 16.3112, g: 'Kindermuseum Schloss Schönbrunn',
                why: 'Можно примерить платья и парики и узнать, как жили императорские дети. В самом дворце, рядом с зоопарком.' },

    /* ----- added by rating: Bratislava food ----- */
    kamzik:   { cat: 'food', sec: 'ba', city: 'ba', ico: 'rest', days: [22], r: 4.5, rc: 4750, name: 'Koliba Kamzík', kind: 'ресторан', area: 'Старый город', lat: 48.1429, lon: 17.1072, g: 'Koliba Kamzík, Zelená 5, Bratislava',
                why: 'Высокая оценка при большом числе отзывов. Деревянная «колиба» с галушками и жареным сыром в двух шагах от главной площади.', note: 'Обычно работает до 23:00.' },
    funki:    { cat: 'food', sec: 'ba', city: 'ba', ico: 'cafe', days: [22], r: 4.6, rc: 1982, name: 'Funki Punki', kind: 'блинная', area: 'Старый город', lat: 48.1444, lon: 17.1055, g: 'Funki Punki pancakes, Klariská 12, Bratislava',
                why: 'Блины со сладкими и сытными начинками. Самый простой способ накормить детей после перелёта.', note: 'Обычно работает с 11:00 до 22:00.' },
    fach:     { cat: 'food', sec: 'ba', city: 'ba', ico: 'cafe', days: [23], r: 4.5, rc: 2090, name: 'FACH', kind: 'пекарня и бистро', area: 'Старый город', lat: 48.1427, lon: 17.1067, g: 'FACH, Ventúrska 10, Bratislava',
                why: 'Пекарня со своим хлебом и хорошим кофе. Запасной вариант для завтрака, если не захочется есть в отеле.', note: 'Обычно открывается в 9:00.' },

    /* ----- added by rating: Vienna restaurants ----- */
    griech:   { cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [23, 26], r: 4.6, rc: 7039, name: 'Griechenbeisl', kind: 'ресторан', area: 'Innere Stadt', lat: 48.2108, lon: 16.3773, g: 'Griechenbeisl, Fleischmarkt 11, Wien',
                why: 'Старейший ресторан Вены, с 1447 года, в одной минуте от отеля. Оценка 4,6 при семи тысячах отзывов.', note: 'Сводчатые залы и венская классика. На 24 и 25 декабря столов нет; на 23-е и 26-е лучше забронировать.', tags: [['book', 'бронь на griechenbeisl.at']] },
    reinth:   { cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [23], r: 4.5, rc: 9129, name: "Reinthaler's Beisl", kind: 'бейсл', area: 'Innere Stadt', lat: 48.2081, lon: 16.3700, g: "Reinthaler's Beisl, Dorotheergasse 2, Wien",
                why: 'Простой венский трактир с домашней едой в двух шагах от Грабена. 4,5 при девяти тысячах отзывов.' },
    schacht:  { cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [23, 26], r: 4.6, rc: 2667, name: 'Schachtelwirt', kind: 'быстрый перекус', area: 'Innere Stadt', lat: 48.2115, lon: 16.3736, g: 'Schachtelwirt, Judengasse 5, Wien',
                why: 'Домашняя австрийская еда в коробочках: быстро, щедро и недорого. Три минуты от отеля.', note: 'Мест мало, удобно взять с собой.' },
    huth:     { cat: 'food', sec: 'rest', sec2: 'xmas', city: 'wien', ico: 'rest', days: [25], r: 4.6, rc: 3300, name: 'Huth Gastwirtschaft', kind: 'ресторан', area: 'Innere Stadt, у Ринга', lat: 48.2044, lon: 16.3754, g: 'Huth Gastwirtschaft, Schellinggasse 5, Wien',
                why: 'Самая высокая оценка среди классических венских ресторанов у Ринга.', note: 'На 25 декабря оставались столы только на 15:15 и 15:30, на 24-е столов нет. Вариант для раннего праздничного ужина.', tags: [['warn', '25-го только 15:15–15:30'], ['book', 'huth-gastwirtschaft.at']] },
    schn1:    { cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [], r: 4.8, rc: 27202, name: 'Schnitzel One', kind: 'шницельная', area: 'Innere Stadt', lat: 48.2060, lon: 16.3706, g: 'Schnitzel One, Neuer Markt 8A, Wien',
                why: 'Самая высокая оценка среди шницельных центра при 27 тысячах отзывов. Я знаю о нём только цифры, поэтому это вариант, а не совет.', note: 'Обычно работает до 23:00.' },
    sixta:    { cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [25], r: 4.9, rc: 2755, name: 'SIXTA', kind: 'бейсл', area: 'Margareten', lat: 48.1939, lon: 16.3596, g: 'SIXTA, Schönbrunner Straße 21, Wien',
                why: 'Самая высокая оценка среди венских ресторанов в подборке. Семейный трактир в 12 минутах пешком от океанариума.' },
    eisern:   { cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [], r: 4.5, rc: 2385, name: 'Zur Eisernen Zeit', kind: 'трактир на рынке', area: 'Нашмаркт', lat: 48.1989, lon: 16.3638, g: 'Zur Eisernen Zeit, Naschmarkt, Wien',
                why: 'Старейший трактир Нашмаркта: гуляш и шницель прямо среди рыночных рядов. У самого рынка оценка всего 3,6, а у трактира 4,5.', note: 'По воскресеньям и в праздники рынок закрыт.' },
    engl:     { cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [25], r: 4.7, rc: 12003, name: 'Zum Englischen Reiter', kind: 'ресторан', area: 'Пратер', lat: 48.2148, lon: 16.4007, g: 'Zum Englischen Reiter, Straße des Ersten Mai 58, Wien',
                why: 'Лучшая оценка в Пратере при 12 тысячах отзывов: рулька и шницель. Заметно выше, чем у Luftburg и Rollercoaster.', note: 'Пять минут от колеса обозрения. Зимой работает.', tags: [['book', 'бронь на сайте ресторана']] },
    joseph2:  { cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [24], r: 4.5, rc: 1844, name: 'Joseph II', kind: 'ресторан у дворца', area: 'Hietzing', lat: 48.1860, lon: 16.3150, g: 'Joseph II. Schloss-Restaurant Schönbrunn',
                why: 'Лучшая оценка у самого дворца: обед в двух минутах от ярмарки.', note: 'В парадном дворе Шёнбрунна, обычно с 10:00.' },

    /* ----- added by rating: Vienna cafes ----- */
    moser:    { cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [23, 26], r: 4.6, rc: 1376, name: 'Café Daniel Moser', kind: 'кофейня', area: 'Innere Stadt', lat: 48.2105, lon: 16.3749, g: 'Café Daniel Moser, Rotenturmstraße 14, Wien',
                why: 'Лучшая оценка среди кофеен рядом с отелем: одна минута пешком, открыто допоздна.' },
    truth:    { cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [23], r: 4.9, rc: 2060, name: 'The Truth', kind: 'кофе', area: 'Innere Stadt', lat: 48.2092, lon: 16.3745, g: 'The Truth Wollzeile, Wollzeile 5, Wien',
                why: 'Самая высокая оценка среди кофеен в подборке: хороший кофе для взрослых в трёх минутах от отеля.', note: 'Мест мало. Обычно с 9:30.' },
    oberlaa:  { cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [23], r: 4.4, rc: 4073, name: 'Kurkonditorei Oberlaa', kind: 'кондитерская', area: 'Innere Stadt', lat: 48.2067, lon: 16.3707, g: 'Kurkonditorei Oberlaa, Neuer Markt 16, Wien',
                why: 'Торты и макаруны, есть где сесть с детьми. Оценка выше, чем у знаменитого Demel (4,2).' },
    gerstk:   { cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [], r: 4.4, rc: 6217, name: 'Gerstner K. u. K. Hofzuckerbäcker', kind: 'кондитерская', area: 'Innere Stadt, у Оперы', lat: 48.2032, lon: 16.3703, g: 'Gerstner K. u. K. Hofzuckerbäcker, Kärntner Straße 51, Wien',
                why: 'Придворная кондитерская с парадными залами напротив Оперы. Оценка выше, чем у Café Sacher (3,9) через дорогу.' },
    vollp:    { cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [26], r: 4.5, rc: 1574, name: 'Vollpension', kind: 'кафе', area: 'Innere Stadt', lat: 48.2049, lon: 16.3722, g: 'Vollpension Generationencafé, Johannesgasse 4A, Wien',
                why: 'Торты здесь пекут бабушки и дедушки по своим рецептам. Самое душевное кафе в центре.' },
    drechsler:{ cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [25], r: 4.5, rc: 2771, name: 'Café Drechsler', kind: 'кофейня', area: 'Нашмаркт', lat: 48.1985, lon: 16.3624, g: 'Café Drechsler, Linke Wienzeile 22, Wien',
                why: 'Современная кофейня с завтраками весь день, десять минут от океанариума.' }
  };

  var SECTIONS = [
    { id: 'sight', title: 'Музеи и достопримечательности' },
    { id: 'market', title: 'Ярмарки' },
    { id: 'xmas', title: 'Ужин 24 и 25 декабря' },
    { id: 'rest', title: 'Вена: рестораны и перекусы' },
    { id: 'cafe', title: 'Вена: кофейни и десерты' },
    { id: 'ba', title: 'Братислава: где поесть' }
  ];

  var DAYS = [
    {
      id: 'plan', dow: 'план', num: 'Всё', title: 'Вся поездка', map: 'route', maps: ['route', 'bratislava', 'wien_wide'],
      routes: [
        { label: 'Братислава → Вена', mode: 'driving', stops: ['marrols', 'mercure'] },
        { label: 'Вена → аэропорт Братиславы', mode: 'driving', stops: ['mercure', 'bts'] }
      ],
      items: [
        { h: 'Перелёты' },
        { t: '22 дек', p: 'bts', title: 'Прилёт в Братиславу', text: 'Вечером 22 декабря.', tags: [['ok', 'куплено']] },
        { t: '26 дек', p: 'bts', title: 'Вылет из Братиславы', text: 'Вечером 26 декабря.', tags: [['ok', 'куплено']] },
        { h: 'Отели' },
        { t: '22–23', p: 'marrols', title: "Marrol's Boutique Hotel", text: 'Tobrucká 4, Братислава. Заезд с 15:00, выезд до 11:00. Два номера, завтрак включён. Отель просит заранее сообщить время приезда. Телефон +421 2 5778 4600.', tags: [['ok', 'бронь есть']] },
        { t: '23–26', p: 'mercure', title: 'Mercure Wien Zentrum', text: 'Fleischmarkt 1a, Вена. Заезд с 15:00, выезд до 12:00. Два номера, оплата на месте. Завтрак за доплату, 26 € с человека. Телефон +43 1 534600.', tags: [['ok', 'бронь есть'], ['warn', 'бесплатная отмена до 12 декабря']] },
        { h: 'Переезды' },
        { t: '23 дек', p: 'marrols', title: 'Братислава → Вена на такси', text: 'Утром, около 80 км и часа в пути. Машину на четверых с чемоданами лучше заказать заранее: такси от отеля, Bolt или трансфер.', tags: [['book', 'заказать машину на 9:30']] },
        { t: '26 дек', p: 'mercure', title: 'Вена → аэропорт Братиславы', text: 'Трансфер или такси от отеля, 60–90 минут. Дешевле прямой автобус Slovak Lines от Wien Hbf, около 70 минут, 8 рейсов в день. Выехать из Вены нужно не позже 15:00.', tags: [['book', 'заказать трансфер или купить билеты']] },
        { h: 'Сделать до поездки' },
        { title: 'Брони и билеты', list: [
          'Ресторан на 24 и 25 декабря. Варианты со свободными столами собраны во вкладке «Места».',
          'Такси из Братиславы в Вену на утро 23 декабря.',
          'Трансфер или автобус в аэропорт на 26 декабря.',
          'Обед 25 декабря в 360° Ocean Sky на крыше океанариума.',
          'Онлайн-билеты: океанариум на утро 25-го, слот miniXplore в Technisches Museum на 26-е, зоопарк на 24-е.',
          'Написать в Marrol’s время приезда: около 19:00.'
        ] },
        { h: 'Праздничный режим' },
        { title: 'Что и когда закрыто', list: [
          '23 декабря обычный день, магазины открыты до 21:00. Это последний день ярмарок Freyung, Karlsplatz, Spittelberg и Am Hof: у них лучшие оценки в городе.',
          '24 декабря магазины и супермаркеты работают только до 13:00. Ярмарки закрываются между 16:00 и 18:30, метро ходит всю ночь.',
          '25 и 26 декабря магазины закрыты. Транспорт ходит по воскресному расписанию.',
          '25 декабря закрыты Technisches Museum и Naturhistorisches Museum. Зоопарк, океанариум и колесо обозрения работают все дни.',
          'Ярмарки в Братиславе закрыты 24 и 25 декабря.',
          'Воду и перекусы купите 23-го или утром 24-го.'
        ] }
      ]
    },
    {
      id: 'd22', dnum: 22, cities: ['ba'], dow: 'вт', num: '22', title: 'Прилёт и вечер в Братиславе', map: 'bratislava', maps: ['bratislava', 'route'],
      routes: [
        { label: 'Аэропорт → отель', mode: 'driving', stops: ['bts', 'marrols'] },
        { label: 'Вечерняя прогулка', mode: 'walking', stops: ['marrols', 'hlavne', 'hviezd', 'marrols'] }
      ],
      items: [
        { t: 'вечер', p: 'bts', title: 'Прилёт в Братиславу', text: 'Получить багаж. До отеля 9 км: Bolt или такси, 15–20 минут.' },
        { t: '19:00', p: 'marrols', title: "Marrol's Boutique Hotel", text: 'Заселение, два номера. Завтрак утром включён.', tags: [['ok', 'бронь есть']] },
        { t: '19:30', p: 'hlavne', title: 'Ярмарка на Hlavné námestie', text: 'Семь минут пешком от отеля. Главная ярмарка у Старой ратуши: локше, лангош, детский пунш. На башню ратуши пускают до 20:00.', tags: [['ok', 'сегодня 10:00–22:00']] },
        { t: '20:15', p: 'hviezd', title: 'Ярмарка на Hviezdoslavovo námestie', text: 'По дороге обратно. Семейная зона с каруселью и лабиринтом.', tags: [['ok', 'сегодня 10:00–22:00']] },
        { t: '21:00', p: 'marrols', title: 'В отель' }
      ]
    },
    {
      id: 'd23', dnum: 23, cities: ['wien'], dow: 'ср', num: '23', title: 'Такси в Вену и ярмарки последнего дня', map: 'wien', maps: ['wien', 'bratislava', 'route', 'wien_wide'],
      note: 'Сегодня последний день четырёх ярмарок с лучшими оценками: Freyung (4,7), Karlsplatz, Spittelberg и Am Hof (по 4,5). Магазины работают как обычно, до 21:00: запаситесь водой и перекусами на праздники.',
      routes: [
        { label: 'Такси Братислава → Вена', mode: 'driving', stops: ['marrols', 'mercure'] },
        { label: 'Днём: собор → Karlsplatz', mode: 'walking', stops: ['mercure', 'steph', 'karls'] },
        { label: 'Вечером: Graben → Am Hof → Freyung', mode: 'walking', stops: ['mercure', 'graben', 'amhof', 'freyung'] }
      ],
      items: [
        { t: '08:00', p: 'marrols', title: 'Завтрак в отеле', text: 'Включён в бронь. Если встанете раньше, Голубая церковь в пяти минутах от отеля.' },
        { t: '09:15', p: 'marrols', title: 'Выселение', text: 'Выезд до 11:00.' },
        { t: '09:30', p: 'marrols', title: 'Такси в Вену', text: 'Около часа в пути, 80 км.', tags: [['book', 'заказать заранее']] },
        { t: '10:45', p: 'mercure', title: 'Mercure Wien Zentrum', text: 'Оставить чемоданы. Заселение с 15:00, но номера могут дать и раньше.', tags: [['ok', 'бронь есть']] },
        { t: '11:00', p: 'steph', title: 'Stephansdom и ярмарка у собора', text: 'Три минуты от отеля. В собор пускают до 11:30 и снова с 13:00 до 16:30, вход в основную часть свободный.', tags: [['ok', 'ярмарка 11:00–21:00']] },
        { t: '12:00', title: 'Обед рядом с отелем', text: 'Griechenbeisl в минуте от отеля (4,6), Lugeck или Figlmüller. Все в списке «Где поесть рядом» ниже.', tags: [['book', 'лучше забронировать']] },
        { t: '13:30', p: 'karls', title: 'Art Advent на Karlsplatz', text: 'Ярмарка ремёсел перед Карлскирхе с детской программой. Пешком по Kärntner Straße мимо Оперы 15 минут, либо одна остановка на U1.', tags: [['ok', 'сегодня 12:00–20:00'], ['book', 'последний день']] },
        { t: '15:00', p: 'mercure', title: 'Заселение и отдых', text: 'U1 от Karlsplatz до Stephansplatz, одна остановка.' },
        { t: '17:00', p: 'graben', title: 'Graben и Kohlmarkt', text: 'Самая нарядная иллюминация города: огромные люстры над улицей. За десертом лучше свернуть в Oberlaa на Neuer Markt.' },
        { t: '17:30', p: 'amhof', title: 'Ярмарка Am Hof', text: 'Ремёсла и хорошая еда на старинной площади.', tags: [['ok', 'сегодня 11:00–21:00'], ['book', 'последний день']] },
        { t: '18:15', p: 'freyung', title: 'Altwiener Christkindlmarkt на Freyung', text: 'Самая старая ярмарка Вены, с 1772 года. Две минуты от Am Hof.', tags: [['ok', 'сегодня 10:00–21:00'], ['book', 'последний день']] },
        { t: '19:00', title: 'Ужин', text: 'С лотков на ярмарках или в ресторане. Если остались силы, до Rathausplatz отсюда семь минут, ярмарка работает до 22:00.' },
        { t: '20:15', p: 'mercure', title: 'В отель', text: 'Пешком 12 минут или одна остановка на U3 от Herrengasse до Stephansplatz.' }
      ]
    },
    {
      id: 'd24', dnum: 24, cities: ['wien'], dow: 'чт', num: '24', title: 'Зоопарк и ярмарка в Шёнбрунне', map: 'schoenbrunn', maps: ['schoenbrunn', 'wien_wide', 'wien'],
      note: 'Сочельник. Магазины работают только до 13:00, ярмарки закрываются между 16:00 и 18:30, вечером открыты немногие рестораны. Метро ходит всю ночь.',
      routes: [
        { label: 'Отель → зоопарк', mode: 'transit', stops: ['mercure', 'zoo'] },
        { label: 'Зоопарк → ярмарка у дворца', mode: 'walking', stops: ['zoo', 'markt', 'u4s'] },
        { label: 'Шёнбрунн → отель', mode: 'transit', stops: ['markt', 'mercure'] }
      ],
      items: [
        { t: '08:30', title: 'Завтрак', text: 'В отеле за 26 € с человека или в кофейне рядом.' },
        { t: '09:15', p: 'schwed', title: 'Метро U4 от Schwedenplatz', text: 'Три минуты от отеля. Зелёная линия идёт до станции Hietzing без пересадок, около 17 минут.' },
        { t: '09:45', p: 'zoo', title: 'Зоопарк Шёнбрунн', text: 'Старейший зоопарк мира: панды, белые медведи, слоны. В холод спасают тёплые павильоны. От метро Hietzing до входа пять минут.', tags: [['ok', 'сегодня 9:00–16:30'], ['book', 'билеты онлайн, без времени']] },
        { t: '13:00', p: 'markt', title: 'Ярмарка перед дворцом', text: 'Через парк 10 минут. Каток, карусель, колесо обозрения, детский поезд. Пообедать можно здесь или в кафе Gerstner со штрудель-шоу.', tags: [['ok', 'сегодня 10:00–16:00']] },
        { t: '14:45', p: 'u4s', title: 'Метро U4 от Schönbrunn', text: 'До Schwedenplatz без пересадок, 15 минут.' },
        { t: '15:30', p: 'mercure', title: 'Отдых в отеле' },
        { t: '17:00', p: 'rathaus', title: 'По желанию: каток на Rathausplatz', text: 'Единственная большая ярмарка, которая в сочельник работает до вечера.', tags: [['ok', 'сегодня 10:00–18:30']] },
        { t: '18:30', title: 'Ужин в сочельник', text: 'Большинство ресторанов закрыто или работает по дорогому праздничному меню. Онлайн на вечер сейчас бронируется только Salm Bräu, на 17:00–17:30. Все варианты ниже и во вкладке «Места».', tags: [['book', 'забронировать заранее']] }
      ]
    },
    {
      id: 'd25', dnum: 25, cities: ['wien'], dow: 'пт', num: '25', title: 'Океанариум, Пратер и каток', map: 'wien', maps: ['wien', 'wien_wide'],
      note: 'Рождество, выходной. Магазины закрыты, транспорт ходит по воскресному расписанию. Technisches Museum и Naturhistorisches Museum сегодня закрыты.',
      routes: [
        { label: 'Отель → океанариум', mode: 'transit', stops: ['mercure', 'hdm'] },
        { label: 'Океанариум → Пратер', mode: 'transit', stops: ['hdm', 'rad'] },
        { label: 'Пратер → отель → каток', mode: 'transit', stops: ['rad', 'mercure', 'rathaus'] }
      ],
      items: [
        { t: '08:30', title: 'Завтрак' },
        { t: '09:30', p: 'hdm', title: 'Haus des Meeres', text: 'Океанариум в бывшей зенитной башне: акулы, тропический зал с обезьянками, смотровая площадка. U3 от Stephansplatz до Neubaugasse, три остановки.', tags: [['ok', 'сегодня 9:00–20:00'], ['book', 'билет онлайн на время']] },
        { t: '12:00', p: 'oceansky', title: 'Обед на крыше: 360° Ocean Sky', text: 'Ресторан над океанариумом с видом на весь город.', tags: [['ok', 'заявлено «365 дней», 8:30–23:00'], ['book', 'бронь на oceansky.at']] },
        { t: '13:30', p: 'rad', title: 'Пратер и колесо обозрения', text: 'Wiener Riesenrad 1897 года, круг занимает около 15 минут. U3 до Stephansplatz, затем U1 до Praterstern.', tags: [['ok', 'сегодня 10:00–22:15']] },
        { t: '14:15', p: 'wmarkt', title: 'Wintermarkt у колеса', text: 'Детский поезд и карусель. Аттракционы Пратера зимой работают не все и зависят от погоды. Если проголодаетесь, лучший ресторан Пратера по оценке: Zum Englischen Reiter (4,7).', tags: [['ok', 'сегодня 11:00–22:00']] },
        { t: '16:00', p: 'mercure', title: 'Отдых в отеле', text: 'U1 от Praterstern до Schwedenplatz, две остановки.' },
        { t: '17:30', p: 'rathaus', title: 'Каток и ярмарка на Rathausplatz', text: 'Коньки дают напрокат. Трамвай 1 от Schwedenplatz или 17 минут пешком.', tags: [['ok', 'сегодня 10:00–22:00']] },
        { t: '19:00', title: 'Рождественский ужин', text: 'Свободные столы на вечер есть в Salm Bräu (18:00–19:00) и в Plachuttas Gasthaus zur Oper (17:00–17:30). Все варианты ниже и во вкладке «Места».', tags: [['book', 'забронировать заранее']] },
        { t: 'запас', p: 'hdmusik', title: 'Если дождь: Haus der Musik', text: 'Интерактивный музей звука, где можно подирижировать Венским филармоническим оркестром.', tags: [['ok', 'сегодня 10:00–22:00']] }
      ]
    },
    {
      id: 'd26', dnum: 26, cities: ['wien'], dow: 'сб', num: '26', title: 'Музей техники и дорога домой', map: 'wien_wide', maps: ['wien_wide', 'schoenbrunn', 'wien', 'route'],
      note: 'День святого Стефана, выходной, магазины закрыты. Вылет вечером, из Вены нужно выехать не позже 15:00.',
      routes: [
        { label: 'Отель → музей', mode: 'transit', stops: ['mercure', 'tmw'] },
        { label: 'Музей → отель', mode: 'driving', stops: ['tmw', 'mercure'] },
        { label: 'Вена → аэропорт Братиславы', mode: 'driving', stops: ['mercure', 'bts'] }
      ],
      items: [
        { t: '08:30', title: 'Завтрак и сборы' },
        { t: '09:20', p: 'mercure', title: 'Выселение', text: 'Выезд до 12:00. Чемоданы оставить в отеле. До музея такси 15–20 минут, либо U4 до Schönbrunn и 10 минут пешком.' },
        { t: '10:00', p: 'tmw', title: 'Technisches Museum Wien', text: 'Музей науки и техники: паровозы, самолёты, опыты, которые можно трогать руками. Для 3–8 лет есть зона miniXplore по слотам. В музее есть кафе.', tags: [['ok', 'сегодня 10:00–18:00'], ['book', 'слот miniXplore онлайн, 2,50 €']] },
        { t: '12:45', p: 'tmw', title: 'Обратно к отелю', text: 'Такси надёжнее всего: в праздник транспорт ходит реже.' },
        { t: '13:15', title: 'Обед у отеля', text: 'Griechenbeisl, Lugeck или что-то из списка ниже.' },
        { t: '14:15', p: 'mercure', title: 'Забрать чемоданы' },
        { t: '14:30', title: 'Выезд в аэропорт', text: 'Трансфер или такси от отеля, 60–90 минут. Дешевле автобус Slovak Lines от Wien Hbf, около 70 минут. Крайний срок выезда из Вены 15:00.', tags: [['book', 'заказать заранее']] },
        { t: '16:15', p: 'bts', title: 'Аэропорт Братиславы' },
        { t: 'вечер', title: 'Вылет домой' },
        { t: 'запас', p: 'nhm', title: 'Ближе к отелю: Naturhistorisches Museum', text: 'Если не хочется ехать далеко в день вылета. Динозавры и метеориты, две остановки на U3 от Stephansplatz.', tags: [['ok', 'сегодня 9:00–18:00']] }
      ]
    },
    {
      id: 'places', dow: 'слой', num: 'Места', title: 'Места по рейтингу', map: 'wien', maps: ['wien', 'wien_wide', 'schoenbrunn', 'bratislava'],
      note: 'Оценки и число отзывов взяты из Google Maps 4 декабря 2026 года. В подборку вошли места с оценкой от 4,3 и хотя бы тысячей отзывов, исключения подписаны. Внутри раздела порядок по оценке. Часы по дням указаны там, где их удалось подтвердить.'
    }
  ];

  return { P: P, DAYS: DAYS, SECTIONS: SECTIONS };
})();
