# vanderveer.be

Roderik van der Veer's personal site, built with Astro 7 and deployed to GitHub Pages.

## Local development

Use Node.js 26 and Bun. Install the versions in the lockfile and start Astro.

```sh
bun install --frozen-lockfile
bun run dev
```

Open [localhost:4321](http://localhost:4321/). If Astro started in the background, use `bun run astro dev stop` to shut it down.

```sh
bun run build
bun run preview
```

The production build writes static HTML, the RSS feed and the sitemap to `dist/`.

## Writing

Add a Markdown or MDX file to `src/content/blog/`. The file name becomes the post URL. For example, `my-post.md` is published at `/blog/my-post/`.

```yaml
---
title: 'My post'
description: 'A short summary for the homepage, archive, RSS and link previews.'
pubDate: 2026-12-31
---
```

- Set `illustration` to a path under `/illustrations/` for the small image in post lists.
- Use `heroImage` and `heroAlt` together for a lead image. Set `shareImage` to override the image used in link previews.
- Use `draft: true` to leave a post out of the build. Use `unlisted: true` for a published companion page linked directly from another post. It stays out of the homepage, blog archive and RSS feed and asks search engines not to index it.

The collection schema is in `src/content.config.ts`. Site metadata, navigation and contact links live in `src/consts.ts`.

## Deployment

Pull requests build the site. Pushes to `main` deploy it through GitHub Actions. The Bloodson project publishes its own product site at `/bloodson/`. The announcement on this site lives at `/blog/bloodson/`.
