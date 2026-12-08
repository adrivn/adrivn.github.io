import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** Posts newest first. Drafts appear only on the development server. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

// Front matter dates parse as UTC midnight; format them in UTC so the day holds.
const longDate = new Intl.DateTimeFormat('es-ES', { dateStyle: 'long', timeZone: 'UTC' });

export function formatDate(date: Date): string {
  return longDate.format(date);
}

/** The YYYY-MM-DD form a <time datetime> attribute takes. */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
