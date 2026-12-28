// The passport photos: one head, different numbers. Used by the site and by the README's banner.
const HAIR = [
  'M-30-6C-32-48 32-48 30-6 20-26-20-26-30-6Z',
  'M-31-2C-40-52 40-54 31-2L24-22C6-30-10-18-24-24Z',
  'M-30-10Q0-62 30-10Q0-26-30-10Z',
  'M-34 22C-44-56 44-56 34 22L27-16Q0-34-27-16Z',
  '',
  'M-30-8C-34-30-26-44-14-42-10-52 8-54 14-44 26-46 35-30 30-8 24-24 12-20 2-26-8-18-22-26-30-8Z',
  'M-31-6C-30-44 12-52 32-20L30-6C14-14-8-30-31-6Z',
];

/** The drawing inside a photo, on a 120 by 124 canvas around 0,0. `ink` and `paper` are any CSS colour. */
export function face(number, ink = 'currentColor', paper = 'var(--office-photo-paper)') {
  const wide = 27 + ((number * 7) % 9);
  const jaw = 30 + ((number * 5) % 11);
  const brow = ((number * 3) % 5) - 2;
  const mouth = [0, 3, -3, 1][number % 4];
  const glasses = number % 3 === 1 ? '<circle cx="-11" cy="-2" r="8"/><circle cx="11" cy="-2" r="8"/><path d="M-3-3h6"/>' : '';
  const moustache = number % 5 === 2 ? `<path fill="${ink}" d="M-11 15q11-7 22 0-11 3-22 0Z"/>` : '';
  const tie = number % 4 === 3 ? `<path fill="${ink}" stroke="none" d="M-6 41l6 8 6-8-6 21Z"/>` : '';
  return `<g fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">`
    + `<path fill="${paper}" d="M-52 62C-50 38-24 40-12 32V14H12V32C24 40 50 38 52 62"/>`
    + `<path fill="${paper}" d="M${-wide}-10C${-wide}-46 ${wide}-46 ${wide}-10C${wide} ${jaw - 12} 10 ${jaw} 0 ${jaw}S${-wide} ${jaw - 12} ${-wide}-10Z"/>`
    + `<path fill="${ink}" d="${HAIR[number % HAIR.length]}"/>`
    + `<path d="M-17 ${-10 + brow}h11M6 ${-10 - brow}h11M0-4l-4 13h5M-8 19q8 ${mouth} 16 0"/>${glasses}${moustache}${tie}`
    + `<path fill="${ink}" stroke="none" d="M-13.3-1a2.3 2.3 0 1 0 4.6 0 2.3 2.3 0 1 0-4.6 0ZM8.7-1a2.3 2.3 0 1 0 4.6 0 2.3 2.3 0 1 0-4.6 0Z"/></g>`;
}
