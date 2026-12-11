// Lesson 5 — Kdy je to? Own exercises built on the lesson's topics, vocabulary and grammar.
export default {
  pages: [41, 48],
  intro: 'Время и распорядок дня: который час, дни недели, «od … do», «должна, могу, хочу» и «люблю делать» (rád/ráda). Пригодится, чтобы договариваться о встречах и говорить о графике работы.',
  sections: [
    {
      title: 'Слова: дни и распорядок', kind: 'words',
      steps: [
        { type: 'vocab', title: 'Дни и время дня', ru: 'Нажимай на динамик и повторяй вслух.', items: [
          ['pondělí, úterý, středa', 'понедельник, вторник, среда'],
          ['čtvrtek, pátek', 'четверг, пятница'],
          ['sobota, neděle', 'суббота, воскресенье'],
          ['týden / víkend', 'неделя / выходные'],
          ['ráno / dopoledne', 'утро / до обеда'],
          ['v poledne / odpoledne', 'в полдень / после обеда'],
          ['večer / v noci', 'вечером / ночью'],
          ['dnes, zítra, včera', 'сегодня, завтра, вчера'],
          ['ve všední den', 'в будний день'],
        ] },
        { type: 'note', title: 'Ложный друг', html: `<p class="tip">neděle — это воскресенье, а не «неделя»! Неделя по-чешски — týden.</p><div class="ex">[[V neděli nepracuju.]] <span class="ru">— В воскресенье я не работаю.</span></div>` },
        { type: 'vocab', title: 'Мой день', items: [
          ['vstávat', 'вставать'],
          ['snídat / obědvat / večeřet', 'завтракать / обедать / ужинать'],
          ['jít do práce', 'идти на работу'],
          ['vařit / uklízet', 'готовить / убирать'],
          ['nakupovat', 'делать покупки'],
          ['dívat se na televizi', 'смотреть телевизор'],
          ['učit se', 'учиться'],
          ['odpočívat', 'отдыхать'],
          ['jít spát', 'идти спать'],
        ] },
        { type: 'match', ru: 'Соедини слово с переводом', pairs: [
          ['úterý', 'вторник'], ['čtvrtek', 'четверг'], ['neděle', 'воскресенье'], ['týden', 'неделя'], ['večeřet', 'ужинать'], ['vstávat', 'вставать'],
        ] },
      ],
    },
    {
      title: 'Который час?', kind: 'rule', sub: 'v šest, půl osmé, od … do',
      steps: [
        { type: 'note', title: 'Kolik je hodin? V kolik?', html: `
<table>
<tr><th>Который час?</th><th>Во сколько?</th></tr>
<tr><td>Je jedna hodina.</td><td>v jednu</td></tr>
<tr><td>Jsou dvě / tři / čtyři hodiny.</td><td>ve dvě, ve tři, ve čtyři</td></tr>
<tr><td>Je pět / šest… hodin.</td><td>v pět, v šest, v sedm, v osm</td></tr>
</table>
<p>Половины и четверти — <b>как в русском</b>, к следующему часу:</p>
<table>
<tr><td>7:15</td><td><b>čtvrt na osm</b></td><td class="ru">четверть восьмого</td></tr>
<tr><td>7:30</td><td><b>půl osmé</b></td><td class="ru">половина восьмого</td></tr>
<tr><td>7:45</td><td><b>tři čtvrtě na osm</b></td><td class="ru">без четверти восемь</td></tr>
</table>
<p>Дни: v pondělí, v úterý, <b>ve</b> středu, <b>ve</b> čtvrtek, v pátek, v sobotu, v neděli.</p>
<p><b>od … do</b>: od pondělí do pátku · od osmi do čtyř (od jedné, dvou, tří, čtyř, pěti, šesti, sedmi, osmi, devíti, deseti).</p>
<div class="ex">[[Pracuju od pondělí do pátku, od osmi do čtyř.]] <span class="ru">— Работаю с понедельника по пятницу, с восьми до четырёх.</span></div>` },
        { type: 'listen', cz: 'Je půl osmé.', ru: 'Который час?', options: ['7:30', '8:30', '6:30'], answer: '7:30', explain: 'půl osmé — половина восьмого.' },
        { type: 'listen', cz: 'Sejdeme se ve čtvrt na tři.', ru: 'Во сколько встреча?', options: ['2:15', '3:15', '2:45'], answer: '2:15' },
        { type: 'listen', cz: 'Obchod je otevřený od osmi do šesti.', ru: 'Когда работает магазин?', options: ['8:00–18:00', '6:00–18:00', '8:00–16:00'], answer: '8:00–18:00' },
        { type: 'choice', cz: 'Porada je ___ středu.', options: ['ve', 'v', 'na'], answer: 've' },
        { type: 'choice', cz: 'Pracuju ___ pondělí do pátku.', options: ['od', 'v', 'do'], answer: 'od' },
        { type: 'choice', cz: 'Kolik je hodin? — ___ tři hodiny.', options: ['Jsou', 'Je', 'Jsem'], answer: 'Jsou', explain: 'С 2, 3, 4 — jsou: jsou tři hodiny. С 5 и больше — je: je pět hodin.' },
        { type: 'choice', cz: 'Vstávám ___ šest.', options: ['v', 've', 'na'], answer: 'v' },
        { type: 'choice', cz: 'Lekce začíná ___ dvě.', options: ['ve', 'v', 'od'], answer: 've' },
        { type: 'type', cz: '7:30 = ___', ru: 'Напиши словами (половина восьмого)', answers: ['půl osmé'] },
      ],
    },
    {
      title: 'Должна, могу, хочу, умею', kind: 'rule', sub: 'musím, můžu, chci, umím',
      steps: [
        { type: 'note', title: 'Модальные глаголы', html: `
<table>
<tr><th></th><th>muset — должна, надо</th><th>moct — мочь</th><th>umět — уметь</th></tr>
<tr><td>já</td><td>musím</td><td>můžu (mohu)</td><td>umím</td></tr>
<tr><td>ty</td><td>musíš</td><td>můžeš</td><td>umíš</td></tr>
<tr><td>on / ona</td><td>musí</td><td>může</td><td>umí</td></tr>
<tr><td>my</td><td>musíme</td><td>můžeme</td><td>umíme</td></tr>
<tr><td>vy</td><td>musíte</td><td>můžete</td><td>umíte</td></tr>
<tr><td>oni</td><td>musí</td><td>můžou (mohou)</td><td>umí</td></tr>
</table>
<p>После них — инфинитив: <b>Musím jít</b> do práce. <b>Můžu přijít</b> zítra.</p>
<p class="tip">nemusím = мне не надо (а не «не должна»!). Nemusím pracovat — мне не нужно работать.</p>
<p>umět — умею (навык): umím plavat. moct — могу (есть возможность): dnes můžu přijít.</p>` },
        { type: 'choice', cz: 'V sobotu ___ pracovat, mám volno.', options: ['nemusím', 'neumím', 'nesmím'], answer: 'nemusím' },
        { type: 'choice', cz: '___ mi pomoct, prosím?', ru: 'Вежливо, на «вы».', options: ['Můžete', 'Musíte', 'Umíte'], answer: 'Můžete' },
        { type: 'choice', cz: 'Zítra ___ vstávat v pět, jedu do Prahy.', options: ['musím', 'můžu', 'umím'], answer: 'musím' },
        { type: 'choice', cz: 'Moje dcera ___ dobře plavat.', options: ['umí', 'musí', 'chce'], answer: 'umí' },
        { type: 'choice', cz: 'Kdy se ___ sejít?', ru: 'Спрашиваешь подругу: когда мы можем встретиться?', options: ['můžeme', 'můžou', 'může'], answer: 'můžeme' },
        { type: 'type', cz: 'moct → já ___', ru: 'Впиши форму глагола moct — мочь (я могу)', answers: ['můžu', 'mohu'] },
        { type: 'order', ru: 'В понедельник мне нужно быть на работе в семь.', answer: 'V pondělí musím být v práci v sedm.' },
      ],
    },
    {
      title: 'Люблю: rád, ráda', kind: 'rule',
      steps: [
        { type: 'note', title: 'rád / ráda', html: `
<p><b>rád</b> (он), <b>ráda</b> (она), <b>rádi</b> (мы, они).</p>
<table>
<tr><td>ráda + глагол</td><td>люблю делать</td><td>[[Ráda vařím.]]</td></tr>
<tr><td>mám ráda + 4-й падеж</td><td>люблю что-то</td><td>[[Mám ráda kávu.]]</td></tr>
<tr><td>jsem ráda, že…</td><td>рада, что…</td><td>[[Jsem ráda, že jsi tady.]]</td></tr>
</table>
<p>Не люблю: <b>nerad / nerada</b> — [[Nerada uklízím.]]</p>` },
        { type: 'choice', cz: 'Maminka ___ vaří.', options: ['ráda', 'rád', 'rádi'], answer: 'ráda' },
        { type: 'choice', cz: 'Kluci ___ hrají fotbal.', options: ['rádi', 'ráda', 'rád'], answer: 'rádi' },
        { type: 'choice', cz: 'Mám ___ čaj.', ru: 'Говоришь о себе (женщина).', options: ['ráda', 'rád', 'rádi'], answer: 'ráda' },
        { type: 'choice', cz: 'Jsem ___, že jsi přišla!', ru: 'Говоришь о себе (женщина).', options: ['ráda', 'rádi', 'rád'], answer: 'ráda' },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Я люблю готовить, но не люблю убирать».', cz: 'Ráda vařím, ale nerada uklízím.' },
      ],
    },
    {
      title: 'Мой день — говорим', kind: 'speak', sub: 'голосом',
      steps: [
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Я встаю в шесть».', cz: 'Vstávám v šest.' },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «В выходные я отдыхаю».', cz: 'O víkendu odpočívám.' },
        { type: 'speak', mode: 'translate', ru: 'Спроси: «Когда встретимся?»', cz: 'Kdy se sejdeme?' },
        { type: 'speak', ru: 'Прочитай вслух:', cz: 'Ve všední den vstávám v šest, v sedm jdu do práce a domů přijdu v pět.' },
      ],
    },
    {
      title: 'Учебник и рабочая тетрадь', kind: 'book', sub: 'письменно, с ключом',
      steps: [
        { type: 'book', book: 'tb', pages: [44], task: 'Учебник, стр. 44: упражнение «Doplňte rád, ráda a rádi» — выпиши предложения в тетрадь с правильным словом.' },
        { type: 'book', book: 'tb', pages: [45], task: 'Учебник, стр. 45: прочитай вслух текст про Еву и Петра и письменно ответь на вопросы. Потом напиши 5 предложений о своём обычном дне.' },
        { type: 'book', book: 'wb', pages: [51, 52, 53, 54], task: 'Рабочая тетрадь 1, стр. 51–54: время, дни недели, части дня.', key: { book: 'wb', pages: [150, 151] } },
        { type: 'book', book: 'wb', pages: [55, 56, 57, 58], task: 'Стр. 55–58: rád / ráda, как часто, модальные глаголы. Предложения о себе пиши полностью.', key: { book: 'wb', pages: [150, 151] } },
        { type: 'book', book: 'wb', pages: [59, 60, 61, 62], task: 'Стр. 59–62: глаголы, e-maily и повторение.', key: { book: 'wb', pages: [150, 151] } },
      ],
    },
    {
      title: 'Договориться о встрече — с Олей', kind: 'chat', sub: 'разговор голосом',
      steps: [
        { type: 'chat', scenario: {
          title: 'Договориться о встрече',
          prompt: 'Scénář: jste kamarádky a chcete se tento týden sejít na kávu. Tykáte si. Ptej se, kdy má čas a co dělá v jednotlivé dny, navrhuj konkrétní časy (v úterý ve čtyři, ve středu v půl šesté…). Jednou řekni, že v navržený čas nemůžeš, ať musí navrhnout jiný. Na konci zopakuj domluvený den, čas a místo. Potom se zeptej, jak vypadá její běžný den. Dbej na časové výrazy (ve dvě, v pět, půl šesté, od – do) a modální slovesa. Úroveň A1–A2.',
          start: 'Ahoj! Nechceš jít tento týden na kávu? Kdy máš čas?',
        }, goal: 'Оля — подруга. <b>Цель:</b> договорись о дне, времени и месте встречи, а потом расскажи, как проходит твой обычный день. Используй: <i>v úterý ve čtyři, půl šesté, musím, můžu, nemůžu</i>.' },
      ],
    },
  ],
};
