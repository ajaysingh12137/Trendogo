import Image from "next/image";
import Link from "next/link";

import type { BlogPostPreview } from "@/lib/blog";

type FeaturedPostProps = {
  post: BlogPostPreview;
};

export function FeaturedPost({ post }: FeaturedPostProps) {
  return (
    <article className="feature-card overflow-hidden rounded-[2rem] border border-[var(--border-strong)]">
      <div className="grid min-h-[540px] md:grid-cols-[1.1fr_0.9fr]">
        <div className="relative min-h-[320px]">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 52vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/5 to-transparent" />
        </div>

        <div className="flex flex-col justify-center gap-6 p-7 sm:p-10">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">
            <span>{post.category}</span>
            <span className="h-1 w-1 rounded-full bg-[var(--accent)]" />
            <span>{post.readTime}</span>
          </div>

          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.18em] text-[var(--muted)]">
              {post.formattedDate}
            </p>
            <h2 className="max-w-xl text-4xl font-semibold tracking-[-0.05em] text-[var(--foreground)] sm:text-5xl">
              {post.title}
            </h2>
            <p className="max-w-xl text-base leading-8 text-[var(--muted)] sm:text-lg">
              {post.description}
            </p>
          </div>

          <div>
            <Link
              href={`/blog/${post.slug}`}
              className="inline-flex items-center gap-3 rounded-full bg-[var(--foreground)] px-6 py-3 text-sm font-semibold text-[var(--background)] transition-transform hover:-translate-y-0.5"
            >
              Read featured story
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
