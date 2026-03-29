import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { getAllPosts, getPostBySlug, renderMarkdown } from "@/lib/blog";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found | Trendgo Journal",
    };
  }

  return {
    title: `${post.title} | Trendgo Journal`,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      images: [post.coverImage],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const html = await renderMarkdown(post.content);

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-5 py-8 sm:px-8 sm:py-12 lg:px-10">
      <article className="space-y-10">
        <header className="space-y-8">
          <div className="space-y-5 text-center">
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">
              <span>{post.category}</span>
              <span className="h-1 w-1 rounded-full bg-[var(--accent)]" />
              <span>{post.formattedDate}</span>
              <span className="h-1 w-1 rounded-full bg-[var(--accent)]" />
              <span>{post.readTime}</span>
            </div>
            <div className="space-y-4">
              <h1 className="mx-auto max-w-4xl text-4xl font-semibold tracking-[-0.06em] text-[var(--foreground)] sm:text-6xl">
                {post.title}
              </h1>
              <p className="mx-auto max-w-2xl text-lg leading-8 text-[var(--muted)]">
                {post.description}
              </p>
            </div>
          </div>

          <div className="editorial-card relative aspect-[16/8] overflow-hidden rounded-[2rem] border border-[var(--border-strong)]">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1280px) 100vw, 1100px"
            />
          </div>

          <div className="mx-auto w-full max-w-3xl border-b border-[var(--border)] pb-8" />
        </header>

        <div className="mx-auto w-full max-w-3xl">
          <div
            className="prose-shell"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
      </article>
    </main>
  );
}
