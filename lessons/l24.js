// Lesson 24 — Česko krok za krokem. Own exercises built on the lesson's topics, vocabulary and grammar.
export default {
  pages: [193, 200],
  intro: 'Последний урок: Чехия, памятники, путешествия по стране. Грамматика: «который» во всех падежах (město, ve kterém bydlím) и разговорный чешский — почему на улице говорят «dobrej» и «mlíko».',
  sections: [
    {
      title: 'Слова: Чехия', kind: 'words',
      steps: [
        { type: 'vocab', title: 'Памятники и места', ru: 'Нажимай на динамик и повторяй вслух.', items: [
          ['památka', 'памятник (архитектуры)'],
          ['hrad / zámek', 'крепость, замок (на холме) / дворец, усадьба'],
          ['kostel / katedrála', 'церковь / собор'],
          ['radnice / věž', 'ратуша / башня'],
          ['most / řeka', 'мост / река'],
          ['prohlídka / průvodce', 'экскурсия / гид'],
          ['Čechy / Morava / Slezsko', 'Чехия (запад) / Моравия / Силезия'],
          ['Krkonoše / Šumava', 'Крконоше / Шумава (горы)'],
          ['Labe / Vltava', 'Эльба / Влтава'],
        ] },
        { type: 'match', ru: 'Соедини с переводом', pairs: [
          ['hrad', 'крепость'], ['zámek', 'дворец, усадьба'], ['radnice', 'ратуша'], ['prohlídka', 'экскурсия'], ['průvodce', 'гид'], ['věž', 'башня'],
        ] },
      ],
    },
    {
      title: 'Který, která, které', kind: 'rule', sub: 'город, в котором я живу',
      steps: [
        { type: 'note', title: '«Который» в падежах', html: `
<p>Как в русском, «который» берёт род от слова, а падеж — от своей части предложения:</p>
<table>
<tr><td>1-й</td><td>[[hrad, který je na kopci]]</td><td class="ru">крепость, которая на холме</td></tr>
<tr><td>3-й</td><td>[[paní, které jsem dala klíče]]</td><td class="ru">женщина, которой я отдала ключи</td></tr>
<tr><td>4-й</td><td>[[zámek, který jsme viděli]]</td><td class="ru">замок, который мы видели</td></tr>
<tr><td>6-й</td><td>[[město, ve kterém bydlím]]</td><td class="ru">город, в котором я живу</td></tr>
<tr><td>7-й</td><td>[[kamarádka, se kterou jsem byla na výletě]]</td><td class="ru">подруга, с которой я была на экскурсии</td></tr>
</table>` },
        { type: 'choice', cz: 'To je hrad, ___ jsme viděli v sobotu.', ru: 'Это крепость, которую мы видели в субботу.', options: ['který', 'která', 'které'], answer: 'který' },
        { type: 'choice', cz: 'Kamarádka, ___ bydlí v Brně, přijede zítra.', ru: 'Подруга, которая живёт в Брно, приедет завтра.', options: ['která', 'který', 'kterou'], answer: 'která' },
        { type: 'choice', cz: 'Město, ve ___ bydlím, leží na Labi.', ru: 'Город, в котором я живу, стоит на Эльбе.', options: ['kterém', 'kterou', 'který'], answer: 'kterém' },
        { type: 'choice', cz: 'To je paní, ___ jsem dala klíče.', ru: 'Это женщина, которой я отдала ключи.', options: ['které', 'která', 'kterou'], answer: 'které' },
        { type: 'choice', cz: 'Film, o ___ jsme mluvili, je skvělý.', ru: 'Фильм, о котором мы говорили, отличный.', options: ['kterém', 'který', 'kterého'], answer: 'kterém' },
        { type: 'order', ru: 'Это подруга, с которой я работаю.', answer: 'To je kamarádka, se kterou pracuju.', alts: ['To je kamarádka, se kterou pracuji.'] },
      ],
    },
    {
      title: 'Разговорный и литературный чешский', kind: 'rule', sub: 'dobrej = dobrý',
      steps: [
        { type: 'note', title: 'Почему на улице говорят иначе, чем в учебнике', html: `
<p>В Чехии в обычной речи говорят на «obecná čeština» (разговорный чешский). В учебнике и на письме — «spisovná čeština». Понимать нужно обе, а писать и говорить официально — литературно.</p>
<table>
<tr><th>на улице</th><th>в книге и на письме</th></tr>
<tr><td>dobrej, velkej</td><td>dobrý, velký</td></tr>
<tr><td>dobrý pivo</td><td>dobré pivo</td></tr>
<tr><td>mlíko</td><td>mléko</td></tr>
<tr><td>vokno</td><td>okno</td></tr>
<tr><td>sem byla</td><td>byla jsem</td></tr>
<tr><td>s kamarádama</td><td>s kamarády</td></tr>
</table>
<p class="tip">Говорить в магазине «dobrej» — нормально. Но в резюме, письме начальнику и на собеседовании — только литературно.</p>` },
        { type: 'match', ru: 'Соедини разговорное и литературное', pairs: [['dobrej', 'dobrý'], ['mlíko', 'mléko'], ['vokno', 'okno'], ['sem', 'jsem'], ['s kamarádama', 's kamarády'], ['malý pivo', 'malé pivo']] },
        { type: 'choice', ru: 'Как правильно написать в письме: «Mám novej byt»?', options: ['Mám nový byt.', 'Mám novej byt.', 'Mám novou byt.'], answer: 'Mám nový byt.' },
        { type: 'choice', ru: 'Как правильно написать: «Sem byla v práci»?', options: ['Byla jsem v práci.', 'Sem byla v práci.', 'Já byla v práci.'], answer: 'Byla jsem v práci.' },
      ],
    },
    {
      title: 'Слушаем и говорим', kind: 'speak',
      steps: [
        { type: 'listen', cz: 'Český Krumlov je na seznamu UNESCO a každý rok ho navštíví spousta turistů.', ru: 'Что сказали про Чески-Крумлов?', options: ['он в списке ЮНЕСКО', 'это столица Моравии', 'там нет туристов'], answer: 'он в списке ЮНЕСКО' },
        { type: 'listen', cz: 'Pardubice leží na Labi a jsou známé perníkem a dostihem Velká pardubická.', ru: 'Чем известны Пардубице?', options: ['пряниками и скачками', 'пивом и стеклом', 'горами и озёрами'], answer: 'пряниками и скачками' },
        { type: 'speak', mode: 'translate', ru: 'Спроси: «Сколько стоит экскурсия?»', cz: 'Kolik stojí prohlídka?' },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Город, в котором я живу, стоит на Эльбе».', cz: 'Město, ve kterém bydlím, leží na Labi.', alts: ['Město, ve kterém bydlím, je na Labi.'] },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Летом мы хотели бы поехать в Чески-Крумлов».', cz: 'V létě bychom chtěli jet do Českého Krumlova.', alts: ['V létě bychom rádi jeli do Českého Krumlova.'] },
        { type: 'speak', ru: 'Прочитай вслух:', cz: 'Česko je malá země, ale má spoustu hradů, zámků a krásných měst.' },
      ],
    },
    {
      title: 'Учебник и рабочая тетрадь 2', kind: 'book', sub: 'письменно, с ключом',
      steps: [
        { type: 'book', book: 'tb', pages: [193], task: 'Учебник, стр. 193: памятники ЮНЕСКО. Выбери одно место и напиши в тетради, почему ты хотела бы туда поехать (5 предложений, используй «který»).' },
        { type: 'book', book: 'wb2', pages: [137, 138, 139, 140], task: 'Рабочая тетрадь 2, стр. 137–140: Чехия.', key: { book: 'wb2', pages: [159, 160] } },
        { type: 'book', book: 'wb2', pages: [141, 142, 143, 144], task: 'Стр. 141–144: «который» и падежи.', key: { book: 'wb2', pages: [159, 160] } },
        { type: 'book', book: 'wb2', pages: [145, 146, 147, 148], task: 'Стр. 145–148: разговорный чешский и большое повторение. Это последние страницы — поздравляю с A2!', key: { book: 'wb2', pages: [159, 160] } },
      ],
    },
    {
      title: 'Поездка по Чехии — с Олей', kind: 'chat', sub: 'разговор голосом',
      steps: [
        { type: 'chat', scenario: {
          title: 'Поездка по Чехии',
          prompt: 'Scénář: jste kamarádky a tykáte si. Plánujete spolu výlet po Česku. Ptej se, kde už v Česku byla a co se jí tam líbilo, doporuč místa (Český Krumlov, Kutná Hora, Krkonoše, Olomouc, Telč, Kunětická hora u Pardubic) a vysvětli, čím jsou známá. Domluvte se, kam pojedete, jak (vlakem, autem), na jak dlouho a co tam budete dělat. Dbej na zájmeno který (město, ve kterém…) a na kondicionál (chtěla bych…). Úroveň A2.',
          start: 'Ahoj! Co kdybychom na jaře jely spolu na výlet? Kde už jsi v Česku byla?',
        }, goal: 'Оля предлагает поездку по Чехии. <b>Цель:</b> расскажи, где уже была, выбери вместе с Олей место и договорись о поездке. Это итоговый разговор курса — говори как можно больше!' },
      ],
    },
  ],
};
