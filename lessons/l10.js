// Lesson 10 — Místo, kde bydlíme. Own exercises built on the lesson's topics, vocabulary and grammar.
export default {
  pages: [81, 88],
  intro: 'Мой район, магазины и где что находится. Грамматика: 2-й падеж (do lékárny, z práce, u sestry, blízko nádraží) и «откуда — куда — где».',
  sections: [
    {
      title: 'Слова: магазины и район', kind: 'words',
      steps: [
        { type: 'vocab', title: 'Магазины', ru: 'Нажимай на динамик и повторяй вслух.', items: [
          ['potraviny', 'продуктовый магазин'],
          ['pekárna', 'пекарня'],
          ['řeznictví', 'мясная лавка'],
          ['drogerie', 'бытовая химия и косметика'],
          ['trafika', 'газетный киоск'],
          ['papírnictví', 'канцтовары'],
          ['květinářství', 'цветочный магазин'],
          ['obchodní centrum', 'торговый центр'],
          ['trh / tržnice', 'рынок'],
        ] },
        { type: 'vocab', title: 'Где я живу', items: [
          ['sídliště', 'микрорайон (панельные дома)'],
          ['centrum', 'центр'],
          ['okraj města', 'окраина города'],
          ['vesnice', 'деревня'],
          ['klidný / rušný', 'тихий / оживлённый'],
          ['hlučný / čistý', 'шумный / чистый'],
          ['kousek od…', 'недалеко от…'],
        ] },
        { type: 'match', ru: 'Соедини с переводом', pairs: [
          ['drogerie', 'бытовая химия'], ['pekárna', 'пекарня'], ['sídliště', 'микрорайон'], ['trafika', 'киоск'], ['řeznictví', 'мясная лавка'], ['vesnice', 'деревня'],
        ] },
      ],
    },
    {
      title: '2-й падеж: do, z, u, od, blízko', kind: 'rule', sub: 'do lékárny, z práce',
      steps: [
        { type: 'note', title: 'Родительный падеж (кого? чего?)', html: `
<p>Нужен после <b>do</b> (в, до), <b>z / ze</b> (из), <b>od</b> (от), <b>u</b> (у), <b>vedle</b> (рядом с), <b>blízko</b> (близко от), <b>bez</b> (без), <b>kromě</b> (кроме). Как в русском: «из дома, у сестры».</p>
<table>
<tr><th>род</th><th>окончание</th><th>пример</th></tr>
<tr><td>муж.</td><td>-u (вещи), -a (люди)</td><td>do obchod<b>u</b>, od doktor<b>a</b></td></tr>
<tr><td>жен. -a</td><td>-y</td><td>do lékárn<b>y</b>, u sestr<b>y</b></td></tr>
<tr><td>жен. -e</td><td>-e</td><td>z prác<b>e</b>, do nemocnic<b>e</b></td></tr>
<tr><td>сред.</td><td>-a, -í</td><td>do kin<b>a</b>, blízko nádraž<b>í</b></td></tr>
</table>
<div class="ex">[[Bydlím blízko nádraží, vedle pekárny.]] <span class="ru">— Я живу близко от вокзала, рядом с пекарней.</span></div>` },
        { type: 'choice', cz: 'Jdu do ___.', ru: 'Иду в аптеку.', options: ['lékárny', 'lékárnu', 'lékárně'], answer: 'lékárny' },
        { type: 'choice', cz: 'Vracím se z ___.', ru: 'Возвращаюсь с работы.', options: ['práce', 'práci', 'prací'], answer: 'práce' },
        { type: 'choice', cz: 'Byla jsem u ___.', ru: 'Я была у сестры.', options: ['sestry', 'sestru', 'sestře'], answer: 'sestry' },
        { type: 'choice', cz: 'Pošta je vedle ___.', ru: 'Почта рядом с магазином.', options: ['obchodu', 'obchod', 'obchodě'], answer: 'obchodu' },
        { type: 'choice', cz: 'Kávu piju bez ___.', ru: 'Кофе пью без сахара.', options: ['cukru', 'cukr', 'cukrem'], answer: 'cukru' },
        { type: 'choice', cz: 'Bydlím kousek od ___.', ru: 'Живу недалеко от центра.', options: ['centra', 'centrum', 'centru'], answer: 'centra' },
        { type: 'type', cz: 'do (škola) → do ___', ru: '2-й падеж: škola — школа (в школу)', answers: ['školy'] },
        { type: 'type', cz: 'u (doktor) → u ___', ru: '2-й падеж: doktor — врач (у врача)', answers: ['doktora'] },
      ],
    },
    {
      title: 'Откуда? Куда? Где?', kind: 'rule', sub: 'z pošty — na poštu — na poště',
      steps: [
        { type: 'note', title: 'Три вопроса', html: `
<table>
<tr><th>откуда? (odkud)</th><th>куда? (kam)</th><th>где? (kde)</th></tr>
<tr><td>z práce</td><td>do práce</td><td>v práci</td></tr>
<tr><td>z pošty</td><td>na poštu</td><td>na poště</td></tr>
<tr><td>od doktora</td><td>k doktorovi</td><td>u doktora</td></tr>
</table>
<p>К людям: <b>od</b> — <b>k</b> — <b>u</b>. К местам: <b>z</b> — <b>do / na</b> — <b>v / na</b>.</p>
<div class="ex">[[Jdu od doktora do lékárny.]] <span class="ru">— Иду от врача в аптеку.</span></div>` },
        { type: 'choice', cz: 'Jdu ___ pošty domů.', ru: 'Иду с почты домой.', options: ['z', 'od', 'do'], answer: 'z' },
        { type: 'choice', cz: 'Přišla jsem ___ doktora.', ru: 'Я пришла от врача.', options: ['od', 'z', 'u'], answer: 'od' },
        { type: 'choice', cz: 'Jsem ___ kamarádky.', ru: 'Я у подруги.', options: ['u', 'k', 'od'], answer: 'u' },
        { type: 'choice', cz: 'Vlak jede ___ Pardubic do Prahy.', ru: 'Поезд едет из Пардубице в Прагу.', options: ['z', 'od', 'do'], answer: 'z' },
        { type: 'choice', cz: 'Jdu ___ kamarádce na kávu.', ru: 'Иду к подруге на кофе.', options: ['ke', 'do', 'u'], answer: 'ke' },
      ],
    },
    {
      title: 'Мой район: слушаем и говорим', kind: 'speak',
      steps: [
        { type: 'listen', cz: 'Pekárna je hned vedle pošty, naproti lékárně.', ru: 'Где пекарня?', options: ['рядом с почтой', 'рядом с аптекой', 'за почтой'], answer: 'рядом с почтой' },
        { type: 'listen', cz: 'Bydlím na sídlišti, kousek od zastávky.', ru: 'Где она живёт?', options: ['в микрорайоне, недалеко от остановки', 'в центре', 'в деревне'], answer: 'в микрорайоне, недалеко от остановки' },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Я живу недалеко от центра».', cz: 'Bydlím kousek od centra.', alts: ['Bydlím blízko centra.'] },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Я иду из магазина».', cz: 'Jdu z obchodu.' },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Мне нравится, что здесь тихо».', cz: 'Líbí se mi, že je tady klid.', alts: ['Líbí se mi, že je tady ticho.', 'Líbí se mi, že je tu klid.'] },
        { type: 'speak', ru: 'Прочитай вслух:', cz: 'U nás na sídlišti je pekárna, drogerie a velký supermarket.' },
      ],
    },
    {
      title: 'Учебник и рабочая тетрадь', kind: 'book', sub: 'письменно, с ключом',
      steps: [
        { type: 'book', book: 'tb', pages: [81], task: 'Учебник, стр. 81: прочитай текст вслух. Потом опиши в тетради свой район: что рядом с домом, какие магазины, где остановка (vedle, blízko, kousek od…).' },
        { type: 'book', book: 'wb', pages: [111, 112, 113, 114], task: 'Рабочая тетрадь 1, стр. 111–114: район и магазины.', key: { book: 'wb', pages: [155] } },
        { type: 'book', book: 'wb', pages: [115, 116, 117, 118], task: 'Стр. 115–118: 2-й падеж.', key: { book: 'wb', pages: [155] } },
        { type: 'book', book: 'wb', pages: [119, 120, 121, 122], task: 'Стр. 119–122: откуда — куда, тексты и повторение.', key: { book: 'wb', pages: [155] } },
      ],
    },
    {
      title: 'Мой район — с Олей', kind: 'chat', sub: 'разговор голосом',
      steps: [
        { type: 'chat', scenario: {
          title: 'Мой район',
          prompt: 'Scénář: jsi nová kolegyně, přistěhovala ses do Pardubic teprve nedávno. Tykáte si. Ptej se, kde bydlí, co je u ní blízko (obchody, pekárna, drogerie, zastávka, park), jak se tam má, jak jezdí do práce. Ptej se i na rady, kam chodit nakupovat. Zvlášť dbej na 2. pád (blízko nádraží, vedle pošty, do lékárny, z práce) a na odkud – kam – kde. Úroveň A2.',
          start: 'Ahoj! Já jsem tady v Pardubicích nová. Ty bydlíš kde? Je to daleko od práce?',
        }, goal: 'Оля — новая коллега, недавно переехала. <b>Цель:</b> опиши свой район и посоветуй Оле, где что купить. Используй: <i>blízko…, vedle…, kousek od…, do lékárny, z práce</i>.' },
      ],
    },
  ],
};
