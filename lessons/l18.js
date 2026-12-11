// Lesson 18 — Etapy života. Own exercises built on the lesson's topics, vocabulary and grammar.
// Note: pages 147–148 are missing in the scanned textbook, so they are not referenced.
export default {
  pages: [145, 152],
  intro: 'Этапы жизни и отношения. Грамматика: кто/что в падежах (s kým, o čem), «никто не», «ничего не», и глаголы: seznámit se s, oženit se s, vdát se za, mluvit o.',
  sections: [
    {
      title: 'Слова: жизнь и отношения', kind: 'words',
      steps: [
        { type: 'vocab', title: 'Этапы жизни', ru: 'Нажимай на динамик и повторяй вслух.', items: [
          ['narodit se', 'родиться'],
          ['chodit do školy', 'ходить в школу'],
          ['maturita', 'выпускной экзамен (аттестат)'],
          ['vystudovat', 'окончить учёбу'],
          ['najít si práci', 'найти работу'],
          ['odejít do důchodu', 'уйти на пенсию'],
          ['důchodce / důchodkyně', 'пенсионер / пенсионерка'],
        ] },
        { type: 'vocab', title: 'Отношения', items: [
          ['seznámit se s…', 'познакомиться с…'],
          ['chodit s někým', 'встречаться с кем-то'],
          ['zamilovat se do…', 'влюбиться в…'],
          ['vdát se za…', 'выйти замуж за…'],
          ['oženit se s…', 'жениться на…'],
          ['svatba / výročí', 'свадьба / годовщина'],
          ['rozvést se', 'развестись'],
        ] },
        { type: 'match', ru: 'Соедини с переводом', pairs: [
          ['narodit se', 'родиться'], ['důchod', 'пенсия'], ['svatba', 'свадьба'], ['seznámit se', 'познакомиться'], ['výročí', 'годовщина'], ['vystudovat', 'окончить учёбу'],
        ] },
      ],
    },
    {
      title: 'Kdo, co, nikdo, nic', kind: 'rule', sub: 's kým? o čem? nikdo nepřišel',
      steps: [
        { type: 'note', title: 'Кто и что в падежах', html: `
<table>
<tr><th>падеж</th><th>kdo — кто</th><th>co — что</th></tr>
<tr><td>2-й</td><td>koho</td><td>čeho</td></tr>
<tr><td>3-й</td><td>komu</td><td>čemu</td></tr>
<tr><td>4-й</td><td>koho</td><td>co</td></tr>
<tr><td>6-й</td><td>o kom</td><td>o čem</td></tr>
<tr><td>7-й</td><td>s kým</td><td>s čím</td></tr>
</table>
<p>Двойное отрицание — как в русском: [[Nikdo nepřišel.]] (Никто не пришёл.) [[Nic nevím.]] (Ничего не знаю.)</p>
<p>někdo — кто-то, něco — что-то, nikdo — никто, nic — ничего.</p>` },
        { type: 'choice', cz: 'S ___ jsi mluvila?', ru: 'С кем ты говорила?', options: ['kým', 'kdo', 'koho'], answer: 'kým' },
        { type: 'choice', cz: 'O ___ je ten film?', ru: 'О чём этот фильм?', options: ['čem', 'co', 'čeho'], answer: 'čem' },
        { type: 'choice', cz: '___ nepřišel.', ru: 'Никто не пришёл.', options: ['Nikdo', 'Někdo', 'Nic'], answer: 'Nikdo' },
        { type: 'choice', cz: 'Nic ___.', ru: 'Ничего не знаю.', options: ['nevím', 'vím'], answer: 'nevím', explain: 'Как в русском: «ничего НЕ знаю».' },
        { type: 'choice', cz: '___ jsi dala ten dárek?', ru: 'Кому ты подарила этот подарок?', options: ['Komu', 'Koho', 'Kdo'], answer: 'Komu' },
      ],
    },
    {
      title: 'Женился на… вышла замуж за…', kind: 'rule', sub: 's + 7-й падеж, o + 6-й падеж',
      steps: [
        { type: 'note', title: 'Глаголы с предлогами', html: `
<table>
<tr><td>seznámit se <b>s</b> kým</td><td class="ru">познакомиться с кем</td></tr>
<tr><td>oženit se <b>s</b> kým</td><td class="ru">жениться <b>на</b> ком</td></tr>
<tr><td>vdát se <b>za</b> koho</td><td class="ru">выйти замуж за кого</td></tr>
<tr><td>rozejít se <b>s</b> kým</td><td class="ru">расстаться с кем</td></tr>
<tr><td>mluvit <b>o</b> kom / čem</td><td class="ru">говорить о ком / чём</td></tr>
</table>
<p class="tip">По-русски «женился на чешке», по-чешски «oženil se s Češkou».</p>
<div class="ex">[[Seznámila jsem se s manželem v práci.]] <span class="ru">— Я познакомилась с мужем на работе.</span></div>` },
        { type: 'choice', cz: 'Seznámila jsem se ___ manželem v Kyjevě.', ru: 'Я познакомилась с мужем в Киеве.', options: ['s', 'o', 'na'], answer: 's' },
        { type: 'choice', cz: 'Často mluvíme ___ dětech.', ru: 'Мы часто говорим о детях.', options: ['o', 's', 'na'], answer: 'o' },
        { type: 'choice', cz: 'Oženil se ___ Češkou.', ru: 'Он женился на чешке.', options: ['s', 'za', 'na'], answer: 's' },
        { type: 'choice', cz: 'Vdala se ___ Itala.', ru: 'Она вышла замуж за итальянца.', options: ['za', 's', 'na'], answer: 'za' },
        { type: 'order', ru: 'Мы познакомились пятнадцать лет назад.', answer: 'Seznámili jsme se před patnácti lety.' },
      ],
    },
    {
      title: 'Моя история: слушаем и говорим', kind: 'speak',
      steps: [
        { type: 'listen', cz: 'Narodila jsem se v roce osmdesát, v roce dva tisíce pět jsem se vdala a za dva roky se nám narodil syn.', ru: 'Когда она вышла замуж?', options: ['в 2005', 'в 1980', 'в 2007'], answer: 'в 2005' },
        { type: 'listen', cz: 'Můj dědeček už je v důchodu, ale pořád rád pracuje na zahradě.', ru: 'Что о дедушке?', options: ['на пенсии, любит работать в саду', 'ещё работает в офисе', 'болеет'], answer: 'на пенсии, любит работать в саду' },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Я познакомилась с мужем на работе».', cz: 'Seznámila jsem se s manželem v práci.' },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Никто не знает».', cz: 'Nikdo neví.' },
        { type: 'speak', mode: 'translate', ru: 'Спроси: «О чём ты думаешь?»', cz: 'O čem přemýšlíš?', alts: ['Na co myslíš?'] },
        { type: 'speak', ru: 'Прочитай вслух:', cz: 'Po maturitě jsem studovala ekonomii a potom jsem začala pracovat v bance.' },
      ],
    },
    {
      title: 'Учебник и рабочая тетрадь 2', kind: 'book', sub: 'письменно, с ключом',
      steps: [
        { type: 'book', book: 'tb', pages: [145], task: 'Учебник, стр. 145: прочитай текст вслух. Потом напиши в тетради коротко свою историю: где родилась, где училась, где работала, когда переехала в Чехию (в прошедшем времени).' },
        { type: 'book', book: 'tb', pages: [149, 150], task: 'Учебник, стр. 149–150: выражения времени и глаголы с «o». Выпиши в тетрадь 10 полезных выражений с переводом.' },
        { type: 'book', book: 'wb2', pages: [65, 66, 67, 68], task: 'Рабочая тетрадь 2, стр. 65–68: этапы жизни.', key: { book: 'wb2', pages: [154, 155] } },
        { type: 'book', book: 'wb2', pages: [69, 70, 71, 72], task: 'Стр. 69–72: kdo, co, nikdo, nic.', key: { book: 'wb2', pages: [154, 155] } },
        { type: 'book', book: 'wb2', pages: [73, 74, 75, 76], task: 'Стр. 73–76: отношения, глаголы с s и o, повторение.', key: { book: 'wb2', pages: [154, 155] } },
      ],
    },
    {
      title: 'Моя история — с Олей', kind: 'chat', sub: 'разговор голосом',
      steps: [
        { type: 'chat', scenario: {
          title: 'Моя история',
          prompt: 'Scénář: jste kamarádky u kávy a tykáte si. Povídáte si o životě: kde se narodila, kde vyrostla, co studovala, kde pracovala, kdy a proč přijela do Česka. Ptej se citlivě a nevyptávej se na věci, o kterých nechce mluvit (rodinné problémy, válka) – pokud se jich sama nedotkne, drž se neutrálních témat. Vyprávěj i svůj příběh (narodila ses v Hradci Králové, studovala jsi v Praze, vdala ses, máš dvě děti). Dbej na minulý čas a na s kým / o čem. Úroveň A2.',
          start: 'Ahoj! Já o tobě vlastně skoro nic nevím. Odkud jsi a kde ses narodila?',
        }, goal: 'Оля — подруга. <b>Цель:</b> расскажи о своей жизни столько, сколько хочется (где родилась, училась, работала), и расспроси Олю о её жизни.' },
      ],
    },
  ],
};
