import Image from "next/image";
import Link from "next/link";

import type { BlogPostPreview } from "@/lib/blog";

type PostCardProps = {
  post: BlogPostPreview;
};

export function PostCard({ post }: PostCardProps) {
  return (
    <article className="editorial-card overflow-hidden rounded-[1.8rem] border border-[var(--border-strong)]">
      <Link href={`/blog/${post.slug}`} className="group block">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>

        <div className="space-y-4 p-6 sm:p-7">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
            <span>{post.category}</span>
            <span className="h-1 w-1 rounded-full bg-[var(--accent)]" />
            <span>{post.readTime}</span>
          </div>
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.15em] text-[var(--muted)]">
              {post.formattedDate}
            </p>
            <h2 className="text-2xl font-semibold tracking-[-0.04em] text-[var(--foreground)] transition-colors group-hover:text-[var(--accent)]">
              {post.title}
            </h2>
            <p className="text-base leading-8 text-[var(--muted)]">
              {post.description}
            </p>
          </div>
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)]">
            Explore post
            <span aria-hidden="true">→</span>
          </span>
        </div>
      </Link>
    </article>
  );
}
