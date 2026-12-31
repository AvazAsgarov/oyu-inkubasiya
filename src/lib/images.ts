import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/**/*.{webp,jpg,png}', { eager: true });

/** The data files name pictures by their path inside src/assets, for example "students/leyla.webp" */
export function image(path: string): ImageMetadata {
  const file = files[`/src/assets/${path}`];
  if (!file) throw new Error(`Picture not found: src/assets/${path}`);
  return file.default;
}
