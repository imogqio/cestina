// Lesson 3 — Jídlo a pití. Own exercises built on the lesson's topics, vocabulary and grammar.
export default {
  pages: [25, 32],
  intro: 'Еда, кафе и ресторан. Главная грамматика — 4-й падеж: «Dám si kávu», а не «káva». Это одна из самых частых ошибок, поэтому здесь много практики.',
  sections: [
    {
      title: 'Слова: еда и напитки', kind: 'words',
      steps: [
        { type: 'vocab', title: 'Еда', ru: 'Нажимай на динамик и повторяй вслух.', items: [
          ['polévka', 'суп'],
          ['maso / kuře', 'мясо / курица'],
          ['ryba / losos', 'рыба / лосось'],
          ['salát / zelenina', 'салат / овощи'],
          ['ovoce', 'фрукты'],
          ['brambory / hranolky', 'картофель / картошка фри'],
          ['knedlíky', 'кнедлики'],
          ['rýže', 'рис'],
          ['chleba (chléb)', 'хлеб'],
          ['sýr / vejce', 'сыр / яйцо'],
          ['dort / zmrzlina', 'торт / мороженое'],
        ] },
        { type: 'vocab', title: 'Напитки', items: [
          ['káva (kafe)', 'кофе'],
          ['čaj s citronem', 'чай с лимоном'],
          ['voda perlivá / neperlivá', 'вода с газом / без газа'],
          ['džus', 'сок'],
          ['mléko', 'молоко'],
          ['pivo', 'пиво'],
          ['víno bílé / červené', 'вино белое / красное'],
        ] },
        { type: 'vocab', title: 'В кафе и ресторане', items: [
          ['jídelní lístek', 'меню'],
          ['Co si dáte?', 'Что будете (заказывать)?'],
          ['Dám si…', 'Я возьму…'],
          ['Ještě něco?', 'Что-нибудь ещё?'],
          ['To je všechno.', 'Это всё.'],
          ['Zaplatím, prosím.', 'Счёт, пожалуйста.'],
          ['Zvlášť, nebo dohromady?', 'Раздельно или вместе?'],
          ['Kartou, nebo hotově?', 'Картой или наличными?'],
          ['Dobrou chuť!', 'Приятного аппетита!'],
          ['Chutná vám to?', 'Вам нравится (на вкус)?'],
        ] },
        { type: 'match', ru: 'Соедини слово с переводом', pairs: [
          ['polévka', 'суп'], ['rýže', 'рис'], ['ovoce', 'фрукты'], ['zelenina', 'овощи'], ['jídelní lístek', 'меню'], ['kuře', 'курица'],
        ] },
      ],
    },
    {
      title: '4-й падеж: Dám si kávu', kind: 'rule', sub: 'самое важное в уроке',
      steps: [
        { type: 'note', title: 'Что? — 4-й падеж (винительный)', html: `
<p>Нужен после глаголов <b>dám si, mám, chci, piju, jím, hledám, potřebuju, vidím</b>. Логика как в русском («пью воду»), но окончания свои:</p>
<table>
<tr><th>род</th><th>1-й падеж</th><th>4-й падеж</th></tr>
<tr><td>жен. на -a</td><td>káva, polévka</td><td>kávu, polévku (<b>-u</b>)</td></tr>
<tr><td>жен. на -e</td><td>rýže</td><td>rýži (<b>-i</b>)</td></tr>
<tr><td>муж. (вещь)</td><td>čaj, salát</td><td>čaj, salát (<b>не меняется</b>)</td></tr>
<tr><td>муж. (живое)</td><td>losos, kapr</td><td>lososa, kapra (<b>-a</b>)</td></tr>
<tr><td>средний</td><td>pivo, kuře</td><td>pivo, kuře (<b>не меняется</b>)</td></tr>
</table>
<p>Прилагательные: <b>černou</b> kávu · <b>zelený</b> čaj · <b>grilovaného</b> lososa · <b>bílé</b> víno.</p>
<p class="tip">Частая ошибка: «Dám si káva» ✗ → «Dám si kávu» ✓</p>
<div class="ex">[[Dám si zeleninovou polévku a černou kávu.]] <span class="ru">— Я возьму овощной суп и чёрный кофе.</span></div>` },
        { type: 'choice', cz: 'Dám si ___, prosím.', options: ['kávu', 'káva', 'kávy'], answer: 'kávu' },
        { type: 'choice', cz: 'Máte ___?', ru: 'Спрашиваешь про овощной суп.', options: ['zeleninovou polévku', 'zeleninová polévka', 'zeleninové polévky'], answer: 'zeleninovou polévku' },
        { type: 'choice', cz: 'Piju jenom ___ vodu.', options: ['neperlivou', 'neperlivá', 'neperlivé'], answer: 'neperlivou' },
        { type: 'choice', cz: 'Dáme si dvakrát ___.', options: ['pivo', 'piva', 'pivu'], answer: 'pivo', explain: 'Средний род в 4-м падеже не меняется.' },
        { type: 'choice', cz: 'K obědu si dám ___ lososa.', options: ['grilovaného', 'grilovaný', 'grilovanou'], answer: 'grilovaného', explain: 'losos — «живое» мужского рода: lososa, grilovaného lososa.' },
        { type: 'choice', cz: 'Chci ___ čaj.', options: ['zelený', 'zeleného', 'zelenou'], answer: 'zelený', explain: 'čaj — мужской род, вещь: в 4-м падеже не меняется.' },
        { type: 'choice', cz: 'Dám si kuře a ___.', options: ['rýži', 'rýže', 'rýžu'], answer: 'rýži' },
        { type: 'choice', cz: 'Moje dcera nejí ___.', options: ['maso', 'masa', 'masu'], answer: 'maso' },
        { type: 'type', cz: 'Dám si (černá káva) → Dám si ___.', ru: 'Поставь в 4-й падеж', answers: ['černou kávu'] },
        { type: 'type', cz: 'Chtěla bych (bílé víno) → Chtěla bych ___.', ru: 'Поставь в 4-й падеж', answers: ['bílé víno'] },
        { type: 'type', cz: 'Hledám (dobrá restaurace) → Hledám ___.', ru: 'Поставь в 4-й падеж (restaurace — жен. род на -e)', answers: ['dobrou restauraci'] },
        { type: 'order', ru: 'Я возьму овощной суп и курицу с рисом.', answer: 'Dám si zeleninovou polévku a kuře s rýží.' },
      ],
    },
    {
      title: 'Глаголы: jíst, pít, číst, chtít', kind: 'rule', sub: 'jím, piju, čtu, chci',
      steps: [
        { type: 'note', title: 'Неправильные глаголы урока', html: `
<table>
<tr><th></th><th>jíst — есть</th><th>pít — пить</th><th>číst — читать</th><th>chtít — хотеть</th></tr>
<tr><td>já</td><td>jím</td><td>piju</td><td>čtu</td><td>chci</td></tr>
<tr><td>ty</td><td>jíš</td><td>piješ</td><td>čteš</td><td>chceš</td></tr>
<tr><td>on / ona</td><td>jí</td><td>pije</td><td>čte</td><td>chce</td></tr>
<tr><td>my</td><td>jíme</td><td>pijeme</td><td>čteme</td><td>chceme</td></tr>
<tr><td>vy</td><td>jíte</td><td>pijete</td><td>čtete</td><td>chcete</td></tr>
<tr><td>oni</td><td>jedí</td><td>pijou</td><td>čtou</td><td>chtějí</td></tr>
</table>
<p><b>mít rád / ráda</b> + 4-й падеж = любить что-то:</p>
<div class="ex">[[Mám ráda černou kávu.]] <span class="ru">— Я люблю чёрный кофе.</span></div>` },
        { type: 'choice', cz: 'Co ___ ke snídani? — Chleba se sýrem.', ru: 'Спрашиваешь вежливо (на «вы»).', options: ['jíte', 'jíš', 'jí'], answer: 'jíte' },
        { type: 'choice', cz: 'Děti ___ mléko.', options: ['pijou', 'pije', 'piju'], answer: 'pijou' },
        { type: 'choice', cz: 'Já ___ kávu bez cukru.', options: ['piju', 'pije', 'piješ'], answer: 'piju' },
        { type: 'choice', cz: 'Co ___ dělat o víkendu?', ru: 'Спрашиваешь подругу (на «ты»).', options: ['chceš', 'chce', 'chci'], answer: 'chceš' },
        { type: 'choice', cz: 'Manžel ___ rád pivo.', options: ['má', 'mám', 'máš'], answer: 'má' },
        { type: 'type', cz: 'jíst → oni ___', ru: 'Впиши форму глагола jíst — есть (они едят)', answers: ['jedí', 'jí'] },
        { type: 'type', cz: 'chtít → my ___', ru: 'Впиши форму глагола chtít — хотеть (мы хотим)', answers: ['chceme'] },
      ],
    },
    {
      title: 'В кафе: слушаем и говорим', kind: 'speak', sub: 'цены и заказ',
      steps: [
        { type: 'listen', cz: 'Jedna káva stojí padesát pět korun.', ru: 'Сколько стоит кофе?', options: ['55 Kč', '45 Kč', '65 Kč'], answer: '55 Kč' },
        { type: 'listen', cz: 'Dohromady to je dvě stě třicet korun.', ru: 'Сколько всего?', options: ['230 Kč', '320 Kč', '203 Kč'], answer: '230 Kč' },
        { type: 'listen', cz: 'Dám si guláš s knedlíky a malé pivo.', ru: 'Что заказал гость?', options: ['гуляш с кнедликами и маленькое пиво', 'суп и большое пиво', 'курицу с рисом и воду'], answer: 'гуляш с кнедликами и маленькое пиво' },
        { type: 'speak', ru: 'Прочитай вслух:', cz: 'Dobrý den, máte stůl pro dva?' },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Я возьму чай с лимоном».', cz: 'Dám si čaj s citronem.' },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Счёт, пожалуйста».', cz: 'Zaplatím, prosím.', alts: ['Platit, prosím.', 'Zaplatit, prosím.'] },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Вместе, картой».', cz: 'Dohromady, kartou.' },
      ],
    },
    {
      title: 'Учебник и рабочая тетрадь', kind: 'book', sub: 'письменно, с ключом',
      steps: [
        { type: 'book', book: 'tb', pages: [28], task: 'Учебник, стр. 28: в упражнении, где нужно выбрать между «bramborová polévka / bramborovou polévku», выпиши в тетрадь правильные предложения целиком.' },
        { type: 'book', book: 'tb', pages: [30], task: 'Учебник, стр. 30: прочитай вслух текст про бабушку Евы и пана Новака и письменно ответь на вопросы под текстом.' },
        { type: 'book', book: 'wb', pages: [27, 28, 29, 30], task: 'Рабочая тетрадь 1, стр. 27–30: еда, напитки, ресторан.', key: { book: 'wb', pages: [148, 149] } },
        { type: 'book', book: 'wb', pages: [31, 32, 33, 34], task: 'Стр. 31–34: 4-й падеж и глаголы jíst, pít, číst, chtít. Это главная грамматика урока, делай внимательно.', key: { book: 'wb', pages: [148, 149] } },
        { type: 'book', book: 'wb', pages: [35, 36, 37, 38], task: 'Стр. 35–38: тексты, предложения о себе и повторение.', key: { book: 'wb', pages: [148, 149] } },
      ],
    },
    {
      title: 'В кафе с Олей', kind: 'chat', sub: 'разговор голосом',
      steps: [
        { type: 'chat', scenario: {
          title: 'В кафе',
          prompt: 'Scénář: jsi servírka v kavárně a restauraci v Pardubicích. Ona je host. Nabídni jídelní lístek a polévku dne, zeptej se, co si dá k pití a k jídlu, jestli jí chutná, a na konci zaplacení (zvlášť, nebo dohromady; kartou, nebo hotově). Vykej. Zvlášť dbej na 4. pád: když řekne „dám si káva“, oprav na „kávu“. Úroveň A1–A2.',
          start: 'Dobrý den, vítejte! Tady máte jídelní lístek. Co si dáte k pití?',
        }, goal: 'Оля — официантка. <b>Цель:</b> закажи напиток, суп и основное блюдо, скажи, вкусно ли, и заплати. Следи за 4-м падежом: <i>dám si kávu, polévku, kuře</i>.' },
      ],
    },
  ],
};
