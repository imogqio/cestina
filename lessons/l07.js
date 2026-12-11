// Lesson 7 — Dům a byt. Own exercises built on the lesson's topics, vocabulary and grammar.
export default {
  pages: [57, 64],
  intro: 'Квартира и мебель, поиск жилья и аренда. Грамматика: множественное число (dvě židle, tři stoly), jeden/jedna/jedno и dva/dvě, пары глаголов «искать — найти».',
  sections: [
    {
      title: 'Слова: квартира', kind: 'words',
      steps: [
        { type: 'vocab', title: 'Комнаты', ru: 'Нажимай на динамик и повторяй вслух.', items: [
          ['byt / dům', 'квартира / дом'],
          ['pokoj', 'комната'],
          ['kuchyň / kuchyňský kout', 'кухня / кухонный уголок'],
          ['koupelna / záchod', 'ванная / туалет'],
          ['ložnice', 'спальня'],
          ['obývací pokoj (obývák)', 'гостиная'],
          ['předsíň', 'прихожая'],
          ['balkon / sklep', 'балкон / подвал'],
          ['výtah / patro', 'лифт / этаж'],
          ['byt 2+kk', 'две комнаты + кухонный уголок'],
          ['byt 2+1', 'две комнаты + отдельная кухня'],
        ] },
        { type: 'vocab', title: 'Мебель и техника', items: [
          ['stůl / židle', 'стол / стул'],
          ['postel', 'кровать'],
          ['skříň', 'шкаф'],
          ['gauč / křeslo', 'диван / кресло'],
          ['lednička', 'холодильник'],
          ['pračka / myčka', 'стиральная / посудомоечная машина'],
          ['sporák', 'плита'],
          ['koberec / lampa', 'ковёр / лампа'],
        ] },
        { type: 'vocab', title: 'Аренда', items: [
          ['nájem (nájemné)', 'арендная плата'],
          ['energie', 'коммунальные (свет, газ, вода)'],
          ['kauce', 'залог'],
          ['pronajmout si byt', 'снять квартиру'],
          ['majitel / majitelka', 'хозяин / хозяйка'],
          ['nájemní smlouva', 'договор аренды'],
        ] },
        { type: 'match', ru: 'Соедини слово с переводом', pairs: [
          ['ložnice', 'спальня'], ['skříň', 'шкаф'], ['lednička', 'холодильник'], ['předsíň', 'прихожая'], ['kauce', 'залог'], ['pračka', 'стиральная машина'],
        ] },
      ],
    },
    {
      title: 'Один, два и множественное число', kind: 'rule', sub: 'dvě židle, dva stoly',
      steps: [
        { type: 'note', title: 'jeden / jedna / jedno, dva / dvě', html: `
<table>
<tr><th></th><th>1</th><th>2</th></tr>
<tr><td>муж. род</td><td>jeden stůl</td><td>dva stoly</td></tr>
<tr><td>жен. род</td><td>jedna židle</td><td>dvě židle</td></tr>
<tr><td>сред. род</td><td>jedno okno</td><td>dvě okna</td></tr>
</table>
<p>Как в русском: «два стола», но «две комнаты» — <b>dvě</b> и для среднего рода.</p>
<p><b>Множественное число</b> (вещи; в 1-м и 4-м падеже одинаково):</p>
<table>
<tr><td>муж. / жен. на согласную</td><td>stůl → stol<b>y</b>, skříň → skřín<b>ě</b></td></tr>
<tr><td>жен. -a</td><td>lampa → lamp<b>y</b>, koupelna → koupeln<b>y</b></td></tr>
<tr><td>жен. -e</td><td>židle → židl<b>e</b> (не меняется)</td></tr>
<tr><td>сред. -o</td><td>okno → okn<b>a</b>, křeslo → křesl<b>a</b></td></tr>
</table>
<div class="ex">[[V bytě jsou dva pokoje, dvě okna a jedna koupelna.]] <span class="ru">— В квартире две комнаты, два окна и одна ванная.</span></div>` },
        { type: 'choice', cz: 'Máme ___ koupelny.', ru: 'У нас две ванные.', options: ['dvě', 'dva'], answer: 'dvě' },
        { type: 'choice', cz: 'V pokoji jsou ___ stoly.', ru: 'В комнате два стола.', options: ['dva', 'dvě'], answer: 'dva' },
        { type: 'choice', cz: 'Ten pokoj má ___ okno.', ru: 'В этой комнате одно окно.', options: ['jedno', 'jeden', 'jedna'], answer: 'jedno' },
        { type: 'choice', cz: 'Byt má ___ pokoj a kuchyň.', ru: 'В квартире одна комната и кухня.', options: ['jeden', 'jedna', 'jedno'], answer: 'jeden' },
        { type: 'choice', cz: 'V kuchyni jsou dvě ___.', ru: 'На кухне две лампы.', options: ['lampy', 'lampa', 'lampě'], answer: 'lampy' },
        { type: 'choice', cz: 'Kupujeme nové ___.', ru: 'Мы покупаем новые стулья.', options: ['židle', 'židli', 'židlí'], answer: 'židle' },
        { type: 'choice', cz: 'V obýváku máme dvě ___.', ru: 'В гостиной у нас два кресла.', options: ['křesla', 'křeslo', 'křesly'], answer: 'křesla' },
        { type: 'type', cz: 'jeden stůl → dva ___', ru: 'Множественное число: stůl — стол (два стола)', answers: ['stoly'] },
        { type: 'type', cz: 'jedna skříň → dvě ___', ru: 'Множественное число: skříň — шкаф (два шкафа)', answers: ['skříně'] },
      ],
    },
    {
      title: 'Искать — найти: пары глаголов', kind: 'rule', sub: 'hledat / najít, platit / zaplatit',
      steps: [
        { type: 'note', title: 'Процесс и результат', html: `
<p>Как в русском «искать — найти», «платить — заплатить»:</p>
<table>
<tr><th>процесс</th><th>результат</th><th></th></tr>
<tr><td>hledat</td><td>najít</td><td class="ru">искать — найти</td></tr>
<tr><td>kupovat</td><td>koupit</td><td class="ru">покупать — купить</td></tr>
<tr><td>platit</td><td>zaplatit</td><td class="ru">платить — заплатить</td></tr>
<tr><td>prodávat</td><td>prodat</td><td class="ru">продавать — продать</td></tr>
<tr><td>pronajímat</td><td>pronajmout</td><td class="ru">сдавать — сдать / снять</td></tr>
<tr><td>stěhovat se</td><td>přestěhovat se</td><td class="ru">переезжать — переехать</td></tr>
</table>
<div class="ex">[[Dlouho jsme hledali byt a konečně jsme ho našli.]] <span class="ru">— Мы долго искали квартиру и наконец нашли.</span></div>` },
        { type: 'choice', cz: 'Hledáme byt, ale zatím jsme nic ___.', ru: 'Мы ищем квартиру, но пока ничего не нашли.', options: ['nenašli', 'nehledali'], answer: 'nenašli' },
        { type: 'choice', cz: 'Chceme si ___ byt 2+kk.', ru: 'Мы хотим снять квартиру 2+kk.', options: ['pronajmout', 'pronajímat'], answer: 'pronajmout' },
        { type: 'choice', cz: 'Každý měsíc ___ nájem patnáct tisíc.', ru: 'Каждый месяц платим аренду 15 тысяч.', options: ['platíme', 'zaplatíme'], answer: 'platíme', explain: 'Регулярно (каждый месяц) — несовершенный вид: platíme.' },
        { type: 'choice', cz: 'V sobotu jsme se konečně ___.', ru: 'В субботу мы наконец переехали.', options: ['přestěhovali', 'stěhovali'], answer: 'přestěhovali' },
      ],
    },
    {
      title: 'Ищем квартиру', kind: 'speak', sub: 'слушаем и говорим',
      steps: [
        { type: 'listen', cz: 'Nabízím byt dva plus kk, padesát pět metrů, třetí patro s výtahem.', ru: 'Что за квартира?', options: ['2 комнаты + кухонный уголок, 3 этаж', '2 комнаты + кухня, 5 этаж', '3 комнаты, 2 этаж'], answer: '2 комнаты + кухонный уголок, 3 этаж' },
        { type: 'listen', cz: 'Nájem je dvanáct tisíc měsíčně plus energie a kauce dva nájmy.', ru: 'Сколько стоит аренда?', options: ['12 000 + коммунальные', '12 000 всё включено', '20 000 + коммунальные'], answer: '12 000 + коммунальные' },
        { type: 'speak', mode: 'translate', ru: 'Спроси: «Сколько стоит аренда?»', cz: 'Kolik stojí nájem?' },
        { type: 'speak', mode: 'translate', ru: 'Спроси: «В квартире есть балкон?»', cz: 'Má byt balkon?', alts: ['Je v bytě balkon?', 'Má ten byt balkon?'] },
        { type: 'speak', mode: 'translate', ru: 'Спроси: «Можно посмотреть квартиру?»', cz: 'Můžu se na byt podívat?', alts: ['Mohla bych se na byt podívat?', 'Můžu se podívat na byt?'] },
        { type: 'speak', ru: 'Прочитай вслух:', cz: 'Hledám byt dva plus kk v Pardubicích, nejlépe blízko centra.' },
      ],
    },
    {
      title: 'Учебник и рабочая тетрадь', kind: 'book', sub: 'письменно, с ключом',
      steps: [
        { type: 'book', book: 'tb', pages: [57], task: 'Учебник, стр. 57: виды квартир. Напиши в тетради, какая у тебя квартира: сколько комнат, на каком этаже, что есть в каждой комнате.' },
        { type: 'book', book: 'wb', pages: [75, 76, 77, 78], task: 'Рабочая тетрадь 1, стр. 75–78: дом, квартира, мебель.', key: { book: 'wb', pages: [152, 153] } },
        { type: 'book', book: 'wb', pages: [79, 80, 81, 82], task: 'Стр. 79–82: глаголы и множественное число.', key: { book: 'wb', pages: [152, 153] } },
        { type: 'book', book: 'wb', pages: [83, 84, 85, 86], task: 'Стр. 83–86: объявления, тексты и повторение.', key: { book: 'wb', pages: [152, 153] } },
      ],
    },
    {
      title: 'Звонок по объявлению — с Олей', kind: 'chat', sub: 'разговор голосом',
      steps: [
        { type: 'chat', scenario: {
          title: 'Звонок по объявлению',
          prompt: 'Scénář: jsi majitelka bytu v Pardubicích a pronajímáš byt 2+kk. Ona volá na tvůj inzerát. Odpovídej na otázky (velikost, patro, nábytek, nájem, energie, kauce, od kdy je volný, jestli můžou být zvířata) a ptej se i ty: kolik lidí bude bydlet, kde pracuje, kdy se chce přijít podívat. Domluvte si prohlídku. Vykej. Úroveň A2.',
          start: 'Dobrý den, Olga Svobodová. Voláte kvůli tomu bytu?',
        }, goal: 'Оля — хозяйка квартиры. <b>Цель:</b> узнай размер, этаж, мебель, цену аренды и коммунальных, залог и договорись посмотреть квартиру.' },
      ],
    },
  ],
};
