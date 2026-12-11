// Lesson 21 — Máme rádi zvířata. Own exercises built on the lesson's topics, vocabulary and grammar.
export default {
  pages: [169, 176],
  intro: 'Животные: домашние, на ферме, в зоопарке. Грамматика: уменьшительные слова (pejsek, kočička), вежливые просьбы (mohla byste…?) и множественное число людей и животных (kluci, psi — vidím psy).',
  sections: [
    {
      title: 'Слова: животные', kind: 'words',
      steps: [
        { type: 'vocab', title: 'Животные', ru: 'Нажимай на динамик и повторяй вслух.', items: [
          ['pes / kočka', 'собака / кошка'],
          ['pták / papoušek', 'птица / попугай'],
          ['rybička / křeček', 'рыбка / хомяк'],
          ['kůň / kráva / prase', 'лошадь / корова / свинья'],
          ['slepice / ovce / koza', 'курица / овца / коза'],
          ['medvěd / liška / zajíc', 'медведь / лиса / заяц'],
          ['had / opice', 'змея / обезьяна'],
          ['lev / slon', 'лев / слон'],
        ] },
        { type: 'vocab', title: 'Уход за животными', items: [
          ['starat se o…', 'заботиться о…'],
          ['krmit', 'кормить'],
          ['venčit psa', 'выгуливать собаку'],
          ['veterinář', 'ветеринар'],
          ['očkování', 'прививка'],
          ['útulek', 'приют для животных'],
          ['domácí zvíře', 'домашнее животное'],
        ] },
        { type: 'match', ru: 'Соедини с переводом', pairs: [
          ['kůň', 'лошадь'], ['liška', 'лиса'], ['zajíc', 'заяц'], ['slepice', 'курица'], ['útulek', 'приют'], ['venčit', 'выгуливать'],
        ] },
      ],
    },
    {
      title: 'Pejsek, kočička и вежливые просьбы', kind: 'rule',
      steps: [
        { type: 'note', title: 'Уменьшительные слова', html: `
<p>Как русские «собачка, домик»: <b>-ek, -ík, -ka, -ička, -íček</b>.</p>
<table>
<tr><td>pes → pejsek</td><td>kočka → kočička</td><td>dům → domeček</td></tr>
<tr><td>ryba → rybička</td><td>okno → okénko</td><td>voda → vodička</td></tr>
</table>
<p><b>Вежливая просьба</b> — moct + бы: «не могли бы вы…?»</p>
<div class="ex">[[Mohla byste mi pomoct?]] <span class="ru">— Не могли бы вы мне помочь? (к женщине)</span></div>
<div class="ex">[[Mohl byste otevřít okno?]] <span class="ru">— Не могли бы вы открыть окно? (к мужчине)</span></div>` },
        { type: 'match', ru: 'Соедини слово и уменьшительное', pairs: [['pes', 'pejsek'], ['kočka', 'kočička'], ['dům', 'domeček'], ['ryba', 'rybička'], ['okno', 'okénko'], ['voda', 'vodička']] },
        { type: 'choice', cz: '___ byste mi otevřít dveře?', ru: 'Не могли бы вы открыть мне дверь? (к мужчине)', options: ['Mohl', 'Můžu', 'Moct'], answer: 'Mohl' },
        { type: 'choice', cz: '___ bys mi pohlídat kočku?', ru: 'Не могла бы ты присмотреть за моей кошкой?', options: ['Mohla', 'Můžeš', 'Mohu'], answer: 'Mohla' },
      ],
    },
    {
      title: 'Kluci, psi — vidím psy', kind: 'rule', sub: 'мн. ч. людей и животных',
      steps: [
        { type: 'note', title: 'Множественное число: люди и животные', html: `
<p>Для мужского рода «живых» в 1-м падеже окончание <b>-i</b> (и согласная иногда меняется), а в 4-м — <b>-y</b>:</p>
<table>
<tr><th>1-й п. (кто?)</th><th>4-й п. (вижу кого?)</th></tr>
<tr><td>pes → psi</td><td>psy</td></tr>
<tr><td>kluk → kluci (k → c)</td><td>kluky</td></tr>
<tr><td>Čech → Češi (ch → š)</td><td>Čechy</td></tr>
<tr><td>doktor → doktoři (r → ř)</td><td>doktory</td></tr>
<tr><td>kamarád → kamarádi</td><td>kamarády</td></tr>
</table>
<div class="ex">[[Psi štěkají. — Vidím dva psy.]] <span class="ru">— Собаки лают. — Вижу двух собак.</span></div>` },
        { type: 'choice', cz: 'Mám dva ___.', ru: 'У меня две собаки.', options: ['psy', 'psi', 'psa'], answer: 'psy' },
        { type: 'choice', cz: 'Moji ___ jsou z Ukrajiny.', ru: 'Мои друзья с Украины.', options: ['kamarádi', 'kamarády', 'kamaráda'], answer: 'kamarádi' },
        { type: 'choice', cz: 'V parku si hrají ___.', ru: 'В парке играют мальчишки.', options: ['kluci', 'kluky', 'kluků'], answer: 'kluci' },
        { type: 'choice', cz: 'Na farmě jsme viděli krávy a ___.', ru: 'На ферме мы видели коров и лошадей.', options: ['koně', 'koni', 'koňů'], answer: 'koně' },
        { type: 'type', cz: 'jeden doktor → dva ___ (1-й п.)', ru: 'doktor — врач (два врача: «dva doktoři pracují»)', answers: ['doktoři'] },
      ],
    },
    {
      title: 'Слушаем и говорим', kind: 'speak',
      steps: [
        { type: 'listen', cz: 'Máme psa a dvě kočky, psa venčím ráno a večer.', ru: 'Какие у них животные?', options: ['собака и две кошки', 'две собаки и кошка', 'кошка и попугай'], answer: 'собака и две кошки' },
        { type: 'listen', cz: 'Zoo je otevřená od devíti do šesti, děti do tří let mají vstup zdarma.', ru: 'Кто проходит бесплатно?', options: ['дети до 3 лет', 'все дети', 'пенсионеры'], answer: 'дети до 3 лет' },
        { type: 'speak', mode: 'translate', ru: 'Спроси: «У вас есть домашнее животное?»', cz: 'Máte nějaké domácí zvíře?', alts: ['Máte doma nějaké zvíře?', 'Máte nějaké zvíře?'] },
        { type: 'speak', mode: 'translate', ru: 'Попроси вежливо женщину: «Не могли бы вы мне помочь?»', cz: 'Mohla byste mi pomoct?', alts: ['Mohla byste mi pomoci?'] },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Собака любит гулять».', cz: 'Pes rád chodí na procházky.', alts: ['Pes rád chodí na procházku.'] },
        { type: 'speak', ru: 'Прочитай вслух:', cz: 'Náš pejsek je malý, ale hrozně rád štěká na kluky na kole.' },
      ],
    },
    {
      title: 'Учебник и рабочая тетрадь 2', kind: 'book', sub: 'письменно, с ключом',
      steps: [
        { type: 'book', book: 'tb', pages: [169], task: 'Учебник, стр. 169: прочитай текст вслух. Потом напиши в тетради о животном, которое у тебя было или которое тебе нравится: какое оно, как за ним ухаживать.' },
        { type: 'book', book: 'wb2', pages: [101, 102, 103, 104], task: 'Рабочая тетрадь 2, стр. 101–104: животные.', key: { book: 'wb2', pages: [157, 158] } },
        { type: 'book', book: 'wb2', pages: [105, 106, 107, 108], task: 'Стр. 105–108: уменьшительные и вежливые просьбы.', key: { book: 'wb2', pages: [157, 158] } },
        { type: 'book', book: 'wb2', pages: [109, 110, 111, 112], task: 'Стр. 109–112: множественное число и повторение.', key: { book: 'wb2', pages: [157, 158] } },
      ],
    },
    {
      title: 'Соседка с собакой — с Олей', kind: 'chat', sub: 'разговор голосом',
      steps: [
        { type: 'chat', scenario: {
          title: 'Соседка с собакой',
          prompt: 'Scénář: jsi sousedka a máš malého psa (pejsek Bobík). Potkaly jste se na procházce, vykáte si. Povídejte si o zvířatech: jestli má nějaké zvíře, jaké zvíře měla jako dítě, co si myslí o psech ve městě. Pak ji zdvořile popros, jestli by ti mohla příští týden pohlídat psa, protože odjíždíš (Mohla byste…?). Vysvětli, co pes potřebuje (krmit, venčit). Dbej na zdvořilé prosby a množné číslo (psi, kočky). Úroveň A2.',
          start: 'Dobrý den! Bobíku, nech paní! Promiňte, on je hrozně zvědavý. Máte ráda psy?',
        }, goal: 'Оля — соседка с собачкой. <b>Цель:</b> поговорите о животных и реши, присмотришь ли за её собакой; задай вопросы, что для этого нужно.' },
      ],
    },
  ],
};
