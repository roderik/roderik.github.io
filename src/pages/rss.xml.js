import rss from '@astrojs/rss';
import { getPosts } from '../blog';
import { SITE_TITLE, SITE_DESCRIPTION } from '../consts';

export async function GET(context) {
  const posts = await getPosts();

  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site,
    items: posts.map(({ id, data }) => ({
      title: data.title,
      pubDate: data.pubDate,
      description: data.description,
      link: `/blog/${id}/`,
    })),
  });
}
