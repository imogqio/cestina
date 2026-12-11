// Lesson 9 — Lidské tělo. Own exercises built on the lesson's topics, vocabulary and grammar.
export default {
  pages: [73, 80],
  intro: 'Тело, здоровье, врач и аптека. Грамматика: «bolí mě hlava», «je mi špatně», особое множественное число (oči, uši, ruce) и lék na kašel / pro děti / za týden.',
  sections: [
    {
      title: 'Слова: тело и здоровье', kind: 'words',
      steps: [
        { type: 'vocab', title: 'Тело', ru: 'Нажимай на динамик и повторяй вслух.', items: [
          ['hlava', 'голова'],
          ['oko — oči', 'глаз — глаза'],
          ['ucho — uši', 'ухо — уши'],
          ['nos / pusa', 'нос / рот'],
          ['zub — zuby', 'зуб — зубы'],
          ['krk', 'шея, горло'],
          ['ruka — ruce', 'рука — руки'],
          ['noha — nohy', 'нога — ноги'],
          ['záda', 'спина (только мн. ч.)'],
          ['břicho', 'живот'],
          ['koleno / rameno', 'колено / плечо'],
          ['srdce', 'сердце'],
        ] },
        { type: 'vocab', title: 'Болезнь и врач', items: [
          ['Bolí mě hlava.', 'У меня болит голова.'],
          ['Mám horečku / teplotu.', 'У меня температура.'],
          ['Mám rýmu. / Kašlu.', 'У меня насморк. / Я кашляю.'],
          ['Je mi špatně.', 'Мне плохо.'],
          ['Jsem nachlazená.', 'Я простужена.'],
          ['objednat se k lékaři', 'записаться к врачу'],
          ['praktický lékař', 'терапевт (семейный врач)'],
          ['recept / prášky', 'рецепт / таблетки'],
          ['neschopenka', 'больничный лист'],
          ['kartička pojištěnce', 'карточка медстраховки'],
        ] },
        { type: 'match', ru: 'Соедини с переводом', pairs: [
          ['záda', 'спина'], ['krk', 'горло, шея'], ['břicho', 'живот'], ['rýma', 'насморк'], ['neschopenka', 'больничный'], ['prášky', 'таблетки'],
        ] },
      ],
    },
    {
      title: 'Bolí mě… и je mi…', kind: 'rule', sub: 'кому плохо, у кого болит',
      steps: [
        { type: 'note', title: 'Местоимения: mě и mi', html: `
<table>
<tr><th></th><th>у меня болит (4-й п.)</th><th>мне плохо (3-й п.)</th></tr>
<tr><td>я</td><td>bolí <b>mě</b></td><td>je <b>mi</b> špatně</td></tr>
<tr><td>ты</td><td>bolí tě</td><td>je ti</td></tr>
<tr><td>он</td><td>bolí ho</td><td>je mu</td></tr>
<tr><td>она</td><td>bolí ji</td><td>je jí</td></tr>
<tr><td>мы</td><td>bolí nás</td><td>je nám</td></tr>
<tr><td>вы</td><td>bolí vás</td><td>je vám</td></tr>
<tr><td>они</td><td>bolí je</td><td>je jim</td></tr>
</table>
<div class="ex">[[Co vás bolí? — Bolí mě v krku.]] <span class="ru">— Что у вас болит? — Горло болит.</span></div>
<div class="ex">[[Je mi zima a je mi špatně.]] <span class="ru">— Мне холодно и плохо.</span></div>
<p>Особое мн. ч.: oko → <b>oči</b>, ucho → <b>uši</b>, ruka → <b>ruce</b>. «Bolí mě oči» — глагол тот же: bolí.</p>` },
        { type: 'choice', cz: 'Co ___ bolí?', ru: 'Что у вас болит?', options: ['vás', 'vám', 'váš'], answer: 'vás' },
        { type: 'choice', cz: 'Je ___ špatně.', ru: 'Мне плохо.', options: ['mi', 'mě', 'já'], answer: 'mi' },
        { type: 'choice', cz: 'Bolí ___ hlava.', ru: 'У него болит голова.', options: ['ho', 'mu', 'on'], answer: 'ho' },
        { type: 'choice', cz: 'Dcera má horečku, je ___ zima.', ru: 'У дочери температура, ей холодно.', options: ['jí', 'ji', 'ona'], answer: 'jí' },
        { type: 'choice', cz: 'Bolí mě ___.', ru: 'У меня болят глаза.', options: ['oči', 'oka', 'oko'], answer: 'oči' },
        { type: 'choice', cz: 'Mám studené ___.', ru: 'У меня холодные руки.', options: ['ruce', 'ruky', 'rukou'], answer: 'ruce' },
        { type: 'choice', cz: 'Bolí mě ___.', ru: 'У меня болит спина.', options: ['záda', 'zádo', 'zády'], answer: 'záda' },
        { type: 'order', ru: 'У меня болит голова и температура.', answer: 'Bolí mě hlava a mám horečku.', alts: ['Mám horečku a bolí mě hlava.'] },
      ],
    },
    {
      title: 'В аптеке: na, pro, za', kind: 'rule', sub: 'lék na kašel, sirup pro děti',
      steps: [
        { type: 'note', title: 'na, pro, za + 4-й падеж', html: `
<table>
<tr><td><b>na</b> — от (болезни)</td><td>[[lék na kašel]]</td><td class="ru">лекарство от кашля</td></tr>
<tr><td><b>pro</b> — для</td><td>[[sirup pro děti]]</td><td class="ru">сироп для детей</td></tr>
<tr><td><b>za</b> — через (время)</td><td>[[Přijďte za týden.]]</td><td class="ru">Приходите через неделю.</td></tr>
</table>
<p class="tip">По-русски «от кашля», по-чешски «na kašel». Не «od kašle»!</p>` },
        { type: 'choice', cz: 'Máte něco ___ kašel?', ru: 'У вас есть что-нибудь от кашля?', options: ['na', 'pro', 'od'], answer: 'na' },
        { type: 'choice', cz: 'Je ten sirup i ___ děti?', ru: 'Этот сироп и для детей тоже?', options: ['pro', 'na', 'za'], answer: 'pro' },
        { type: 'choice', cz: 'Přijďte ___ týden na kontrolu.', ru: 'Приходите через неделю на контроль.', options: ['za', 'na', 'pro'], answer: 'za' },
        { type: 'choice', cz: 'Potřebuju něco ___ bolest hlavy.', ru: 'Мне нужно что-нибудь от головной боли.', options: ['na', 'pro', 'od'], answer: 'na' },
      ],
    },
    {
      title: 'У врача: слушаем и говорим', kind: 'speak',
      steps: [
        { type: 'listen', cz: 'Bolí mě v krku a mám teplotu třicet osm.', ru: 'Что с пациентом?', options: ['болит горло, 38', 'болит голова, 37', 'болят уши, 39'], answer: 'болит горло, 38' },
        { type: 'listen', cz: 'Berte tyto prášky třikrát denně po jídle.', ru: 'Как принимать таблетки?', options: ['3 раза в день после еды', '2 раза в день до еды', '1 раз вечером'], answer: '3 раза в день после еды' },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «У меня болит голова».', cz: 'Bolí mě hlava.' },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Мне нужно записаться к врачу».', cz: 'Potřebuju se objednat k lékaři.', alts: ['Potřebuji se objednat k lékaři.', 'Potřebuju se objednat k doktorovi.'] },
        { type: 'speak', mode: 'translate', ru: 'Спроси: «У вас есть что-нибудь от кашля?»', cz: 'Máte něco na kašel?' },
        { type: 'speak', ru: 'Прочитай вслух:', cz: 'Mám rýmu a kašel, ale horečku nemám.' },
      ],
    },
    {
      title: 'Учебник и рабочая тетрадь', kind: 'book', sub: 'письменно, с ключом',
      steps: [
        { type: 'book', book: 'tb', pages: [73], task: 'Учебник, стр. 73: части тела. Нарисуй в тетради человечка и подпиши по-чешски 12 частей тела.' },
        { type: 'book', book: 'wb', pages: [99, 100, 101, 102], task: 'Рабочая тетрадь 1, стр. 99–102: тело и множественное число.', key: { book: 'wb', pages: [154, 155] } },
        { type: 'book', book: 'wb', pages: [103, 104, 105, 106], task: 'Стр. 103–106: у врача, местоимения (mě, mi).', key: { book: 'wb', pages: [154, 155] } },
        { type: 'book', book: 'wb', pages: [107, 108, 109, 110], task: 'Стр. 107–110: аптека, тексты и повторение.', key: { book: 'wb', pages: [154, 155] } },
      ],
    },
    {
      title: 'У врача — с Олей', kind: 'chat', sub: 'разговор голосом',
      steps: [
        { type: 'chat', scenario: 'lekar', goal: 'Оля — медсестра и врач. <b>Цель:</b> объясни, что у тебя болит и как давно, ответь на вопросы и попроси больничный. Используй: <i>bolí mě…, je mi špatně, mám horečku</i>.' },
      ],
    },
  ],
};
