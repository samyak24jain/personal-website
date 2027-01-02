import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { SITE, BLOG } from "@consts";

type Context = {
  site: string
}

// Blog posts only, so subscribers (RSS readers and RSS-to-email) get posts, not project updates.
export async function GET(context: Context) {
  const posts = (await getCollection("blog"))
    .filter(post => !post.data.draft)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  return rss({
    title: `${SITE.NAME} · ${BLOG.TITLE}`,
    description: BLOG.DESCRIPTION,
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: `/blog/${post.slug}/`,
    })),
  });
}
