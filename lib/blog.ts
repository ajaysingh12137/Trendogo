import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";
import { unified } from "unified";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";

const blogDirectory = path.join(process.cwd(), "content", "blog");

type Frontmatter = {
  title: string;
  date: string;
  description: string;
  category: string;
  coverImage: string;
  readTime: string;
};

export type BlogPostPreview = Frontmatter & {
  slug: string;
  formattedDate: string;
};

export type BlogPost = BlogPostPreview & {
  content: string;
};

export type BlogCategoryGroup = {
  category: string;
  posts: BlogPostPreview[];
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

function parsePostFile(fileName: string): BlogPost {
  const slug = fileName.replace(/\.md$/, "");
  const fullPath = path.join(blogDirectory, fileName);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);
  const frontmatter = data as Partial<Frontmatter>;

  if (
    !frontmatter.title ||
    !frontmatter.date ||
    !frontmatter.description ||
    !frontmatter.category ||
    !frontmatter.coverImage ||
    !frontmatter.readTime
  ) {
    throw new Error(`Missing required frontmatter in ${fileName}`);
  }

  return {
    slug,
    title: frontmatter.title,
    date: frontmatter.date,
    description: frontmatter.description,
    category: frontmatter.category,
    coverImage: frontmatter.coverImage,
    readTime: frontmatter.readTime,
    formattedDate: formatDate(frontmatter.date),
    content,
  };
}

export function getAllPosts(): BlogPostPreview[] {
  const fileNames = fs.readdirSync(blogDirectory).filter((file) => file.endsWith(".md"));
  const posts = fileNames
    .map((fileName) => parsePostFile(fileName))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return posts.map((post) => ({
    slug: post.slug,
    title: post.title,
    date: post.date,
    description: post.description,
    category: post.category,
    coverImage: post.coverImage,
    readTime: post.readTime,
    formattedDate: post.formattedDate,
  }));
}

export function getPostBySlug(slug: string): BlogPost | null {
  const filePath = `${slug}.md`;

  if (!fs.existsSync(path.join(blogDirectory, filePath))) {
    return null;
  }

  return parsePostFile(filePath);
}

export function getCategoryGroups(): BlogCategoryGroup[] {
  const posts = getAllPosts();
  const groupedPosts = new Map<string, BlogPostPreview[]>();

  for (const post of posts) {
    const existingPosts = groupedPosts.get(post.category) ?? [];
    existingPosts.push(post);
    groupedPosts.set(post.category, existingPosts);
  }

  return Array.from(groupedPosts.entries()).map(([category, categoryPosts]) => ({
    category,
    posts: categoryPosts,
  }));
}

export async function renderMarkdown(content: string) {
  const result = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(rehypeAutolinkHeadings, {
      behavior: "append",
      properties: {
        ariaLabel: "Link to section",
        className: ["heading-anchor"],
      },
    })
    .use(rehypeStringify)
    .process(content);

  return result.toString();
}
