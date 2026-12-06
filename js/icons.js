const s = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

export const icons = {
  back: s('<path d="M15 5l-7 7 7 7"/>'),
  speaker: s('<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19 6a8.5 8.5 0 0 1 0 12"/>'),
  slow: s('<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 9.5a3.5 3.5 0 0 1 0 5"/>'),
  mic: s('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/>'),
  stop: s('<rect x="7" y="7" width="10" height="10" rx="1.5"/>'),
  send: s('<path d="M4 12l16-8-6 16-2.5-6.5z"/>'),
  book: s('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/><path d="M8 7h7"/>'),
  pen: s('<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>'),
  chat: s('<path d="M4 5h16v11H9l-5 4z"/>'),
  words: s('<path d="M4 6h10"/><path d="M4 12h16"/><path d="M4 18h12"/>'),
  rule: s('<path d="M6 3h12v18H6z"/><path d="M9 8h6"/><path d="M9 12h6"/><path d="M9 16h3"/>'),
  play: s('<path d="M7 5l12 7-12 7z"/>'),
  check: s('<path d="M5 12l5 5 9-10"/>'),
  x: s('<path d="M6 6l12 12M18 6L6 18"/>'),
  zoom: s('<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/><path d="M11 8v6M8 11h6"/>'),
  translate: s('<path d="M4 6h9"/><path d="M8.5 4v2"/><path d="M11 6c-1 4-4 7-7 8"/><path d="M6 9c1 2 3 4 6 5"/><path d="M13 20l4-9 4 9"/><path d="M14.5 17h5"/>'),
};
