import raw from '@/data/posts.json';
import { fold } from '@/components/blog/fold';
import { image } from '@/lib/images';
import type { Lang, Text } from '@/lib/i18n';

export const CATEGORIES = ['h', 't', 'u', 'x'] as const;
export type Category = (typeof CATEGORIES)[number];

export interface Post {
  code: string;
  /** The original on Instagram */
  url: string;
  date: Text & { iso: string };
  category: Category;
  video: boolean;
  carousel: boolean;
  /** The account that published the post */
  author: Text;
  title: Text;
  body: Record<Lang, string | null>;
  image: { src: string; width: number; height: number } | null;
}

/** Newest first, as in the data file */
export const posts = raw as Post[];

export const picture = (post: Post) => (post.image ? image(post.image.src) : null);

/** Months from the newest, each with its posts */
export function months(lang: Lang) {
  const list: { id: string; year: string; name: string; posts: Post[] }[] = [];
  for (const post of posts) {
    const id = post.date.iso.slice(0, 7);
    if (list.at(-1)?.id !== id) list.push({ id, year: id.slice(0, 4), name: post.date[lang].split(' ')[1], posts: [] });
    list.at(-1)!.posts.push(post);
  }
  return list;
}

const EMOJI = /[\p{Extended_Pictographic}\p{Regional_Indicator}\u{1f3fb}-\u{1f3ff}\u200d\ufe0f\u20e3]/gu;
const HASHTAG = /#[\p{L}\p{N}_]+/gu;
/** Without the decoration of Instagram: emoji and double spaces */
const clean = (line: string) => line.replace(EMOJI, '').replace(/\s+/g, ' ').trim();

export type Block = { kind: 'text' | 'tags'; lines: string[] } | { kind: 'list'; items: string[] };

/** The text of a post as paragraphs, lists and a last line of hashtags */
export function blocks(post: Post, lang: Lang): Block[] {
  const out: Block[] = [];
  for (const part of (post.body[lang] ?? '').split(/\n\s*\n/)) {
    const lines = part
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => clean(line));
    if (!lines.length) continue;
    if (lines[0].startsWith('#')) {
      out.push({ kind: 'tags', lines: [clean(lines.join(' '))] });
      continue;
    }
    // A line is an item when it starts with a dot, a star or a dash. An emoji counts when its neighbour has one too.
    const emoji = lines.map((line) => /^\p{Extended_Pictographic}/u.test(line));
    // "Prizes:" and "PRIZES" introduce a list, they are not in it.
    const heading = lines.map((line) => /:$/.test(clean(line)) || (/\p{Lu}{4}/u.test(line) && line === line.toLocaleUpperCase('az')));
    const item = lines.map((line, i) => /^[•*▪‣–-]\s/.test(line) || (emoji[i] && !heading[i] && Boolean(emoji[i - 1] || emoji[i + 1])));
    lines.forEach((line, i) => {
      const last = out.at(-1);
      const joined = i > 0 && item[i] === item[i - 1];
      const text = clean(line.replace(/^[•*▪‣–-]\s+/, ''));
      if (item[i]) {
        if (joined && last?.kind === 'list') last.items.push(text);
        else out.push({ kind: 'list', items: [text] });
      } else if (joined && last?.kind === 'text') last.lines.push(text);
      else out.push({ kind: 'text', lines: [text] });
    });
  }
  return out;
}

/** One sentence or two for search engines and shared links */
export function summary(post: Post, lang: Lang, max = 155) {
  const text = clean((post.body[lang] ?? '').replace(HASHTAG, ''));
  if (!text) return `${post.title[lang]}. ${post.author[lang]}, ${post.date[lang]}.`;
  return text.length <= max ? text : `${text.slice(0, max).replace(/[\s,;:–-]+\S*$/, '')}…`;
}

const split = (text: string) => fold(text).match(/[\p{L}\p{N}]{2,}/gu) ?? [];
/** The words of a post that its title does not show, once each, ready for the search */
export function words(post: Post, lang: Lang) {
  const title = new Set(split(post.title[lang]));
  return [...new Set(split(`${post.author[lang]} ${post.body[lang] ?? ''}`))].filter((word) => !title.has(word)).join(' ');
}
