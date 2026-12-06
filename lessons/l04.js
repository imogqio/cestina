// Lesson 4 — Moje rodina. Own exercises built on the lesson's topics, vocabulary and grammar.
export default {
  pages: [33, 40],
  intro: 'Семья: родственники, «мой — твой — её», «мне 45 лет», характер и 4-й падеж с прилагательными: «mám staršího bratra».',
  sections: [
    {
      title: 'Слова: семья', kind: 'words',
      steps: [
        { type: 'vocab', title: 'Родственники', ru: 'Нажимай на динамик и повторяй вслух.', items: [
          ['manžel / manželka', 'муж / жена'],
          ['rodiče', 'родители'],
          ['matka, maminka / otec, tatínek', 'мать, мама / отец, папа'],
          ['syn / dcera', 'сын / дочь'],
          ['děti', 'дети'],
          ['bratr / sestra', 'брат / сестра'],
          ['babička / dědeček', 'бабушка / дедушка'],
          ['vnuk / vnučka', 'внук / внучка'],
          ['teta / strýc', 'тётя / дядя'],
          ['bratranec / sestřenice', 'двоюродный брат / сестра'],
          ['tchyně / tchán', 'тёща, свекровь / тесть, свёкор'],
          ['přítel / přítelkyně', 'друг / подруга (и парень / девушка)'],
          ['vdaná / ženatý', 'замужем / женат'],
          ['rozvedená / rozvedený', 'разведена / разведён'],
        ] },
        { type: 'vocab', title: 'Какой человек?', items: [
          ['starý / mladý', 'старый / молодой'],
          ['starší / mladší', 'старше / младше'],
          ['vysoký / malý', 'высокий / маленький'],
          ['hodný', 'добрый'],
          ['milý', 'милый, приятный'],
          ['veselý', 'весёлый'],
          ['chytrý', 'умный'],
          ['pracovitý', 'трудолюбивый'],
        ] },
        { type: 'match', ru: 'Соедини слово с переводом', pairs: [
          ['dcera', 'дочь'], ['manžel', 'муж'], ['tchyně', 'тёща, свекровь'], ['sestřenice', 'двоюродная сестра'], ['vnuk', 'внук'], ['strýc', 'дядя'],
        ] },
      ],
    },
    {
      title: 'Мой, твой, её', kind: 'rule', sub: 'můj, moje, jeho, její…',
      steps: [
        { type: 'note', title: 'Притяжательные местоимения', html: `
<table>
<tr><th>кто</th><th>муж. род</th><th>жен. и ср. род, мн. ч.</th></tr>
<tr><td>já</td><td>můj</td><td>moje</td></tr>
<tr><td>ty</td><td>tvůj</td><td>tvoje</td></tr>
<tr><td>on</td><td colspan="2">jeho (не меняется)</td></tr>
<tr><td>ona</td><td colspan="2">její (не меняется)</td></tr>
<tr><td>my</td><td>náš</td><td>naše</td></tr>
<tr><td>vy</td><td>váš</td><td>vaše</td></tr>
<tr><td>oni</td><td colspan="2">jejich (не меняется)</td></tr>
</table>
<div class="ex">[[To je můj syn a moje dcera.]] <span class="ru">— Это мой сын и моя дочь.</span></div>
<div class="ex">[[Jak se jmenuje váš manžel?]] <span class="ru">— Как зовут вашего мужа?</span></div>` },
        { type: 'match', ru: 'Соедини: кто → чей', pairs: [['já', 'můj'], ['ty', 'tvůj'], ['on', 'jeho'], ['ona', 'její'], ['my', 'náš'], ['oni', 'jejich']] },
        { type: 'choice', cz: 'To je ___ manžel.', options: ['můj', 'moje', 'mého'], answer: 'můj' },
        { type: 'choice', cz: 'To je ___ dcera.', options: ['moje', 'můj', 'mého'], answer: 'moje' },
        { type: 'choice', cz: 'Jak se jmenuje ___ syn?', ru: 'Спрашиваешь вежливо (на «вы»).', options: ['váš', 'vaše', 'vám'], answer: 'váš' },
        { type: 'choice', cz: 'Petr a Jana mají psa. ___ pes je velký.', options: ['Jejich', 'Její', 'Jeho'], answer: 'Jejich' },
        { type: 'choice', cz: 'Eva má bratra. ___ bratr je student.', options: ['Její', 'Jeho', 'Jejich'], answer: 'Její', explain: 'Брат Евы → «её» брат = její.' },
        { type: 'choice', cz: 'Pavel je ženatý. ___ manželka je učitelka.', options: ['Jeho', 'Její', 'Jejich'], answer: 'Jeho' },
      ],
    },
    {
      title: 'Как зовут и сколько лет', kind: 'rule', sub: 'jmenuje se, je mi … let',
      steps: [
        { type: 'note', title: 'jmenovat se и возраст', html: `
<p><b>jmenovat se</b>: jmenuju se, jmenuješ se, jmenuje se, jmenujeme se, jmenujete se, jmenujou se.</p>
<div class="ex">[[Jak se jmenuje tvoje maminka?]] <span class="ru">— Как зовут твою маму?</span></div>
<p>Возраст — как в русском «мне 45 лет»:</p>
<table>
<tr><td>мне</td><td>mi</td><td>тебе</td><td>ti</td><td>ему</td><td>mu</td><td>ей</td><td>jí</td></tr>
<tr><td>нам</td><td>nám</td><td>вам</td><td>vám</td><td>им</td><td>jim</td><td></td><td></td></tr>
</table>
<p>1 <b>rok</b> · 2–4 <b>roky</b> · 5 и больше <b>let</b> — опять как «год, года, лет».</p>
<div class="ex">[[Kolik je vám let? — Je mi čtyřicet pět let.]] <span class="ru">— Сколько вам лет? — Мне 45 лет.</span></div>
<div class="ex">[[Synovi jsou tři roky.]] <span class="ru">— Сыну три года (с 2–4 глагол jsou).</span></div>` },
        { type: 'choice', cz: 'Jak se ___ tvoje maminka?', options: ['jmenuje', 'jmenuješ', 'jmenuju'], answer: 'jmenuje' },
        { type: 'choice', cz: 'Kolik je ___ let?', ru: 'Спрашиваешь вежливо (на «вы»).', options: ['vám', 'vy', 'váš'], answer: 'vám' },
        { type: 'choice', cz: 'Synovi je dvacet ___.', options: ['let', 'roky', 'rok'], answer: 'let' },
        { type: 'choice', cz: 'Dceři jsou tři ___.', options: ['roky', 'let', 'rok'], answer: 'roky' },
        { type: 'choice', cz: 'Kolik je ___ let? — Je jí osmdesát.', ru: 'Про бабушку.', options: ['jí', 'mu', 'ti'], answer: 'jí' },
      ],
    },
    {
      title: '4-й падеж: mám staršího bratra', kind: 'rule',
      steps: [
        { type: 'note', title: 'Прилагательные в 4-м падеже', html: `
<table>
<tr><th>род</th><th>4-й падеж</th></tr>
<tr><td>муж. (человек, животное)</td><td>hodn<b>ého</b> manžel<b>a</b>, velk<b>ého</b> ps<b>a</b></td></tr>
<tr><td>муж. (вещь)</td><td>nový telefon (не меняется)</td></tr>
<tr><td>женский</td><td>mal<b>ou</b> dcer<b>u</b>, hezk<b>ou</b> sestřenic<b>i</b></td></tr>
<tr><td>средний</td><td>malé dítě (не меняется)</td></tr>
</table>
<p class="tip">starší, mladší у женского рода не меняются: mám starší sestru. А у мужского: mám staršího bratra.</p>
<div class="ex">[[Mám hodného manžela a dvě dcery.]] <span class="ru">— У меня добрый муж и две дочери.</span></div>` },
        { type: 'choice', cz: 'Mám ___ bratra.', options: ['staršího', 'starší', 'staršímu'], answer: 'staršího' },
        { type: 'choice', cz: 'Mám ___ dceru.', options: ['malou', 'malá', 'malého'], answer: 'malou' },
        { type: 'choice', cz: 'Máme ___ psa.', options: ['velkého', 'velký', 'velkou'], answer: 'velkého', explain: 'pes → psa (живое мужского рода).' },
        { type: 'choice', cz: 'Mám ___ sestru.', options: ['mladší', 'mladšího', 'mladšou'], answer: 'mladší' },
        { type: 'choice', cz: 'Máte ___ děti?', options: ['nějaké', 'nějaký', 'nějakou'], answer: 'nějaké' },
        { type: 'type', cz: 'Mám (mladší syn) → Mám ___.', ru: 'Поставь в 4-й падеж', answers: ['mladšího syna'] },
        { type: 'order', ru: 'У меня добрый муж и две дочери.', answer: 'Mám hodného manžela a dvě dcery.' },
      ],
    },
    {
      title: 'Большие числа', kind: 'practice', sub: 'тысячи, годы',
      steps: [
        { type: 'vocab', title: 'Тысячи', items: [
          ['tisíc', '1 000'], ['dva tisíce, tři tisíce', '2 000, 3 000'], ['pět tisíc', '5 000'],
          ['deset tisíc', '10 000'], ['sto tisíc', '100 000'], ['milion', '1 000 000'],
        ] },
        { type: 'listen', cz: 'Ten telefon stojí pět tisíc devět set korun.', ru: 'Сколько стоит телефон?', options: ['5 900 Kč', '5 090 Kč', '9 500 Kč'], answer: '5 900 Kč' },
        { type: 'listen', cz: 'Byt stojí patnáct tisíc korun měsíčně.', ru: 'Сколько стоит квартира в месяц?', options: ['15 000 Kč', '50 000 Kč', '5 000 Kč'], answer: '15 000 Kč' },
        { type: 'listen', cz: 'Moje babička se narodila v roce tisíc devět set čtyřicet šest.', ru: 'В каком году родилась бабушка?', options: ['1946', '1964', '1956'], answer: '1946' },
      ],
    },
    {
      title: 'Говорим о семье', kind: 'speak', sub: 'голосом',
      steps: [
        { type: 'speak', mode: 'translate', ru: 'Спроси: «Как зовут вашу дочь?»', cz: 'Jak se jmenuje vaše dcera?' },
        { type: 'speak', mode: 'translate', ru: 'Спроси: «Сколько вам лет?»', cz: 'Kolik je vám let?' },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «У меня большая семья».', cz: 'Mám velkou rodinu.' },
        { type: 'speak', ru: 'Прочитай вслух:', cz: 'Můj starší bratr bydlí v Brně a má dvě děti.' },
      ],
    },
    {
      title: 'Учебник и рабочая тетрадь', kind: 'book', sub: 'письменно, с ключом',
      steps: [
        { type: 'book', book: 'tb', pages: [36], task: 'Учебник, стр. 36: родственники. Сделай упражнения письменно в тетради, а потом нарисуй своё семейное дерево и подпиши по-чешски (babička, dědeček, syn…).' },
        { type: 'book', book: 'tb', pages: [38], task: 'Учебник, стр. 38: в упражнении «Mám hodný syn / hodného syna» выпиши в тетрадь правильные предложения.' },
        { type: 'book', book: 'wb', pages: [39, 40, 41, 42], task: 'Рабочая тетрадь 1, стр. 39–42: můj / moje, притяжательные и jmenovat se.', key: { book: 'wb', pages: [149, 150] } },
        { type: 'book', book: 'wb', pages: [43, 44, 45, 46], task: 'Стр. 43–46: родственники и какой человек.', key: { book: 'wb', pages: [149, 150] } },
        { type: 'book', book: 'wb', pages: [47, 48, 49, 50], task: 'Стр. 47–50: тексты, 4-й падеж и повторение.', key: { book: 'wb', pages: [149, 150] } },
      ],
    },
    {
      title: 'Новая соседка — с Олей', kind: 'chat', sub: 'разговор голосом',
      steps: [
        { type: 'chat', scenario: {
          title: 'Новая соседка',
          prompt: 'Scénář: jsi nová sousedka, potkaly jste se na chodbě v domě. Po chvíli navrhni tykání. Ptej se na její rodinu: jestli má děti, jak se jmenují, kolik jim je let, co dělají, kde bydlí její rodiče a sourozenci. Na partnera se ptej jen tehdy, když o něm sama začne mluvit. Jednoduše vyprávěj i o své rodině. Dbej na 4. pád (mám syna, dceru, staršího bratra) a na „je mi … let“. Úroveň A1–A2.',
          start: 'Dobrý den! Já jsem Olga, bydlím tady vedle. Vy tady bydlíte s rodinou?',
        }, goal: 'Оля — новая соседка. <b>Цель:</b> расскажи о своей семье (кто есть, как зовут, сколько лет, чем занимаются) и спроси Олю о её семье.' },
      ],
    },
  ],
};
