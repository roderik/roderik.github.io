import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

export async function getPosts({ includeUnlisted = false } = {}) {
  const posts = await getCollection('blog', ({ data }) =>
    !data.draft && (includeUnlisted || !data.unlisted)
  );
  return posts.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

export function readingMinutes(post: Post) {
  const words = post.body?.trim().split(/\s+/).length ?? 0;
  return Math.max(1, Math.ceil(words / 220));
}
