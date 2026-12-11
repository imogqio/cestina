// Lesson 23 — Kultura a my. Own exercises built on the lesson's topics, vocabulary and grammar.
export default {
  pages: [185, 192],
  intro: 'Театр, кино, музеи, книги. Грамматика: порядковые числа (v páté řadě, ve druhém patře), глаголы с se и si, и «здесь не курят» (tady se nekouří).',
  sections: [
    {
      title: 'Слова: культура', kind: 'words',
      steps: [
        { type: 'vocab', title: 'Куда пойти', ru: 'Нажимай на динамик и повторяй вслух.', items: [
          ['divadlo / představení', 'театр / спектакль'],
          ['hra / opera / balet', 'пьеса / опера / балет'],
          ['koncert / výstava', 'концерт / выставка'],
          ['muzeum / galerie', 'музей / галерея'],
          ['herec / herečka', 'актёр / актриса'],
          ['zpěvák / zpěvačka', 'певец / певица'],
          ['spisovatel / kniha / román', 'писатель / книга / роман'],
        ] },
        { type: 'vocab', title: 'Билеты и зал', items: [
          ['vstupenka', 'билет (в театр, музей)'],
          ['předprodej', 'предварительная продажа'],
          ['pokladna', 'касса'],
          ['řada / sedadlo', 'ряд / место'],
          ['přestávka', 'антракт, перерыв'],
          ['šatna', 'гардероб'],
          ['potlesk', 'аплодисменты'],
        ] },
        { type: 'match', ru: 'Соедини с переводом', pairs: [
          ['představení', 'спектакль'], ['výstava', 'выставка'], ['vstupenka', 'билет'], ['přestávka', 'антракт'], ['šatna', 'гардероб'], ['řada', 'ряд'],
        ] },
      ],
    },
    {
      title: 'Первый, второй, пятый', kind: 'rule', sub: 'порядковые числа',
      steps: [
        { type: 'note', title: 'Порядковые числа', html: `
<p>Изменяются как прилагательные:</p>
<table>
<tr><td>1. první</td><td>2. druhý</td><td>3. třetí</td><td>4. čtvrtý</td><td>5. pátý</td></tr>
<tr><td>6. šestý</td><td>7. sedmý</td><td>8. osmý</td><td>9. devátý</td><td>10. desátý</td></tr>
<tr><td>20. dvacátý</td><td>21. dvacátý první</td><td>30. třicátý</td><td>100. stý</td><td></td></tr>
</table>
<p>Пишут с точкой: «5. řada» = pátá řada.</p>
<div class="ex">[[Sedíme v páté řadě a bydlím ve druhém patře.]] <span class="ru">— Мы сидим в пятом ряду, а я живу на третьем этаже (по-чешски «втором»!).</span></div>
<p class="tip">В Чехии этажи считают от «přízemí» (первый этаж). Поэтому «první patro» — это наш второй этаж.</p>` },
        { type: 'choice', cz: 'Sedíme v ___ řadě.', ru: 'Мы сидим в пятом ряду.', options: ['páté', 'pátá', 'pátý'], answer: 'páté' },
        { type: 'choice', cz: 'Bydlím ve ___ patře.', ru: 'Я живу на «втором» этаже (по-нашему третьем).', options: ['druhém', 'druhé', 'druhý'], answer: 'druhém' },
        { type: 'choice', cz: 'Je to ___ představení této sezóny.', ru: 'Это первый спектакль этого сезона.', options: ['první', 'prvního', 'jedna'], answer: 'první' },
        { type: 'type', cz: '10. = ___', ru: 'Напиши словом «десятый»', answers: ['desátý', 'desátá', 'desáté'] },
      ],
    },
    {
      title: 'Se и si', kind: 'rule', sub: 'dívám se, koupím si',
      steps: [
        { type: 'note', title: 'Себя или себе?', html: `
<p><b>se</b> — «себя», как русское «-ся»: dívat se (смотреть), učit se (учиться), těšit se (радоваться), bát se (бояться), líbit se (нравиться).</p>
<p><b>si</b> — «себе»: koupit si (купить себе), dát si (взять себе), sednout si (сесть), vzít si (взять, надеть), myslet si (считать), pamatovat si (помнить).</p>
<div class="ex">[[Koupím si vstupenku a sednu si do první řady.]] <span class="ru">— Куплю себе билет и сяду в первый ряд.</span></div>
<p><b>Безличное «se»</b>: [[Tady se nekouří.]] (Здесь не курят.) [[Vstupenky se prodávají v pokladně.]] (Билеты продаются в кассе.)</p>` },
        { type: 'choice', cz: 'Sedni ___ tady.', ru: 'Садись сюда.', options: ['si', 'se'], answer: 'si' },
        { type: 'choice', cz: 'Těším ___ na koncert.', ru: 'Жду не дождусь концерта.', options: ['se', 'si'], answer: 'se' },
        { type: 'choice', cz: 'Myslím ___, že je to dobrý film.', ru: 'Я думаю, что это хороший фильм.', options: ['si', 'se'], answer: 'si' },
        { type: 'choice', cz: 'Musím ___ koupit vstupenky.', ru: 'Мне нужно купить себе билеты.', options: ['si', 'se'], answer: 'si' },
        { type: 'choice', cz: 'Bojím ___ tmy.', ru: 'Я боюсь темноты.', options: ['se', 'si'], answer: 'se' },
        { type: 'choice', cz: 'V divadle ___ nesmí fotit.', ru: 'В театре нельзя фотографировать.', options: ['se', 'si'], answer: 'se' },
      ],
    },
    {
      title: 'Слушаем и говорим', kind: 'speak',
      steps: [
        { type: 'listen', cz: 'Představení začíná v sedm, má jednu přestávku a končí asi v deset.', ru: 'Когда закончится спектакль?', options: ['около 22:00', 'в 19:00', 'около 21:00'], answer: 'около 22:00' },
        { type: 'listen', cz: 'Máme dvě vstupenky do sedmé řady na sobotu.', ru: 'Какие билеты?', options: ['два билета, 7 ряд, суббота', 'два билета, 2 ряд, суббота', 'семь билетов на воскресенье'], answer: 'два билета, 7 ряд, суббота' },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Два билета на субботу, пожалуйста».', cz: 'Dvě vstupenky na sobotu, prosím.' },
        { type: 'speak', mode: 'translate', ru: 'Спроси: «Где здесь гардероб?»', cz: 'Kde je tady šatna?' },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Фильм мне понравился».', cz: 'Film se mi líbil.', alts: ['Ten film se mi líbil.'] },
        { type: 'speak', ru: 'Прочитай вслух:', cz: 'V Národním divadle jsem byla poprvé a moc se mi to líbilo.' },
      ],
    },
    {
      title: 'Учебник и рабочая тетрадь 2', kind: 'book', sub: 'письменно, с ключом',
      steps: [
        { type: 'book', book: 'tb', pages: [185], task: 'Учебник, стр. 185: прочитай текст вслух. Потом напиши в тетради о фильме, книге или концерте, который тебе понравился: что это было, о чём, почему понравилось.' },
        { type: 'book', book: 'wb2', pages: [125, 126, 127, 128], task: 'Рабочая тетрадь 2, стр. 125–128: культура.', key: { book: 'wb2', pages: [158, 159] } },
        { type: 'book', book: 'wb2', pages: [129, 130, 131, 132], task: 'Стр. 129–132: порядковые числа, se и si.', key: { book: 'wb2', pages: [158, 159] } },
        { type: 'book', book: 'wb2', pages: [133, 134, 135, 136], task: 'Стр. 133–136: тексты и повторение.', key: { book: 'wb2', pages: [158, 159] } },
      ],
    },
    {
      title: 'Идём в театр — с Олей', kind: 'chat', sub: 'разговор голосом',
      steps: [
        { type: 'chat', scenario: {
          title: 'Идём в театр',
          prompt: 'Scénář: jste kamarádky a tykáte si. Zveš ji do Východočeského divadla v Pardubicích nebo do kina. Ptej se, co má ráda (filmy, knihy, hudba, divadlo), jaký film nebo knihu naposledy viděla či četla a jak se jí to líbilo. Domluvte se, na co půjdete, kdy, kolik stojí vstupenky, kde budete sedět (v páté řadě…) a co si vezmete na sebe. Dbej na se/si (líbilo se mi, koupím si) a řadové číslovky. Úroveň A2.',
          start: 'Ahoj! Nechtěla bys jít příští týden do divadla? Co máš vlastně ráda – divadlo, nebo spíš kino?',
        }, goal: 'Оля зовёт в театр. <b>Цель:</b> расскажи, какие фильмы или книги тебе нравятся, и договорись о спектакле: когда, сколько стоит, в каком ряду.' },
      ],
    },
  ],
};
