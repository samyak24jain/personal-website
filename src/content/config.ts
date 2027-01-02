import { defineCollection, z } from "astro:content";

const blog = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().optional(),
    // Cover: shown at the top of the post and in link previews. Post lists show the
    // post's icon.svg instead, a 24x24 line icon next to its index.md.
    // Path under /public, 1200x630.
    image: z.string().optional(),
  }),
});

const work = defineCollection({
  type: "content",
  schema: z.object({
    company: z.string(),
    role: z.string(),
    dateStart: z.coerce.date(),
    dateEnd: z.union([z.coerce.date(), z.string()]),
    featured: z.boolean().optional(),
    // One line shown on the work page for roles that are not featured.
    summary: z.string().optional(),
  }),
});

const projects = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    // Position in the projects list, lowest first.
    order: z.number(),
    draft: z.boolean().optional(),
    demoURL: z.string().optional(),
    videoURL: z.string().optional(),
    // A project with a repo links straight to it. One without gets a page, written below the frontmatter.
    repoURL: z.string().optional(),
    paperURL: z.string().optional(),
    // Path under /public, 16:9 works best. For a moving picture use an animated .webp or .gif:
    // <video> fails to load after a page change with Astro's ClientRouter.
    image: z.string().optional(),
  }),
});

export const collections = { blog, work, projects };
