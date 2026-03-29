import type { Metadata } from "next";
import Link from "next/link";

import { FeaturedPost } from "@/components/featured-post";
import { PostCard } from "@/components/post-card";
import { getAllPosts, getCategoryGroups } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Trendgo Journal",
  description:
    "A minimal blog built with Next.js, TypeScript, Tailwind CSS, and markdown content.",
};

export default function HomePage() {
  const posts = getAllPosts();
  const categoryGroups = getCategoryGroups();
  const [featuredPost, ...latestPosts] = posts;

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-14 px-5 py-8 sm:px-8 sm:py-12 lg:px-10">
      <section className="hero-shell overflow-hidden rounded-[2.25rem] border border-[var(--border-strong)] px-6 py-10 sm:px-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--accent-strong)]">
              Pinterest-Ready Editorial Blog
            </p>
            <div className="space-y-5">
              <h1 className="max-w-3xl text-5xl font-semibold tracking-[-0.06em] text-[var(--foreground)] sm:text-6xl">
                A polished destination built specially for your Pinterest
                audience and women-first content.
              </h1>
              <p className="max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
                This website is now positioned as a premium landing space for
                your Pinterest traffic, with rich visuals, feminine editorial
                styling, and blog pages that can support every pin you publish.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-[1.75rem] bg-white/70 p-5 shadow-[var(--soft-shadow)] dark:bg-white/6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                Visual first
              </p>
              <p className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-[var(--foreground)]">
                Pinterest-ready posts
              </p>
            </div>
            <div className="rounded-[1.75rem] bg-white/70 p-5 shadow-[var(--soft-shadow)] dark:bg-white/6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
                Traffic flow
              </p>
              <p className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-[var(--foreground)]">
                Pin to website journey
              </p>
            </div>
            <div className="col-span-2 rounded-[1.75rem] bg-[var(--foreground)]/96 p-6 text-[var(--background)] shadow-[var(--soft-shadow)]">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                Built for your brand
              </p>
              <p className="mt-3 max-w-md text-lg leading-8 text-white/90">
                Clean navigation, elegant typography, and stronger presentation
                for every Pinterest-inspired article and landing page.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="flex flex-wrap gap-3">
        {categoryGroups.map((group) => (
          <div
            key={group.category}
            className="rounded-full border border-[var(--border-strong)] bg-white/70 px-4 py-2 text-sm font-semibold tracking-[0.14em] text-[var(--foreground)] shadow-[var(--soft-shadow)] uppercase dark:bg-white/6"
          >
            {group.category}
          </div>
        ))}
      </section>

      {featuredPost ? <FeaturedPost post={featuredPost} /> : null}

      <section className="grid gap-6 lg:grid-cols-[1fr_0.92fr]">
        <article className="editorial-card rounded-[1.8rem] border border-[var(--border-strong)] p-7 sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--accent-strong)]">
            Pinterest Strategy
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-[var(--foreground)]">
            This blog works as the home base for your Pinterest pages.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-[var(--muted)]">
            Each post can support a pin, each article can become a destination,
            and your website can help turn visual discovery into deeper brand
            engagement.
          </p>
        </article>

        <article className="rounded-[1.8rem] border border-[var(--border-strong)] bg-[var(--foreground)] p-7 text-[var(--background)] shadow-[var(--shadow)] sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/65">
            Pinterest page
          </p>
          <a
            href="https://in.pinterest.com/trendogoofficial/"
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex break-all text-lg leading-8 text-white transition-colors hover:text-[var(--accent)]"
          >
            https://in.pinterest.com/trendogoofficial/
          </a>
          <p className="mt-4 text-base leading-8 text-white/82">
            I also added a dedicated Pinterest page inside the site so your
            visitors can clearly connect your blog and pin presence.
          </p>
        </article>
      </section>

      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4 border-b border-[var(--border)] pb-5">
          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">
              Latest Articles
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.04em] text-[var(--foreground)]">
              Explore the latest posts
            </h2>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {latestPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <div className="flex items-end justify-between gap-4 border-b border-[var(--border)] pb-5">
          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">
              Browse by Category
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.04em] text-[var(--foreground)]">
              Curated editorial sections
            </h2>
          </div>
        </div>

        <div className="grid gap-8">
          {categoryGroups.map((group) => (
            <section key={group.category} className="space-y-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--accent-strong)]">
                    {group.category}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-[var(--foreground)]">
                    Latest in {group.category}
                  </h3>
                </div>
                <Link
                  href="/pinterest"
                  className="text-sm font-semibold text-[var(--accent)]"
                >
                  Explore Pinterest →
                </Link>
              </div>
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {group.posts.slice(0, 3).map((post) => (
                  <PostCard key={post.slug} post={post} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
    </main>
  );
}
