// Lesson 15 — Technika a komunikace. Own exercises built on the lesson's topics, vocabulary and grammar.
export default {
  pages: [121, 128],
  intro: 'Телефон, компьютер, интернет и подарки. Грамматика: 3-й падеж — кому? (zavolám mamince, píšu šéfovi), глаголы с ним и предлоги k, kvůli, díky.',
  sections: [
    {
      title: 'Слова: техника', kind: 'words',
      steps: [
        { type: 'vocab', title: 'Компьютер и телефон', ru: 'Нажимай на динамик и повторяй вслух.', items: [
          ['počítač / notebook', 'компьютер / ноутбук'],
          ['mobil / nabíječka', 'мобильный / зарядка'],
          ['aplikace', 'приложение'],
          ['heslo', 'пароль'],
          ['přihlásit se', 'войти (в аккаунт)'],
          ['stáhnout / nahrát', 'скачать / загрузить'],
          ['poslat zprávu', 'отправить сообщение'],
          ['připojení / wifi', 'подключение / вайфай'],
          ['tiskárna / vytisknout', 'принтер / распечатать'],
          ['Nefunguje to.', 'Это не работает.'],
        ] },
        { type: 'vocab', title: 'По телефону', items: [
          ['zavolat / volat', 'позвонить / звонить'],
          ['zvednout telefon', 'взять трубку'],
          ['nedovolat se', 'не дозвониться'],
          ['Haló? / Prosím?', 'Алло?'],
          ['Volám kvůli…', 'Звоню по поводу…'],
          ['Můžete to zopakovat?', 'Можете повторить?'],
          ['Zavolám vám zpátky.', 'Я вам перезвоню.'],
        ] },
        { type: 'match', ru: 'Соедини с переводом', pairs: [
          ['heslo', 'пароль'], ['nabíječka', 'зарядка'], ['stáhnout', 'скачать'], ['tiskárna', 'принтер'], ['přihlásit se', 'войти'], ['nedovolat se', 'не дозвониться'],
        ] },
      ],
    },
    {
      title: 'Кому? 3-й падеж', kind: 'rule', sub: 'mamince, šéfovi, synovi',
      steps: [
        { type: 'note', title: 'Дательный падеж', html: `
<p>Как в русском «звоню маме, пишу начальнику»:</p>
<table>
<tr><th>род</th><th>окончание</th><th>пример</th></tr>
<tr><td>муж. (люди)</td><td>-ovi</td><td>šéf<b>ovi</b>, syn<b>ovi</b>, pan<b>u</b> Novák<b>ovi</b></td></tr>
<tr><td>жен. -a</td><td>-e / -ě</td><td>mamin<b>ce</b>, sestř<b>e</b>, Ev<b>ě</b></td></tr>
<tr><td>жен. -e</td><td>-i</td><td>kolegyn<b>i</b></td></tr>
<tr><td>сред.</td><td>-u / -i</td><td>dítět<b>i</b></td></tr>
</table>
<p>Глаголы «кому?»: <b>volat / zavolat</b> (звонить), <b>psát / napsat</b> (писать), <b>dát</b> (дать), <b>poslat</b> (послать), <b>pomáhat / pomoct</b> (помогать), <b>koupit</b> (купить), <b>říct</b> (сказать).</p>
<p class="tip">dcera → dceři, sestra → sestře (r → ř), maminka → mamince (k → c)</p>
<div class="ex">[[Zavolám mamince a napíšu šéfovi.]] <span class="ru">— Позвоню маме и напишу начальнику.</span></div>` },
        { type: 'choice', cz: 'Zavolám ___.', ru: 'Позвоню маме.', options: ['mamince', 'maminku', 'maminky'], answer: 'mamince' },
        { type: 'choice', cz: 'Píšu e-mail ___.', ru: 'Пишу e-mail начальнику.', options: ['šéfovi', 'šéfa', 'šéf'], answer: 'šéfovi' },
        { type: 'choice', cz: 'Koupila jsem ___ nový mobil.', ru: 'Я купила сыну новый телефон.', options: ['synovi', 'syna', 'syn'], answer: 'synovi' },
        { type: 'choice', cz: 'Pomáhám ___ s úkoly.', ru: 'Помогаю дочери с уроками.', options: ['dceři', 'dceru', 'dcery'], answer: 'dceři' },
        { type: 'choice', cz: 'Pošlu ___ zprávu.', ru: 'Пошлю коллеге сообщение.', options: ['kolegyni', 'kolegyně', 'kolegyní'], answer: 'kolegyni' },
        { type: 'type', cz: 'Dám to (bratr) → Dám to ___.', ru: 'Поставь в 3-й падеж: bratr — брат (дам брату)', answers: ['bratrovi'] },
        { type: 'order', ru: 'Я пошлю тебе фотографию по e-mailu.', answer: 'Pošlu ti fotku e-mailem.', alts: ['Pošlu ti fotografii e-mailem.'] },
      ],
    },
    {
      title: 'k, kvůli, díky, proti', kind: 'rule', sub: 'предлоги с 3-м падежом',
      steps: [
        { type: 'note', title: 'Предлоги с 3-м падежом', html: `
<table>
<tr><td><b>k / ke</b></td><td>к</td><td>[[Jdu k doktorovi.]]</td></tr>
<tr><td><b>kvůli</b></td><td>из-за (плохое)</td><td>[[Nepřišla jsem kvůli nemoci.]]</td></tr>
<tr><td><b>díky</b></td><td>благодаря</td><td>[[Díky tobě to funguje!]]</td></tr>
<tr><td><b>proti</b></td><td>против, напротив</td><td>[[Nemám nic proti tomu.]]</td></tr>
</table>` },
        { type: 'choice', cz: 'Nemohla jsem přijít ___ nemoci.', ru: 'Я не смогла прийти из-за болезни.', options: ['kvůli', 'díky', 'k'], answer: 'kvůli' },
        { type: 'choice', cz: '___ tobě to zase funguje!', ru: 'Благодаря тебе это снова работает!', options: ['Díky', 'Kvůli', 'Proti'], answer: 'Díky' },
        { type: 'choice', cz: 'Zítra jdu ___ kamarádce.', ru: 'Завтра иду к подруге.', options: ['ke', 'do', 'na'], answer: 'ke' },
      ],
    },
    {
      title: 'Слушаем и говорим', kind: 'speak',
      steps: [
        { type: 'listen', cz: 'Nefunguje mi internet, můžete mi prosím pomoct?', ru: 'В чём проблема?', options: ['не работает интернет', 'разрядился телефон', 'сломался принтер'], answer: 'не работает интернет' },
        { type: 'listen', cz: 'Zapomněla jsem heslo a nemůžu se přihlásit.', ru: 'Что случилось?', options: ['забыла пароль', 'потеряла телефон', 'нет вайфая'], answer: 'забыла пароль' },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «Я позвоню тебе вечером».', cz: 'Zavolám ti večer.' },
        { type: 'speak', mode: 'translate', ru: 'Спроси: «Можете мне помочь?»', cz: 'Můžete mi pomoct?', alts: ['Můžete mi pomoci?'] },
        { type: 'speak', mode: 'translate', ru: 'Скажи: «У меня не работает интернет».', cz: 'Nefunguje mi internet.' },
        { type: 'speak', ru: 'Прочитай вслух:', cz: 'Poslala jsem kolegyni e-mail, ale ještě mi neodpověděla.' },
      ],
    },
    {
      title: 'Учебник и рабочая тетрадь 2', kind: 'book', sub: 'письменно, с ключом',
      steps: [
        { type: 'book', book: 'tb', pages: [121], task: 'Учебник, стр. 121: прочитай вопросы и ответь на них в тетради полными предложениями: как ты пользуешься телефоном и интернетом.' },
        { type: 'book', book: 'wb2', pages: [29, 30, 31, 32], task: 'Рабочая тетрадь 2, стр. 29–32: телефонные разговоры и техника.', key: { book: 'wb2', pages: [152] } },
        { type: 'book', book: 'wb2', pages: [33, 34, 35, 36], task: 'Стр. 33–36: 3-й падеж и глаголы с ним.', key: { book: 'wb2', pages: [152] } },
        { type: 'book', book: 'wb2', pages: [37, 38, 39, 40], task: 'Стр. 37–40: подарки, приглашения, повторение.', key: { book: 'wb2', pages: [152] } },
      ],
    },
    {
      title: 'Звонок в поддержку — с Олей', kind: 'chat', sub: 'разговор голосом',
      steps: [
        { type: 'chat', scenario: {
          title: 'Звонок в поддержку',
          prompt: 'Scénář: jsi operátorka zákaznické linky internetového poskytovatele. Ona volá, protože jí doma nefunguje internet. Zeptej se na jméno a adresu, co přesně nefunguje, od kdy, jestli svítí světýlka na routeru; poraď jí router restartovat. Nakonec domluv návštěvu technika. Vykej, mluv zřetelně. Dbej na 3. pád (pošlu vám, zavolám vám, technikovi). Úroveň A2.',
          start: 'Dobrý den, zákaznická linka, u telefonu Olga. Jak vám můžu pomoct?',
        }, goal: 'Оля — оператор поддержки. <b>Цель:</b> объясни, что не работает и с какого времени, выполни её советы и договорись о визите техника.' },
      ],
    },
  ],
};
