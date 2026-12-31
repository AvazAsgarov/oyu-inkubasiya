import type { ImageMetadata } from 'astro';
import { glue } from '@/components/glue';
import raw from '@/data/results.json';
import students from '@/data/students.json';
import { PAGES, type Lang, type Text } from '@/lib/i18n';

export interface Result {
  id: string;
  date: Text & { iso: string };
  contest: Text;
  place: number | null;
  result: Text;
  note: Text | null;
  people: string[];
  /** Name of the team, when the post gives one */
  team?: string;
  /** Set when the person was not a contestant, for example a mentor */
  role?: Text;
  countsAsWin: boolean;
  text: Text;
  details: { label: Text; value: Text }[];
  post: string | null;
  link: string | null;
  image?: { src: string; alt: Text };
}
const json = glue(raw);
export const results = json.items as Result[];
export const { ledger, journey, ui } = json;

export const profileUrl = (lang: Lang, name: string) => {
  const student = students.items.find((s) => s.name === name);
  return student && `${PAGES.students[lang]}#${student.id}`;
};
export const who = (r: Result, lang: Lang) => r.people.join(', ') + (r.role ? ` (${r.role[lang]})` : '');

/** Offers only sizes the file really has, ending with its full width */
export const widths = (img: ImageMetadata, sizes = [480, 720, 960, 1200]) => [...sizes.filter((w) => w < img.width), img.width];
