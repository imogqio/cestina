// Lesson 17 — Stěhujeme se. Own exercises built on the lesson's topics, vocabulary and grammar.
export default {
  pages: [137, 144],
  intro: 'Переезд, мастера и услуги. Грамматика: 7-й падеж — с кем? чем? (s manželem, tramvají, se mnou) и предлоги před, za, nad, pod, mezi.',
  sections: [
    {
      title: 'Слова: мастера и поломки', kind: 'words',
      steps: [
        { type: 'vocab', title: 'Кто поможет?', ru: 'Нажимай на динамик и повторяй вслух.', items: [
          ['instalatér', 'сантехник'],
          ['elektrikář', 'электрик'],
          ['malíř', 'маляр'],
          ['zámečník', 'слесарь (замки)'],
          ['stěhovací firma', 'фирма по переездам'],
          ['kadeřnictví', 'парикмахерская'],
          ['čistírna', 'химчистка'],
          ['opravna obuvi', 'ремонт обуви'],
          ['autoservis', 'автосервис'],
        ] },
        { type: 'vocab', title: 'Что сломалось?', items: [
          ['Teče voda.', 'Течёт вода.'],
          ['Kape kohoutek.', 'Капает кран.'],
          ['Nefunguje topení.', 'Не работает отопление.'],
          ['Je to rozbité.', 'Это сломано.'],
          ['opravit', 'починить'],
          ['vyměnit', 'заменить'],
          ['porucha', 'неисправность'],
        ] },
        { type: 'match', ru: 'Соедини с переводом', pairs: [
          ['instalatér', 'сантехник'], ['čistírna', 'химчистка'], ['opravit', 'починить'], ['topení', 'отопление'], ['kohoutek', 'кран'], ['vyměnit', 'заменить'],
        ] },
      ],
    },
    {
      title: 'С кем? Чем? 7-й падеж', kind: 'rule', sub: 's manželem, tramvají, se mnou',
      steps: [
        { type: 'note', title: 'Творительный падеж', html: `
<p>Как в русском «с мужем, на трамвае (трамваем)»:</p>
<table>
<tr><th>род</th><th>окончание</th><th>пример</th></tr>
<tr><td>муж. и сред.</td><td>-em</td><td>s manžel<b>em</b>, aut<b>em</b>, vlak<b>em</b>, s mlék<b>em</b></td></tr>
<tr><td>жен. -a</td><td>-ou</td><td>s maminko<b>u</b>, se sestr<b>ou</b></td></tr>
<tr><td>жен. -e / на согл.</td><td>-í</td><td>tramvaj<b>í</b>, s kolegyn<b>í</b></td></tr>
</table>
<p>Местоимения: se mnou, s tebou, s ním, s ní, s námi, s vámi, s nimi.</p>
<div class="ex">[[Půjdeš se mnou do kina?]] <span class="ru">— Пойдёшь со мной в кино?</span></div>` },
        { type: 'choice', cz: 'Jezdím do práce ___.', ru: 'Езжу на работу на трамвае.', options: ['tramvají', 'tramvaj', 'tramvaje'], answer: 'tramvají' },
        { type: 'choice', cz: 'Mluvila jsem s ___.', ru: 'Я говорила с сантехником.', options: ['instalatérem', 'instalatéra', 'instalatérovi'], answer: 'instalatérem' },
        { type: 'choice', cz: 'Půjdeš se ___ do kina?', ru: 'Пойдёшь со мной в кино?', options: ['mnou', 'mě', 'mi'], answer: 'mnou' },
        { type: 'choice', cz: 'Kávu piju s ___.', ru: 'Кофе пью с молоком.', options: ['mlékem', 'mléka', 'mléku'], answer: 'mlékem' },
        { type: 'choice', cz: 'Bydlím se ___.', ru: 'Я живу с сестрой.', options: ['sestrou', 'sestru', 'sestře'], answer: 'sestrou' },
        { type: 'type', cz: 's (manžel) → s ___', ru: '7-й падеж: manžel — муж (с мужем)', answers: ['manželem'] },
      ],
    },
    {
      title: 'Перед, за, над, под, между', kind: 'rule', sub: 'před domem, pod stolem',
      steps: [
        { type: 'note', title: 'Где? — предлоги с 7-м падежом', html: `
<table>
<tr><td>před</td><td>перед</td><td>[[Auto stojí před domem.]]</td></tr>
<tr><td>za</td><td>за</td><td>[[Zahrada je za domem.]]</td></tr>
<tr><td>nad</td><td>над</td><td>[[Lampa visí nad stolem.]]</td></tr>
<tr><td>pod</td><td>под</td><td>[[Kočka spí pod stolem.]]</td></tr>
<tr><td>mezi</td><td>между</td><td>[[Pošta je mezi bankou a lékárnou.]]</td></tr>
</table>
<p>Куда? — те же предлоги, но с 4-м падежом: [[Dej to pod stůl.]] (Положи под стол.)</p>` },
        { type: 'choice', cz: 'Klíče jsou pod ___.', ru: 'Ключи под столом.', options: ['stolem', 'stůl', 'stolu'], answer: 'stolem' },
        { type: 'choice', cz: 'Počkám na tebe před ___.', ru: 'Подожду тебя перед домом.', options: ['domem', 'dům', 'domu'], answer: 'domem' },
        { type: 'choice', cz: 'Obraz visí nad ___.', ru: 'Картина висит над диваном.', options: ['gaučem', 'gauč', 'gauče'], answer: 'gaučem' },
        { type: 'choice', cz: 'Instalatér přijde mezi osmou a ___.', ru: 'Сантехник придёт между восемью и десятью.', options: ['desátou', 'deset', 'desáté'], answer: 'desátou' },
      ],
    },
    {
      title: 'Вызываем мастера', kind: 'speak', sub: 'слушаем и говорим',
      steps: [
        { type: 'listen', cz: 'V koupelně nám teče voda a kape kohoutek, můžete přijít zítra?', ru: 'В чём проблема?', options: ['течёт вода в ванной', 'не работает отопление', 'сломан замок'], answer: 'течёт вода в ванной' },
        { type: 'listen', cz: 'Instalatér přijde zítra mezi osmou a desátou.', ru: 'Когда придёт сантехник?', options: ['завтра между 8 и 10', 'завтра в 8:10', 'сегодня после 10'], answer: 'завтра между 8 и 10' },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «У нас не работает отопление».', cz: 'Nefunguje nám topení.' },
        { type: 'speak', mode: 'translate', ru: 'Спроси: «Когда вы можете прийти?»', cz: 'Kdy můžete přijít?' },
        { type: 'speak', mode: 'translate', ru: 'Спроси: «Пойдёшь со мной?»', cz: 'Půjdeš se mnou?' },
        { type: 'speak', ru: 'Прочитай вслух:', cz: 'Stěhujeme se do nového bytu a potřebujeme stěhovací firmu na sobotu.' },
      ],
    },
    {
      title: 'Учебник и рабочая тетрадь 2', kind: 'book', sub: 'письменно, с ключом',
      steps: [
        { type: 'book', book: 'tb', pages: [137], task: 'Учебник, стр. 137: прочитай текст вслух. Потом напиши в тетради, что где стоит в твоей комнате (před, za, nad, pod, mezi + 7-й падеж).' },
        { type: 'book', book: 'wb2', pages: [53, 54, 55, 56], task: 'Рабочая тетрадь 2, стр. 53–56: переезд и мастера.', key: { book: 'wb2', pages: [153, 154] } },
        { type: 'book', book: 'wb2', pages: [57, 58, 59, 60], task: 'Стр. 57–60: 7-й падеж и предлоги.', key: { book: 'wb2', pages: [153, 154] } },
        { type: 'book', book: 'wb2', pages: [61, 62, 63, 64], task: 'Стр. 61–64: услуги, тексты и повторение.', key: { book: 'wb2', pages: [153, 154] } },
      ],
    },
    {
      title: 'Вызвать мастера — с Олей', kind: 'chat', sub: 'разговор голосом',
      steps: [
        { type: 'chat', scenario: {
          title: 'Вызвать мастера',
          prompt: 'Scénář: jsi dispečerka firmy, která dělá opravy v domácnosti (instalatér, elektrikář). Ona volá, protože má doma poruchu. Ptej se, co přesně se stalo, kde (v koupelně, v kuchyni pod dřezem), od kdy, jestli teče voda, na jakou adresu přijet, v kolik bude doma. Domluvte termín. Vykej. Dbej na 7. pád (pod dřezem, za pračkou, s technikem). Úroveň A2.',
          start: 'Dobrý den, opravy Novák, dispečink, u telefonu Olga. Co potřebujete opravit?',
        }, goal: 'Оля — диспетчер ремонтной фирмы. <b>Цель:</b> объясни, что сломалось и где, дай адрес и договорись о времени визита мастера.' },
      ],
    },
  ],
};
