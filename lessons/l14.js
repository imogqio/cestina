// Lesson 14 — Mluvíme o počasí. Own exercises built on the lesson's topics, vocabulary and grammar.
export default {
  pages: [113, 120],
  intro: 'Погода и времена года. Грамматика: «хороший» и «хорошо» (hezký / hezky), как образуются наречия, и сравнение: teplejší, lepší, nejlepší.',
  sections: [
    {
      title: 'Слова: погода', kind: 'words',
      steps: [
        { type: 'vocab', title: 'Какая погода?', ru: 'Нажимай на динамик и повторяй вслух.', items: [
          ['počasí / předpověď počasí', 'погода / прогноз погоды'],
          ['Svítí slunce.', 'Светит солнце.'],
          ['Je hezky. / Je ošklivo.', 'Хорошая погода. / Плохая погода.'],
          ['Prší. / Sněží.', 'Идёт дождь. / Идёт снег.'],
          ['Fouká vítr.', 'Дует ветер.'],
          ['Je zataženo.', 'Пасмурно.'],
          ['Je mlha. / Je bouřka.', 'Туман. / Гроза.'],
          ['Je teplo / horko / chladno / zima.', 'Тепло / жарко / прохладно / холодно.'],
          ['deset stupňů / pod nulou', 'десять градусов / ниже нуля'],
          ['deštník', 'зонт'],
        ] },
        { type: 'vocab', title: 'Времена года', items: [
          ['jaro — na jaře', 'весна — весной'],
          ['léto — v létě', 'лето — летом'],
          ['podzim — na podzim', 'осень — осенью'],
          ['zima — v zimě', 'зима — зимой'],
        ] },
        { type: 'match', ru: 'Соедини с переводом', pairs: [
          ['Prší.', 'Идёт дождь.'], ['Sněží.', 'Идёт снег.'], ['Je zataženo.', 'Пасмурно.'], ['Fouká vítr.', 'Дует ветер.'], ['na podzim', 'осенью'], ['deštník', 'зонт'],
        ] },
      ],
    },
    {
      title: 'Hezký или hezky?', kind: 'rule', sub: 'прилагательное и наречие',
      steps: [
        { type: 'note', title: 'Какой? — Как?', html: `
<p>Как в русском «хороший — хорошо»:</p>
<table>
<tr><th>какой?</th><th>как?</th></tr>
<tr><td>hezký den</td><td>Je <b>hezky</b>. (хорошая погода)</td></tr>
<tr><td>rychlý vlak</td><td>Mluví <b>rychle</b>.</td></tr>
<tr><td>dobrý kamarád</td><td>Mluvíte <b>dobře</b> česky.</td></tr>
<tr><td>špatný film</td><td>Je mi <b>špatně</b>.</td></tr>
<tr><td>pomalý</td><td><b>pomalu</b></td></tr>
<tr><td>český</td><td><b>česky</b></td></tr>
</table>
<p>Обычно: -ý → <b>-e / -ě</b> (rychle, dobře), -ký → <b>-ky / -ce</b> (hezky), -ský → <b>-sky</b> (česky).</p>
<p class="tip">О погоде говорят наречием: «Je hezky», «Je zima», а не «Je hezký».</p>` },
        { type: 'choice', cz: 'Dnes je ___.', ru: 'Сегодня хорошая погода.', options: ['hezky', 'hezký', 'hezká'], answer: 'hezky' },
        { type: 'choice', cz: 'To je ___ den.', ru: 'Это хороший день.', options: ['hezký', 'hezky'], answer: 'hezký' },
        { type: 'choice', cz: 'Mluvíte ___ česky.', ru: 'Вы хорошо говорите по-чешски.', options: ['dobře', 'dobrý', 'dobrá'], answer: 'dobře' },
        { type: 'choice', cz: 'Venku je ___, vezmi si bundu.', ru: 'На улице холодно, возьми куртку.', options: ['zima', 'studený', 'zimní'], answer: 'zima' },
        { type: 'choice', cz: 'Mluví moc ___, nerozumím mu.', ru: 'Он говорит очень быстро, я его не понимаю.', options: ['rychle', 'rychlý', 'rychlá'], answer: 'rychle' },
      ],
    },
    {
      title: 'Теплее, лучше, самый лучший', kind: 'rule', sub: 'teplejší, lepší, nejlepší',
      steps: [
        { type: 'note', title: 'Сравнение прилагательных', html: `
<p>Обычно <b>-ejší / -ější</b>: teplý → teplejší, studený → studenější, zajímavý → zajímavější.</p>
<p>Иногда <b>-ší</b>: starý → starší, mladý → mladší, hezký → hezčí.</p>
<p>Неправильные: <b>dobrý → lepší</b>, <b>špatný → horší</b>, <b>velký → větší</b>, <b>malý → menší</b>.</p>
<p>Самый: <b>nej-</b> + сравнение: nejteplejší, nejlepší, největší.</p>
<p>«чем» = <b>než</b>: [[Dnes je tepleji než včera.]] — Сегодня теплее, чем вчера.</p>` },
        { type: 'choice', cz: 'Dnešní den je ___ než včerejší.', ru: 'Сегодняшний день теплее вчерашнего.', options: ['teplejší', 'teplý', 'nejteplejší'], answer: 'teplejší' },
        { type: 'choice', cz: 'Praha je ___ než Pardubice.', ru: 'Прага больше, чем Пардубице.', options: ['větší', 'velká', 'velkejší'], answer: 'větší' },
        { type: 'choice', cz: 'Tohle je ___ káva v celém městě.', ru: 'Это лучший кофе во всём городе.', options: ['nejlepší', 'lepší', 'dobrá'], answer: 'nejlepší' },
        { type: 'choice', cz: 'Letos byla zima ___ než loni.', ru: 'В этом году зима была хуже, чем в прошлом.', options: ['horší', 'špatnější', 'špatně'], answer: 'horší' },
        { type: 'type', cz: 'malý → ___', ru: 'Сравнение: malý — маленький (меньше)', answers: ['menší'] },
        { type: 'type', cz: 'studený → ___', ru: 'Сравнение: studený — холодный (холоднее)', answers: ['studenější'] },
      ],
    },
    {
      title: 'Прогноз: слушаем и говорим', kind: 'speak',
      steps: [
        { type: 'listen', cz: 'Zítra bude zataženo a odpoledne bude pršet, teploty kolem deseti stupňů.', ru: 'Какая погода будет завтра?', options: ['пасмурно, днём дождь, около 10°', 'солнечно, 20°', 'снег, 0°'], answer: 'пасмурно, днём дождь, около 10°' },
        { type: 'listen', cz: 'V létě je u nás horko, často přes třicet stupňů.', ru: 'Какое у них лето?', options: ['жаркое, часто больше 30°', 'прохладное', 'дождливое'], answer: 'жаркое, часто больше 30°' },
        { type: 'speak', mode: 'translate', ru: 'Спроси: «Какая сегодня погода?»', cz: 'Jaké je dnes počasí?', alts: ['Jaké je dneska počasí?'] },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Идёт дождь, возьми зонт».', cz: 'Prší, vezmi si deštník.' },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Мне холодно».', cz: 'Je mi zima.' },
        { type: 'speak', ru: 'Прочитай вслух:', cz: 'Na jaře je u nás hezky, ale v zimě často sněží a fouká vítr.' },
      ],
    },
    {
      title: 'Учебник и рабочая тетрадь 2', kind: 'book', sub: 'письменно, с ключом',
      steps: [
        { type: 'book', book: 'tb', pages: [113], task: 'Учебник, стр. 113: прочитай текст вслух. Потом напиши в тетради, какая погода сегодня и какое время года ты любишь больше всего и почему.' },
        { type: 'book', book: 'wb2', pages: [17, 18, 19, 20], task: 'Рабочая тетрадь 2, стр. 17–20: погода.', key: { book: 'wb2', pages: [150, 151] } },
        { type: 'book', book: 'wb2', pages: [21, 22, 23, 24], task: 'Стр. 21–24: наречия (hezký × hezky).', key: { book: 'wb2', pages: [150, 151] } },
        { type: 'book', book: 'wb2', pages: [25, 26, 27, 28], task: 'Стр. 25–28: сравнение прилагательных и повторение.', key: { book: 'wb2', pages: [150, 151] } },
      ],
    },
    {
      title: 'На остановке — с Олей', kind: 'chat', sub: 'разговор голосом',
      steps: [
        { type: 'chat', scenario: {
          title: 'На остановке',
          prompt: 'Scénář: čekáte spolu na zastávce autobusu, jste sousedky a vykáte si. Začni malou řečí o počasí (je zima, prší, jaká bude předpověď). Pak se ptej, jaké počasí je v zimě a v létě na Ukrajině, které roční období má nejraději a proč, kde je podle ní lepší klima. Dbej na příslovce (je hezky, je zima) a na 2. stupeň (teplejší, lepší, horší). Úroveň A2.',
          start: 'Dobrý den! To je dneska zima, co? Prý má večer sněžit.',
        }, goal: 'Оля — соседка на остановке. <b>Цель:</b> поговори о погоде, сравни погоду в Чехии и на Украине (teplejší, horší…) и скажи, какое время года любишь.' },
      ],
    },
  ],
};
