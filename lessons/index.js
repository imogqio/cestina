// All 24 lessons of "Česky krok za krokem 1". `ready` lessons have content files.
export const LESSONS = [
  { n: 1, cz: 'Seznamujeme se', ru: 'Знакомимся', level: 'A1', ready: true },
  { n: 2, cz: 'Kde je to?', ru: 'Где это?', level: 'A1', ready: true },
  { n: 3, cz: 'Jídlo a pití', ru: 'Еда и напитки', level: 'A1', ready: true },
  { n: 4, cz: 'Moje rodina', ru: 'Моя семья', level: 'A1', ready: true },
  { n: 5, cz: 'Kdy je to?', ru: 'Когда это?', level: 'A1', ready: true },
  { n: 6, cz: 'Co jsi dneska dělal/a?', ru: 'Что ты сегодня делал(а)?', level: 'A1', ready: true },
  { n: 7, cz: 'Dům a byt', ru: 'Дом и квартира', level: 'A1', ready: true },
  { n: 8, cz: 'Plánujeme víkend', ru: 'Планируем выходные', level: 'A1', ready: true },
  { n: 9, cz: 'Lidské tělo', ru: 'Тело человека', level: 'A1', ready: true },
  { n: 10, cz: 'Místo, kde bydlíme', ru: 'Место, где мы живём', level: 'A1', ready: true },
  { n: 11, cz: 'Na dovolené', ru: 'В отпуске', level: 'A1', ready: true },
  { n: 12, cz: 'Tradiční svátky', ru: 'Традиционные праздники', level: 'A1', ready: true },
  { n: 13, cz: 'Výmluvy a přání', ru: 'Отговорки и желания', level: 'A2', ready: true },
  { n: 14, cz: 'Mluvíme o počasí', ru: 'Говорим о погоде', level: 'A2', ready: true },
  { n: 15, cz: 'Technika a komunikace', ru: 'Техника и связь', level: 'A2', ready: true },
  { n: 16, cz: 'Móda včera a dnes', ru: 'Мода вчера и сегодня', level: 'A2', ready: true },
  { n: 17, cz: 'Stěhujeme se', ru: 'Переезжаем', level: 'A2', ready: true },
  { n: 18, cz: 'Etapy života', ru: 'Этапы жизни', level: 'A2', ready: true },
  { n: 19, cz: 'Rodiče a děti', ru: 'Родители и дети', level: 'A2', ready: true },
  { n: 20, cz: 'Vaříme a vážíme', ru: 'Готовим и взвешиваем', level: 'A2', ready: true },
  { n: 21, cz: 'Máme rádi zvířata', ru: 'Любим животных', level: 'A2', ready: true },
  { n: 22, cz: 'Mluvíme o práci', ru: 'Говорим о работе', level: 'A2', ready: true },
  { n: 23, cz: 'Kultura a my', ru: 'Культура и мы', level: 'A2', ready: true },
  { n: 24, cz: 'Česko krok za krokem', ru: 'Чехия шаг за шагом', level: 'A2', ready: true },
];

export async function loadLesson(n) {
  const id = String(n).padStart(2, '0');
  const mod = await import(`./l${id}.js`);
  return { id: 'l' + id, ...LESSONS[n - 1], ...mod.default };
}
