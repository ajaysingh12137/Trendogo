# Trendgo Journal

A modern markdown-powered blog built with Next.js App Router, TypeScript, and Tailwind CSS.

For the complete editor guide, see [BLOG_UPLOAD_GUIDE.md](./BLOG_UPLOAD_GUIDE.md).

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Editor-only publishing workflow

1. Go to `templates/blog/`.
2. Copy one of these starter files:

- `templates/blog/blog-post-template.md`
- `templates/blog/pinterest-beauty-template.md`
- `templates/blog/pinterest-fashion-template.md`
- `templates/blog/pinterest-lifestyle-template.md`

3. Paste the copied file into `content/blog/` with a new name like `summer-glow-routine.md`.
4. Use this frontmatter at the top:

```md
---
title: "Your post title"
date: "2026-03-29"
description: "Short summary for cards and SEO."
category: "Lifestyle"
coverImage: "/blog/your-cover-image.svg"
readTime: "4 min read"
---
```

5. Write your blog content below the frontmatter.
6. Add your cover image inside `public/blog/`.
7. Optional: add inline images in the markdown like this:

```md
![Beautiful workspace](/blog/your-image.svg)
```

8. Save the file. The homepage and `/blog/[slug]` page are generated automatically.

The URL is based on the filename. Example:

- `content/blog/my-first-post.md`
- Live URL: `/blog/my-first-post`

This website is curated by you or your team. Visitors cannot create blog posts from the public website.

## Deploy for a live website

1. Push the project to GitHub.
2. Import the repo into Vercel.
3. Add this environment variable in Vercel:

```bash
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

4. Deploy.

This project already includes:

- static generation for posts
- SEO metadata
- `sitemap.xml`
- `robots.txt`
- markdown-based content

## Useful commands

```bash
npm run dev
npm run lint
npm run build
npm run start
```
