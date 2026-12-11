// Lesson 1 — Seznamujeme se. Own exercises built on the lesson's topics, vocabulary and grammar.
export default {
  pages: [9, 16],
  intro: 'Знакомство, глагол «быть», три типа глаголов, профессии, «ты» и «вы». Многое ты уже знаешь — этот урок поможет говорить без ошибок в самых частых фразах.',
  sections: [
    {
      title: 'Полезные фразы', kind: 'words',
      steps: [
        { type: 'vocab', title: 'Фразы на каждый день', ru: 'Нажимай на динамик и повторяй вслух.', items: [
          ['Dobrý den. / Na shledanou.', 'Здравствуйте. / До свидания.'],
          ['Ahoj. / Čau.', 'Привет. / Пока (и привет).'],
          ['Jmenuju se… / Já jsem…', 'Меня зовут… / Я…'],
          ['Těší mě.', 'Приятно познакомиться.'],
          ['Jak se máte? — Mám se dobře.', 'Как поживаете? — Хорошо.'],
          ['Děkuju. — Prosím.', 'Спасибо. — Пожалуйста.'],
          ['Promiňte.', 'Извините.'],
          ['Nerozumím.', 'Не понимаю.'],
          ['Ještě jednou, prosím.', 'Ещё раз, пожалуйста.'],
          ['Jak se řekne česky…?', 'Как сказать по-чешски…?'],
          ['Co znamená…?', 'Что значит…?'],
          ['Jak se to píše?', 'Как это пишется?'],
          ['Mám otázku.', 'У меня вопрос.'],
        ] },
        { type: 'note', title: 'Волшебное слово prosím', html: `
<p>prosím — это не только «пожалуйста»:</p>
<div class="ex">[[Děkuju. — Prosím.]] <span class="ru">— Спасибо. — Не за что.</span></div>
<div class="ex">[[Prosím?]] <span class="ru">— Алло? (по телефону) / Простите, что вы сказали?</span></div>
<div class="ex">[[Prosím vás, kde je nádraží?]] <span class="ru">— Скажите, пожалуйста, где вокзал?</span></div>
<div class="ex">[[Prosím.]] <span class="ru">— Проходите (пропуская человека в дверь).</span></div>` },
      ],
    },
    {
      title: 'Глагол být', kind: 'rule', sub: 'jsem, jsi, je…',
      steps: [
        { type: 'note', title: 'být — быть', html: `
<table>
<tr><th></th><th>да</th><th>нет</th></tr>
<tr><td>já</td><td>jsem</td><td>nejsem</td></tr>
<tr><td>ty</td><td>jsi</td><td>nejsi</td></tr>
<tr><td>on / ona / to</td><td>je</td><td><b>není</b></td></tr>
<tr><td>my</td><td>jsme</td><td>nejsme</td></tr>
<tr><td>vy</td><td>jste</td><td>nejste</td></tr>
<tr><td>oni</td><td>jsou</td><td>nejsou</td></tr>
</table>
<p class="tip">Главное отличие от русского: по-русски мы пропускаем глагол и говорим «я», по-чешски — наоборот!</p>
<div class="ex">[[Jsem z Ukrajiny.]] <span class="ru">— Я из Украины. (без «já», но с «jsem»)</span></div>
<div class="ex">[[Jsem prodavačka.]] <span class="ru">— Я продавщица.</span></div>
<p class="ru">Отрицание от je — <b>není</b> (не «neje»).</p>` },
        { type: 'choice', cz: 'My ___ z Ukrajiny.', options: ['jsme', 'jsou', 'jste'], answer: 'jsme' },
        { type: 'choice', cz: 'Ty ___ nová kolegyně?', options: ['jsi', 'je', 'jsem'], answer: 'jsi' },
        { type: 'choice', cz: 'Pan Novák ___ doma, je v práci.', options: ['není', 'nejsem', 'neje'], answer: 'není' },
        { type: 'choice', cz: 'Vy ___ paní Kovalenková?', options: ['jste', 'jsi', 'jsou'], answer: 'jste' },
        { type: 'choice', cz: 'Oni ___ kolegové z práce.', options: ['jsou', 'jsme', 'je'], answer: 'jsou' },
        { type: 'speak', mode: 'translate', ru: 'Скажи по-чешски: «Я из Украины, но живу в Чехии».', cz: 'Jsem z Ukrajiny, ale bydlím v Česku.', alts: ['Já jsem z Ukrajiny, ale bydlím v Česku.', 'Jsem z Ukrajiny, ale bydlím v České republice.'] },
      ],
    },
    {
      title: 'Три типа глаголов', kind: 'rule', sub: 'dělám, mluvím, pracuju',
      steps: [
        { type: 'note', title: 'Почти все глаголы — по трём образцам', html: `
<table>
<tr><th></th><th>-at (dělat — делать)</th><th>-it / -et (mluvit — говорить)</th><th>-ovat (pracovat — работать)</th></tr>
<tr><td>já</td><td>dělám</td><td>mluvím</td><td>pracuju</td></tr>
<tr><td>ty</td><td>děláš</td><td>mluvíš</td><td>pracuješ</td></tr>
<tr><td>on / ona</td><td>dělá</td><td>mluví</td><td>pracuje</td></tr>
<tr><td>my</td><td>děláme</td><td>mluvíme</td><td>pracujeme</td></tr>
<tr><td>vy</td><td>děláte</td><td>mluvíte</td><td>pracujete</td></tr>
<tr><td>oni</td><td>dělají</td><td>mluví</td><td>pracujou</td></tr>
</table>
<p>По тем же образцам:</p>
<table>
<tr><th>как dělat</th><th>как mluvit</th><th>как pracovat</th></tr>
<tr><td>znát — знать (znám)</td><td>rozumět — понимать (rozumím)</td><td>studovat — учиться (studuju)</td></tr>
<tr><td>hledat — искать (hledám)</td><td>bydlet — жить (bydlím)</td><td>potřebovat — нуждаться (potřebuju)</td></tr>
<tr><td>mít — иметь (mám)</td><td>vidět — видеть (vidím)</td><td>kupovat — покупать (kupuju)</td></tr>
<tr><td></td><td>myslet — думать (myslím)</td><td></td></tr>
</table>
<p class="tip">pracuju / pracuji — обе формы правильные. Pracuju — в разговоре, pracuji — в письме и официально.</p>` },
        { type: 'choice', cz: 'Kde ___? — Pracuju v nemocnici.', ru: 'Спрашиваешь подругу (на «ты»).', options: ['pracuješ', 'pracuje', 'pracujete'], answer: 'pracuješ' },
        { type: 'choice', cz: 'Já česky ___ dobře, ale mluvím špatně.', options: ['rozumím', 'rozumí', 'rozumíš'], answer: 'rozumím' },
        { type: 'choice', cz: 'Promiňte, ___ rusky?', ru: 'Спрашиваешь незнакомого человека.', options: ['mluvíte', 'mluvíš', 'mluví'], answer: 'mluvíte' },
        { type: 'choice', cz: 'Co ___ vaše děti? — Studujou.', options: ['dělají', 'děláte', 'dělá'], answer: 'dělají' },
        { type: 'type', cz: 'pracovat → my ___', ru: 'Впиши форму глагола pracovat — работать (мы работаем)', answers: ['pracujeme'] },
        { type: 'type', cz: 'bydlet → já ___', ru: 'Впиши форму глагола bydlet — жить (я живу)', answers: ['bydlím'] },
        { type: 'type', cz: 'potřebovat → já ___', ru: 'Впиши форму глагола potřebovat — нуждаться (мне нужно)', answers: ['potřebuju', 'potřebuji'] },
        { type: 'order', ru: 'Я живу в Пардубице и работаю в магазине.', answer: 'Bydlím v Pardubicích a pracuju v obchodě.', alts: ['Bydlím v Pardubicích a pracuji v obchodě.'] },
      ],
    },
    {
      title: 'Профессии: он и она', kind: 'words',
      steps: [
        { type: 'vocab', title: 'Кто кем работает', items: [
          ['učitel / učitelka', 'учитель / учительница'],
          ['prodavač / prodavačka', 'продавец / продавщица'],
          ['kuchař / kuchařka', 'повар'],
          ['uklízeč / uklízečka', 'уборщик / уборщица'],
          ['lékař / lékařka', 'врач'],
          ['zdravotní sestra', 'медсестра'],
          ['účetní', 'бухгалтер (м и ж)'],
          ['úředník / úřednice', 'служащий / служащая'],
          ['asistent / asistentka', 'ассистент(ка)'],
          ['řidič / řidička', 'водитель'],
          ['dělník / dělnice', 'рабочий / рабочая'],
          ['kadeřník / kadeřnice', 'парикмахер'],
        ] },
        { type: 'match', ru: 'Соедини мужскую и женскую форму', pairs: [
          ['učitel', 'učitelka'], ['prodavač', 'prodavačka'], ['úředník', 'úřednice'], ['lékař', 'lékařka'], ['řidič', 'řidička'], ['kadeřník', 'kadeřnice'],
        ] },
        { type: 'choice', cz: 'Olga pracuje v restauraci a vaří. Je ___.', options: ['kuchařka', 'kuchař', 'prodavačka'], answer: 'kuchařka' },
        { type: 'choice', cz: 'Moje kamarádka pracuje na úřadě. Je ___.', options: ['úřednice', 'úředník', 'úřadnice'], answer: 'úřednice' },
        { type: 'choice', cz: 'Pavla pracuje v nemocnici, ale není lékařka. Je zdravotní ___.', options: ['sestra', 'sestru', 'bratr'], answer: 'sestra' },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Кем вы работаете?» (вежливо)', cz: 'Co děláte?', alts: ['Co děláte za práci?', 'Jakou máte práci?'] },
      ],
    },
    {
      title: '«Ty» или «vy»?', kind: 'rule',
      steps: [
        { type: 'note', title: 'Tykat a vykat', html: `
<p><b>vy</b> — незнакомым, начальнику, врачу, в учреждении. <b>ty</b> — друзьям, детям, коллегам, если предложили.</p>
<table>
<tr><th>vy (вежливо)</th><th>ty (дружески)</th></tr>
<tr><td>Dobrý den. / Na shledanou.</td><td>Ahoj. / Čau.</td></tr>
<tr><td>Jak se máte?</td><td>Jak se máš?</td></tr>
<tr><td>Odkud jste?</td><td>Odkud jsi?</td></tr>
<tr><td>Co děláte?</td><td>Co děláš?</td></tr>
</table>
<div class="ex">[[Můžeme si tykat?]] <span class="ru">— Можем перейти на «ты»?</span></div>
<p class="ru">Обычно на «ты» предлагает перейти старший или начальник.</p>` },
        { type: 'choice', ru: 'Ты у врача. Как спросить, откуда он?', options: ['Odkud jste?', 'Odkud jsi?', 'Odkud je?'], answer: 'Odkud jste?' },
        { type: 'choice', ru: 'Подруга уходит. Как попрощаться?', options: ['Ahoj!', 'Dobrý den!', 'Těší mě!'], answer: 'Ahoj!', explain: 'Ahoj — и «привет», и «пока».' },
        { type: 'choice', ru: 'Коллега спрашивает: «Můžeme si tykat?» Что ответить?', options: ['Jasně, ráda.', 'Na shledanou.', 'Nerozumím vám.'], answer: 'Jasně, ráda.' },
        { type: 'choice', cz: 'Paní Nováková, jak se ___?', options: ['máte', 'máš', 'má'], answer: 'máte' },
      ],
    },
    {
      title: 'Числа и телефон', kind: 'practice',
      steps: [
        { type: 'vocab', title: '0–10', items: [
          ['nula', '0'], ['jedna', '1'], ['dva', '2'], ['tři', '3'], ['čtyři', '4'], ['pět', '5'],
          ['šest', '6'], ['sedm', '7'], ['osm', '8'], ['devět', '9'], ['deset', '10'],
        ] },
        { type: 'listen', cz: 'Moje číslo je sedm sedm šest, dva tři nula, devět osm pět.', ru: 'Какой номер телефона?', options: ['776 230 985', '776 320 985', '767 230 958'], answer: '776 230 985' },
        { type: 'listen', cz: 'Do kanceláře volejte na čtyři šest šest, nula jedna dva, tři tři osm.', ru: 'Номер офиса?', options: ['466 012 338', '466 021 383', '644 012 338'], answer: '466 012 338' },
        { type: 'speak', ru: 'Прочитай номер вслух по-чешски:', cz: 'sedm dva čtyři, osm jedna nula, pět šest tři', alts: ['724 810 563'] },
      ],
    },
    {
      title: 'Говорим о себе', kind: 'speak', sub: 'голосом',
      steps: [
        { type: 'speak', ru: 'Прочитай вслух:', cz: 'Dobrý den, těší mě.' },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Я немного говорю по-чешски».', cz: 'Mluvím trochu česky.', alts: ['Mluvím česky trochu.', 'Trochu mluvím česky.'] },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Извините, не понимаю. Ещё раз, пожалуйста».', cz: 'Promiňte, nerozumím. Ještě jednou, prosím.' },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Как это пишется?»', cz: 'Jak se to píše?' },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Я живу в Чехии три года».', cz: 'Bydlím v Česku tři roky.', alts: ['V Česku bydlím tři roky.', 'Žiju v Česku tři roky.', 'Bydlím v České republice tři roky.'] },
      ],
    },
    {
      title: 'Рабочая тетрадь', kind: 'book', sub: 'письменно, с ключом',
      steps: [
        { type: 'book', book: 'wb', pages: [5, 6, 7], task: 'Рабочая тетрадь, стр. 5–7: сделай упражнения письменно в своей тетради (пиши номер упражнения и ответы). Потом проверь по ключу.', key: { book: 'wb', pages: [147] } },
        { type: 'book', book: 'wb', pages: [8, 9, 10], task: 'Стр. 8–10: глаголы být, dělat, pracovat. Сделай упражнения в тетради. Поиск слов в таблице (osmisměrka) можно пропустить.', key: { book: 'wb', pages: [147] } },
        { type: 'book', book: 'wb', pages: [11, 12], task: 'Стр. 11–12: профессии и вопросы. Упр. 33 — прочитай вслух.', key: { book: 'wb', pages: [147] } },
        { type: 'book', book: 'wb', pages: [13, 14], task: 'Стр. 13–14: числа, глагол mít, вопросы. В упр. 45 впиши свои контакты.', key: { book: 'wb', pages: [147] } },
      ],
    },
    {
      title: 'Знакомство с Олей', kind: 'chat', sub: 'разговор голосом',
      steps: [
        { type: 'chat', scenario: {
          title: 'Новая коллега',
          prompt: 'Scénář: jsi nová kolegyně v práci, je tvůj první den. Seznamujete se. Začni vykáním a po pár větách navrhni tykání („Můžeme si tykat?“). Ptej se: jak se jmenuje, odkud je, jak dlouho žije v Česku, kde bydlí, co dělá v práci, jaké jazyky mluví. Mluv velmi jednoduše (úroveň A1–A2).',
          start: 'Dobrý den! Já jsem Olga, jsem tady nová. A vy jste…?',
        }, goal: 'Оля — новая коллега, у неё первый день. <b>Цель:</b> познакомься, расскажи, откуда ты и чем занимаешься, задай ей 2–3 вопроса. В конце нажми «Закончить и разобрать ошибки».' },
      ],
    },
  ],
};
