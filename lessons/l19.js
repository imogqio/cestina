// Lesson 19 — Rodiče a děti. Own exercises built on the lesson's topics, vocabulary and grammar.
export default {
  pages: [153, 160],
  intro: 'Родители, дети и школа. Грамматика: повелительное наклонение (ukliď!, pojďte dál!), «не делай» (neboj se!), «чтобы» (abys…) и обращение (pane Nováku!).',
  sections: [
    {
      title: 'Слова: дети и школа', kind: 'words',
      steps: [
        { type: 'vocab', title: 'Что говорят детям', ru: 'Нажимай на динамик и повторяй вслух.', items: [
          ['Ukliď si pokoj!', 'Убери в комнате!'],
          ['Umyj si ruce!', 'Помой руки!'],
          ['Obleč se!', 'Оденься!'],
          ['Pospěš si!', 'Поторопись!'],
          ['Dávej pozor!', 'Будь внимателен! Осторожно!'],
          ['Nezapomeň…', 'Не забудь…'],
          ['Neboj se!', 'Не бойся!'],
          ['Nech toho!', 'Перестань!'],
        ] },
        { type: 'vocab', title: 'Школа', items: [
          ['třídní učitelka', 'классная руководительница'],
          ['rodičovská schůzka', 'родительское собрание'],
          ['domácí úkol', 'домашнее задание'],
          ['známka / vysvědčení', 'оценка / табель'],
          ['kapesné', 'карманные деньги'],
          ['svačina', 'перекус'],
          ['družina', 'продлёнка'],
        ] },
        { type: 'match', ru: 'Соедини с переводом', pairs: [
          ['Pospěš si!', 'Поторопись!'], ['Neboj se!', 'Не бойся!'], ['svačina', 'перекус'], ['družina', 'продлёнка'], ['kapesné', 'карманные деньги'], ['známka', 'оценка'],
        ] },
      ],
    },
    {
      title: 'Повелительное наклонение', kind: 'rule', sub: 'dělej! pište! pojďte!',
      steps: [
        { type: 'note', title: 'Как сказать «делай!»', html: `
<p>Берём форму «они» и убираем окончание:</p>
<table>
<tr><th>они</th><th>ты</th><th>вы</th></tr>
<tr><td>dělají</td><td>dělej!</td><td>dělejte!</td></tr>
<tr><td>píšou</td><td>piš!</td><td>pište!</td></tr>
<tr><td>uklízejí</td><td>ukliď!</td><td>ukliďte!</td></tr>
<tr><td>čekají</td><td>čekej!</td><td>čekejte!</td></tr>
</table>
<p>Особые: být → <b>buď / buďte</b> · jít → <b>pojď / pojďte</b> · jíst → <b>jez / jezte</b> · mít → <b>měj / mějte</b></p>
<p>«Давайте!» = <b>-me</b>: [[Pojďme domů!]] (Пойдёмте домой!)</p>
<div class="ex">[[Pojďte dál a posaďte se.]] <span class="ru">— Проходите и садитесь.</span></div>` },
        { type: 'choice', cz: '___ si ruce!', ru: 'Помой руки!', options: ['Umyj', 'Umyješ', 'Umýt'], answer: 'Umyj' },
        { type: 'choice', cz: '___ pozor na cestě!', ru: 'Будь осторожен в дороге!', options: ['Dávej', 'Dáváš', 'Dávat'], answer: 'Dávej' },
        { type: 'choice', cz: 'Pane Nováku, ___ dál!', ru: 'Пан Новак, проходите!', options: ['pojďte', 'pojď', 'jdete'], answer: 'pojďte' },
        { type: 'choice', cz: '___ hodný!', ru: 'Будь хорошим (послушным)!', options: ['Buď', 'Jsi', 'Být'], answer: 'Buď' },
        { type: 'type', cz: 'psát → (ty) ___!', ru: 'Повелительное: psát — писать (пиши!)', answers: ['piš'] },
      ],
    },
    {
      title: 'Не делай! и «чтобы»', kind: 'rule', sub: 'neboj se, abys…',
      steps: [
        { type: 'note', title: 'Запрет и просьба', html: `
<p><b>Запрет</b> — обычно несовершенный вид: [[Nekřič!]] (Не кричи!) [[Nejez tolik sladkého!]] (Не ешь столько сладкого!) Исключение: [[Nezapomeň!]] (Не забудь!)</p>
<p><b>Чтобы</b> = <b>aby</b> + форма на -l, и оно меняется по лицам:</p>
<table>
<tr><td>abych</td><td>чтобы я</td><td>abychom</td><td>чтобы мы</td></tr>
<tr><td>abys</td><td>чтобы ты</td><td>abyste</td><td>чтобы вы</td></tr>
<tr><td>aby</td><td>чтобы он/она</td><td>aby</td><td>чтобы они</td></tr>
</table>
<div class="ex">[[Chci, abys uklidil pokoj.]] <span class="ru">— Я хочу, чтобы ты убрал комнату.</span></div>
<p><b>Обращение</b>: Petr → Petře! · pan Novák → pane Nováku! · mamka → mami! · paní Nováková → paní Nováková! (не меняется)</p>` },
        { type: 'choice', cz: '___ se, to bude dobré.', ru: 'Не бойся, всё будет хорошо.', options: ['Neboj', 'Nebojíš', 'Nebát'], answer: 'Neboj' },
        { type: 'choice', cz: '___ tolik sladkostí!', ru: 'Не ешь столько сладостей!', options: ['Nejez', 'Nejíš', 'Nejíst'], answer: 'Nejez' },
        { type: 'choice', cz: 'Chci, ___ sis uklidil pokoj.', ru: 'Я хочу, чтобы ты убрал свою комнату.', options: ['abys', 'aby', 'abych'], answer: 'abys' },
        { type: 'choice', cz: 'Řekni mu, ___ mi zavolal.', ru: 'Скажи ему, чтобы он мне позвонил.', options: ['aby', 'abys', 'že'], answer: 'aby' },
        { type: 'choice', cz: 'Dobrý den, pane ___!', ru: 'Здравствуйте, пан Новак!', options: ['Nováku', 'Novák', 'Nováka'], answer: 'Nováku' },
      ],
    },
    {
      title: 'Слушаем и говорим', kind: 'speak',
      steps: [
        { type: 'listen', cz: 'Nezapomeň si vzít svačinu a buď doma v pět!', ru: 'Что сказала мама?', options: ['не забудь перекус, будь дома в 5', 'купи хлеб и будь дома в 5', 'позвони в 5'], answer: 'не забудь перекус, будь дома в 5' },
        { type: 'listen', cz: 'Rodičovská schůzka bude v úterý v půl šesté.', ru: 'Когда собрание?', options: ['во вторник в 17:30', 'во вторник в 16:30', 'в четверг в 17:30'], answer: 'во вторник в 17:30' },
        { type: 'speak', mode: 'translate', ru: 'Скажи ребёнку: «Не бойся!»', cz: 'Neboj se!' },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Позвони мне, когда приедешь».', cz: 'Zavolej mi, až přijedeš.' },
        { type: 'speak', mode: 'translate', ru: 'Скажи гостю: «Проходите, садитесь».', cz: 'Pojďte dál, posaďte se.', alts: ['Pojďte dál a posaďte se.'] },
        { type: 'speak', ru: 'Прочитай вслух:', cz: 'Paní učitelko, chtěla bych se zeptat, jak se syn učí.' },
      ],
    },
    {
      title: 'Учебник и рабочая тетрадь 2', kind: 'book', sub: 'письменно, с ключом',
      steps: [
        { type: 'book', book: 'tb', pages: [153], task: 'Учебник, стр. 153: найди в тексте все глаголы в повелительном наклонении и выпиши их в тетрадь с переводом. Потом напиши 5 советов детям (Ukliď si…, Nezapomeň…).' },
        { type: 'book', book: 'wb2', pages: [77, 78, 79, 80], task: 'Рабочая тетрадь 2, стр. 77–80: повелительное наклонение.', key: { book: 'wb2', pages: [155, 156] } },
        { type: 'book', book: 'wb2', pages: [81, 82, 83, 84], task: 'Стр. 81–84: запреты, aby, обращение.', key: { book: 'wb2', pages: [155, 156] } },
        { type: 'book', book: 'wb2', pages: [85, 86, 87, 88], task: 'Стр. 85–88: тексты и повторение.', key: { book: 'wb2', pages: [155, 156] } },
      ],
    },
    {
      title: 'Разговор с учительницей — с Олей', kind: 'chat', sub: 'разговор голосом',
      steps: [
        { type: 'chat', scenario: {
          title: 'Разговор с учительницей',
          prompt: 'Scénář: jsi třídní učitelka na základní škole v Pardubicích. Ona je maminka žáka nebo žákyně a přišla na konzultaci. Nejdřív se zeptej, jak se dítě jmenuje a do které třídy chodí. Pak mluv o známkách, domácích úkolech, chování, o tom, jak dítěti pomoct s češtinou; dávej rady pomocí rozkazovacího způsobu a vět s aby (Ať čte každý den…, Je dobré, aby…). Vykej. Úroveň A2.',
          start: 'Dobrý den, posaďte se, prosím. Jak se jmenuje vaše dítě a do které třídy chodí?',
        }, goal: 'Оля — классная руководительница. <b>Цель:</b> спроси, как учится ребёнок, и попроси совета. Если своих детей школьного возраста нет, представь, что пришла за племянника.' },
      ],
    },
  ],
};
