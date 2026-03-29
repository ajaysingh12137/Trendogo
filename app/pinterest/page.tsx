import type { Metadata } from "next";
import Image from "next/image";

const pinterestUrl = "https://in.pinterest.com/trendogoofficial/";

export const metadata: Metadata = {
  title: "Pinterest | Trendgo Journal",
  description:
    "Explore the Pinterest-inspired side of Trendgo Journal and connect directly with our pin-based content.",
};

const highlights = [
  {
    title: "Visual inspiration",
    description:
      "This blog is designed to support Pinterest-first storytelling with stylish, image-led content.",
  },
  {
    title: "Traffic support",
    description:
      "Posts can be used as landing pages for pins, helping you turn Pinterest discovery into website visits.",
  },
  {
    title: "Brand consistency",
    description:
      "Your palette, tone, and editorial look stay aligned between your Pinterest presence and your website.",
  },
];

export default function PinterestPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-12 px-5 py-8 sm:px-8 sm:py-12 lg:px-10">
      <section className="hero-shell overflow-hidden rounded-[2.25rem] border border-[var(--border-strong)]">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-6 px-6 py-10 sm:px-10 sm:py-14">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--accent-strong)]">
              Pinterest Hub
            </p>
            <h1 className="max-w-3xl text-5xl font-semibold tracking-[-0.06em] text-[var(--foreground)] sm:text-6xl">
              A website experience built specially for your Pinterest audience.
            </h1>
            <p className="max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
              Trendgo is not just a blog. It is a polished destination where
              visitors from your Pinterest pins can discover your articles,
              visuals, and brand story in a more premium format.
            </p>
            <a
              href={pinterestUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-[var(--foreground)] px-6 py-3 text-sm font-semibold text-[var(--background)] transition-transform hover:-translate-y-0.5"
            >
              Visit Pinterest profile
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="relative min-h-[320px] lg:min-h-[100%]">
            <Image
              src="/brand/pinterest-hero.svg"
              alt="Pinterest inspired visual board"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 48vw"
            />
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {highlights.map((highlight) => (
          <article
            key={highlight.title}
            className="editorial-card rounded-[1.8rem] border border-[var(--border-strong)] p-6"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent-strong)]">
              Pinterest Focus
            </p>
            <h2 className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-[var(--foreground)]">
              {highlight.title}
            </h2>
            <p className="mt-4 text-base leading-8 text-[var(--muted)]">
              {highlight.description}
            </p>
          </article>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="editorial-card rounded-[1.8rem] border border-[var(--border-strong)] p-7 sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
            How this helps
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-[var(--foreground)]">
            Every blog post can become a stronger Pinterest destination.
          </h2>
          <ul className="mt-5 space-y-4 text-base leading-8 text-[var(--muted)]">
            <li>Use beautiful vertical or editorial graphics in every post.</li>
            <li>Link pins directly to matching blog articles on your website.</li>
            <li>Turn Pinterest visitors into regular readers and brand followers.</li>
          </ul>
        </div>

        <div className="rounded-[1.8rem] border border-[var(--border-strong)] bg-[var(--foreground)] p-7 text-[var(--background)] shadow-[var(--shadow)] sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/65">
            Your Pinterest link
          </p>
          <p className="mt-4 break-all text-lg leading-9 text-white/90">
            {pinterestUrl}
          </p>
          <p className="mt-4 text-base leading-8 text-white/82">
            I used the Pinterest URL you shared and added a dedicated page so
            people can discover your pin presence from the website too.
          </p>
        </div>
      </section>
    </main>
  );
}
