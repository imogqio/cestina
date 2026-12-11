// Lesson 13 — Výmluvy a přání. Own exercises built on the lesson's topics, vocabulary and grammar.
export default {
  pages: [105, 112],
  intro: 'Отговорки, извинения, желания и советы. Грамматика: условное наклонение (koupila bych), «если бы» (kdybych…) и советы (měla bys…). Плюс слова о характере.',
  sections: [
    {
      title: 'Слова: характер и извинения', kind: 'words',
      steps: [
        { type: 'vocab', title: 'Какой человек?', ru: 'Нажимай на динамик и повторяй вслух.', items: [
          ['spolehlivý', 'надёжный'],
          ['ochotný', 'отзывчивый, готовый помочь'],
          ['trpělivý', 'терпеливый'],
          ['upřímný', 'искренний'],
          ['zdvořilý', 'вежливый'],
          ['líný', 'ленивый'],
          ['drzý', 'дерзкий, наглый'],
          ['sobecký', 'эгоистичный'],
          ['náladový', 'с перепадами настроения'],
        ] },
        { type: 'vocab', title: 'Извиниться и отказаться', items: [
          ['Omlouvám se, ale…', 'Извините, но…'],
          ['Je mi líto, ale…', 'Мне жаль, но…'],
          ['Bohužel nemůžu.', 'К сожалению, не могу.'],
          ['Nestihnu to.', 'Не успею.'],
          ['Přijdu pozdě.', 'Я опоздаю.'],
          ['To nevadí.', 'Ничего страшного.'],
          ['výmluva', 'отговорка'],
          ['přání', 'желание'],
        ] },
        { type: 'match', ru: 'Соедини с переводом', pairs: [
          ['spolehlivý', 'надёжный'], ['trpělivý', 'терпеливый'], ['líný', 'ленивый'], ['zdvořilý', 'вежливый'], ['Nestihnu to.', 'Не успею.'], ['To nevadí.', 'Ничего страшного.'],
        ] },
      ],
    },
    {
      title: 'Если бы… kdybych', kind: 'rule', sub: 'kdybych měla čas, šla bych',
      steps: [
        { type: 'note', title: 'Условные предложения', html: `
<p>Повторим «бы»: <b>bych, bys, by, bychom, byste, by</b> + форма на -l (урок 22 тоже про это).</p>
<p>«Если бы» = <b>kdyby</b>, и оно тоже меняется по лицам:</p>
<table>
<tr><td>kdybych</td><td>если бы я</td><td>kdybychom</td><td>если бы мы</td></tr>
<tr><td>kdybys</td><td>если бы ты</td><td>kdybyste</td><td>если бы вы</td></tr>
<tr><td>kdyby</td><td>если бы он/она</td><td>kdyby</td><td>если бы они</td></tr>
</table>
<div class="ex">[[Kdybych měla víc času, učila bych se česky každý den.]] <span class="ru">— Если бы у меня было больше времени, я бы учила чешский каждый день.</span></div>
<p class="tip">«Kdyby já měla» ✗ → «Kdybych měla» ✓</p>` },
        { type: 'choice', cz: 'Kdybych měla víc peněz, ___ si nové auto.', ru: 'Если бы у меня было больше денег, я бы купила новую машину.', options: ['koupila bych', 'koupím', 'koupila jsem'], answer: 'koupila bych' },
        { type: 'choice', cz: '___ jsi měla čas, zavolej mi.', ru: 'Если бы у тебя было время, позвони мне.', options: ['Kdybys', 'Kdyby', 'Kdybych'], answer: 'Kdybys' },
        { type: 'choice', cz: 'Co ___ dělala, kdybys vyhrála milion?', ru: 'Что бы ты делала, если бы выиграла миллион?', options: ['bys', 'bych', 'by'], answer: 'bys' },
        { type: 'choice', cz: 'Kdyby nepršelo, ___ na procházku.', ru: 'Если бы не шёл дождь, мы бы пошли гулять.', options: ['šli bychom', 'půjdeme', 'šli jsme'], answer: 'šli bychom' },
        { type: 'type', cz: '___ měli čas, šli bychom do kina.', ru: 'Впиши «если бы мы» одним словом (Если бы у нас было время, мы бы пошли в кино)', answers: ['kdybychom'] },
        { type: 'order', ru: 'Если бы у меня был отпуск, я бы поехала на море.', answer: 'Kdybych měla dovolenou, jela bych k moři.' },
      ],
    },
    {
      title: 'Советы: měla bys', kind: 'rule', sub: 'тебе бы стоило…',
      steps: [
        { type: 'note', title: 'Совет = mít + бы', html: `
<p><b>měla bys</b> — тебе бы стоило (к женщине), <b>měl bys</b> — к мужчине, <b>měl/a byste</b> — вежливо.</p>
<div class="ex">[[Jsi unavená, měla bys jít spát.]] <span class="ru">— Ты устала, тебе бы лечь спать.</span></div>
<div class="ex">[[Neměl byste tolik pracovat.]] <span class="ru">— Вам бы не стоило столько работать.</span></div>` },
        { type: 'choice', cz: 'Jsi unavená, ___ jít spát.', ru: 'Ты устала, тебе бы лечь спать.', options: ['měla bys', 'musela jsi', 'chtěla bys'], answer: 'měla bys' },
        { type: 'choice', cz: 'Pane Nováku, ___ tolik kouřit.', ru: 'Пан Новак, вам бы не стоило столько курить.', options: ['neměl byste', 'nemáte', 'nebudete'], answer: 'neměl byste' },
        { type: 'choice', cz: 'Kašleš? ___ jít k doktorovi.', ru: 'Кашляешь? Тебе бы сходить к врачу.', options: ['Měla bys', 'Měla bych', 'Měla by'], answer: 'Měla bys' },
      ],
    },
    {
      title: 'Слушаем и говорим', kind: 'speak',
      steps: [
        { type: 'listen', cz: 'Promiň, dnes nemůžu přijít, protože musím zůstat déle v práci.', ru: 'Почему не придёт?', options: ['задержится на работе', 'заболела', 'едет к маме'], answer: 'задержится на работе' },
        { type: 'listen', cz: 'Kdybych měla dovolenou, jela bych k moři.', ru: 'Куда бы поехала?', options: ['на море', 'в горы', 'к сестре'], answer: 'на море' },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Извините, я опоздаю».', cz: 'Omlouvám se, přijdu pozdě.' },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Если бы у меня было время, я бы больше училась».', cz: 'Kdybych měla čas, učila bych se víc.', alts: ['Kdybych měla víc času, učila bych se víc.', 'Kdybych měla čas, víc bych se učila.'] },
        { type: 'speak', mode: 'translate', ru: 'Посоветуй подруге: «Тебе бы стоило отдохнуть».', cz: 'Měla bys odpočívat.', alts: ['Měla by sis odpočinout.', 'Měla bys odpočinout.'] },
        { type: 'speak', ru: 'Прочитай вслух:', cz: 'Je mi líto, ale v pátek bohužel nemůžu, mám důležitou schůzku.' },
      ],
    },
    {
      title: 'Учебник и рабочая тетрадь 2', kind: 'book', sub: 'письменно, с ключом',
      steps: [
        { type: 'book', book: 'tb', pages: [105], task: 'Учебник, стр. 105: прочитай текст вслух. Потом допиши в тетради 5 предложений: «Kdybych…, …bych…» — что бы ты сделала, если бы…' },
        { type: 'book', book: 'wb2', pages: [5, 6, 7, 8], task: 'Рабочая тетрадь 2, стр. 5–8: отговорки, условное наклонение.', key: { book: 'wb2', pages: [149, 150] } },
        { type: 'book', book: 'wb2', pages: [9, 10, 11, 12], task: 'Стр. 9–12: kdyby и советы.', key: { book: 'wb2', pages: [149, 150] } },
        { type: 'book', book: 'wb2', pages: [13, 14, 15, 16], task: 'Стр. 13–16: характер, тексты и повторение.', key: { book: 'wb2', pages: [149, 150] } },
      ],
    },
    {
      title: 'Отказаться вежливо — с Олей', kind: 'chat', sub: 'разговор голосом',
      steps: [
        { type: 'chat', scenario: {
          title: 'Отказаться вежливо',
          prompt: 'Scénář: jste kamarádky a tykáte si. Postupně ji zveš na různé věci (kino v pátek, pomoc se stěhováním v sobotu, oslava narozenin v neděli). Ona se má zdvořile omluvit a vymyslet výmluvu. Potom si povídejte o přáních: co by dělala, kdyby měla víc času nebo peněz, kdyby mohla bydlet kdekoli. Dbej na kondicionál (bych, bys, kdybych). Úroveň A2.',
          start: 'Ahoj! Nechceš jít v pátek do kina? Dávají novou českou komedii.',
        }, goal: 'Оля приглашает тебя то туда, то сюда. <b>Цель:</b> вежливо откажись хотя бы два раза (Omlouvám se, ale…, Je mi líto…) и расскажи, что бы ты сделала, «kdybych…».' },
      ],
    },
  ],
};
