// Lesson 22 — Mluvíme o práci. Own exercises built on the lesson's topics, vocabulary and grammar.
export default {
  pages: [177, 184],
  intro: 'Урок про работу: слова, объявления, резюме, собеседование и общение с коллегами. Самый полезный урок для поиска работы получше.',
  sections: [
    {
      title: 'Слова о работе', kind: 'words', sub: 'договор, ставка, зарплата, испытательный срок',
      steps: [
        { type: 'vocab', title: 'Работа и договор', ru: 'Нажимай на динамик и повторяй вслух.', items: [
          ['zaměstnavatel', 'работодатель'],
          ['zaměstnanec / zaměstnankyně', 'сотрудник / сотрудница'],
          ['zaměstnání', 'работа, место работы'],
          ['pracovní smlouva', 'трудовой договор'],
          ['pracovat na plný úvazek', 'работать на полную ставку'],
          ['pracovat na částečný (zkrácený) úvazek', 'работать на неполную ставку'],
          ['pracovat přesčas', 'работать сверхурочно'],
          ['pracovní doba', 'рабочее время, график'],
          ['zkušební doba', 'испытательный срок'],
          ['výpovědní lhůta', 'срок предупреждения при увольнении'],
          ['hrubý plat / čistý plat', 'зарплата до вычетов / на руки'],
          ['dát výpověď / dostat výpověď', 'уволить / быть уволенной'],
          ['nastoupit do práce', 'выйти на (новую) работу'],
          ['odejít z práce', 'уйти с работы'],
        ] },
        { type: 'vocab', title: 'В фирме', items: [
          ['vedoucí', 'руководитель, начальник'],
          ['kolega / kolegyně', 'коллега (м / ж)'],
          ['personalista / personalistka', 'менеджер по персоналу (HR)'],
          ['uchazeč / uchazečka', 'кандидат / кандидатка'],
          ['pracovní pohovor', 'собеседование'],
          ['životopis', 'резюме'],
          ['inzerát', 'объявление'],
          ['zkušenosti', 'опыт'],
          ['vzdělání', 'образование'],
          ['porada', 'совещание'],
          ['školení', 'обучение, тренинг'],
          ['služební cesta', 'командировка'],
          ['brigáda', 'подработка'],
          ['nemocenská', 'больничный'],
          ['mateřská / rodičovská dovolená', 'декретный отпуск'],
          ['firemní benefity', 'бонусы от фирмы'],
        ] },
      ],
    },
    {
      title: 'Слова: проверим себя', kind: 'practice',
      steps: [
        { type: 'match', ru: 'Соедини чешское слово с переводом', pairs: [
          ['zkušební doba', 'испытательный срок'], ['přesčas', 'сверхурочно'], ['porada', 'совещание'],
          ['životopis', 'резюме'], ['služební cesta', 'командировка'], ['vedoucí', 'начальник'],
        ] },
        { type: 'choice', cz: 'Když pracuju víc než osm hodin denně, pracuju ___.', options: ['přesčas', 'na brigádě', 'na zkoušku'], answer: 'přesčas' },
        { type: 'choice', cz: 'Peníze, které dostanu na účet po zaplacení daní a pojištění, jsou ___ plat.', options: ['čistý', 'hrubý', 'firemní'], answer: 'čistý', explain: 'čistý plat — «чистая» зарплата, на руки. hrubý — до вычета налогов и страховки.' },
        { type: 'choice', cz: 'První tři měsíce v nové práci jsou obvykle ___ doba.', options: ['zkušební', 'pracovní', 'výpovědní'], answer: 'zkušební' },
        { type: 'choice', cz: 'Jsem nemocná a nemůžu pracovat, jsem na ___.', options: ['nemocenské', 'poradě', 'služební cestě'], answer: 'nemocenské' },
        { type: 'choice', cz: 'Pracuju jen čtyři hodiny denně, mám ___ úvazek.', options: ['částečný', 'plný', 'čistý'], answer: 'částečný' },
        { type: 'choice', cz: 'Každé pondělí v devět máme ___, kde mluvíme o plánech na týden.', options: ['poradu', 'výpověď', 'brigádu'], answer: 'poradu', explain: 'máme (что?) poradu — 4-й падеж: porada → poradu.' },
        { type: 'choice', cz: 'Do firmy musím poslat ___ a motivační dopis.', options: ['životopis', 'inzerát', 'plat'], answer: 'životopis' },
        { type: 'choice', cz: 'Šéf mi řekl, že už pro mě nemá práci. Dostala jsem ___.', options: ['výpověď', 'smlouvu', 'školení'], answer: 'výpověď' },
        { type: 'listen', cz: 'Zkušební doba je tři měsíce a výpovědní lhůta dva měsíce.', ru: 'Сколько длится испытательный срок?', options: ['три месяца', 'два месяца', 'полгода'], answer: 'три месяца' },
        { type: 'listen', cz: 'Pracovní doba je od sedmi do půl čtvrté, v pátek jen do dvou.', ru: 'До скольки работают в пятницу?', options: ['до 14:00', 'до 15:30', 'до 12:00'], answer: 'до 14:00', explain: 'půl čtvrté = 15:30 (половина четвёртого, как по-русски).' },
      ],
    },
    {
      title: 'Объявления о работе', kind: 'practice', sub: 'сокращения и чтение объявления',
      steps: [
        { type: 'match', ru: 'Что значат сокращения в объявлениях?', pairs: [
          ['AJ', 'английский язык'], ['NJ', 'немецкий язык'], ['ŘP sk. B', 'водительские права категории B'],
          ['SŠ', 'среднее образование'], ['VŠ', 'высшее образование'], ['ČR', 'Чешская Республика'],
        ] },
        { type: 'vocab', title: 'Слова из объявлений', items: [
          ['požadujeme', 'мы требуем (что нужно от кандидата)'],
          ['nabízíme', 'мы предлагаем'],
          ['nástup ihned', 'выход на работу сразу'],
          ['směnný provoz', 'сменный график'],
          ['stravenky', 'талоны на питание'],
          ['příspěvek na dopravu', 'доплата на проезд'],
          ['příjemné vystupování', 'приятное общение с людьми'],
          ['práce s PC', 'работа с компьютером'],
        ] },
        { type: 'note', title: 'Прочитай объявление', html: `
<div class="card">
<b>Hledáme recepční do hotelu v Pardubicích</b><br><br>
<b>Požadujeme:</b> SŠ vzdělání, AJ na komunikativní úrovni, práci s PC, příjemné vystupování.<br>
<b>Nabízíme:</b> plný úvazek, směnný provoz, nástup ihned, pět týdnů dovolené, stravenky, příspěvek na dopravu.<br><br>
Životopis posílejte na e-mail: recepce@example.cz
</div>
<p class="ru">Объявление придумано для упражнения. Прочитай его вслух, потом ответь на вопросы.</p>
[[Hledáme recepční do hotelu v Pardubicích.]]` },
        { type: 'choice', ru: 'Jaké vzdělání potřebujete?', options: ['středoškolské', 'vysokoškolské', 'žádné'], answer: 'středoškolské', explain: 'SŠ = střední škola.' },
        { type: 'choice', ru: 'Jaký cizí jazyk musíte umět?', options: ['angličtinu', 'němčinu', 'ruštinu'], answer: 'angličtinu' },
        { type: 'choice', ru: 'Kdy můžete nastoupit?', options: ['hned', 'za měsíc', 'v září'], answer: 'hned', explain: 'nástup ihned = выход сразу. ihned = hned = сразу.' },
        { type: 'choice', ru: 'Co firma nenabízí?', options: ['služební auto', 'stravenky', 'příspěvek na dopravu'], answer: 'služební auto' },
        { type: 'book', book: 'tb', pages: [179], task: 'Учебник, стр. 179, упр. 2: прочитай три настоящих объявления (A, B, C) и в тетради напиши, к какому объявлению относится каждый пункт 1–8. Потом выпиши 5 новых слов с переводом.' },
      ],
    },
    {
      title: 'Резюме и слово svůj', kind: 'rule', sub: 'свой / его / её — как в русском',
      steps: [
        { type: 'note', title: 'svůj = «свой»', html: `
<p>Хорошая новость: логика та же, что в русском. Если вещь принадлежит тому, кто делает действие, говорим <b>svůj</b> («свой»).</p>
<div class="ex">[[Posílám svůj životopis.]] <span class="ru">— Отправляю своё резюме.</span></div>
<div class="ex">[[Petr posílá svůj životopis.]] <span class="ru">— Петр отправляет своё резюме (резюме Петра).</span></div>
<div class="ex">[[Petr posílá jeho životopis.]] <span class="ru">— Петр отправляет <b>его</b> резюме (другого человека)!</span></div>
<table>
<tr><th></th><th>что? (1-й/4-й п.)</th><th>пример</th></tr>
<tr><td>муж. р.</td><td>svůj</td><td>svůj životopis</td></tr>
<tr><td>жен. р.</td><td>svou / svoji (4-й п.)</td><td>mám ráda svou práci</td></tr>
<tr><td>ср. р.</td><td>své / svoje</td><td>své auto</td></tr>
<tr><td>мн. ч.</td><td>své / svoje</td><td>své kolegy</td></tr>
</table>
<p class="tip">Как и в русском, svůj не бывает подлежащим: «Её коллега из Брно» = Její kolegyně je z Brna.</p>
<p class="ru">В разговоре чехи часто говорят «můj» вместо «svůj» с я/ты: [[Posílám můj životopis.]] — так тоже поймут, но в письме и на собеседовании лучше svůj.</p>` },
        { type: 'choice', cz: 'Pavel hledá ___ klíče.', ru: 'Павел ищет свои ключи.', options: ['své', 'jeho', 'můj'], answer: 'své' },
        { type: 'choice', cz: 'Petra mluví se ___ šéfem.', ru: 'Петра разговаривает со своим начальником.', options: ['svým', 'jejím', 'mým'], answer: 'svým', explain: 's kým? — 7-й падеж: se svým šéfem.' },
        { type: 'choice', cz: 'Eva má novou kolegyni. ___ kolegyně je z Brna.', options: ['Její', 'Svoje', 'Moje'], answer: 'Její', explain: 'Здесь «коллега» — подлежащее, поэтому svůj нельзя. Как в русском: «Её коллега из Брно».' },
        { type: 'choice', cz: 'Mám ráda ___ práci.', options: ['svou', 'jeho', 'svůj'], answer: 'svou', explain: 'práce — женский род, 4-й падеж: svou (или svoji) práci.' },
        { type: 'choice', cz: 'Pošlete nám prosím ___ životopis.', ru: 'Пришлите нам, пожалуйста, своё резюме.', options: ['svůj', 'jeho', 'své'], answer: 'svůj' },
        { type: 'order', ru: 'Я отправила своё резюме в три фирмы.', answer: 'Poslala jsem svůj životopis do tří firem.', alts: ['Svůj životopis jsem poslala do tří firem.'] },
        { type: 'book', book: 'tb', pages: [180], task: 'Учебник, стр. 180: посмотри резюме Давида (упр. 3–4). Потом <b>напиши в тетради своё резюме</b> по этому образцу: личные данные, образование, опыт работы (praxe), языки, работа с компьютером, водительские права, увлечения. Это пригодится и для настоящего поиска работы!' },
      ],
    },
    {
      title: 'Собеседование: «бы» по-чешски', kind: 'rule', sub: 'chtěla bych, mohla byste…',
      steps: [
        { type: 'note', title: 'Условное наклонение = русское «бы»', html: `
<p>Берём глагол в прошедшем времени (на -l / -la) и добавляем <b>bych, bys, by…</b> Главное отличие от русского: <b>«бы» меняется по лицам</b>.</p>
<table>
<tr><th>кто</th><th>форма</th><th>пример</th></tr>
<tr><td>já</td><td><b>bych</b></td><td>chtěla bych</td></tr>
<tr><td>ty</td><td><b>bys</b></td><td>chtěla bys</td></tr>
<tr><td>on / ona</td><td><b>by</b></td><td>chtěl by / chtěla by</td></tr>
<tr><td>my</td><td><b>bychom</b></td><td>chtěli bychom</td></tr>
<tr><td>vy</td><td><b>byste</b></td><td>chtěla byste</td></tr>
<tr><td>oni</td><td><b>by</b></td><td>chtěli by</td></tr>
</table>
<p class="tip">Частая ошибка: «já by chtěla» ✗ → «chtěla bych» ✓</p>
<p>bych обычно стоит на втором месте в предложении:</p>
<div class="ex">[[Chtěla bych se zeptat na plat.]] <span class="ru">— Я бы хотела спросить о зарплате.</span></div>
<div class="ex">[[Mohla bych nastoupit od března.]] <span class="ru">— Я могла бы выйти с марта.</span></div>
<div class="ex">[[Mohla byste mi říct, jaká je pracovní doba?]] <span class="ru">— Не могли бы вы сказать, какой график?</span></div>` },
        { type: 'choice', cz: 'Já ___ chtěla pracovat na plný úvazek.', options: ['bych', 'by', 'bys'], answer: 'bych' },
        { type: 'choice', cz: 'My ___ rádi začali v pondělí.', options: ['bychom', 'byste', 'by'], answer: 'bychom' },
        { type: 'choice', cz: 'Mohla ___ mi říct, kolik je plat?', ru: 'Вежливо спрашиваешь у менеджера (на «вы»).', options: ['byste', 'bych', 'bychom'], answer: 'byste' },
        { type: 'choice', cz: 'Kdybych měla víc času, učila ___ se česky každý den.', options: ['bych', 'by', 'bys'], answer: 'bych' },
        { type: 'vocab', title: 'Фразы для собеседования', items: [
          ['Mám zájem o místo…', 'Меня интересует должность…'],
          ['Mám zkušenosti s…', 'У меня есть опыт в… (s + 7-й падеж)'],
          ['Umím pracovat s počítačem.', 'Умею работать на компьютере.'],
          ['Jsem spolehlivá a pracovitá.', 'Я надёжная и трудолюбивая.'],
          ['Pracuju dobře v týmu.', 'Хорошо работаю в команде.'],
          ['Upřímně řečeno…', 'Честно говоря…'],
          ['Musím přiznat, že…', 'Должна признать, что…'],
          ['Abych řekla pravdu…', 'Сказать по правде…'],
          ['Jaká by byla pracovní doba?', 'Какой был бы график работы?'],
          ['Promiňte, ale to je osobní otázka.', 'Извините, но это личный вопрос.'],
        ] },
        { type: 'order', ru: 'Я бы хотела спросить о зарплате.', answer: 'Chtěla bych se zeptat na plat.' },
        { type: 'order', ru: 'Я могла бы выйти на работу с первого марта.', answer: 'Mohla bych nastoupit od prvního března.' },
        { type: 'order', ru: 'У меня есть опыт работы в офисе.', answer: 'Mám zkušenosti s prací v kanceláři.' },
        { type: 'order', ru: 'Честно говоря, мне нужна зарплата побольше.', answer: 'Upřímně řečeno, potřebuju vyšší plat.' },
        { type: 'choice', ru: 'Менеджер спрашивает: «Plánujete mít děti?» Как вежливо ответить?', options: ['Promiňte, ale to je osobní otázka.', 'To vás nezajímá!', 'Nerozumím česky.'], answer: 'Promiňte, ale to je osobní otázka.', explain: 'В Чехии работодатель по закону не должен спрашивать о семье, беременности и планах на детей. Отвечать на такой вопрос не обязательно.' },
        { type: 'speak', mode: 'translate', ru: 'Скажи по-чешски: «Хорошо работаю в команде».', cz: 'Pracuju dobře v týmu.', alts: ['Pracuji dobře v týmu.', 'V týmu pracuju dobře.'] },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Я надёжная и трудолюбивая».', cz: 'Jsem spolehlivá a pracovitá.' },
        { type: 'speak', ru: 'Прочитай вслух, как на собеседовании:', cz: 'Dobrý den, mám zájem o místo recepční. Mám zkušenosti s prací se zákazníky.' },
        { type: 'type', ru: 'Напиши по-чешски: «Я бы хотела работать на неполную ставку».', answers: ['Chtěla bych pracovat na částečný úvazek.', 'Chtěla bych pracovat na zkrácený úvazek.', 'Ráda bych pracovala na částečný úvazek.', 'Ráda bych pracovala na zkrácený úvazek.'] },
        { type: 'book', book: 'tb', pages: [181], task: 'Учебник, стр. 181, упр. 5: это собеседование Давида. Впиши в тетрадь пропущенные выражения из рамки (na plný úvazek, pozitivní vlastnosti…) — пиши номер и выражение. Потом прочитай весь диалог вслух.' },
        { type: 'book', book: 'tb', pages: [182], task: 'Учебник, стр. 182, упр. 7: допиши в тетради три предложения о себе — «Musím přiznat, že…», «Upřímně řečeno, …», «Abych řekla pravdu, …». Упр. 8: выпиши ошибки, которые на собеседовании делать нельзя.' },
      ],
    },
    {
      title: 'Быстрее, лучше, как можно скорее', kind: 'rule', sub: 'сравнение наречий',
      steps: [
        { type: 'note', title: 'rychle → rychleji → nejrychleji', html: `
<p>Сравнительная степень: <b>-eji / -ěji</b>. Превосходная: <b>nej-</b> + сравнительная.</p>
<table>
<tr><th>как?</th><th>сравнение</th><th>самое</th></tr>
<tr><td>pomalu</td><td>pomaleji</td><td>nejpomaleji</td></tr>
<tr><td>rychle</td><td>rychleji</td><td>nejrychleji</td></tr>
<tr><td>často</td><td>častěji</td><td>nejčastěji</td></tr>
</table>
<p>Неправильные — их надо выучить:</p>
<table>
<tr><td>dobře</td><td><b>líp</b> (lépe)</td><td>nejlíp</td><td class="ru">лучше</td></tr>
<tr><td>špatně</td><td><b>hůř</b> (hůře)</td><td>nejhůř</td><td class="ru">хуже</td></tr>
<tr><td>hodně</td><td><b>víc</b> (více)</td><td>nejvíc</td><td class="ru">больше</td></tr>
<tr><td>málo</td><td><b>míň</b> (méně)</td><td>nejmíň</td><td class="ru">меньше</td></tr>
<tr><td>brzy</td><td><b>dřív</b> (dříve)</td><td>nejdřív</td><td class="ru">раньше</td></tr>
<tr><td>dlouho</td><td><b>déle</b> (dýl)</td><td>nejdéle</td><td class="ru">дольше</td></tr>
<tr><td>daleko / blízko</td><td><b>dál / blíž</b></td><td>nejdál / nejblíž</td><td class="ru">дальше / ближе</td></tr>
</table>
<p class="tip">co nejdřív = как можно скорее · co nejlíp = как можно лучше</p>
<div class="ex">[[Pošlu vám to co nejdřív.]] <span class="ru">— Пришлю вам это как можно скорее.</span></div>
<p class="ru">Формы без -e (líp, víc, dřív) — разговорные. В письме и e-mailе начальнику лучше lépe, více, dříve.</p>` },
        { type: 'match', ru: 'Соедини: как? → сравнение', pairs: [['dobře', 'líp'], ['špatně', 'hůř'], ['hodně', 'víc'], ['málo', 'míň'], ['brzy', 'dřív'], ['dlouho', 'déle']] },
        { type: 'choice', cz: 'Nová kolegyně pracuje ___ než já. Je moc šikovná.', options: ['rychleji', 'rychle', 'nejrychleji'], answer: 'rychleji' },
        { type: 'choice', cz: 'Do práce vždycky přijdu ___ ze všech, už v sedm.', options: ['nejdřív', 'dřív', 'brzy'], answer: 'nejdřív', explain: 'ze všech (из всех) → превосходная степень: nejdřív.' },
        { type: 'choice', cz: 'Pošlete mi to prosím co ___.', options: ['nejdřív', 'dřív', 'brzy'], answer: 'nejdřív' },
        { type: 'choice', cz: 'Česky už mluvím ___ než loni.', options: ['líp', 'dobře', 'nejlíp'], answer: 'líp' },
        { type: 'choice', cz: 'Tento týden pracuju ___ než minulý týden, mám hodně přesčasů.', options: ['víc', 'hodně', 'nejvíc'], answer: 'víc' },
        { type: 'type', cz: 'často → ___ → nejčastěji', ru: 'Впиши сравнительную степень: často — часто → чаще', answers: ['častěji'] },
        { type: 'type', cz: 'dobře → líp → ___', ru: 'Впиши превосходную степень: dobře — хорошо → лучше → лучше всего', answers: ['nejlíp', 'nejlépe'] },
        { type: 'speak', mode: 'translate', ru: 'Скажи начальнице: «Сделаю это как можно скорее».', cz: 'Udělám to co nejdřív.', alts: ['Udělám to co nejdříve.'] },
        { type: 'book', book: 'tb', pages: [182, 183], task: 'Учебник, стр. 182, упр. 10: образуй сравнительную и превосходную степень и запиши предложения в тетрадь. Стр. 183, упр. 1: прочитай три диалога и выбери правильные слова (выписывай номер и ответ).' },
      ],
    },
    {
      title: 'Ответь на анкету о себе', kind: 'book', sub: 'письменно в тетради',
      steps: [
        { type: 'book', book: 'tb', pages: [177], task: 'Учебник, стр. 177, упр. 2: ответь в тетради на 7 вопросов анкеты <b>полными предложениями о себе</b> (не только буквой). Например: «Naposledy jsem hledala práci před dvěma lety.» Потом прочитай ответы вслух.' },
        { type: 'book', book: 'tb', pages: [184], task: 'Учебник, стр. 184 — словарь урока с картинками. Выбери 10 слов, которых ты ещё не знала, и выпиши их в тетрадь с переводом.' },
      ],
    },
    {
      title: 'Рабочая тетрадь 2', kind: 'book', sub: 'письменно, с ключом · можно в несколько заходов',
      steps: [
        { type: 'book', book: 'wb2', pages: [113, 114], task: 'Рабочая тетрадь 2, стр. 113–114, упр. 1–9: профессии и слова о работе. Пиши в своей тетради номер упражнения и ответы. В упр. 3 и 7 — предложения о себе.', key: { book: 'wb2', pages: [158] } },
        { type: 'book', book: 'wb2', pages: [115], task: 'Стр. 115, упр. 10–12: текст «10 причин, почему декрет — самая тяжёлая работа». Сначала впиши слова (упр. 10), потом ответь ano/ne (упр. 11).', key: { book: 'wb2', pages: [158] } },
        { type: 'book', book: 'wb2', pages: [116, 117, 118], task: 'Стр. 116–118, упр. 13–25: объявления, резюме и слово svůj. Упр. 23 (своё резюме) пропусти, если уже написала его по учебнику.', key: { book: 'wb2', pages: [158] } },
        { type: 'book', book: 'wb2', pages: [119, 120], task: 'Стр. 119–120, упр. 26–34: собеседование. Упр. 31 и 32 — про тебя, ответь честно и полными предложениями.', key: { book: 'wb2', pages: [158] } },
        { type: 'book', book: 'wb2', pages: [121, 122], task: 'Стр. 121–122, упр. 35–46: сравнение наречий (rychleji, líp…) и общение на работе.', key: { book: 'wb2', pages: [158] } },
        { type: 'book', book: 'wb2', pages: [123, 124], task: 'Стр. 123–124, упр. 47–54: какая ты на работе, правописание (mě / mně, ný / ní) и повторение.', key: { book: 'wb2', pages: [158] } },
      ],
    },
    {
      title: 'Собеседование с Олей', kind: 'chat', sub: 'разговор голосом',
      steps: [
        { type: 'chat', scenario: 'pohovor', goal: 'Оля — менеджер по персоналу, ты пришла на собеседование. <b>Цель:</b> ответь хотя бы на 5–6 вопросов. Постарайся использовать: <i>chtěla bych…, mám zkušenosti s…, upřímně řečeno…, svůj životopis</i>. В конце нажми «Закончить и разобрать ошибки» и перепиши разбор в тетрадь.' },
      ],
    },
  ],
};
