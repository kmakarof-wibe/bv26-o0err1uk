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
    rathaus: { r: 4.4, rc: 401, why: 'Самая большая ярмарка и единственная с катком. Работает все дни поездки, в сочельник до 18:30.', say: 'Местные считают её самой туристической и многолюдной. Идти стоит ради катка и детских аттракционов, а не ради лотков.', cat: 'market', sec: 'market', city: 'wien', name: 'Christkindlmarkt на Rathausplatz', kind: 'ярмарка', area: 'Innere Stadt', lat: 48.2103, lon: 16.3590, g: 'Wiener Christkindlmarkt, Rathausplatz, Wien',
               note: 'Главная ярмарка Вены. Каток Eistraum с дорожками через парк, карусель, детский поезд. Каток работает в те же часы.',
               hrs: { 23: '10:00–22:00', 24: '10:00–18:30', 25: '10:00–22:00', 26: '10:00–22:00' } },
    steph:   { rnote: 'оценка собора', r: 4.7, rc: 143190, why: 'Собор — главная точка Вены, а ярмарка вокруг него в трёх минутах от отеля и открыта все дни. У самой ярмарки отзывов мало: 4,3 при 16.', cat: 'market', sec: 'market', city: 'wien', name: 'Stephansdom и ярмарка у собора', kind: 'собор и ярмарка', area: 'Innere Stadt', lat: 48.2085, lon: 16.3731, g: 'Stephansdom, Wien',
               note: 'Часы указаны для ярмарки. В собор пускают 9:00–11:30 и 13:00–16:30, 25 и 26 декабря только 13:00–16:30.',
               hrs: { 23: '11:00–21:00', 24: '11:00–16:00', 25: '11:00–19:00', 26: '11:00–19:00' } },
    amhof:   { r: 4.5, rc: 201, why: 'Одна из трёх лучших по оценке ярмарок центра: меньше сувениров, больше ремёсел и еды. В программе не стоит: она в двух минутах от Freyung, зайти можно по пути.', cat: 'market', sec: 'market', city: 'wien', name: 'Ярмарка Am Hof', kind: 'ярмарка', area: 'Innere Stadt', lat: 48.2111, lon: 16.3677, g: 'Weihnachtsmarkt Am Hof, Wien',
               note: 'Ремёсла и хорошая еда на старинной площади.', tags: [['book', 'последний день 23 декабря']],
               hrs: { 23: '11:00–21:00', 24: null, 25: null, 26: null } },
    freyung: { r: 4.7, rc: 166, why: 'Самая высокая оценка среди ярмарок Вены. Маленькая, старинная, без толпы.', cat: 'market', sec: 'market', city: 'wien', name: 'Altwiener Christkindlmarkt, Freyung', kind: 'ярмарка', area: 'Innere Stadt', lat: 48.2116, lon: 16.3652, g: 'Altwiener Christkindlmarkt Freyung, Wien',
               note: 'Самая старая ярмарка Вены, с 1772 года. Кукольный спектакль в 10:00.', tags: [['book', 'последний день 23 декабря']],
               hrs: { 23: '10:00–21:00', 24: null, 25: null, 26: null } },
    karls:   { r: 4.5, rc: 527, why: 'Только ручная работа и органическая еда, для детей солома и мастерские. Одна из трёх лучших по оценке.', say: 'Местный автор обзоров на форуме Rick Steves называет её лучшей для похода с детьми.', cat: 'market', sec: 'market', city: 'wien', name: 'Art Advent на Karlsplatz', kind: 'ярмарка', area: 'Wieden', lat: 48.1992, lon: 16.3708, g: 'Art Advent Karlsplatz, Wien',
               note: 'Ярмарка ремёсел перед Карлскирхе с детской программой.', tags: [['book', 'последний день 23 декабря']],
               hrs: { 23: '12:00–20:00', 24: null, 25: null, 26: null } },
    spittel: { r: 4.5, rc: 604, why: 'Лотки в узких переулках, самая атмосферная. Больше всего отзывов среди ярмарок с оценкой 4,5. Стоит в программе вечером 23-го.', say: 'Гиды и местные хвалят за ремёсла и атмосферу. Она больше про прогулку и покупки, детских аттракционов здесь нет.', cat: 'market', sec: 'market', city: 'wien', name: 'Ярмарка на Spittelberg', kind: 'ярмарка', area: 'Neubau', lat: 48.2028, lon: 16.3554, g: 'Weihnachtsmarkt am Spittelberg, Wien',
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
    flagship: { say: 'На Reddit его называют туристическим, но приличным: кухня ровная, зал удобный. За словацкой едой местные чаще советуют Meštiansky pivovar.', r: 4.3, rc: 11395, why: 'Больше всего отзывов в городе. Громадный зал, где дети никому не мешают, и классические галушки.', cat: 'food', sec: 'ba', city: 'ba', ico: 'rest', days: [22], name: 'Bratislava Flagship', kind: 'ресторан', area: 'Братислава', lat: 48.1461, lon: 17.1103, g: 'Bratislava Flagship Restaurant, Námestie SNP 8',
                note: 'Огромный зал в бывшем театре, брынзовые галушки. С детьми удобнее всего.', hrs: { 22: '11:00–22:00', 23: '11:00–22:00' } },
    modra:    { say: 'На Reddit почти не упоминают; похоже, сюда ходят в основном туристы. Оценка в Google при этом высокая.', r: 4.5, rc: 2014, why: 'Лучшая оценка среди словацких ресторанов с тысячами отзывов. Погребок под замком для спокойного ужина.', cat: 'food', sec: 'ba', city: 'ba', ico: 'rest', days: [22], name: 'Modrá Hviezda', kind: 'ресторан', area: 'под Градом', lat: 48.1417, lon: 17.1033, g: 'Modrá Hviezda, Beblavého 14, Bratislava',
                note: 'Уютный погребок под Градом, словацкая кухня.', tags: [['book', 'нужна бронь']], hrs: { 22: '17:30–22:00', 23: '17:30–22:00' } },
    zylinder: { say: 'Самые ровные отзывы на Reddit среди ресторанов центра: около девяти обсуждений, почти все хвалят.', r: 4.3, rc: 1770, why: 'Стоит прямо на площади с ярмаркой, пять минут от отеля. Удобно, если дети устали.', cat: 'food', sec: 'ba', city: 'ba', ico: 'rest', days: [22], name: 'Zylinder', kind: 'ресторан', area: 'Братислава', lat: 48.1419, lon: 17.1077, g: 'Zylinder Café Restaurant, Hviezdoslavovo námestie 19, Bratislava',
                note: 'Пресбургско-венская кухня прямо у ярмарки, пять минут от отеля. Обычные часы 11:00–23:00.' },

    /* ----- Christmas dinner options (availability read from booking widgets on 4 Dec, table for four) ----- */
    salm:     { say: 'На r/wien его чаще называют туристическим; меньшинство защищает. Это надёжный запасной вариант со свободными столами, а не лучший ужин в городе.', r: 4.3, rc: 14039, why: 'Самый простой вариант на 25-е: 8 декабря стол на четверых бронировался онлайн на любое время. Шумно, просторно, с детьми спокойно.', cat: 'food', sec: 'xmas', city: 'wien', ico: 'rest', days: [24, 25], name: 'Salm Bräu', kind: 'пивной ресторан', area: 'Landstraße, у Бельведера', lat: 48.1964, lon: 16.3813, g: 'Salm Bräu, Rennweg 8, Wien',
                note: 'Шумный зал при пивоварне: шницель, рёбра, детям можно не шептать. На 8 декабря: 25-го свободно любое время с 11:00 до 22:00. 24-го вечер уже занят, последний стол на 16:30 (до 18:00). Трамвай 71, около 20 минут от отеля.',
                tags: [['ok', '25-го свободно весь вечер'], ['warn', '24-го только до 16:30'], ['book', 'онлайн на salmbraeu.com · +43 1 799 599 2']], hrs: { 23: '11:00–23:30', 24: '11:00–23:30', 25: '11:00–23:30', 26: '11:00–23:30' } },
    plachoper:{ say: 'На Reddit почти не упоминают. В читательском голосовании журнала Falstaff (по пересказу на форуме путешественников) его шницель был первым.', r: 4.2, rc: 8512, why: 'Дом венского шницеля в 10 минутах пешком от отеля, открыт оба вечера. Свободны только ранние столы, на вечер лист ожидания.', cat: 'food', sec: 'xmas', city: 'wien', ico: 'rest', days: [24, 25], name: 'Plachuttas Gasthaus zur Oper', kind: 'ресторан', area: 'Innere Stadt, у Оперы', lat: 48.2036, lon: 16.3711, g: 'Plachuttas Gasthaus zur Oper, Walfischgasse 5, Wien',
                note: 'На 8 декабря, стол на четверых. 24-го свободно до 16:45 (стол до 17:45), с 17:15 до 22:15 лист ожидания. 25-го свободно 14:30–16:30 (стол до 17:30) и с 21:00, на 18:30–19:45 лист ожидания. Бронь с гарантией картой, неявка 30 € с человека. Детские стулья есть, коляски внутрь нельзя.',
                tags: [['ok', 'ранний ужин: 24-го до 16:45, 25-го до 16:30'], ['warn', 'вечером лист ожидания'], ['book', 'онлайн на plachutta-oper.at · +43 1 512 22 51']] },
    plachwoll:{ say: 'Мнения смешанные: тафельшпиц хвалят, шницель здесь брать не советуют. Жалуются на цены и навязчивые чаевые.', r: 4.3, rc: 15189, why: 'Главный адрес тафельшпица в Вене и больше всего отзывов в списке. Вечера заняты, годится на обед.', cat: 'food', sec: 'xmas', city: 'wien', ico: 'rest', days: [24, 25], name: 'Plachutta Wollzeile', kind: 'ресторан', area: 'Innere Stadt', lat: 48.2076, lon: 16.3788, g: 'Plachutta Wollzeile, Wollzeile 38, Wien',
                note: 'Главный адрес тафельшпица, пять минут от отеля. Вечера заняты: 24-го свободно только 11:30–12:00 и 15:00, на вечер лист ожидания. 25-го свободно 11:30 и 22:00. Подходит для праздничного обеда.',
                tags: [['warn', 'вечером только лист ожидания'], ['book', 'plachutta.at · +43 1 512 15 77']] },
    wwirt:    { say: 'На Reddit мнений нет. Путеводитель vienna-unwrapped называет его хорошим вариантом традиционного ужина в сочельник.', r: 4.4, rc: 869, why: 'Первый, кому стоит звонить на 24-е: домашняя венская кухня, вечер сочельника открыт, меню втрое дешевле гостиничных.', cat: 'food', sec: 'xmas', city: 'wien', ico: 'rest', days: [24, 25], name: 'Wiener Wirtschaft', kind: 'ресторан', area: 'Wieden', lat: 48.1952, lon: 16.3675, g: 'Wiener Wirtschaft, Wiedner Hauptstraße 27, Wien',
                note: 'При отеле Erzherzog Rainer, около 15 минут от отеля. Рождественское меню из четырёх блюд за 75 € с человека (с вином +30 €), детской цены на сайте нет: спросите. 24-го вход с 17:30 до 19:30. 25 и 26 декабря то же меню в обычные часы. Онлайн эти даты закрыты, бронь по телефону; наличие столов неизвестно.',
                tags: [['ok', 'открыт вечером 24-го'], ['book', 'звонить: +43 1 22 111 364']], hrs: { 24: '17:30–19:30 вход' } },
    sacher:   { say: 'Ресторан не обсуждают. Про кафе Sacher пишут, что торт переоценён.', rnote: 'Rote Bar', r: 4.7, rc: 997, why: 'Лучшая оценка в списке и самый торжественный зал. Цена соответствующая.', cat: 'food', sec: 'xmas', city: 'wien', ico: 'rest', days: [24, 25], name: 'Hotel Sacher: Rote Bar и Grüne Bar', kind: 'ресторан', area: 'Innere Stadt, у Оперы', lat: 48.2039, lon: 16.3698, g: 'Hotel Sacher Wien, Philharmoniker Straße 4, Wien',
                note: 'Самый парадный вариант. 24-го пять блюд за 445 € с человека, 25-го четыре блюда за 325 €. Детское меню 59 € (6–12 лет). Наличие столов не проверялось.',
                tags: [['warn', 'очень дорого'], ['book', 'sacher.com']], hrs: { 24: '18:00–19:30 вход', 25: '12:30–15:00, 18:00–22:00' } },

    /* ----- Christmas dinner: added 8 Dec 2026 from the restaurants' own pages ----- */
    guesth:   { cat: 'food', sec: 'xmas', city: 'wien', ico: 'rest', days: [24], r: 4.5, rc: 1265, name: 'Brasserie The Guesthouse', kind: 'брассери', area: 'Innere Stadt, за Альбертиной', lat: 48.2051419, lon: 16.3690076, g: 'The Guesthouse Vienna Brasserie, Führichgasse 10, Wien',
                why: 'Открыта вечером 24-го, 11 минут пешком от отеля. Современная брассери с венской кухней, спокойнее пивных залов.', note: 'В сочельник только рождественское меню, два захода: 17:30–20:00 или 20:30–23:30. Цена на сайте не указана, детского меню в описании нет: спросите при брони. Наличие столов неизвестно.',
                tags: [['ok', 'открыта вечером 24-го'], ['book', '+43 1 512 13 20 15 · brasserie@theguesthouse.at']], hrs: { 24: '17:30–23:30, по меню' } },
    bernard:  { cat: 'food', sec: 'xmas', city: 'wien', ico: 'rest', days: [24, 25], r: 4.4, rc: 2198, name: 'Chez Bernard', kind: 'ресторан на крыше', area: 'Mariahilf, Hotel Motto', lat: 48.1982, lon: 16.3508, g: 'Chez Bernard, Hotel Motto, Mariahilfer Straße 71A, Wien',
                why: 'Единственный найденный вариант, где вечером 24-го можно заказывать по обычному меню, без обязательного праздничного набора. С детьми это удобнее и дешевле.', note: 'Седьмой этаж отеля Motto, французская кухня с венским акцентом. По данным topwien на 22 ноября: 24-го с 17:00 обычное меню, столы с 20:00 уже заняты, то есть реально только ранний вечер. 25–27 декабря ужин с 17:30, кухня до 23:00. U3 до Neubaugasse, три остановки от Stephansplatz.',
                tags: [['ok', '24-го с 17:00 по обычному меню'], ['book', 'звонить: +43 1 581 46 00']], hrs: { 24: 'ужин с 17:00', 25: 'ужин с 17:30' } },
    stefanie: { cat: 'food', sec: 'xmas', city: 'wien', ico: 'rest', days: [25], r: 4.7, rc: 287, name: 'Restaurant Stefanie', kind: 'ресторан при отеле', area: 'Leopoldstadt, Taborstraße', lat: 48.214461, lon: 16.380321, g: 'Restaurant Stefanie, Taborstraße 12, Wien',
                why: 'Ближайший к отелю вариант на 25-е: семь минут пешком. Рождественский буфет из венской классики, дети выбирают сами.', note: 'Буфет 25 декабря с 18:00, вход до 19:30, 99 € с человека с аперитивом и живым фортепиано. Детская цена на сайте не указана: спросите. 24 декабря буфет только для гостей отеля. Отзывов в Google мало.',
                tags: [['ok', '25-го буфет с 18:00'], ['warn', '24-го только для гостей отеля'], ['book', 'онлайн на hotelstefanie.wien · +43 1 211 50 423']], hrs: { 25: '18:00, вход до 19:30' } },

    /* ----- food: Vienna, Innere Stadt ----- */
    lugeck:   { say: 'Сдержанно хвалят как более удобную замену Figlmüller: нет очереди, есть шницель из телятины. Недёшево.', r: 4.3, rc: 10610, why: 'Большой зал, куда попасть проще, чем в Figlmüller той же семьи. Две минуты от отеля.', cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [23, 26], name: 'Lugeck', kind: 'ресторан', area: 'Innere Stadt', lat: 48.2097, lon: 16.3752, g: 'Lugeck, Lugeck 4, Wien',
                note: 'Просторный ресторан семьи Figlmüller с венской классикой, две минуты от отеля. На 24 и 25 декабря онлайн-бронь закрыта.', hrs: { 23: '11:30–24:00' } },
    figl:     { say: 'Самая частая характеристика на r/wien: туристическая ловушка. Шницель и картофельный салат хорошие, но очередь того не стоит. Вместо него советуют Gmoakeller и Pöschl.', r: 4.3, rc: 7912, why: 'Самый известный шницель Вены. Оценка не выше соседей: идти стоит ради самого шницеля и только с бронью.', cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [23, 26], name: 'Figlmüller, Wollzeile', kind: 'ресторан', area: 'Innere Stadt', lat: 48.2092, lon: 16.3745, g: 'Figlmüller Wollzeile, Wollzeile 5, Wien',
                note: 'Тот самый шницель больше тарелки. Три минуты от отеля.', tags: [['book', 'бронь сильно заранее']], hrs: { 23: '11:00–22:30' } },
    trzes:    { say: 'Сдержанно хвалят как венскую институцию; часть местных предпочитает Duran.', r: 4.7, rc: 2854, why: 'Лучшая оценка среди быстрых перекусов: маленькие бутерброды, которые в Вене едят с 1902 года.', cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [23], name: 'Trześniewski', kind: 'быстрый перекус', area: 'Innere Stadt', lat: 48.2080, lon: 16.3702, g: 'Trześniewski, Dorotheergasse 1, Wien',
                note: 'Крошечные бутерброды с намазками, едят стоя.', hrs: { 23: '8:30–19:30', 24: null } },
    kameel:   { say: 'Упоминают редко, но по-доброму.', r: 4.3, rc: 6487, why: 'Сюда венцы заходят на бокал и мини-бутерброды с 1618 года. Рядом с ярмаркой Am Hof.', cat: 'food', sec: 'cafe', city: 'wien', ico: 'bar', days: [23], name: 'Zum Schwarzen Kameel', kind: 'бар', area: 'Innere Stadt', lat: 48.2100, lon: 16.3683, g: 'Zum Schwarzen Kameel, Bognergasse 5, Wien',
                note: 'Бокал вина и бутерброды у стойки, рядом с ярмаркой Am Hof. Скорее для взрослых.', hrs: { 23: '8:00–24:00', 24: '8:00–14:00', 25: null } },
    zanoni:   { say: 'На Reddit не упоминают вовсе.', r: 4.4, rc: 10621, why: 'Десять тысяч отзывов: главное мороженое центра, работает и зимой, две минуты от отеля.', cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [26], name: 'Zanoni & Zanoni', kind: 'джелато', area: 'Innere Stadt', lat: 48.2099, lon: 16.3745, g: 'Zanoni & Zanoni, Lugeck 7, Wien',
                note: 'Мороженое и вафли в двух минутах от отеля.', hrs: { 23: '12:00–21:00' } },

    /* ----- food: Rathaus and MuseumsQuartier ----- */
    landtmann:{ say: 'Отзывы прохладные: красиво, дорого, много туристов; хвалят штрудель. Местные чаще называют Sperl, Prückel и Korb.', r: 4.4, rc: 22052, why: '22 тысячи отзывов при оценке 4,4: самая надёжная из больших кофеен. Стоит у катка, пускают без брони.', cat: 'food', sec: 'cafe', sec2: 'xmas', city: 'wien', ico: 'cafe', days: [24, 25], name: 'Café Landtmann', kind: 'кофейня', area: 'у Rathausplatz', lat: 48.2116, lon: 16.3615, g: 'Café Landtmann, Universitätsring 4, Wien',
                note: 'Классическая кофейня прямо у ярмарки на Rathausplatz, в меню есть шницель. С четверга по воскресенье после 11:00 столики не бронируют, так что 25-го это запасной вариант без брони, после катка. 24-го закрывается в 16:00.', hrs: { 23: '7:30–24:00', 24: '7:30–16:00', 25: '7:30–24:00' } },
    glacis:   { say: 'Хвалят. Советуют бронировать сильно заранее; шницель здесь дорогой.', r: 4.4, rc: 5660, why: 'Спокойный зал и сад за MuseumsQuartier, хорошая венская кухня без туристической суеты.', cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [23], name: 'Glacis Beisl', kind: 'ресторан', area: 'MuseumsQuartier', lat: 48.2034, lon: 16.3572, g: 'Glacis Beisl, Breite Gasse 4, Wien',
                note: 'Венская классика в саду MuseumsQuartier, три минуты от ярмарки на Spittelberg. Бронь по телефону.', hrs: { 23: '12:00–24:00' } },

    /* ----- food: Mariahilf ----- */
    oceansky: { say: 'Мнения разные: вид и штрудель хвалят, есть отзыв про очень плохое обслуживание.', r: 4.3, rc: 4021, why: 'Сюда идут за видом на 360 градусов, а не за кухней. Удобно: это тот же дом, что и океанариум.', cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [25], name: '360° Ocean Sky', kind: 'ресторан', area: 'Mariahilf', lat: 48.1974, lon: 16.3533, g: '360° Ocean Sky, Fritz-Grünbaum-Platz 1, Wien',
                note: 'Ресторан на крыше океанариума с круговым видом на город. Заявлено «365 дней в году», билет в океанариум не нужен.', tags: [['book', 'бронь на oceansky.at']],
                hrs: { 23: '8:30–23:00', 25: '8:30–23:00', 26: '8:30–23:00' } },

    /* ----- food: Prater ----- */
    roller:   { say: 'На r/wien его дружно называют туристической ловушкой. Идти стоит только ради аттракциона для детей.', r: 4.3, rc: 26879, why: 'Это аттракцион, а не кухня: еда съезжает к столу по рельсам. Детям запомнится.', cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [25], name: 'Rollercoaster Restaurant', kind: 'ресторан', area: 'Пратер', lat: 48.2175, lon: 16.3969, g: 'Rollercoaster Restaurant, Riesenradplatz 6, Wien',
                note: 'Еда приезжает к столу по рельсам. Детям понравится больше всего. На 25 декабря бронируется праздничное меню.', tags: [['book', 'бронь заранее']], hrs: { 23: '12:00–22:30' } },
    luftburg: { say: 'Хвалят именно для семей: крытая игровая зона и детские стулья. Еда обычная, цены выше средних.', r: 4.3, rc: 8387, why: 'Заявлено «открыто каждый день», есть детская зона. Запасной вариант в Пратере.', cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [25], name: 'Luftburg Kolarik', kind: 'ресторан', area: 'Пратер', lat: 48.2131, lon: 16.4035, g: 'Luftburg Kolarik im Prater, Wien',
                note: 'Рулька и органическая кухня, детская зона. Заявлено «открыто каждый день», в праздники 11:00–23:00.', tags: [['book', 'бронь только онлайн']], hrs: { 25: '11:00–23:00', 26: '11:00–23:00' } },

    /* ----- food: Schönbrunn ----- */
    gerstner: { r: 4.4, rc: 2068, why: 'Штрудель-шоу в старой дворцовой пекарне: детям показывают, как тянут тесто, и дают попробовать.', cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [24], name: 'Gerstner в Шёнбрунне', kind: 'кафе, штрудель-шоу', area: 'Hietzing', lat: 48.1860, lon: 16.3141, g: 'Gerstner K. u. K. Hofzuckerbäcker Schloss Schönbrunn',
                note: 'Штрудель-шоу в 11:00, 12:00, 15:00 и 16:00: 19,90 € со штруделем и напитком. 24 декабря последнее шоу в 15:00.', hrs: { 23: '10:00–20:00', 24: '10:00–16:00' } },
    gloriette:{ say: 'Отзывы нейтральные: сюда идут за видом.', r: 4.4, rc: 11029, why: 'Кофе с лучшим видом на дворец и город. В гору идти 20 минут, зато 11 тысяч отзывов.', cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [24], name: 'Café Gloriette', kind: 'кофейня', area: 'Hietzing', lat: 48.1783, lon: 16.3087, g: 'Café Gloriette, Schönbrunn, Wien',
                note: 'Кофейня в павильоне на холме с видом на дворец и город. Подъём занимает 20 минут. Обычно открыта с 9:00 до темноты.' },
    dommayer: { say: 'Хвалят. По воскресеньям и в праздники советуют бронировать.', r: 4.5, rc: 3308, why: 'Лучшая оценка рядом с зоопарком: кондитерская Oberlaa в кафе с именем зала, где дебютировал Штраус-сын.', cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [24], name: 'Café Dommayer', kind: 'кондитерская', area: 'Hietzing', lat: 48.1871, lon: 16.2990, g: 'Café Dommayer, Dommayergasse 1, Wien',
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
    kamzik:   { say: 'Хвалят примерно в восьми обсуждениях: галушки и жареный сыр без туристических цен.', cat: 'food', sec: 'ba', city: 'ba', ico: 'rest', days: [22], r: 4.5, rc: 4750, name: 'Koliba Kamzík', kind: 'ресторан', area: 'Старый город', lat: 48.1429, lon: 17.1072, g: 'Koliba Kamzík, Zelená 5, Bratislava',
                why: 'Высокая оценка при большом числе отзывов. Деревянная «колиба» с галушками и жареным сыром в двух шагах от главной площади.', note: 'Обычно работает до 23:00.' },
    funki:    { say: 'На Reddit почти не обсуждают, выбор держится на оценке Google.', cat: 'food', sec: 'ba', city: 'ba', ico: 'cafe', days: [22], r: 4.6, rc: 1982, name: 'Funki Punki', kind: 'блинная', area: 'Старый город', lat: 48.1444, lon: 17.1055, g: 'Funki Punki pancakes, Klariská 12, Bratislava',
                why: 'Блины со сладкими и сытными начинками. Самый простой способ накормить детей после перелёта.', note: 'Обычно работает с 11:00 до 22:00.' },
    fach:     { say: 'Хвалят примерно в пяти обсуждениях за хлеб и завтраки.', cat: 'food', sec: 'ba', city: 'ba', ico: 'cafe', days: [23], r: 4.5, rc: 2090, name: 'FACH', kind: 'пекарня и бистро', area: 'Старый город', lat: 48.1427, lon: 17.1067, g: 'FACH, Ventúrska 10, Bratislava',
                why: 'Пекарня со своим хлебом и хорошим кофе. Запасной вариант для завтрака, если не захочется есть в отеле.', note: 'Обычно открывается в 9:00.' },

    /* ----- added by rating: Vienna restaurants ----- */
    griech:   { say: 'На Reddit почти не обсуждают: местные его не советуют и не ругают. Высокая оценка держится на туристах.', cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [23, 26], r: 4.6, rc: 7039, name: 'Griechenbeisl', kind: 'ресторан', area: 'Innere Stadt', lat: 48.2108, lon: 16.3773, g: 'Griechenbeisl, Fleischmarkt 11, Wien',
                why: 'Старейший ресторан Вены, с 1447 года, в одной минуте от отеля. Оценка 4,6 при семи тысячах отзывов.', note: 'Сводчатые залы и венская классика. На 24 и 25 декабря столов нет; на 23-е и 26-е лучше забронировать.', tags: [['book', 'бронь на griechenbeisl.at']] },
    reinth:   { say: 'Хвалят как трактир для своих с честными ценами. У Reinthaler три адреса, этот на Dorotheergasse.', cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [23], r: 4.5, rc: 9129, name: "Reinthaler's Beisl", kind: 'бейсл', area: 'Innere Stadt', lat: 48.2081, lon: 16.3700, g: "Reinthaler's Beisl, Dorotheergasse 2, Wien",
                why: 'Простой венский трактир с домашней едой в двух шагах от Грабена. 4,5 при девяти тысячах отзывов.' },
    schacht:  { say: 'Три коротких положительных упоминания.', cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [23, 26], r: 4.6, rc: 2667, name: 'Schachtelwirt', kind: 'быстрый перекус', area: 'Innere Stadt', lat: 48.2115, lon: 16.3736, g: 'Schachtelwirt, Judengasse 5, Wien',
                why: 'Домашняя австрийская еда в коробочках: быстро, щедро и недорого. Три минуты от отеля.', note: 'Мест мало, удобно взять с собой.' },
    huth:     { say: 'Хвалят как замену Plachutta: и тафельшпиц, и шницель.', cat: 'food', sec: 'rest', sec2: 'xmas', city: 'wien', ico: 'rest', days: [25], r: 4.6, rc: 3300, name: 'Huth Gastwirtschaft', kind: 'ресторан', area: 'Innere Stadt, у Ринга', lat: 48.2044, lon: 16.3754, g: 'Huth Gastwirtschaft, Schellinggasse 5, Wien',
                why: 'Самая высокая оценка среди классических венских ресторанов у Ринга.', note: 'На 25 декабря оставались столы только на 15:15 и 15:30, на 24-е столов нет. Вариант для раннего праздничного ужина.', tags: [['warn', '25-го только 15:15–15:30'], ['book', 'huth-gastwirtschaft.at']] },
    schn1:    { say: 'Внятных отзывов местных нет: на Reddit о нём только спрашивают.', cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [], r: 4.8, rc: 27202, name: 'Schnitzel One', kind: 'шницельная', area: 'Innere Stadt', lat: 48.2060, lon: 16.3706, g: 'Schnitzel One, Neuer Markt 8A, Wien',
                why: 'Самая высокая оценка среди шницельных центра при 27 тысячах отзывов. Я знаю о нём только цифры, поэтому это вариант, а не совет.', note: 'Обычно работает до 23:00.' },
    sixta:    { say: 'Два положительных упоминания.', cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [25], r: 4.9, rc: 2755, name: 'SIXTA', kind: 'бейсл', area: 'Margareten', lat: 48.1939, lon: 16.3596, g: 'SIXTA, Schönbrunner Straße 21, Wien',
                why: 'Самая высокая оценка среди венских ресторанов в подборке. Семейный трактир в 12 минутах пешком от океанариума.' },
    eisern:   { cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [], r: 4.5, rc: 2385, name: 'Zur Eisernen Zeit', kind: 'трактир на рынке', area: 'Нашмаркт', lat: 48.1989, lon: 16.3638, g: 'Zur Eisernen Zeit, Naschmarkt, Wien',
                why: 'Старейший трактир Нашмаркта: гуляш и шницель прямо среди рыночных рядов. У самого рынка оценка всего 3,6, а у трактира 4,5.', note: 'По воскресеньям и в праздники рынок закрыт.' },
    engl:     { say: 'Одно нейтральное упоминание как запасной вариант в Пратере. Знаменитый Schweizerhaus по соседству зимой закрыт.', cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [25], r: 4.7, rc: 12003, name: 'Zum Englischen Reiter', kind: 'ресторан', area: 'Пратер', lat: 48.2148, lon: 16.4007, g: 'Zum Englischen Reiter, Straße des Ersten Mai 58, Wien',
                why: 'Лучшая оценка в Пратере при 12 тысячах отзывов: рулька и шницель. Заметно выше, чем у Luftburg и Rollercoaster.', note: 'Пять минут от колеса обозрения. Зимой работает.', tags: [['book', 'бронь на сайте ресторана']] },
    joseph2:  { cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [24], r: 4.5, rc: 1844, name: 'Joseph II', kind: 'ресторан у дворца', area: 'Hietzing', lat: 48.1860, lon: 16.3150, g: 'Joseph II. Schloss-Restaurant Schönbrunn',
                why: 'Лучшая оценка у самого дворца: обед в двух минутах от ярмарки.', note: 'В парадном дворе Шёнбрунна, обычно с 10:00.' },

    /* ----- added by rating: Vienna cafes ----- */
    moser:    { say: 'На Reddit не упоминают.', cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [26], r: 4.6, rc: 1376, name: 'Café Daniel Moser', kind: 'кофейня', area: 'Innere Stadt', lat: 48.2105, lon: 16.3749, g: 'Café Daniel Moser, Rotenturmstraße 14, Wien',
                why: 'Лучшая оценка среди кофеен рядом с отелем: одна минута пешком, открыто допоздна.' },
    truth:    { say: 'Два упоминания вскользь.', cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [23], r: 4.9, rc: 2060, name: 'The Truth', kind: 'кофе', area: 'Innere Stadt', lat: 48.2092, lon: 16.3745, g: 'The Truth Wollzeile, Wollzeile 5, Wien',
                why: 'Самая высокая оценка среди кофеен в подборке: хороший кофе для взрослых в трёх минутах от отеля.', note: 'Мест мало. Обычно с 9:30.' },
    oberlaa:  { say: 'Самая хвалимая кондитерская на r/wien: 55 комментариев в 14 обсуждениях. Местные ходят сюда сами.', cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [23], r: 4.4, rc: 4073, name: 'Kurkonditorei Oberlaa', kind: 'кондитерская', area: 'Innere Stadt', lat: 48.2067, lon: 16.3707, g: 'Kurkonditorei Oberlaa, Neuer Markt 16, Wien',
                why: 'Торты и макаруны, есть где сесть с детьми. Оценка выше, чем у знаменитого Demel (4,2).' },
    gerstk:   { say: 'Хвалят: лучший торт «Эстерхази» в городе. Садиться советуют на верхнем этаже, в выходные бронировать.', cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [], r: 4.4, rc: 6217, name: 'Gerstner K. u. K. Hofzuckerbäcker', kind: 'кондитерская', area: 'Innere Stadt, у Оперы', lat: 48.2032, lon: 16.3703, g: 'Gerstner K. u. K. Hofzuckerbäcker, Kärntner Straße 51, Wien',
                why: 'Придворная кондитерская с парадными залами напротив Оперы. Оценка выше, чем у Café Sacher (3,9) через дорогу.' },
    vollp:    { say: 'Хвалят за идею и торты. В одном отзыве 2023 года писали, что время за столом ограничено.', cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [26], r: 4.5, rc: 1574, name: 'Vollpension', kind: 'кафе', area: 'Innere Stadt', lat: 48.2049, lon: 16.3722, g: 'Vollpension Generationencafé, Johannesgasse 4A, Wien',
                why: 'Торты здесь пекут бабушки и дедушки по своим рецептам. Самое душевное кафе в центре.' },
    drechsler:{ say: 'На Reddit не упоминают. По данным Falter, теперь работает только днём.', cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [], r: 4.5, rc: 2771, name: 'Café Drechsler', kind: 'кофейня', area: 'Нашмаркт', lat: 48.1985, lon: 16.3624, g: 'Café Drechsler, Linke Wienzeile 22, Wien',
                why: 'Современная кофейня с завтраками весь день, десять минут от океанариума.' },

    /* ----- added from Reddit and local guides (read 5 Dec 2026): Bratislava ----- */
    mestian:  { cat: 'food', sec: 'ba', city: 'ba', ico: 'rest', days: [22], r: 4.5, rc: 4747, name: 'Meštiansky pivovar', kind: 'пивной ресторан', area: 'Старый город', lat: 48.146978, lon: 17.1081552, g: 'Meštiansky pivovar, Drevená 8, Bratislava',
                why: 'Сюда местные отправляют за словацкой кухней вместо туристических залов: своё пиво, галушки, рулька.', say: 'Около восьми обсуждений на Reddit: еду приносят быстро, обслуживание бывает резким.', note: 'Пять минут от главной площади. Обычные часы: вторник–суббота 11:00–23:00, есть онлайн-бронь.' },
    gatto:    { cat: 'food', sec: 'ba', city: 'ba', ico: 'rest', days: [22], r: 4.7, rc: 5456, name: 'Gatto Matto, Panská', kind: 'итальянский ресторан', area: 'Старый город', lat: 48.142329, lon: 17.107469, g: 'Gatto Matto Panská, Panská 17, Bratislava',
                why: 'Самая высокая оценка среди ресторанов центра при пяти тысячах отзывов. Паста и пицца: беспроигрышно для детей после перелёта.', say: 'Около шести обсуждений на Reddit, советуют пасту.', note: 'В минуте от ярмарки на Hviezdoslavovo. Обычные часы: ежедневно 11:00–22:00.' },
    mondieu:  { cat: 'food', sec: 'ba', city: 'ba', ico: 'cafe', days: [22], r: 4.3, rc: 1521, name: 'Mondieu', kind: 'шоколадное кафе', area: 'Старый город', lat: 48.1435605, lon: 17.1105494, g: 'Mondieu, Laurinská 7, Bratislava',
                why: 'Густой горячий шоколад: хорошая награда детям после ярмарки, три минуты от главной площади.', say: 'Два-три упоминания на Reddit и совет местного блогера.', note: 'По будням, по неподтверждённым данным, работает до 21:00.' },
    otto:     { cat: 'food', sec: 'ba', city: 'ba', ico: 'rest', days: [22, 23], r: 4.5, rc: 1334, name: 'Otto!', kind: 'бистро', area: 'Братислава', lat: 48.1444185, lon: 17.117999, g: 'Otto!, Grösslingová 26, Bratislava',
                why: 'Уютное бистро в семи минутах от отеля, в стороне от туристических улиц. Утром годится для завтрака.', say: 'Около четырёх обсуждений на Reddit: хвалят кухню и вино.', note: 'Обычные часы по будням: 8:00–15:00 и 17:00–22:00.' },

    /* ----- added from Reddit and local guides: Vienna restaurants ----- */
    gmoa:     { cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [23], r: 4.5, rc: 4053, name: 'Gmoakeller', kind: 'венский трактир', area: 'Landstraße, у Konzerthaus', lat: 48.2004539, lon: 16.3785907, g: 'Gmoakeller, Am Heumarkt 25, Wien',
                why: 'Главный ответ r/wien на вопрос, куда идти вместо Figlmüller: старый венский трактир со шницелем из телятины.', say: 'Самый сильный сигнал во всём исследовании: 16 обсуждений, включая самый популярный комментарий «идите сюда, а не в Figlmüller».',
                note: 'По воскресеньям и праздникам закрыт, то есть 25 и 26 декабря не работает; про 24-е на сайте ничего нет. Ваш день здесь 23-е. От ярмарки на Karlsplatz восемь минут пешком.', tags: [['book', 'бронь заранее: gmoakeller.at']], hrs: { 25: null, 26: null } },
    poeschl:  { cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [23], r: 4.4, rc: 3601, name: 'Gasthaus Pöschl', kind: 'бейсл', area: 'Innere Stadt', lat: 48.2066898, lon: 16.373828, g: 'Gasthaus Pöschl, Weihburggasse 17, Wien',
                why: 'Крошечный бейсл с одним из самых любимых шницелей у местных, шесть минут от отеля.', say: '12 обсуждений. Горячее стоит 15–25 €, столов мало.', note: 'Работает с понедельника по субботу. Праздничные часы не подтверждены.', tags: [['book', 'бронь по телефону']] },
    hacken:   { cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [23], r: 4.4, rc: 2276, name: 'Zu den 3 Hacken', kind: 'венский трактир', area: 'Innere Stadt', lat: 48.2062358, lon: 16.3759042, g: 'Gasthaus Zu den 3 Hacken, Singerstraße 28, Wien',
                why: 'Деревенский по духу трактир в центре: венская классика, костный мозг, субпродукты. Семь минут от отеля.', say: '10 обсуждений: советуют как место для местных, а не для туристов.', note: 'По данным сайта закрыт 24–26 декабря. Подходит только на 23-е.', hrs: { 24: null, 25: null, 26: null } },
    meissl:   { cat: 'food', sec: 'rest', sec2: 'xmas', city: 'wien', ico: 'rest', days: [24], r: 4.2, rc: 7717, name: 'Meissl & Schadn', kind: 'ресторан', area: 'Innere Stadt, Ринг', lat: 48.2022341, lon: 16.3749321, g: 'Meissl & Schadn, Schubertring 10-12, Wien',
                why: 'Парадный шницель из телятины, который отбивают в открытой кухне прямо в зале. 24-го работает с 12:00 до 22:00 по рождественскому меню, где шницель есть среди горячего.', say: '22 обсуждения. Обычно называют лучшим «нарядным» шницелем, но дорого и с гостиничной атмосферой; некоторые считают туристическим.',
                note: 'Меню 24 декабря: три блюда 100 €, четыре блюда 119 € с человека; детской цены в меню нет. На 8 декабря онлайн нет столов на четверых ни 24-го, ни 25-го: стоит позвонить и попроситься в лист ожидания. 12 минут пешком от отеля.', tags: [['warn', 'онлайн столов нет'], ['book', 'meisslundschadn.at']], hrs: { 24: '12:00–22:00' } },
    rebhuhn:  { cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [23], r: 4.6, rc: 2904, name: 'Gasthaus Rebhuhn', kind: 'венский трактир', area: 'Alsergrund', lat: 48.2186543, lon: 16.3639629, g: 'Gasthaus Rebhuhn, Berggasse 24, Wien',
                why: 'Трактир для своих в 11 минутах от ярмарки Freyung: вариант ужина 23-го, если не поедете на Spittelberg.', say: '14 обсуждений. Несколько человек называют здешний шницель любимым в городе, есть одна жалоба на обслуживание.',
                note: 'Закрыт 24 и 25 декабря, в остальные дни работает ежедневно.', tags: [['book', 'нужна бронь: rebhuhn.at']], hrs: { 24: null, 25: null } },
    schwabl:  { cat: 'food', sec: 'rest', sec2: 'xmas', city: 'wien', ico: 'rest', days: [25, 26], r: 4.7, rc: 1701, name: 'Schwabl Wirt', kind: 'венский трактир', area: 'Meidling, у Шёнбрунна', lat: 48.1833233, lon: 16.3232068, g: 'Der Schwabl Wirt, Schönbrunner Straße 250, Wien',
                why: 'Лучший выбор на 25-е по отзывам местных: обычное меню без праздничной наценки, работает 25 и 26 декабря. От Technisches Museum 12 минут пешком.', say: 'Главный ответ на вопрос, где поесть с детьми у Шёнбрунна вместо Plachutta: дешевле и надёжно. 10 обсуждений.',
                note: 'По данным сайта закрыт 21–24 декабря, а 25–27 декабря открыт 11:00–22:00, кухня работает 11:00–15:00 и 17:00–21:00. Наличие столов я не проверял. От отеля U4 до Meidling Hauptstraße, около 20 минут.',
                tags: [['ok', 'открыт 25 и 26 декабря'], ['book', 'звонить: +43 1 813 44 06']], hrs: { 23: null, 24: null, 25: '11:00–22:00', 26: '11:00–22:00' } },
    altwien:  { cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [23, 26], r: 4.3, rc: 5827, name: 'Kaffee Alt Wien', kind: 'кафе с кухней', area: 'Innere Stadt', lat: 48.2091907, lon: 16.376213, g: 'Kaffee Alt Wien, Bäckerstraße 9, Wien',
                why: 'Старое кафе с афишами на стенах в двух минутах от отеля, куда идут за гуляшом и шницелем.', say: 'Пять обсуждений: «выглядит туристическим, а на деле хорошее».', note: 'Праздничные часы не подтверждены.' },
    hohermkt: { cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [23], r: 4.5, rc: 2551, name: 'Würstelstand am Hohen Markt', kind: 'сосисочный киоск', area: 'Innere Stadt', lat: 48.2112219, lon: 16.3723232, g: 'Würstelstand zum Hohen Markt, Wien',
                why: 'Венская сосиска с сыром (Käsekrainer) у уличного киоска: самый быстрый и дешёвый ужин, три минуты от отеля.', say: 'Киоск, который местные советуют в центре (семь обсуждений). Знаменитый Bitzinger у Альбертины называют хорошим, но дорогим.', note: 'Часы в праздники не подтверждены.' },
    pepi:     { cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [23], r: 4.7, rc: 3765, name: 'Leberkas-Pepi', kind: 'быстрый перекус', area: 'у Оперы', lat: 48.2022345, lon: 16.3675007, g: 'Leberkas-Pepi, Operngasse 12, Wien',
                why: 'Булочка с горячим леберкезе, в том числе с сыром: дешёвый перекус по пути на Karlsplatz.', say: 'Пять обсуждений, комментарии с большим числом голосов; советуют и для детей.', note: 'Часы в праздники не подтверждены.' },
    hansy:    { cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [25], r: 4.3, rc: 3069, name: 'Gasthaus Hansy', kind: 'венский трактир', area: 'Praterstern', lat: 48.2180556, lon: 16.39, g: 'Gasthaus Hansy, Heinestraße 42, Wien',
                why: 'Классический венский трактир у метро Praterstern: местный вариант обеда в день Пратера.', say: 'Шесть обсуждений.', note: 'Работает ли 25 декабря, не подтверждено.' },
    stuwer:   { cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [25], r: 4.6, rc: 1617, name: 'Stuwer', kind: 'современный бейсл', area: 'у Пратера', lat: 48.2188897, lon: 16.4070604, g: 'Stuwer Neues Wiener Beisl, Stuwerstraße 47, Wien',
                why: 'Современный бейсл с высокой оценкой в 11 минутах от колеса обозрения.', say: 'Семь обсуждений, хвалят шницель.', note: 'Работает ли 25 декабря, не подтверждено.' },
    brandau:  { cat: 'food', sec: 'rest', city: 'wien', ico: 'rest', days: [24], r: 4.2, rc: 5955, name: 'Brandauer Schlossbräu', kind: 'пивной ресторан', area: 'Hietzing', lat: 48.1858708, lon: 16.3010277, g: 'Brandauer Schlossbräu, Am Platz 5, Wien',
                why: 'Большой пивной ресторан в трёх минутах от входа в зоопарк со стороны Hietzing. Оценка ниже моего порога, взял из-за отзывов местных.', say: 'Называют уютнее и удобнее для детей, чем Plachutta Hietzing по соседству.', note: 'Работает ли 24 декабря, не подтверждено.' },

    /* ----- added from Reddit and local guides: Vienna cafes ----- */
    demel:    { cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [23], r: 4.2, rc: 23099, name: 'Demel', kind: 'кондитерская', area: 'Innere Stadt', lat: 48.2085962, lon: 16.3672185, g: 'Demel, Kohlmarkt 14, Wien',
                why: 'Придворная кондитерская на Kohlmarkt: кайзершмаррн жарят в витрине, пекарей видно через стекло. Вернул в список: местные считают, что она стоит очереди.', say: '31 комментарий в 12 обсуждениях: «Захер» здесь лучше, чем в Café Sacher. Минусы: очередь и цены.', note: 'Без брони, бывает очередь.', hrs: { 23: '10:00–19:00' } },
    sperl:    { cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [25], r: 4.0, rc: 6458, name: 'Café Sperl', kind: 'кофейня', area: 'Mariahilf', lat: 48.1998326, lon: 16.3611306, g: 'Café Sperl, Gumpendorfer Straße 11, Wien',
                why: 'Кофейня 1880 года с бильярдными столами, которую местные называют настоящей в противовес Central и Landtmann. Десять минут пешком от океанариума.', say: 'Одна из трёх кофеен, которые на r/wien называют чаще всего вместе с Prückel и Korb.', note: 'Оценка в Google ниже моего порога. Праздничные часы не подтверждены.', hrs: { 23: '7:00–22:00' } },
    korb:     { cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [23, 25, 26], r: 4.0, rc: 2761, name: 'Café Korb', kind: 'кофейня', area: 'Innere Stadt', lat: 48.2100867, lon: 16.3706951, g: 'Café Korb, Brandstätte 9, Wien',
                why: 'Кофейня для своих в пяти минутах от отеля: домашний штрудель и мало туристов. Есть в списке кофеен Falter на рождественские дни.', say: 'Хвалят за штрудель и за то, что туристов здесь мало.', note: 'В праздники по расписанию кафе работает 10:00–23:00. Оценка в Google ниже моего порога.', hrs: { 23: '8:00–24:00', 25: '10:00–23:00', 26: '10:00–23:00' } },
    prueckel: { cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [23, 26], r: 4.0, rc: 5446, name: 'Café Prückel', kind: 'кофейня', area: 'Innere Stadt, Stubenring', lat: 48.2077612, lon: 16.380439, g: 'Café Prückel, Stubenring 24, Wien',
                why: 'Кофейня в интерьере 1950-х, обновлённая в 2024 году: первое место в списке Time Out. Просторно, шесть минут от отеля.', say: 'Местные называют среди любимых вместе с Sperl и Korb.', note: 'Обычные часы: ежедневно 8:30–22:00. Оценка в Google ниже моего порога.' },
    heiner:   { cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [26], r: 4.0, rc: 604, name: 'L. Heiner', kind: 'кондитерская', area: 'Innere Stadt', lat: 48.2090187, lon: 16.3750534, g: 'L. Heiner, Wollzeile 9, Wien',
                why: 'Старая придворная кондитерская в трёх минутах от отеля: «Захер» и «Эстерхази» без очереди.', say: '20 комментариев в семи обсуждениях.', note: 'Отзывов в Google мало, оценка ниже моего порога.' },
    aida:     { cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [], r: 3.7, rc: 10503, name: 'Aida', kind: 'кондитерская', area: 'Innere Stadt', lat: 48.2080047, lon: 16.3720973, g: 'Aida, Singerstraße 1, Wien',
                why: 'Розовая сеть кондитерских, куда венцы сами заходят за кофе и пирожным без церемоний. Быстро и недорого, с детьми проще всего.', say: '34 комментария в 12 обсуждениях: недорогой вариант по умолчанию.', note: 'Оценка в Google низкая, 3,7. Взял из-за отзывов местных; филиалов в городе много.' },
    imperial: { cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [23], r: 4.4, rc: 1691, name: 'Café Imperial', kind: 'кофейня', area: 'Ринг, у Karlsplatz', lat: 48.2010175, lon: 16.3733366, g: 'Café Imperial, Kärntner Ring 16, Wien',
                why: 'Парадное кафе отеля Imperial в четырёх минутах от ярмарки на Karlsplatz. Фирменный торт Imperial многие ставят выше «Захера».', say: '12 комментариев в девяти обсуждениях.', note: 'Обычные часы: ежедневно 7:00–23:00. Дорого.' },
    cmuseum:  { cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [], r: 4.3, rc: 6073, name: 'Café Museum', kind: 'кофейня', area: 'у Karlsplatz', lat: 48.2013755, lon: 16.3675443, g: 'Café Museum, Operngasse 7, Wien',
                why: 'Классическая кофейня между Оперой и Karlsplatz: удобно согреться по дороге на ярмарку.', say: 'Упоминают редко (три комментария), но по-доброму.' },
    paremi:   { cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [23, 26], r: 4.6, rc: 3508, name: 'Parémi', kind: 'французская пекарня', area: 'Innere Stadt', lat: 48.2091211, lon: 16.3760002, g: 'Parémi, Bäckerstraße 10, Wien',
                why: 'Французская пекарня-кондитерская в двух минутах от отеля: круассаны и пирожные на завтрак.', say: 'Самый популярный ответ в обсуждении выпечки на r/wien (39 голосов).', note: 'Зал маленький. Праздничные часы не подтверждены.' },
    palmen:   { cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [], r: 4.2, rc: 9283, name: 'Palmenhaus', kind: 'кафе в оранжерее', area: 'Burggarten', lat: 48.2051035, lon: 16.3667286, g: 'Palmenhaus, Burggarten 1, Wien',
                why: 'Кафе в стеклянной оранжерее у Хофбурга: много места и света.', say: 'Три упоминания: просторно, удобно с детьми.' },
    balthasar:{ cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [25], r: 4.7, rc: 2276, name: 'Balthasar', kind: 'кофе', area: 'Praterstraße', lat: 48.214837, lon: 16.385304, g: 'Balthasar Kaffee Bar, Praterstraße 38, Wien',
                why: 'Эспрессо-бар по дороге к Пратеру, один из лучших в городе по кофе.', say: 'Шесть комментариев; есть в списке кофеен Falter на рождественские дни.', note: 'Точные часы на 25 декабря уточните перед выходом.' },
    gota:     { cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [26], r: 4.5, rc: 2654, name: 'GOTA Coffee', kind: 'кофе', area: 'у Technisches Museum', lat: 48.1914215, lon: 16.3269093, g: 'GOTA Coffee Experts, Mariahilfer Straße 192, Wien',
                why: 'Лучший спешелти-кофе по мнению r/wien, девять минут пешком от Technisches Museum.', say: '12 комментариев в четырёх обсуждениях; есть в списке кофеен Falter на рождественские дни.', note: 'Точные часы на 26 декабря уточните перед выходом.' },
    braeuner: { cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [], r: 4.1, rc: 1920, name: 'Café Bräunerhof', kind: 'кофейня', area: 'Innere Stadt', lat: 48.2072222, lon: 16.3686111, g: 'Café Bräunerhof, Stallburggasse 2, Wien',
                why: 'Тихая старая кофейня у Хофбурга, куда ходил Томас Бернхард. Снова открылась в июне 2026 года.', say: 'На Reddit не обсуждали; советуют Falter и гид Offbeat.', note: 'Обычные часы: ежедневно 8:00–22:30.' },
    central:  { cat: 'food', sec: 'cafe', city: 'wien', ico: 'cafe', days: [23], r: 4.3, rc: 30446, name: 'Café Central', kind: 'кофейня', area: 'Innere Stadt', lat: 48.2104274, lon: 16.3654339, g: 'Café Central, Herrengasse 14, Wien',
                why: 'Самая знаменитая кофейня Вены со сводчатым залом, в минуте от ярмарки на Freyung.', say: 'Местные считают переоценённой: главный минус в очереди на вход.',
                note: 'С марта 2026 года кафе было закрыто на реконструкцию. Сайт и Google уже показывают обычные часы (пн–сб 8:00–22:00, вс и праздники 10:00–22:00), но открытие для прессы намечалось на 10 декабря: проверьте перед походом.', tags: [['warn', 'после ремонта: проверить, открыто ли']] }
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
      note: 'Сегодня последний день четырёх ярмарок с лучшими оценками: Freyung (4,7), Karlsplatz, Spittelberg и Am Hof (по 4,5). Обходить все не нужно. В программе три: Karlsplatz днём (лучшая для детей), короткая остановка на Freyung и вечер на Spittelberg. Магазины работают как обычно, до 21:00: запаситесь водой и перекусами на праздники.',
      routes: [
        { label: 'Такси Братислава → Вена', mode: 'driving', stops: ['marrols', 'mercure'] },
        { label: 'Днём: собор → Karlsplatz', mode: 'walking', stops: ['mercure', 'steph', 'karls'] },
        { label: 'Вечером: Graben → Freyung', mode: 'walking', stops: ['mercure', 'graben', 'freyung'] },
        { label: 'Freyung → Spittelberg', mode: 'transit', stops: ['freyung', 'spittel'] },
        { label: 'Spittelberg → отель', mode: 'transit', stops: ['spittel', 'mercure'] }
      ],
      items: [
        { t: '08:00', p: 'marrols', title: 'Завтрак в отеле', text: 'Включён в бронь. Если встанете раньше, Голубая церковь в пяти минутах от отеля.' },
        { t: '09:15', p: 'marrols', title: 'Выселение', text: 'Выезд до 11:00.' },
        { t: '09:30', p: 'marrols', title: 'Такси в Вену', text: 'Около часа в пути, 80 км.', tags: [['book', 'заказать заранее']] },
        { t: '10:45', p: 'mercure', title: 'Mercure Wien Zentrum', text: 'Оставить чемоданы. Заселение с 15:00, но номера могут дать и раньше.', tags: [['ok', 'бронь есть']] },
        { t: '11:00', p: 'steph', title: 'Stephansdom и ярмарка у собора', text: 'Три минуты от отеля. В собор пускают до 11:30 и снова с 13:00 до 16:30, вход в основную часть свободный.', tags: [['ok', 'ярмарка 11:00–21:00']] },
        { t: '12:00', title: 'Обед рядом с отелем', text: 'Местные советуют Gasthaus Pöschl и Zu den 3 Hacken: оба в шести-семи минутах от отеля, бронь по телефону. Ближе всего Griechenbeisl и Lugeck. Либо пообедать по дороге на Karlsplatz в Gmoakeller: это главный совет местных, от него до ярмарки восемь минут. Все в списке «Где поесть рядом» ниже.', tags: [['book', 'лучше забронировать']] },
        { t: '13:30', p: 'karls', title: 'Art Advent на Karlsplatz', text: 'Ярмарка ремёсел перед Карлскирхе с детской программой. Пешком по Kärntner Straße мимо Оперы 15 минут, либо одна остановка на U1.', tags: [['ok', 'сегодня 12:00–20:00'], ['book', 'последний день']] },
        { t: '15:00', p: 'mercure', title: 'Заселение и отдых', text: 'U1 от Karlsplatz до Stephansplatz, одна остановка.' },
        { t: '17:00', p: 'graben', title: 'Graben и Kohlmarkt', text: 'Самая нарядная иллюминация города: огромные люстры над улицей. За десертом: Demel на Kohlmarkt (местные считают, что он стоит очереди) или Oberlaa на Neuer Markt, куда венцы ходят сами.' },
        { t: '17:30', p: 'freyung', title: 'Altwiener Christkindlmarkt на Freyung', text: 'Самая старая ярмарка Вены, с 1772 года, и самая высокая оценка в городе. Маленькая: хватит получаса. Ярмарка Am Hof в двух минутах отсюда, заходить на неё необязательно.', tags: [['ok', 'сегодня 10:00–21:00'], ['book', 'последний день']] },
        { t: '18:15', p: 'spittel', title: 'Ярмарка на Spittelberg', text: 'Главная ярмарка вечера: лотки в узких бидермейерских переулках, ремёсла и еда без суеты больших площадей. От Freyung одна остановка на U3: Herrengasse → Volkstheater, дальше пять минут пешком.', tags: [['ok', 'сегодня 14:00–21:30'], ['book', 'последний день']] },
        { t: '19:15', title: 'Ужин на Spittelberg', text: 'С лотков на ярмарке или в Glacis Beisl в трёх минутах: местные его хвалят, но стол нужно бронировать заранее.', tags: [['book', 'Glacis Beisl: бронь по телефону']] },
        { t: '20:15', p: 'mercure', title: 'В отель', text: 'U3 от Volkstheater до Stephansplatz, две остановки, и пять минут пешком.' }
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
        { t: '18:30', title: 'Ужин в сочельник', text: 'Большинство ресторанов закрыто или работает по праздничному меню. Вечерних столов онлайн уже нет, нужно звонить: Wiener Wirtschaft (меню 75 €, вход 17:30–19:30), Brasserie The Guesthouse (с 17:30) или Chez Bernard (обычное меню с 17:00). Ранний ужин до 16:45 пока бронируется онлайн в Plachuttas Gasthaus zur Oper и Salm Bräu. Все варианты ниже и во вкладке «Места».', tags: [['book', 'забронировать заранее']] }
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
        { t: '14:15', p: 'wmarkt', title: 'Wintermarkt у колеса', text: 'Детский поезд и карусель. Аттракционы Пратера зимой работают не все и зависят от погоды. Если проголодаетесь, лучший ресторан Пратера по оценке: Zum Englischen Reiter (4,7). С детьми местные советуют Luftburg: там крытая игровая зона.', tags: [['ok', 'сегодня 11:00–22:00']] },
        { t: '16:00', p: 'mercure', title: 'Отдых в отеле', text: 'U1 от Praterstern до Schwedenplatz, две остановки.' },
        { t: '17:30', p: 'rathaus', title: 'Каток и ярмарка на Rathausplatz', text: 'Коньки дают напрокат. Трамвай 1 от Schwedenplatz или 17 минут пешком.', tags: [['ok', 'сегодня 10:00–22:00']] },
        { t: '19:00', title: 'Рождественский ужин', text: 'Из мест, которые советуют местные, сегодня работает Schwabl Wirt у Шёнбрунна (кухня 17:00–21:00, бронь по телефону). Рядом с отелем: рождественский буфет в Restaurant Stefanie с 18:00. Запасной вариант со свободными столами на весь вечер: Salm Bräu. Все варианты ниже и во вкладке «Места».', tags: [['book', 'забронировать заранее']] },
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
        { t: '13:15', title: 'Обед у отеля', text: 'Griechenbeisl, Lugeck или что-то из списка ниже. Другой вариант: пообедать у музея в Schwabl Wirt (12 минут пешком, открыт с 11:00, бронь по телефону) и ехать к отелю уже после.' },
        { t: '14:15', p: 'mercure', title: 'Забрать чемоданы' },
        { t: '14:30', title: 'Выезд в аэропорт', text: 'Трансфер или такси от отеля, 60–90 минут. Дешевле автобус Slovak Lines от Wien Hbf, около 70 минут. Крайний срок выезда из Вены 15:00.', tags: [['book', 'заказать заранее']] },
        { t: '16:15', p: 'bts', title: 'Аэропорт Братиславы' },
        { t: 'вечер', title: 'Вылет домой' },
        { t: 'запас', p: 'nhm', title: 'Ближе к отелю: Naturhistorisches Museum', text: 'Если не хочется ехать далеко в день вылета. Динозавры и метеориты, две остановки на U3 от Stephansplatz.', tags: [['ok', 'сегодня 9:00–18:00']] }
      ]
    },
    {
      id: 'places', dow: 'слой', num: 'Места', title: 'Места: оценки и советы местных', map: 'wien', maps: ['wien', 'wien_wide', 'schoenbrunn', 'bratislava'],
      note: 'Оценки и число отзывов взяты из Google Maps 4–5 декабря 2026 года. Сначала места отбирались по оценке (от 4,3 при тысяче отзывов), затем список сверен с обсуждениями на Reddit (в основном r/wien) и с местными гидами Falter и Time Out. Строка «Что говорят» пересказывает эти обсуждения. Места, добавленные по советам местных, могут иметь оценку ниже порога: это подписано. Reddit читался через архивы и поисковую выдачу, числа обсуждений приблизительные. Часы 24–26 декабря указаны только там, где их удалось подтвердить. Внутри раздела порядок по оценке.'
    }
  ];

  return { P: P, DAYS: DAYS, SECTIONS: SECTIONS };
})();
