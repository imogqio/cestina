// Lesson 6 — Co jsi dneska dělal/a? Own exercises built on the lesson's topics, vocabulary and grammar.
export default {
  pages: [49, 56],
  intro: 'Прошедшее время («byla jsem, dělala jsem»), где кто был (6-й падеж: v Praze, na poště), «vím» и «znám», страны и языки.',
  sections: [
    {
      title: 'Слова: страны и время', kind: 'words',
      steps: [
        { type: 'vocab', title: 'Страны, люди, языки', ru: 'Нажимай на динамик и повторяй вслух.', items: [
          ['Česko — Čech / Češka — česky', 'Чехия — чех / чешка — по-чешски'],
          ['Ukrajina — Ukrajinec / Ukrajinka — ukrajinsky', 'Украина — украинец / украинка — по-украински'],
          ['Polsko — Polák / Polka — polsky', 'Польша — поляк / полька — по-польски'],
          ['Slovensko — Slovák / Slovenka — slovensky', 'Словакия — словак / словачка'],
          ['Německo — Němec / Němka — německy', 'Германия — немец / немка — по-немецки'],
          ['Anglie — Angličan / Angličanka — anglicky', 'Англия — англичанин / англичанка'],
        ] },
        { type: 'vocab', title: 'Когда это было?', items: [
          ['včera / předevčírem', 'вчера / позавчера'],
          ['minulý týden', 'на прошлой неделе'],
          ['minulý měsíc', 'в прошлом месяце'],
          ['loni', 'в прошлом году'],
          ['před rokem', 'год назад'],
          ['dneska ráno', 'сегодня утром'],
        ] },
        { type: 'match', ru: 'Соедини страну и язык', pairs: [
          ['Česko', 'česky'], ['Ukrajina', 'ukrajinsky'], ['Polsko', 'polsky'], ['Německo', 'německy'], ['Anglie', 'anglicky'], ['Slovensko', 'slovensky'],
        ] },
      ],
    },
    {
      title: 'Прошедшее время', kind: 'rule', sub: 'byla jsem, dělala jsem',
      steps: [
        { type: 'note', title: 'Прошедшее время = форма на -l + jsem', html: `
<p>Почти как в русском («делала»), но к «я», «ты», «мы», «вы» добавляется <b>jsem, jsi, jsme, jste</b>. У «он, она, они» — ничего.</p>
<table>
<tr><th></th><th>dělat — делать</th></tr>
<tr><td>já</td><td>dělala jsem (он: dělal jsem)</td></tr>
<tr><td>ty</td><td>dělala jsi</td></tr>
<tr><td>on / ona</td><td>dělal / dělala</td></tr>
<tr><td>my</td><td>dělali jsme</td></tr>
<tr><td>vy</td><td>dělali jste</td></tr>
<tr><td>oni</td><td>dělali</td></tr>
</table>
<p>Особые формы: být → <b>byl</b> · jít → <b>šel, šla</b> · jíst → <b>jedl</b> · mít → <b>měl</b> · pít → <b>pil</b> · moct → <b>mohl</b> · číst → <b>četl</b> · psát → <b>psal</b> · jet → <b>jel</b> · chtít → <b>chtěl</b></p>
<p class="tip">jsem, jsi, jsme, jste стоят на втором месте: «Včera jsem byla doma», а не «Včera byla jsem».</p>
<p class="tip">Частая ошибка: «já byla» ✗ → «byla jsem» ✓. «ona je byla» ✗ → «ona byla» ✓</p>
<div class="ex">[[Včera jsem byla v práci do šesti.]] <span class="ru">— Вчера я была на работе до шести.</span></div>` },
        { type: 'choice', cz: 'Včera ___ v práci do šesti.', ru: 'Вчера я была на работе до шести.', options: ['jsem byla', 'byla jsem', 'byla'], answer: 'jsem byla', explain: 'jsem стоит на втором месте: Včera jsem byla…' },
        { type: 'choice', cz: 'Co jsi ___ o víkendu?', ru: 'Что ты делала в выходные?', options: ['dělala', 'dělat', 'děláš'], answer: 'dělala' },
        { type: 'choice', cz: 'Petr ___ do Brna.', ru: 'Петр поехал в Брно.', options: ['jel', 'jel je', 'jela'], answer: 'jel', explain: 'У «он, она, они» вспомогательного глагола нет.' },
        { type: 'choice', cz: 'My jsme ___ dobrý film.', ru: 'Мы видели хороший фильм.', options: ['viděli', 'viděl', 'vidět'], answer: 'viděli' },
        { type: 'choice', cz: 'Paní Nováková, kde jste ___ včera?', ru: 'Пани Новакова, где вы были вчера? (вежливо к женщине)', options: ['byla', 'byli', 'byl'], answer: 'byla', explain: 'При вежливом «vy» к одной женщине — byla.' },
        { type: 'choice', cz: 'Manžel ___ celý den doma.', ru: 'Муж был весь день дома.', options: ['byl', 'byla', 'je byl'], answer: 'byl' },
        { type: 'type', cz: 'jíst → (já, ж.) ___ jsem', ru: 'Прошедшее время: jíst — есть (я ела)', answers: ['jedla'] },
        { type: 'type', cz: 'jít → on ___', ru: 'Прошедшее время: jít — идти (он шёл)', answers: ['šel'] },
        { type: 'type', cz: 'mít → my ___ jsme', ru: 'Прошедшее время: mít — иметь (у нас было)', answers: ['měli'] },
        { type: 'order', ru: 'Вчера я была у врача.', answer: 'Včera jsem byla u doktora.', alts: ['Včera jsem byla u lékaře.'] },
      ],
    },
    {
      title: 'Где ты была? 6-й падеж', kind: 'rule', sub: 'v Praze, na poště, ve škole',
      steps: [
        { type: 'note', title: 'Kde? — v / ve / na + 6-й падеж', html: `
<p>Как в русском «в школе, на почте», только окончания свои:</p>
<table>
<tr><th>род</th><th>пример</th></tr>
<tr><td>жен. -a</td><td>škola → ve škol<b>e</b>, Praha → v Praz<b>e</b>, pošta → na pošt<b>ě</b></td></tr>
<tr><td>жен. -e</td><td>práce → v prác<b>i</b>, nemocnice → v nemocnic<b>i</b></td></tr>
<tr><td>муж.</td><td>obchod → v obchod<b>ě</b>, úřad → na úřad<b>ě</b>, hotel → v hotel<b>u</b></td></tr>
<tr><td>сред.</td><td>kino → v kin<b>ě</b>, divadlo → v divadl<b>e</b>, nádraží → na nádraží</td></tr>
</table>
<p>Pardubice → <b>v Pardubicích</b> (это множественное число).</p>
<div class="ex">[[Moje sestra pracuje v nemocnici a bydlí v Praze.]] <span class="ru">— Моя сестра работает в больнице и живёт в Праге.</span></div>` },
        { type: 'choice', cz: 'Pracuju ___ nemocnici.', ru: 'Я работаю в больнице.', options: ['v', 'na', 've'], answer: 'v' },
        { type: 'choice', cz: 'Byla jsem ___ poště.', ru: 'Я была на почте.', options: ['na', 'v', 've'], answer: 'na' },
        { type: 'choice', cz: 'Moje sestra bydlí ___.', ru: 'Моя сестра живёт в Праге.', options: ['v Praze', 'v Praha', 'v Prahu'], answer: 'v Praze' },
        { type: 'choice', cz: 'Děti jsou ___.', ru: 'Дети в школе.', options: ['ve škole', 'v škole', 've školu'], answer: 've škole' },
        { type: 'choice', cz: 'Čekám na tebe ___.', ru: 'Жду тебя на вокзале.', options: ['na nádraží', 'na nádražím', 'v nádražu'], answer: 'na nádraží' },
        { type: 'type', cz: 'v (kancelář) → v ___', ru: 'Поставь в 6-й падеж: kancelář — офис (в офисе)', answers: ['kanceláři'] },
      ],
    },
    {
      title: 'Vím или znám?', kind: 'rule', sub: 'знать факт и знать кого-то',
      steps: [
        { type: 'note', title: 'vědět и znát — оба «знать»', html: `
<p><b>vědět</b> — знать факт, информацию (дальше идёт kde, kdy, co, že…): vím, víš, ví, víme, víte, vědí.</p>
<div class="ex">[[Nevím, kde je pošta.]] <span class="ru">— Не знаю, где почта.</span></div>
<p><b>znát</b> — знать кого-то или что-то (дальше идёт существительное): znám, znáš, zná…</p>
<div class="ex">[[Znáte pana Nováka?]] <span class="ru">— Вы знаете пана Новака?</span></div>
<div class="ex">[[Znám dobrou restauraci.]] <span class="ru">— Я знаю хороший ресторан.</span></div>` },
        { type: 'choice', cz: 'Ne___, kde je pošta.', ru: 'Не знаю, где почта.', options: ['vím', 'znám'], answer: 'vím' },
        { type: 'choice', cz: '___ pana Nováka?', ru: 'Вы знаете пана Новака?', options: ['Znáte', 'Víte'], answer: 'Znáte' },
        { type: 'choice', cz: '___, kdy začíná film?', ru: 'Ты знаешь, когда начинается фильм?', options: ['Víš', 'Znáš'], answer: 'Víš' },
        { type: 'choice', cz: '___ tady dobrou restauraci.', ru: 'Я знаю здесь хороший ресторан.', options: ['Znám', 'Vím'], answer: 'Znám' },
      ],
    },
    {
      title: 'Слушаем и говорим', kind: 'speak',
      steps: [
        { type: 'listen', cz: 'Včera jsem byla v Praze u kamarádky.', ru: 'Где она была вчера?', options: ['в Праге у подруги', 'в Брно у сестры', 'дома'], answer: 'в Праге у подруги' },
        { type: 'listen', cz: 'Minulý týden jsme byli na horách.', ru: 'Где они были на прошлой неделе?', options: ['в горах', 'на море', 'в Праге'], answer: 'в горах' },
        { type: 'speak', mode: 'translate', ru: 'Спроси подругу: «Что ты делала вчера?»', cz: 'Co jsi dělala včera?', alts: ['Co jsi včera dělala?'] },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Вчера я была на работе».', cz: 'Včera jsem byla v práci.' },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Я не знаю, где он».', cz: 'Nevím, kde je.' },
        { type: 'speak', ru: 'Прочитай вслух:', cz: 'O víkendu jsme byli u babičky a jedli jsme svíčkovou.' },
      ],
    },
    {
      title: 'Учебник и рабочая тетрадь', kind: 'book', sub: 'письменно, с ключом',
      steps: [
        { type: 'book', book: 'tb', pages: [49, 50], task: 'Учебник, стр. 49–50: прочитай тексты вслух. Потом напиши в тетради 5 предложений о том, что ты делала вчера (Včera jsem…).' },
        { type: 'book', book: 'wb', pages: [63, 64, 65, 66], task: 'Рабочая тетрадь 1, стр. 63–66: прошедшее время.', key: { book: 'wb', pages: [152] } },
        { type: 'book', book: 'wb', pages: [67, 68, 69, 70], task: 'Стр. 67–70: где кто был, 6-й падеж, vím/znám.', key: { book: 'wb', pages: [152] } },
        { type: 'book', book: 'wb', pages: [71, 72, 73, 74], task: 'Стр. 71–74: страны, языки и повторение.', key: { book: 'wb', pages: [152] } },
      ],
    },
    {
      title: 'Как прошли выходные? — с Олей', kind: 'chat', sub: 'разговор голосом',
      steps: [
        { type: 'chat', scenario: {
          title: 'Как прошли выходные?',
          prompt: 'Scénář: je pondělí ráno, jste kolegyně v práci a tykáte si. Ptej se, co dělala o víkendu, kde byla, s kým, co jedla, jaké bylo počasí. Vyprávěj krátce i o svém víkendu. Zvlášť dbej na minulý čas (byla jsem, dělala jsem, šla jsem) a na 6. pád (v Praze, na poště, v obchodě). Úroveň A1–A2.',
          start: 'Ahoj! Tak jak ses měla o víkendu? Co jsi dělala?',
        }, goal: 'Оля — коллега, понедельник утром. <b>Цель:</b> расскажи, что ты делала в выходные (минимум 5 предложений в прошедшем времени), и спроси Олю о её выходных.' },
      ],
    },
  ],
};
