// Lesson 12 — Tradiční svátky. Own exercises built on the lesson's topics, vocabulary and grammar.
export default {
  pages: [97, 104],
  intro: 'Праздники, поздравления, домашние дела, месяцы и даты. Грамматика: «делать — сделать» (uklízet / uklidit) и будущее время таких глаголов.',
  sections: [
    {
      title: 'Слова: праздники и месяцы', kind: 'words',
      steps: [
        { type: 'vocab', title: 'Праздники', ru: 'Нажимай на динамик и повторяй вслух.', items: [
          ['Vánoce / Štědrý den', 'Рождество / Сочельник (24 декабря)'],
          ['Silvestr / Nový rok', 'канун Нового года / Новый год'],
          ['Velikonoce', 'Пасха'],
          ['narozeniny / svátek', 'день рождения / именины'],
          ['dárek', 'подарок'],
          ['stromeček / cukroví', 'ёлка / рождественское печенье'],
          ['slavit', 'праздновать'],
          ['Veselé Vánoce!', 'С Рождеством!'],
          ['Šťastný nový rok!', 'С Новым годом!'],
          ['Všechno nejlepší!', 'Всего наилучшего! (поздравление)'],
        ] },
        { type: 'vocab', title: 'Месяцы — запомни, они не похожи!', items: [
          ['leden / únor / březen', 'январь / февраль / март'],
          ['duben / květen / červen', 'апрель / май / июнь'],
          ['červenec / srpen / září', 'июль / август / сентябрь'],
          ['říjen / listopad / prosinec', 'октябрь / ноябрь / декабрь'],
        ] },
        { type: 'match', ru: 'Месяцы: первая половина года', pairs: [['leden', 'январь'], ['únor', 'февраль'], ['březen', 'март'], ['duben', 'апрель'], ['květen', 'май'], ['červen', 'июнь']] },
        { type: 'match', ru: 'Месяцы: вторая половина года', pairs: [['červenec', 'июль'], ['srpen', 'август'], ['září', 'сентябрь'], ['říjen', 'октябрь'], ['listopad', 'ноябрь'], ['prosinec', 'декабрь']] },
        { type: 'vocab', title: 'Домашние дела', items: [
          ['uklízet', 'убирать'],
          ['vysávat', 'пылесосить'],
          ['mýt nádobí', 'мыть посуду'],
          ['prát prádlo', 'стирать бельё'],
          ['žehlit', 'гладить'],
          ['utírat prach', 'вытирать пыль'],
          ['vynést odpadky', 'вынести мусор'],
        ] },
      ],
    },
    {
      title: 'Делать — сделать', kind: 'rule', sub: 'uklízet / uklidit',
      steps: [
        { type: 'note', title: 'Процесс и результат', html: `
<p>Как русские «убирать — убрать», «печь — испечь»:</p>
<table>
<tr><th>процесс (несов.)</th><th>результат (сов.)</th><th></th></tr>
<tr><td>uklízet</td><td>uklidit</td><td class="ru">убирать — убрать</td></tr>
<tr><td>vařit</td><td>uvařit</td><td class="ru">варить — сварить</td></tr>
<tr><td>péct</td><td>upéct</td><td class="ru">печь — испечь</td></tr>
<tr><td>psát</td><td>napsat</td><td class="ru">писать — написать</td></tr>
<tr><td>mýt</td><td>umýt</td><td class="ru">мыть — вымыть</td></tr>
<tr><td>kupovat</td><td>koupit</td><td class="ru">покупать — купить</td></tr>
</table>
<p><b>Будущее</b> тоже как в русском:</p>
<p>• результат: настоящая форма = будущее — [[Zítra uklidím.]] (Завтра уберу.)</p>
<p>• процесс: budu + инфинитив — [[Budu uklízet celý den.]] (Буду убирать весь день.)</p>
<p class="tip">«budu uklidit» ✗ — с budu только несовершенный вид.</p>` },
        { type: 'choice', cz: 'Večer ___ cukroví.', ru: 'Вечером испеку печенье.', options: ['upeču', 'peču jsem', 'budu upéct'], answer: 'upeču' },
        { type: 'choice', cz: 'Už jsem ___ celý byt, můžeme slavit!', ru: 'Я уже убрала всю квартиру, можем праздновать!', options: ['uklidila', 'uklízela'], answer: 'uklidila' },
        { type: 'choice', cz: 'Každou sobotu ___.', ru: 'Каждую субботу убираю.', options: ['uklízím', 'uklidím'], answer: 'uklízím' },
        { type: 'choice', cz: 'Zítra ti ___ e-mail.', ru: 'Завтра напишу тебе e-mail.', options: ['napíšu', 'píšu', 'budu napsat'], answer: 'napíšu' },
        { type: 'choice', cz: 'Celý týden budu ___ dárky.', ru: 'Всю неделю буду покупать подарки.', options: ['kupovat', 'koupit'], answer: 'kupovat', explain: 'С budu — только несовершенный вид.' },
        { type: 'type', cz: 'uvařit → já (будущее) ___', ru: 'uvařit — сварить, приготовить (я приготовлю)', answers: ['uvařím'] },
      ],
    },
    {
      title: 'Какое сегодня число?', kind: 'rule', sub: 'dvacátého čtvrtého prosince',
      steps: [
        { type: 'note', title: 'Даты', html: `
<p>Как в русском «двадцать четвёртого декабря»: число и месяц в 2-м падеже.</p>
<div class="ex">[[Kolikátého je dnes? — Dnes je jedenáctého prosince.]] <span class="ru">— Какое сегодня число? — Одиннадцатое декабря.</span></div>
<div class="ex">[[Štědrý den je dvacátého čtvrtého prosince.]] <span class="ru">— Сочельник 24 декабря.</span></div>
<p>Пишут с точкой: 24. 12. или 24. prosince.</p>
<p>Порядковые: první, druhý, třetí, čtvrtý, pátý… desátý, dvacátý, třicátý.</p>` },
        { type: 'listen', cz: 'Štědrý den je dvacátého čtvrtého prosince.', ru: 'Какая дата?', options: ['24 декабря', '25 декабря', '24 ноября'], answer: '24 декабря' },
        { type: 'listen', cz: 'Narozeniny mám třetího května.', ru: 'Когда день рождения?', options: ['3 мая', '3 марта', '13 мая'], answer: '3 мая' },
        { type: 'choice', ru: 'Что значит «listopad»?', options: ['ноябрь', 'октябрь', 'сентябрь'], answer: 'ноябрь', explain: 'Ловушка: listopad — ноябрь, а říjen — октябрь.' },
        { type: 'choice', ru: 'Что значит «červenec»?', options: ['июль', 'июнь', 'август'], answer: 'июль', explain: 'červen — июнь, červenec — июль.' },
      ],
    },
    {
      title: 'Поздравляем и говорим', kind: 'speak',
      steps: [
        { type: 'speak', mode: 'translate', ru: 'Поздравь: «С Рождеством!»', cz: 'Veselé Vánoce!' },
        { type: 'speak', mode: 'translate', ru: 'Поздравь: «С днём рождения!» (всего наилучшего ко дню рождения)', cz: 'Všechno nejlepší k narozeninám!' },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Я испеку торт».', cz: 'Upeču dort.' },
        { type: 'speak', ru: 'Прочитай вслух:', cz: 'Na Štědrý den jíme kapra a bramborový salát a večer rozbalujeme dárky.' },
      ],
    },
    {
      title: 'Учебник и рабочая тетрадь', kind: 'book', sub: 'письменно, с ключом',
      steps: [
        { type: 'book', book: 'tb', pages: [97], task: 'Учебник, стр. 97: чешские праздники. Напиши в тетради, как ты празднуешь Новый год или Рождество: что готовишь, с кем, что дарите.' },
        { type: 'book', book: 'wb', pages: [135, 136, 137, 138], task: 'Рабочая тетрадь 1, стр. 135–138: праздники и даты.', key: { book: 'wb', pages: [156, 157] } },
        { type: 'book', book: 'wb', pages: [139, 140, 141, 142], task: 'Стр. 139–142: делать — сделать, домашние дела.', key: { book: 'wb', pages: [156, 157] } },
        { type: 'book', book: 'wb', pages: [143, 144, 145, 146], task: 'Стр. 143–146: тексты и повторение уровня A1. Молодец, это конец первой тетради!', key: { book: 'wb', pages: [156, 157] } },
      ],
    },
    {
      title: 'Праздники — с Олей', kind: 'chat', sub: 'разговор голосом',
      steps: [
        { type: 'chat', scenario: {
          title: 'Праздники',
          prompt: 'Scénář: jste kamarádky, je prosinec a tykáte si. Ptej se, jak slaví Vánoce a Nový rok, co vaří, jaké jsou tradice u ní doma a jak se liší od českých (kapr, bramborový salát, cukroví, Ježíšek, dárky pod stromečkem). Vyprávěj o českých tradicích. Zeptej se, co musí před svátky ještě udělat (uklidit, napéct, koupit dárky). Dbej na vid sloves (uklízet × uklidit) a na data. Úroveň A2.',
          start: 'Ahoj! Už máš doma stromeček? Jak vy slavíte Vánoce?',
        }, goal: 'Оля — подруга. <b>Цель:</b> расскажи, как вы празднуете Новый год и Рождество, и что тебе ещё нужно сделать до праздников (uklidit, upéct, koupit).' },
      ],
    },
  ],
};
