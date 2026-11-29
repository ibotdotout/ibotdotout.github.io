import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogPost = CollectionEntry<'blog'>;

/** Return all published blog posts sorted newest-first. */
export async function getSortedPosts(): Promise<BlogPost[]> {
  const posts = await getCollection('blog', ({ data }) =>
    import.meta.env.PROD ? !data.draft : true
  );
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Estimate reading time in minutes (~200 words/min). */
export function getReadingTime(body: string | undefined): number {
  const words = (body ?? '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

/** Format a Date as "Month DD, YYYY" matching the legacy Jekyll format. */
export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: '2-digit',
    timeZone: 'UTC',
  });
}

/** Extract a plain-text or markdown excerpt before `<!-- more -->`, falling back to frontmatter excerpt. */
export function getExcerpt(post: BlogPost): string {
  if (post.data.excerpt) return post.data.excerpt;
  const raw = post.body ?? '';
  const markerIndex = raw.indexOf('<!-- more -->');
  const slice = markerIndex !== -1 ? raw.slice(0, markerIndex) : raw.slice(0, 280);
  return slice
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~-]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
