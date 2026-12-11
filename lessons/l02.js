// Lesson 2 — Kde je to? Own exercises built on the lesson's topics, vocabulary and grammar.
export default {
  pages: [17, 24],
  intro: 'Город и направления: где что находится, как пройти, «иду» и «еду», мужской-женский-средний род и числа до тысячи.',
  sections: [
    {
      title: 'Слова: город', kind: 'words', sub: 'вокзал, аптека, почта, налево, направо',
      steps: [
        { type: 'vocab', title: 'Места в городе', ru: 'Нажимай на динамик и повторяй вслух.', items: [
          ['nádraží', 'вокзал'],
          ['zastávka', 'остановка'],
          ['náměstí', 'площадь'],
          ['nemocnice', 'больница'],
          ['lékárna', 'аптека'],
          ['pošta', 'почта'],
          ['banka', 'банк'],
          ['úřad', 'учреждение, ведомство'],
          ['obchod / supermarket', 'магазин / супермаркет'],
          ['kancelář', 'офис'],
          ['letiště', 'аэропорт'],
          ['parkoviště', 'парковка'],
          ['divadlo / kino', 'театр / кино'],
          ['hotel / restaurace', 'гостиница / ресторан'],
        ] },
        { type: 'vocab', title: 'Где? Куда?', items: [
          ['vlevo — doleva', 'слева — налево'],
          ['vpravo — doprava', 'справа — направо'],
          ['nahoře — nahoru', 'наверху — наверх'],
          ['dole — dolů', 'внизу — вниз'],
          ['rovně', 'прямо'],
          ['blízko — daleko', 'близко — далеко'],
          ['tady — tam', 'здесь — там'],
          ['hned vedle', 'сразу рядом'],
          ['naproti', 'напротив'],
        ] },
        { type: 'match', ru: 'Соедини слово с переводом', pairs: [
          ['lékárna', 'аптека'], ['nádraží', 'вокзал'], ['zastávka', 'остановка'], ['náměstí', 'площадь'], ['nemocnice', 'больница'], ['úřad', 'учреждение'],
        ] },
      ],
    },
    {
      title: 'Он, она, оно: род', kind: 'rule', sub: 'ten obchod, ta škola, to kino',
      steps: [
        { type: 'note', title: 'Мужской, женский, средний род', html: `
<p>Как и в русском, у каждого слова есть род. Обычно его видно по окончанию:</p>
<table>
<tr><th>род</th><th>окончание</th><th>примеры</th></tr>
<tr><td>мужской — <b>ten</b></td><td>согласная</td><td>ten obchod, ten hotel, ten úřad</td></tr>
<tr><td>женский — <b>ta</b></td><td>-a, -e</td><td>ta škola, ta pošta, ta nemocnice</td></tr>
<tr><td>средний — <b>to</b></td><td>-o, -í, -ě/-e</td><td>to kino, to nádraží, to letiště</td></tr>
</table>
<p>Прилагательное меняется вместе с родом: <b>nový</b> obchod, <b>nová</b> škola, <b>nové</b> kino.</p>
<p class="tip">Ловушки: kancelář и tramvaj — женский род (ta kancelář), nádraží — средний (to nádraží).</p>
<div class="ex">[[Ta nová kancelář je hned vedle nádraží.]] <span class="ru">— Этот новый офис сразу рядом с вокзалом.</span></div>` },
        { type: 'choice', cz: 'Kde je ___ banka?', options: ['ta', 'ten', 'to'], answer: 'ta' },
        { type: 'choice', cz: '___ nádraží je daleko.', options: ['To', 'Ten', 'Ta'], answer: 'To', explain: 'nádraží — средний род (окончание -í).' },
        { type: 'choice', cz: '___ obchod je dnes zavřený.', options: ['Ten', 'Ta', 'To'], answer: 'Ten' },
        { type: 'choice', cz: 'Naše kancelář je ___.', options: ['nová', 'nový', 'nové'], answer: 'nová', explain: 'kancelář — женский род, хотя кончается на согласную.' },
        { type: 'choice', cz: 'Letiště je hodně ___.', options: ['velké', 'velký', 'velká'], answer: 'velké' },
        { type: 'choice', cz: 'Tady je ___ restaurace.', options: ['dobrá', 'dobrý', 'dobré'], answer: 'dobrá' },
      ],
    },
    {
      title: 'Где? и куда?', kind: 'rule', sub: 'vlevo или doleva',
      steps: [
        { type: 'note', title: 'vlevo — doleva', html: `
<p>Совсем как в русском «слева — налево»:</p>
<table>
<tr><th>где? (стоит)</th><th>куда? (идти)</th></tr>
<tr><td>vlevo — слева</td><td>doleva — налево</td></tr>
<tr><td>vpravo — справа</td><td>doprava — направо</td></tr>
<tr><td>nahoře — наверху</td><td>nahoru — наверх</td></tr>
<tr><td>dole — внизу</td><td>dolů — вниз</td></tr>
</table>
<div class="ex">[[Pošta je vlevo.]] <span class="ru">— Почта слева.</span></div>
<div class="ex">[[Musíte jít rovně a pak doprava.]] <span class="ru">— Вам нужно идти прямо, а потом направо.</span></div>` },
        { type: 'choice', cz: 'Musíte jít rovně a pak ___.', options: ['doprava', 'vpravo'], answer: 'doprava' },
        { type: 'choice', cz: 'Lékárna je hned ___, vedle banky.', options: ['vlevo', 'doleva'], answer: 'vlevo' },
        { type: 'choice', cz: 'Výtah jede ___, do pátého patra.', options: ['nahoru', 'nahoře'], answer: 'nahoru' },
        { type: 'choice', cz: 'Kancelář je ___, v prvním patře.', options: ['nahoře', 'nahoru'], answer: 'nahoře' },
        { type: 'choice', cz: 'Toalety jsou ___, musíte jít po schodech dolů.', options: ['dole', 'dolů'], answer: 'dole' },
      ],
    },
    {
      title: 'Иду или еду: jít и jet', kind: 'rule',
      steps: [
        { type: 'note', title: 'jít — идти, jet — ехать', html: `
<table>
<tr><th></th><th>jít (пешком)</th><th>jet (на транспорте)</th></tr>
<tr><td>já</td><td>jdu</td><td>jedu</td></tr>
<tr><td>ty</td><td>jdeš</td><td>jedeš</td></tr>
<tr><td>on / ona</td><td>jde</td><td>jede</td></tr>
<tr><td>my</td><td>jdeme</td><td>jedeme</td></tr>
<tr><td>vy</td><td>jdete</td><td>jedete</td></tr>
<tr><td>oni</td><td>jdou</td><td>jedou</td></tr>
</table>
<p>На чём? Jedu <b>autobusem, tramvají, vlakem, metrem, autem</b>. Пешком — <b>pěšky</b>.</p>
<div class="ex">[[Do práce jedu autobusem.]] <span class="ru">— На работу еду на автобусе.</span></div>
<div class="ex">[[Obchod je blízko, jdu pěšky.]] <span class="ru">— Магазин близко, иду пешком.</span></div>` },
        { type: 'choice', cz: 'Do práce ___ autobusem.', options: ['jedu', 'jdu'], answer: 'jedu' },
        { type: 'choice', cz: 'Obchod je blízko, ___ pěšky.', options: ['jdu', 'jedu'], answer: 'jdu' },
        { type: 'choice', cz: 'Kam ___? — Do školy.', ru: 'Спрашиваешь сына, куда он идёт (пешком).', options: ['jdeš', 'jedeš', 'jde'], answer: 'jdeš' },
        { type: 'choice', cz: 'Moje děti ___ do školy tramvají.', options: ['jedou', 'jdou', 'jede'], answer: 'jedou' },
        { type: 'type', cz: 'jet → my ___', ru: 'Впиши форму глагола jet — ехать (мы едем)', answers: ['jedeme'] },
        { type: 'type', cz: 'jít → oni ___', ru: 'Впиши форму глагола jít — идти (они идут)', answers: ['jdou'] },
        { type: 'order', ru: 'Вам нужно ехать на автобусе номер три.', answer: 'Musíte jet autobusem číslo tři.' },
      ],
    },
    {
      title: 'Числа до 1000', kind: 'practice', sub: 'цены, номера, адреса',
      steps: [
        { type: 'vocab', title: '11–1000', items: [
          ['jedenáct, dvanáct, třináct', '11, 12, 13'],
          ['čtrnáct, patnáct, šestnáct', '14, 15, 16'],
          ['sedmnáct, osmnáct, devatenáct', '17, 18, 19'],
          ['dvacet, třicet, čtyřicet', '20, 30, 40'],
          ['padesát, šedesát, sedmdesát', '50, 60, 70'],
          ['osmdesát, devadesát', '80, 90'],
          ['sto, dvě stě, tři sta', '100, 200, 300'],
          ['pět set, tisíc', '500, 1000'],
        ] },
        { type: 'listen', cz: 'Lístek stojí třicet osm korun.', ru: 'Сколько стоит билет?', options: ['38 Kč', '28 Kč', '83 Kč'], answer: '38 Kč' },
        { type: 'listen', cz: 'Bydlím v Palackého ulici, číslo sto dvacet pět.', ru: 'Какой номер дома?', options: ['125', '152', '105'], answer: '125' },
        { type: 'listen', cz: 'Na nádraží jede autobus číslo osmnáct.', ru: 'Какой автобус едет на вокзал?', options: ['18', '8', '80'], answer: '18' },
        { type: 'listen', cz: 'Dohromady to stojí čtyři sta šedesát korun.', ru: 'Сколько всего?', options: ['460 Kč', '406 Kč', '640 Kč'], answer: '460 Kč' },
      ],
    },
    {
      title: 'Спросить дорогу', kind: 'speak', sub: 'голосом',
      steps: [
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Извините, где здесь аптека?»', cz: 'Promiňte, kde je tady lékárna?', alts: ['Prosím vás, kde je tady lékárna?', 'Promiňte, kde je lékárna?'] },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Это далеко?»', cz: 'Je to daleko?' },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Идите прямо, а потом направо».', cz: 'Jděte rovně a pak doprava.', alts: ['Musíte jít rovně a pak doprava.'] },
        { type: 'speak', ru: 'Прочитай вслух:', cz: 'Na nádraží musíte jet autobusem číslo osm.' },
      ],
    },
    {
      title: 'Учебник и рабочая тетрадь', kind: 'book', sub: 'письменно, с ключом',
      steps: [
        { type: 'book', book: 'tb', pages: [19, 20], task: 'Учебник, стр. 19–20: прочитай вслух диалоги, где спрашивают дорогу. Потом посмотри на картинку на стр. 20 и напиши в тетради 5 предложений, что где находится (vlevo, vpravo, nahoře, dole).' },
        { type: 'book', book: 'wb', pages: [15, 16, 17], task: 'Рабочая тетрадь 1, стр. 15–17: места в городе, направления, jít и jet. Пиши номер упражнения и ответы в своей тетради.', key: { book: 'wb', pages: [147, 148] } },
        { type: 'book', book: 'wb', pages: [18, 19], task: 'Стр. 18–19: диалоги и письмо Марины.', key: { book: 'wb', pages: [147, 148] } },
        { type: 'book', book: 'wb', pages: [20, 21, 22, 23], task: 'Стр. 20–23: повторение уроков 1–2 и глаголы. Если много — раздели на два раза.', key: { book: 'wb', pages: [147, 148] } },
        { type: 'book', book: 'wb', pages: [24, 25, 26], task: 'Стр. 24–26: адреса, правописание ú/ů и вопросы. Адреса прочитай вслух.', key: { book: 'wb', pages: [147, 148] } },
      ],
    },
    {
      title: 'Как пройти? — с Олей', kind: 'chat', sub: 'разговор голосом',
      steps: [
        { type: 'chat', scenario: {
          title: 'Как пройти?',
          prompt: 'Scénář: jsi paní na ulici v Pardubicích. Ona se ptá na cestu (pošta, lékárna, nádraží, úřad, zastávka, supermarket). Vysvětluj jednoduše: rovně, doleva, doprava, blízko, daleko, autobusem číslo… Vykej. Občas se zeptej, jestli rozumí, a požádej ji, ať cestu zopakuje. Když se ptá ona, odpovídej; když nemá otázku, zeptej se ty, kam potřebuje jít. Úroveň A1–A2.',
          start: 'Dobrý den, můžu vám nějak pomoct? Hledáte něco?',
        }, goal: 'Оля — прохожая в Пардубице. <b>Цель:</b> спроси дорогу хотя бы к двум местам (аптека, почта, вокзал…) и повтори Оле, как идти. Используй: <i>Promiňte, kde je…? Je to daleko? Musím jet autobusem?</i>' },
      ],
    },
  ],
};
