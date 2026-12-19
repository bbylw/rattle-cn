const stroke = (paths: string): string =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

export const icons = {
  arrowUpRight: stroke(`<path d="M7 17 17 7"/><path d="M9 7h8v8"/>`),
  plus: stroke(`<path d="M12 5v14"/><path d="M5 12h14"/>`),
  copy: stroke(
    `<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>`,
  ),
  check: stroke(`<path d="m4.5 12.5 5 5L19.5 7"/>`),
  checkCircle: stroke(`<circle cx="12" cy="12" r="9"/><path d="m8.2 12.3 2.5 2.5 5-5.3"/>`),
  warning: stroke(
    `<path d="M12 3.5 2.8 19.5h18.4L12 3.5Z"/><path d="M12 9.5V14"/><path d="M12 17.2h.01"/>`,
  ),
  shield: stroke(
    `<path d="M12 3 4.5 6v5.2c0 4.6 3.2 7.9 7.5 9.3 4.3-1.4 7.5-4.7 7.5-9.3V6L12 3Z"/><path d="m8.8 12.2 2.3 2.3 4.3-4.6"/>`,
  ),
  bolt: stroke(`<path d="M13 2.5 4.8 13.6H11L10 21.5l8.2-11.1H12L13 2.5Z"/>`),
  cpu: stroke(
    `<rect x="7" y="7" width="10" height="10" rx="2"/><rect x="10.5" y="10.5" width="3" height="3" rx=".5"/><path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4"/>`,
  ),
  terminal: stroke(
    `<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="m7.5 9 3.5 3-3.5 3"/><path d="M13 15h3.5"/>`,
  ),
  book: stroke(
    `<path d="M4.5 6A2.5 2.5 0 0 1 7 3.5h12.5v14H7A2.5 2.5 0 0 0 4.5 20V6Z"/><path d="M4.5 20A2.5 2.5 0 0 0 7 22.5h12.5v-5"/><path d="M9 8h6M9 11.5h4"/>`,
  ),
  spark: stroke(
    `<path d="M11 3.5 12.6 8.9 18 10.5l-5.4 1.6L11 17.5l-1.6-5.4L4 10.5l5.4-1.6L11 3.5Z"/><path d="m18.5 15 .8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z"/>`,
  ),
  play: stroke(`<circle cx="12" cy="12" r="9"/><path d="m10 8.4 5.4 3.6-5.4 3.6V8.4Z"/>`),
  folder: stroke(
    `<path d="M3.5 7.5a2 2 0 0 1 2-2h4.2l2 2.3h6.8a2 2 0 0 1 2 2v7.7a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V7.5Z"/>`,
  ),
  file: stroke(`<path d="M6 3.5h8l4 4v13H6v-17Z"/><path d="M14 3.5v4h4M9 12h6M9 16h6"/>`),
  github: `<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>`,
} as const;

export type IconName = keyof typeof icons;

/** The Rattle mark: a monoline "R" on a rust-orange tile. */
export const logoMark = `<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#C15F3C"/><path d="M10.5 24.5V8.5h6a4.5 4.5 0 0 1 0 9h-6M15.2 17.5l6.8 7" fill="none" stroke="#FAF7F0" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
