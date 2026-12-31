export const LANGS = ['az', 'en'] as const;
export type Lang = (typeof LANGS)[number];
/** A text in both languages. Typecheck fails when one of them is missing. */
export type Text = Record<Lang, string>;

/** Address of every page in both languages. Azerbaijani lives at the root. */
export const PAGES = {
  home: { az: '/', en: '/en' },
  startups: { az: '/startaplar', en: '/en/startups' },
  students: { az: '/telebeler', en: '/en/students' },
  results: { az: '/nailiyyetler', en: '/en/results' },
  blog: { az: '/bloq', en: '/en/blog' },
} satisfies Record<string, Text>;
export type Page = keyof typeof PAGES;

export const postUrl = (lang: Lang, code: string) => `${PAGES.blog[lang]}/${code}`;

/** 12 000 in Azerbaijani, 12,000 in English */
export const number = (lang: Lang, n: number) => (lang === 'az' ? String(n).replace(/\B(?=(\d{3})+$)/g, ' ') : n.toLocaleString('en'));
