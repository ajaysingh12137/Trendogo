# Simple Blog Upload Guide

This guide is made for normal day-to-day use.

You do **not** need to build any page manually.
You do **not** need to change code.
You only need to add **one `.md` file** and your blog will be updated.

## What You Need To Do

To add a new blog post:

1. Create a new file inside `content/blog/`
2. Paste the blog format
3. Change the title, date, image, and content
4. Save the file

That’s it.

Your new blog will automatically appear on the website.

## Main Rule

Only this folder matters for blog posts:

```txt
content/blog/
```

If you add a new `.md` file there, it becomes a new blog post.

## Very Easy Example

If you create this file:

```txt
content/blog/summer-outfit-ideas.md
```

Then your blog URL will become:

```txt
/blog/summer-outfit-ideas
```

## Copy This Format

Whenever you want to upload a new blog, create a new `.md` file and paste this:

```md
---
title: "Your Blog Title"
date: "2026-03-31"
description: "Short summary of the blog."
category: "Fashion"
coverImage: "/blog/your-cover-image.jpeg"
readTime: "5 min read"
---

Write your first paragraph here.

![Image title](/blog/your-image.jpeg)

## First heading

Write your content here.

## Second heading

Write more content here.

- point one
- point two
- point three

## Final thoughts

Finish your blog here.
```

## Meaning of Each Part

### `title`

This is the name of your blog post.

Example:

```md
title: "10 Classy Summer Outfit Ideas"
```

### `date`

Write the publish date like this:

```md
date: "2026-03-31"
```

Format must always be:

```txt
YYYY-MM-DD
```

### `description`

This is the small text shown on the homepage.

Example:

```md
description: "Easy and classy outfit ideas for summer."
```

### `category`

Use simple category names like:

- `Fashion`
- `Beauty`
- `Lifestyle`
- `Nails`

### `coverImage`

This is the main image of the blog post.

Example:

```md
coverImage: "/blog/outfits/summer-look.jpeg"
```

### `readTime`

Example:

```md
readTime: "5 min read"
```

## Where To Put Images

Put blog images inside:

```txt
public/blog/
```

Or inside a folder like:

```txt
public/blog/outfits/
```

Example:

```txt
public/blog/outfits/summer-look.jpeg
```

Then use it in the blog like this:

```md
![Summer look](/blog/outfits/summer-look.jpeg)
```

## Most Important Thing

Image path inside markdown must match the real file path.

Example:

Real file:

```txt
public/blog/outfits/summer-look.jpeg
```

Use this in blog:

```md
/blog/outfits/summer-look.jpeg
```

## File Name Rules

Your file name should be simple.

Use:

- lowercase letters
- hyphen `-`

Good:

- `summer-outfit-ideas.md`
- `soft-glam-makeup.md`
- `classy-office-looks.md`

Do not use:

- spaces
- uppercase letters
- special symbols

Bad:

- `Summer Outfit Ideas.md`
- `summer outfit ideas.md`

## Ready Example

Example file:

```txt
content/blog/soft-glam-makeup-ideas.md
```

Example content:

```md
---
title: "Soft Glam Makeup Ideas for a Feminine Look"
date: "2026-03-31"
description: "Easy soft glam makeup ideas for a polished and pretty look."
category: "Beauty"
coverImage: "/blog/soft-glam-cover.jpeg"
readTime: "4 min read"
---

Soft glam makeup is one of the prettiest looks for everyday beauty inspiration.

![Soft glam look](/blog/soft-glam-cover.jpeg)

## Why soft glam works

It looks polished without being too heavy.

## Best parts of the look

- glowing skin
- soft eyes
- nude lips

## Final thoughts

This is a beautiful makeup style to save and try later.
```

## If You Want To Add Only Text

That is also okay.

You can make a post without extra images inside the content.
Just keep the `coverImage`.

## If You Want To Add More Images

Use this format again and again:

```md
![Any title](/blog/your-image.jpeg)
```

## Final Workflow

Every time you want to upload a blog:

1. Create a new `.md` file in `content/blog/`
2. Paste the blog format
3. Edit the details
4. Save the file
5. Upload images in `public/blog/`

Done.

## Short Version

Just remember this:

- blog file goes in `content/blog/`
- image goes in `public/blog/`
- file name becomes the URL
- save the `.md` file and the website updates
