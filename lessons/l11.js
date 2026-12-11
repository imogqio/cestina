// Lesson 11 — Na dovolené. Own exercises built on the lesson's topics, vocabulary and grammar.
export default {
  pages: [89, 96],
  intro: 'Отпуск и путешествия: вокзал, билеты, гостиница, проблемы в дороге. Грамматика: «иду» и «хожу» (jít / chodit, jet / jezdit) и «прийти — уйти» (přijít / odejít).',
  sections: [
    {
      title: 'Слова: в дороге', kind: 'words',
      steps: [
        { type: 'vocab', title: 'Поездка', ru: 'Нажимай на динамик и повторяй вслух.', items: [
          ['dovolená', 'отпуск'],
          ['cestovat', 'путешествовать'],
          ['jízdenka / zpáteční jízdenka', 'билет / билет туда-обратно'],
          ['letenka', 'авиабилет'],
          ['místenka', 'плацкарта, место'],
          ['nástupiště', 'платформа'],
          ['odjezd / příjezd', 'отправление / прибытие'],
          ['zpoždění', 'опоздание, задержка'],
          ['přestup', 'пересадка'],
          ['kufr / batoh', 'чемодан / рюкзак'],
          ['pas', 'паспорт'],
        ] },
        { type: 'vocab', title: 'Гостиница', items: [
          ['ubytování', 'жильё, размещение'],
          ['rezervace', 'бронь'],
          ['jednolůžkový / dvoulůžkový pokoj', 'одноместный / двухместный номер'],
          ['snídaně v ceně', 'завтрак включён'],
          ['recepce', 'ресепшн'],
          ['ručník', 'полотенце'],
          ['moře / hory / pláž', 'море / горы / пляж'],
        ] },
        { type: 'match', ru: 'Соедини с переводом', pairs: [
          ['nástupiště', 'платформа'], ['zpoždění', 'задержка'], ['přestup', 'пересадка'], ['ručník', 'полотенце'], ['zpáteční jízdenka', 'билет туда-обратно'], ['odjezd', 'отправление'],
        ] },
      ],
    },
    {
      title: 'Иду или хожу?', kind: 'rule', sub: 'jít / chodit, jet / jezdit',
      steps: [
        { type: 'note', title: 'Один раз или регулярно', html: `
<p>Совсем как в русском «иду — хожу», «еду — езжу»:</p>
<table>
<tr><th>сейчас, один раз</th><th>регулярно, обычно</th></tr>
<tr><td>jít — jdu</td><td>chodit — chodím</td></tr>
<tr><td>jet — jedu</td><td>jezdit — jezdím</td></tr>
<tr><td>letět — letím</td><td>létat — létám</td></tr>
</table>
<div class="ex">[[Každý den chodím do práce pěšky.]] <span class="ru">— Каждый день хожу на работу пешком.</span></div>
<div class="ex">[[Teď jdu domů.]] <span class="ru">— Сейчас иду домой.</span></div>
<div class="ex">[[Každé léto jezdíme k moři.]] <span class="ru">— Каждое лето ездим на море.</span></div>` },
        { type: 'choice', cz: 'Každý den ___ do práce pěšky.', ru: 'Каждый день хожу на работу пешком.', options: ['chodím', 'jdu'], answer: 'chodím' },
        { type: 'choice', cz: 'Teď ___ do obchodu, potřebuješ něco?', ru: 'Сейчас иду в магазин, тебе что-нибудь нужно?', options: ['jdu', 'chodím'], answer: 'jdu' },
        { type: 'choice', cz: 'Každé léto ___ k moři.', ru: 'Каждое лето ездим на море.', options: ['jezdíme', 'jedeme'], answer: 'jezdíme' },
        { type: 'choice', cz: 'Zítra ___ do Prahy vlakem.', ru: 'Завтра еду в Прагу на поезде.', options: ['jedu', 'jezdím'], answer: 'jedu' },
        { type: 'choice', cz: '___ často letadlem?', ru: 'Вы часто летаете на самолёте?', options: ['Létáte', 'Letíte'], answer: 'Létáte' },
        { type: 'type', cz: 'chodit → my ___', ru: 'Впиши форму: chodit — ходить (мы ходим)', answers: ['chodíme'] },
      ],
    },
    {
      title: 'Прийти — уйти, приехать — уехать', kind: 'rule', sub: 'při- и od-',
      steps: [
        { type: 'note', title: 'Приставки при- и от-', html: `
<table>
<tr><th>při- (при-)</th><th>od- (у-, от-)</th></tr>
<tr><td>přijít — прийти</td><td>odejít — уйти</td></tr>
<tr><td>přijet — приехать</td><td>odjet — уехать</td></tr>
<tr><td>přiletět — прилететь</td><td>odletět — улететь</td></tr>
</table>
<p>Это глаголы-результат: настоящая форма = будущее. [[Přijdu v pět.]] — «Приду в пять».</p>
<p>На табло вокзала: <b>odjezd</b> — отправление, <b>příjezd</b> — прибытие. Vlak <b>odjíždí</b> — отправляется, <b>přijíždí</b> — прибывает.</p>` },
        { type: 'choice', cz: 'Vlak ___ v deset patnáct z nástupiště tři.', ru: 'Поезд отправляется в 10:15 с третьей платформы.', options: ['odjíždí', 'přijíždí', 'odchází'], answer: 'odjíždí' },
        { type: 'choice', cz: 'Kdy ___ domů?', ru: 'Когда ты придёшь домой?', options: ['přijdeš', 'odejdeš', 'přiletíš'], answer: 'přijdeš' },
        { type: 'choice', cz: 'Letadlo ___ do Prahy ve dvě.', ru: 'Самолёт прилетит в Прагу в два.', options: ['přiletí', 'odletí', 'přijde'], answer: 'přiletí' },
        { type: 'choice', cz: 'Musím už ___, ahoj!', ru: 'Мне уже надо уходить, пока!', options: ['odejít', 'přijít', 'přijet'], answer: 'odejít' },
      ],
    },
    {
      title: 'На вокзале и в гостинице', kind: 'speak', sub: 'слушаем и говорим',
      steps: [
        { type: 'listen', cz: 'Vlak do Brna má zpoždění dvacet minut a odjede z nástupiště pět.', ru: 'Задержка и платформа?', options: ['20 минут, платформа 5', '25 минут, платформа 2', '12 минут, платформа 5'], answer: '20 минут, платформа 5' },
        { type: 'listen', cz: 'Jednu zpáteční jízdenku do Olomouce, prosím.', ru: 'Какой билет покупают?', options: ['туда-обратно в Оломоуц', 'в одну сторону в Оломоуц', 'два билета в Брно'], answer: 'туда-обратно в Оломоуц' },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Один билет до Праги, пожалуйста».', cz: 'Jednu jízdenku do Prahy, prosím.' },
        { type: 'speak', mode: 'translate', ru: 'Спроси: «С какой платформы отправляется поезд?»', cz: 'Z kterého nástupiště jede vlak?', alts: ['Ze kterého nástupiště jede vlak?', 'Z jakého nástupiště jede vlak?'] },
        { type: 'speak', mode: 'translate', ru: 'Спроси: «Завтрак включён в цену?»', cz: 'Je snídaně v ceně?' },
        { type: 'speak', ru: 'Прочитай вслух:', cz: 'Na dovolenou jezdíme každé léto k moři, ale letos pojedeme na hory.' },
      ],
    },
    {
      title: 'Учебник и рабочая тетрадь', kind: 'book', sub: 'письменно, с ключом',
      steps: [
        { type: 'book', book: 'tb', pages: [89], task: 'Учебник, стр. 89: прочитай текст вслух. Потом напиши в тетради о своём лучшем отпуске: куда, на чём, с кем, где жили (в прошедшем времени).' },
        { type: 'book', book: 'wb', pages: [123, 124, 125, 126], task: 'Рабочая тетрадь 1, стр. 123–126: путешествия.', key: { book: 'wb', pages: [155, 156] } },
        { type: 'book', book: 'wb', pages: [127, 128, 129, 130], task: 'Стр. 127–130: jít / chodit, jet / jezdit, přijít / odejít.', key: { book: 'wb', pages: [155, 156] } },
        { type: 'book', book: 'wb', pages: [131, 132, 133, 134], task: 'Стр. 131–134: тексты и повторение.', key: { book: 'wb', pages: [155, 156] } },
      ],
    },
    {
      title: 'В гостинице — с Олей', kind: 'chat', sub: 'разговор голосом',
      steps: [
        { type: 'chat', scenario: {
          title: 'В гостинице',
          prompt: 'Scénář: jsi recepční v hotelu v Českém Krumlově. Ona přijela na dovolenou. Zeptej se na rezervaci a jméno, vysvětli, kdy je snídaně a kde je pokoj. Potom se ozve s problémem (nemá ručníky, v pokoji je hluk nebo nefunguje wifi) – reaguj, omluv se a nabídni řešení. Na konci se zeptej, kdy odjíždí. Vykej. Úroveň A2.',
          start: 'Dobrý den, vítejte v hotelu. Máte u nás rezervaci?',
        }, goal: 'Оля — администратор гостиницы. <b>Цель:</b> заселись, узнай про завтрак, пожалуйся на проблему в номере и скажи, когда уезжаешь.' },
      ],
    },
  ],
};
