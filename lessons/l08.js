// Lesson 8 — Plánujeme víkend. Own exercises built on the lesson's topics, vocabulary and grammar.
export default {
  pages: [65, 72],
  intro: 'Планы и свободное время. Грамматика: будущее время (budu dělat, půjdu, pojedu), «куда?» (do kina, na koncert, k doktorovi) и полезное «těším se na…».',
  sections: [
    {
      title: 'Слова: свободное время', kind: 'words',
      steps: [
        { type: 'vocab', title: 'Что делать в выходные', ru: 'Нажимай на динамик и повторяй вслух.', items: [
          ['jít na procházku', 'пойти на прогулку'],
          ['jít do kina / do divadla', 'пойти в кино / в театр'],
          ['jít na koncert', 'пойти на концерт'],
          ['jet na výlet', 'поехать на экскурсию, в поездку'],
          ['jet na chatu', 'поехать на дачу'],
          ['jít na návštěvu', 'пойти в гости'],
          ['jezdit na kole', 'кататься на велосипеде'],
          ['plavat / sportovat', 'плавать / заниматься спортом'],
          ['pracovat na zahradě', 'работать в саду'],
          ['odpočívat', 'отдыхать'],
        ] },
        { type: 'vocab', title: 'Когда?', items: [
          ['zítra / pozítří', 'завтра / послезавтра'],
          ['příští týden', 'на следующей неделе'],
          ['o víkendu', 'в выходные'],
          ['v sobotu ráno', 'в субботу утром'],
          ['za týden', 'через неделю'],
        ] },
        { type: 'match', ru: 'Соедини с переводом', pairs: [
          ['jet na chatu', 'поехать на дачу'], ['jít na procházku', 'пойти на прогулку'], ['pozítří', 'послезавтра'], ['příští týden', 'на следующей неделе'], ['odpočívat', 'отдыхать'], ['jít na návštěvu', 'пойти в гости'],
        ] },
      ],
    },
    {
      title: 'Будущее время', kind: 'rule', sub: 'budu, půjdu, pojedu',
      steps: [
        { type: 'note', title: 'Как сказать «буду делать»', html: `
<p><b>budu + инфинитив</b> — как русское «буду работать»:</p>
<table>
<tr><td>já budu</td><td>my budeme</td></tr>
<tr><td>ty budeš</td><td>vy budete</td></tr>
<tr><td>on / ona bude</td><td>oni budou</td></tr>
</table>
<div class="ex">[[Zítra budu pracovat celý den.]] <span class="ru">— Завтра буду работать весь день.</span></div>
<p>Особые случаи:</p>
<p>• быть: просто <b>budu</b> — [[Zítra budu doma.]]</p>
<p>• идти / ехать: <b>půjdu, pojedu</b> (как «пойду, поеду») — не «budu jít»!</p>
<div class="ex">[[V sobotu pojedeme na výlet.]] <span class="ru">— В субботу поедем на экскурсию.</span></div>
<p>• глаголы-результат (koupit, zavolat, napsat) в настоящей форме уже значат будущее, как «куплю, позвоню»: [[Zavolám ti zítra.]]</p>` },
        { type: 'choice', cz: 'Zítra ___ pracovat celý den.', ru: 'Завтра буду работать весь день.', options: ['budu', 'jsem', 'byla'], answer: 'budu' },
        { type: 'choice', cz: 'V sobotu ___ na výlet do Kutné Hory.', ru: 'В субботу поедем на экскурсию в Кутна-Гору.', options: ['pojedeme', 'budeme jet', 'jedeme jsme'], answer: 'pojedeme', explain: '«Поедем» — pojedeme, а не «budeme jet».' },
        { type: 'choice', cz: 'Večer ___ do kina.', ru: 'Вечером пойду в кино.', options: ['půjdu', 'budu jít', 'šla jsem'], answer: 'půjdu' },
        { type: 'choice', cz: 'O víkendu ___ doma.', ru: 'В выходные буду дома.', options: ['budu', 'půjdu', 'jsem byla'], answer: 'budu' },
        { type: 'choice', cz: 'Co ___ dělat zítra?', ru: 'Что ты будешь делать завтра?', options: ['budeš', 'bude', 'budu'], answer: 'budeš' },
        { type: 'choice', cz: 'Zítra ti ___.', ru: 'Завтра тебе позвоню.', options: ['zavolám', 'budu zavolat', 'volala jsem'], answer: 'zavolám', explain: 'zavolat — «позвонить» (результат): настоящая форма = будущее.' },
        { type: 'type', cz: 'být (oni, будущее) → ___', ru: 'Будущее время: být — быть (они будут)', answers: ['budou'] },
        { type: 'order', ru: 'На следующей неделе поеду к сестре в Брно.', answer: 'Příští týden pojedu k sestře do Brna.' },
      ],
    },
    {
      title: 'Куда? do, na, k', kind: 'rule', sub: 'do kina, na koncert, k doktorovi',
      steps: [
        { type: 'note', title: 'Kam? — куда', html: `
<table>
<tr><th>куда?</th><th>примеры</th><th>где?</th></tr>
<tr><td><b>do</b> + 2-й п.</td><td>do kina, do práce, do školy, do obchodu, do Prahy</td><td>v kině, v práci…</td></tr>
<tr><td><b>na</b> + 4-й п.</td><td>na koncert, na poštu, na nádraží, na úřad, na chatu</td><td>na koncertě, na poště…</td></tr>
<tr><td><b>k / ke</b> + 3-й п. (к людям)</td><td>k doktorovi, k sestře, ke kamarádce</td><td>u doktora, u sestry</td></tr>
</table>
<p>Полезные глаголы с <b>na</b>: čekat na (ждать), dívat se na (смотреть на), <b>těšit se na</b> (с радостью ждать), zapomenout na (забыть о).</p>
<div class="ex">[[Těším se na víkend!]] <span class="ru">— Жду не дождусь выходных!</span></div>` },
        { type: 'choice', cz: 'Jdu ___ kina.', ru: 'Иду в кино.', options: ['do', 'na', 'v'], answer: 'do' },
        { type: 'choice', cz: 'Musím jít ___ poštu.', ru: 'Мне надо сходить на почту.', options: ['na', 'do', 'v'], answer: 'na' },
        { type: 'choice', cz: 'Zítra jdu ___ doktorovi.', ru: 'Завтра иду к врачу.', options: ['k', 'do', 'na'], answer: 'k' },
        { type: 'choice', cz: 'O víkendu jedeme ___ chatu.', ru: 'В выходные едем на дачу.', options: ['na', 'do', 'v'], answer: 'na' },
        { type: 'choice', cz: 'Pojedu ___ Prahy.', ru: 'Поеду в Прагу.', options: ['do', 'na', 'v'], answer: 'do' },
        { type: 'choice', cz: 'Těším se ___ víkend.', ru: 'Жду не дождусь выходных.', options: ['na', 'o', 'do'], answer: 'na' },
        { type: 'choice', cz: 'Čekám ___ autobus.', ru: 'Жду автобус.', options: ['na', 'o', 'k'], answer: 'na' },
      ],
    },
    {
      title: 'Слушаем и говорим', kind: 'speak',
      steps: [
        { type: 'listen', cz: 'V sobotu v sedm večer jdeme na koncert.', ru: 'Куда и когда идут?', options: ['в субботу в 19:00 на концерт', 'в воскресенье в 17:00 в кино', 'в субботу в 17:00 в театр'], answer: 'в субботу в 19:00 на концерт' },
        { type: 'listen', cz: 'Pojedeme vlakem v pátek odpoledne a vrátíme se v neděli večer.', ru: 'Когда вернутся?', options: ['в воскресенье вечером', 'в субботу утром', 'в пятницу вечером'], answer: 'в воскресенье вечером' },
        { type: 'speak', mode: 'translate', ru: 'Спроси: «Что ты будешь делать в выходные?»', cz: 'Co budeš dělat o víkendu?' },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Жду не дождусь выходных».', cz: 'Těším se na víkend.' },
        { type: 'speak', mode: 'translate', ru: 'Предложи: «Пойдём в кино?»', cz: 'Půjdeme do kina?' },
        { type: 'speak', ru: 'Прочитай вслух:', cz: 'V neděli pojedeme na výlet a večer budeme odpočívat doma.' },
      ],
    },
    {
      title: 'Учебник и рабочая тетрадь', kind: 'book', sub: 'письменно, с ключом',
      steps: [
        { type: 'book', book: 'tb', pages: [65], task: 'Учебник, стр. 65: прочитай текст вслух и найди все глаголы в будущем времени. Потом напиши в тетради 5 предложений о своих планах на выходные.' },
        { type: 'book', book: 'wb', pages: [87, 88, 89, 90], task: 'Рабочая тетрадь 1, стр. 87–90: свободное время и будущее время.', key: { book: 'wb', pages: [153, 154] } },
        { type: 'book', book: 'wb', pages: [91, 92, 93, 94], task: 'Стр. 91–94: куда? (do, na, k) и глаголы с na.', key: { book: 'wb', pages: [153, 154] } },
        { type: 'book', book: 'wb', pages: [95, 96, 97, 98], task: 'Стр. 95–98: тексты и повторение.', key: { book: 'wb', pages: [153, 154] } },
      ],
    },
    {
      title: 'Планы на выходные — с Олей', kind: 'chat', sub: 'разговор голосом',
      steps: [
        { type: 'chat', scenario: {
          title: 'Планы на выходные',
          prompt: 'Scénář: jste kamarádky, je čtvrtek a tykáte si. Ptej se, co bude dělat o víkendu, a vyprávěj o svých plánech (výlet, chata, kino, návštěva). Navrhni, ať jdou spolu někam ven, a domluvte se kam a kdy. Zvlášť dbej na budoucí čas (budu, půjdu, pojedu) a na předložky kam (do kina, na koncert, k sestře). Úroveň A1–A2.',
          start: 'Ahoj! Už se těšíš na víkend? Co budeš dělat?',
        }, goal: 'Оля — подруга. <b>Цель:</b> расскажи о планах на выходные в будущем времени и договорись с Олей куда-нибудь сходить вместе.' },
      ],
    },
  ],
};
