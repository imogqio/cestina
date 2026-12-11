// Lesson 16 — Móda včera a dnes. Own exercises built on the lesson's topics, vocabulary and grammar.
export default {
  pages: [129, 136],
  intro: 'Одежда и покупки. Грамматика: «люблю — нравится — вкусно» (mám rád / líbí se mi / chutná mi) и выражения с «мне» (je mi to malé, sluší ti to).',
  sections: [
    {
      title: 'Слова: одежда и магазин', kind: 'words',
      steps: [
        { type: 'vocab', title: 'Одежда', ru: 'Нажимай на динамик и повторяй вслух.', items: [
          ['oblečení', 'одежда'],
          ['kalhoty / džíny', 'брюки / джинсы'],
          ['sukně / šaty', 'юбка / платье'],
          ['tričko / košile', 'футболка / рубашка'],
          ['halenka / svetr', 'блузка / свитер'],
          ['bunda / kabát', 'куртка / пальто'],
          ['boty', 'обувь, туфли'],
          ['čepice / šála / rukavice', 'шапка / шарф / перчатки'],
        ] },
        { type: 'vocab', title: 'В магазине одежды', items: [
          ['velikost', 'размер'],
          ['zkusit si', 'примерить'],
          ['kabinka', 'примерочная'],
          ['Sedí mi to.', 'Сидит хорошо.'],
          ['Je mi to malé / velké.', 'Мне это мало / велико.'],
          ['sleva / výprodej', 'скидка / распродажа'],
          ['vrátit / vyměnit', 'вернуть / обменять'],
          ['účtenka', 'чек'],
        ] },
        { type: 'match', ru: 'Соедини с переводом', pairs: [
          ['šaty', 'платье'], ['halenka', 'блузка'], ['kabinka', 'примерочная'], ['sleva', 'скидка'], ['účtenka', 'чек'], ['rukavice', 'перчатки'],
        ] },
      ],
    },
    {
      title: 'Люблю, нравится, вкусно', kind: 'rule', sub: 'mám ráda / líbí se mi / chutná mi',
      steps: [
        { type: 'note', title: 'Три способа сказать «нравится»', html: `
<table>
<tr><td><b>mám rád / ráda</b> + 4-й п.</td><td>люблю (вообще)</td><td>[[Mám ráda modrou barvu.]]</td></tr>
<tr><td><b>líbí se mi</b> + 1-й п.</td><td>мне нравится (на вид)</td><td>[[Ta sukně se mi líbí.]]</td></tr>
<tr><td><b>chutná mi</b> + 1-й п.</td><td>мне вкусно</td><td>[[Chutná mi česká kuchyně.]]</td></tr>
</table>
<p>«Líbí se mi» — прямо как «мне нравится»: mi, ti, mu, jí, nám, vám, jim.</p>
<p class="tip">Про еду не говорят «líbí se mi», а «chutná mi».</p>` },
        { type: 'choice', cz: 'Ta bunda se ___ líbí.', ru: 'Мне нравится эта куртка.', options: ['mi', 'mě', 'já'], answer: 'mi' },
        { type: 'choice', cz: 'Líbí se ___ ty šaty?', ru: 'Тебе нравится это платье?', options: ['ti', 'tě', 'ty'], answer: 'ti' },
        { type: 'choice', cz: 'Mamince ___ nové boty.', ru: 'Маме нравятся новые туфли.', options: ['se líbí', 'líbí', 'má ráda'], answer: 'se líbí' },
        { type: 'choice', cz: 'Mám ___ modrou barvu.', ru: 'Я люблю синий цвет.', options: ['ráda', 'líbí', 'chutná'], answer: 'ráda' },
        { type: 'choice', cz: '___ mi ta polévka.', ru: 'Мне вкусный этот суп.', options: ['Chutná', 'Líbí se', 'Mám ráda'], answer: 'Chutná' },
      ],
    },
    {
      title: 'Je mi to malé, sluší ti to', kind: 'rule', sub: 'выражения с «мне»',
      steps: [
        { type: 'note', title: 'Полезные выражения', html: `
<table>
<tr><td>[[Je mi to malé.]]</td><td class="ru">Мне это мало.</td></tr>
<tr><td>[[Je mi to velké.]]</td><td class="ru">Мне это велико.</td></tr>
<tr><td>[[Sluší ti to.]]</td><td class="ru">Тебе идёт.</td></tr>
<tr><td>[[Hodí se mi to.]]</td><td class="ru">Мне это подходит (удобно).</td></tr>
<tr><td>[[Je mi zima / teplo.]]</td><td class="ru">Мне холодно / тепло.</td></tr>
<tr><td>[[Je mi líto.]]</td><td class="ru">Мне жаль.</td></tr>
</table>` },
        { type: 'choice', cz: 'Ty šaty ti moc ___!', ru: 'Это платье тебе очень идёт!', options: ['sluší', 'líbí', 'chutná'], answer: 'sluší' },
        { type: 'choice', cz: 'Ta sukně je ___ malá.', ru: 'Эта юбка мне мала.', options: ['mi', 'mě', 'já'], answer: 'mi' },
        { type: 'choice', cz: 'Máte to o číslo větší? Tohle je mi ___.', ru: 'У вас есть на размер больше? Это мне мало.', options: ['malé', 'velké'], answer: 'malé' },
        { type: 'choice', cz: 'V úterý se ___ to nehodí, můžeme ve středu?', ru: 'Во вторник мне неудобно, можем в среду?', options: ['mi', 'mě', 'můj'], answer: 'mi' },
      ],
    },
    {
      title: 'В магазине: слушаем и говорим', kind: 'speak',
      steps: [
        { type: 'listen', cz: 'Tyhle kalhoty jsou ve slevě, stojí jenom osm set korun.', ru: 'Что со скидкой и за сколько?', options: ['брюки за 800', 'юбка за 800', 'брюки за 1800'], answer: 'брюки за 800' },
        { type: 'listen', cz: 'Máte tu halenku ve velikosti třicet osm?', ru: 'Что ищет покупательница?', options: ['блузку 38 размера', 'платье 36 размера', 'блузку 48 размера'], answer: 'блузку 38 размера' },
        { type: 'speak', mode: 'translate', ru: 'Спроси: «Можно примерить?»', cz: 'Můžu si to zkusit?', alts: ['Můžu si to vyzkoušet?', 'Mohla bych si to zkusit?'] },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Это мне велико».', cz: 'Je mi to velké.' },
        { type: 'speak', mode: 'translate', ru: 'Скажи подруге: «Тебе очень идёт!»', cz: 'Moc ti to sluší!', alts: ['To ti moc sluší!'] },
        { type: 'speak', ru: 'Прочитай вслух:', cz: 'Hledám teplou zimní bundu, nejlépe černou, ve velikosti M.' },
      ],
    },
    {
      title: 'Учебник и рабочая тетрадь 2', kind: 'book', sub: 'письменно, с ключом',
      steps: [
        { type: 'book', book: 'tb', pages: [129], task: 'Учебник, стр. 129: мода вчера и сегодня. Опиши в тетради, что на тебе надето сегодня, и что ты любишь носить на работу.' },
        { type: 'book', book: 'wb2', pages: [41, 42, 43, 44], task: 'Рабочая тетрадь 2, стр. 41–44: одежда.', key: { book: 'wb2', pages: [152, 153] } },
        { type: 'book', book: 'wb2', pages: [45, 46, 47, 48], task: 'Стр. 45–48: mít rád, líbit se, chutnat.', key: { book: 'wb2', pages: [152, 153] } },
        { type: 'book', book: 'wb2', pages: [49, 50, 51, 52], task: 'Стр. 49–52: выражения с «мне», местоимения и повторение.', key: { book: 'wb2', pages: [152, 153] } },
      ],
    },
    {
      title: 'В магазине одежды — с Олей', kind: 'chat', sub: 'разговор голосом',
      steps: [
        { type: 'chat', scenario: {
          title: 'В магазине одежды',
          prompt: 'Scénář: jsi prodavačka v obchodě s oblečením. Ona hledá oblečení (např. zimní bundu nebo něco do práce). Ptej se na velikost, barvu, cenu, nabídni kabinku; ona si to zkusí a řekne, jestli je jí to malé nebo velké. Nabídni slevu nebo jinou velikost. Na konci platba a možnost vrácení. Vykej. Dbej na líbit se, slušet, je mi to malé/velké. Úroveň A2.',
          start: 'Dobrý den, můžu vám s něčím pomoct? Hledáte něco konkrétního?',
        }, goal: 'Оля — продавщица. <b>Цель:</b> найди нужную вещь, спроси размер и цену, примерь и скажи, подходит ли (je mi to malé / velké, líbí se mi).' },
      ],
    },
  ],
};
