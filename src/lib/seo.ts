import site from '@/data/site.json';
import { image as file } from '@/lib/images';
import { PAGES, postUrl, type Lang } from '@/lib/i18n';
import { summary, type Post } from '@/lib/posts';

export const ORIGIN = import.meta.env.SITE as string;
export const abs = (path: string) => new URL(path, ORIGIN).href;

export interface Crumb {
  name: string;
  path: string;
}
type Schema = Record<string, unknown>;
const logo = abs(file('site/logo.webp').src);
const context = { '@context': 'https://schema.org' };

/** The centre itself, on the home page */
export const organization = (lang: Lang): Schema => ({
  ...context,
  '@type': 'Organization',
  '@id': `${ORIGIN}/#organization`,
  name: site.brand.name[lang],
  alternateName: site.brand.name[lang === 'az' ? 'en' : 'az'],
  description: site.seo.meta.description[lang],
  url: abs(PAGES.home[lang]),
  logo,
  image: abs('/og.jpg'),
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.contacts.address[0][lang],
    addressLocality: lang === 'az' ? 'Bakı' : 'Baku',
    postalCode: 'AZ1072',
    addressCountry: 'AZ',
  },
  parentOrganization: {
    '@type': 'CollegeOrUniversity',
    name: lang === 'az' ? 'Odlar Yurdu Universiteti' : 'Odlar Yurdu University',
    url: 'https://oyu.edu.az',
  },
  sameAs: ['https://www.instagram.com/oyu.incubation/', 'https://oyu.luhive.com'],
});

export const breadcrumbs = (crumbs: Crumb[]): Schema => ({
  ...context,
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map(({ name, path }, i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
});

export const article = (post: Post, lang: Lang, image?: string): Schema => ({
  ...context,
  '@type': 'NewsArticle',
  headline: post.title[lang],
  description: summary(post, lang),
  datePublished: post.date.iso,
  inLanguage: lang,
  mainEntityOfPage: abs(postUrl(lang, post.code)),
  isBasedOn: post.url,
  image: image && abs(image),
  author: { '@type': 'Organization', name: post.author[lang] },
  publisher: { '@type': 'Organization', '@id': `${ORIGIN}/#organization`, name: site.brand.name[lang], logo },
});
