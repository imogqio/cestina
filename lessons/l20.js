// Lesson 20 — Vaříme a vážíme. Own exercises built on the lesson's topics, vocabulary and grammar.
export default {
  pages: [161, 168],
  intro: 'Готовим и взвешиваем: рецепты, продукты, «деко». Грамматика: 2-й падеж после количества (litr mléka, kilo jablek), множественное число 2-го падежа (pět rohlíků) и «чей?» (recept mojí babičky).',
  sections: [
    {
      title: 'Слова: кухня и количество', kind: 'words',
      steps: [
        { type: 'vocab', title: 'Продукты', ru: 'Нажимай на динамик и повторяй вслух.', items: [
          ['mouka / cukr / sůl', 'мука / сахар / соль'],
          ['máslo / olej', 'сливочное масло / растительное масло'],
          ['smetana', 'сливки, сметана'],
          ['cibule / česnek', 'лук / чеснок'],
          ['rajče — rajčata', 'помидор — помидоры'],
          ['okurka / paprika', 'огурец / перец'],
          ['šunka / rohlík', 'ветчина / рогалик (булочка)'],
          ['jablko — jablka', 'яблоко — яблоки'],
        ] },
        { type: 'vocab', title: 'Сколько?', items: [
          ['deset deka', '100 грамм (1 deko = 10 г)'],
          ['kilo / půl kila', 'килограмм / полкило'],
          ['litr / půl litru', 'литр / пол-литра'],
          ['lžíce / lžička', 'столовая / чайная ложка'],
          ['hrnek', 'кружка, чашка'],
          ['kousek', 'кусочек'],
          ['balení', 'упаковка'],
        ] },
        { type: 'vocab', title: 'Готовим', items: [
          ['krájet / nakrájet', 'резать / нарезать'],
          ['smažit / osmažit', 'жарить / обжарить'],
          ['péct / upéct', 'печь / испечь'],
          ['vařit / uvařit', 'варить / сварить'],
          ['míchat / zamíchat', 'мешать / перемешать'],
          ['přidat / osolit', 'добавить / посолить'],
        ] },
        { type: 'match', ru: 'Соедини с переводом', pairs: [
          ['mouka', 'мука'], ['cibule', 'лук'], ['česnek', 'чеснок'], ['lžička', 'чайная ложка'], ['smažit', 'жарить'], ['krájet', 'резать'],
        ] },
      ],
    },
    {
      title: 'Litr mléka: 2-й падеж после количества', kind: 'rule',
      steps: [
        { type: 'note', title: 'Сколько чего?', html: `
<p>Как в русском «литр молока, кусочек торта»:</p>
<div class="ex">[[litr mléka, kilo cukru, deset deka sýra, kousek dortu, trochu soli]]</div>
<p>Так же после <b>hodně</b> (много), <b>málo</b> (мало), <b>trochu</b> (немного), <b>kolik?</b> (сколько?).</p>
<p class="tip">«deko» — чисто чешская мера: deset deka = 100 г. В магазине говорят: «Dvacet deka šunky, prosím.»</p>
<p><b>Чей?</b> — тоже 2-й падеж: [[recept mojí babičky]] (рецепт моей бабушки), [[auto mého bratra]] (машина моего брата).</p>` },
        { type: 'choice', cz: 'Kup prosím litr ___.', ru: 'Купи, пожалуйста, литр молока.', options: ['mléka', 'mléko', 'mlékem'], answer: 'mléka' },
        { type: 'choice', cz: 'Dejte mi deset deka ___.', ru: 'Дайте мне 100 г сыра.', options: ['sýra', 'sýr', 'sýru'], answer: 'sýra' },
        { type: 'choice', cz: 'Do polévky dej trochu ___.', ru: 'В суп добавь немного соли.', options: ['soli', 'sůl', 'solí'], answer: 'soli' },
        { type: 'choice', cz: 'Chtěla bych kousek ___.', ru: 'Я бы хотела кусочек торта.', options: ['dortu', 'dort', 'dorta'], answer: 'dortu' },
        { type: 'choice', cz: 'To je recept mojí ___.', ru: 'Это рецепт моей бабушки.', options: ['babičky', 'babička', 'babičce'], answer: 'babičky' },
      ],
    },
    {
      title: 'Pět rohlíků: 2-й падеж мн. ч.', kind: 'rule', sub: 'считаем по-чешски',
      steps: [
        { type: 'note', title: '1 — 2–4 — 5 и больше', html: `
<p>Как в русском «один рогалик, два рогалика, пять рогаликов»:</p>
<table>
<tr><th>1</th><th>2–4</th><th>5+, kolik, hodně</th></tr>
<tr><td>jeden rohlík</td><td>dva rohlíky</td><td>pět rohlík<b>ů</b></td></tr>
<tr><td>jedna koruna</td><td>dvě koruny</td><td>pět korun</td></tr>
<tr><td>jedno jablko</td><td>dvě jablka</td><td>kilo jablek</td></tr>
<tr><td>jedno vejce</td><td>dvě vejce</td><td>deset vajec</td></tr>
</table>
<p>Окончания: муж. <b>-ů</b> (rohlíků, lidí — исключение), жен. и сред. на -a/-o — <b>без окончания</b> (korun, jablek), на -e — <b>-í</b> (židlí).</p>` },
        { type: 'choice', cz: 'Kup pět ___.', ru: 'Купи пять рогаликов.', options: ['rohlíků', 'rohlíky', 'rohlík'], answer: 'rohlíků' },
        { type: 'choice', cz: 'Kilo ___ stojí čtyřicet korun.', ru: 'Кило яблок стоит 40 крон.', options: ['jablek', 'jablka', 'jablko'], answer: 'jablek' },
        { type: 'choice', cz: 'Potřebuju deset ___.', ru: 'Мне нужно десять яиц.', options: ['vajec', 'vejce', 'vajci'], answer: 'vajec' },
        { type: 'choice', cz: 'Stojí to sto ___.', ru: 'Это стоит сто крон.', options: ['korun', 'koruny', 'koruna'], answer: 'korun' },
        { type: 'type', cz: 'dva rohlíky, pět ___', ru: 'rohlík — рогалик (пять рогаликов)', answers: ['rohlíků'] },
      ],
    },
    {
      title: 'Рецепт: слушаем и говорим', kind: 'speak',
      steps: [
        { type: 'listen', cz: 'Na palačinky potřebujete půl litru mléka, dvě vejce a dvacet deka mouky.', ru: 'Сколько муки?', options: ['200 г', '20 г', '2 кг'], answer: '200 г' },
        { type: 'listen', cz: 'Dejte mi prosím třicet deka šunky a deset rohlíků.', ru: 'Что купили?', options: ['300 г ветчины и 10 рогаликов', '30 г ветчины и 10 рогаликов', '300 г сыра и 2 рогалика'], answer: '300 г ветчины и 10 рогаликов' },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Дайте, пожалуйста, двадцать деко сыра».', cz: 'Dejte mi prosím dvacet deka sýra.', alts: ['Dvacet deka sýra, prosím.', 'Dejte mi dvacet deka sýra, prosím.'] },
        { type: 'speak', mode: 'translate', ru: 'Спроси: «Сколько стоит кило помидоров?»', cz: 'Kolik stojí kilo rajčat?' },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Это рецепт моей мамы».', cz: 'To je recept mojí maminky.', alts: ['To je recept mé maminky.', 'To je recept mojí mámy.'] },
        { type: 'speak', ru: 'Прочитай вслух:', cz: 'Nejdřív nakrájejte cibuli, osmažte ji na oleji a pak přidejte maso.' },
      ],
    },
    {
      title: 'Учебник и рабочая тетрадь 2', kind: 'book', sub: 'письменно, с ключом',
      steps: [
        { type: 'book', book: 'tb', pages: [161], task: 'Учебник, стр. 161: прочитай рецепт вслух. Потом напиши в тетради по-чешски рецепт своего любимого блюда: suroviny (продукты, сколько чего) и postup (как готовить).' },
        { type: 'book', book: 'wb2', pages: [89, 90, 91, 92], task: 'Рабочая тетрадь 2, стр. 89–92: рецепты и количество.', key: { book: 'wb2', pages: [156, 157] } },
        { type: 'book', book: 'wb2', pages: [93, 94, 95, 96], task: 'Стр. 93–96: 2-й падеж (litr mléka, recept babičky).', key: { book: 'wb2', pages: [156, 157] } },
        { type: 'book', book: 'wb2', pages: [97, 98, 99, 100], task: 'Стр. 97–100: 2-й падеж мн. ч., счёт и повторение.', key: { book: 'wb2', pages: [156, 157] } },
      ],
    },
    {
      title: 'Рецепт для Оли — с Олей', kind: 'chat', sub: 'разговор голосом',
      steps: [
        { type: 'chat', scenario: {
          title: 'Рецепт для Оли',
          prompt: 'Scénář: jste kamarádky a tykáte si. Chceš od ní recept na nějaké ukrajinské jídlo (třeba boršč nebo varenyky). Ptej se, jaké suroviny potřebuješ a kolik (kolik deka masa, kolik brambor, kolik vajec), co se dělá nejdřív a co potom, jak dlouho se to vaří. Na oplátku jí řekni recept na české jídlo (např. svíčková nebo bramboráky). Dbej na 2. pád po množství (kilo brambor, půl litru vody, deset deka) a na rozkazovací způsob (nakrájej, přidej). Úroveň A2.',
          start: 'Ahoj! Ten boršč, co jsi přinesla minule, byl úžasný. Prozradíš mi recept?',
        }, goal: 'Оля просит рецепт. <b>Цель:</b> объясни по-чешски рецепт своего блюда: продукты и количество (kilo, deset deka, půl litru) и шаги приготовления.' },
      ],
    },
  ],
};
