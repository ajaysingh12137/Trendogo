import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About | Trendgo Journal",
  description:
    "Learn about the vision, editorial voice, and audience behind Trendgo Journal.",
};

const values = [
  {
    title: "Style with substance",
    description:
      "We want the visual world to feel elevated, but never empty. Beautiful design should still communicate clearly.",
  },
  {
    title: "Women-first perspective",
    description:
      "Our editorial direction centers modern women, soft power, confidence, and a more intentional digital lifestyle.",
  },
  {
    title: "Calm reading experience",
    description:
      "We favor thoughtful pacing, spacious layouts, and clean typography that make every story easier to enjoy.",
  },
];

export default function AboutPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-12 px-5 py-8 sm:px-8 sm:py-12 lg:px-10">
      <section className="hero-shell overflow-hidden rounded-[2.25rem] border border-[var(--border-strong)]">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-6 px-6 py-10 sm:px-10 sm:py-14">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--accent-strong)]">
              About Trendgo
            </p>
            <h1 className="max-w-3xl text-5xl font-semibold tracking-[-0.06em] text-[var(--foreground)] sm:text-6xl">
              A digital magazine shaped for a modern, feminine, editorial
              aesthetic.
            </h1>
            <p className="max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
              Trendgo Journal is designed for readers who love beauty, wellness,
              personal style, and thoughtful storytelling. It is also shaped to
              support Pinterest-driven discovery, helping pin visitors land on a
              more premium, brand-consistent website experience curated by the
              brand instead of user-submitted content.
            </p>
          </div>

          <div className="relative min-h-[320px] lg:min-h-[100%]">
            <Image
              src="/brand/about-hero.svg"
              alt="Trendgo editorial overview"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 48vw"
            />
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {values.map((value) => (
          <article
            key={value.title}
            className="editorial-card rounded-[1.8rem] border border-[var(--border-strong)] p-6"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent-strong)]">
              Core Value
            </p>
            <h2 className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-[var(--foreground)]">
              {value.title}
            </h2>
            <p className="mt-4 text-base leading-8 text-[var(--muted)]">
              {value.description}
            </p>
          </article>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="editorial-card rounded-[1.8rem] border border-[var(--border-strong)] p-7 sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
            Who it serves
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-[var(--foreground)]">
            Readers who want inspiration without noise.
          </h2>
          <p className="mt-4 text-base leading-8 text-[var(--muted)]">
            This website works well for personal brands, lifestyle magazines,
            women-led editorial blogs, beauty journals, and premium storytelling
            platforms that want a clean but expressive online presence connected
            to Pinterest growth.
          </p>
        </div>

        <div className="editorial-card rounded-[1.8rem] border border-[var(--border-strong)] p-7 sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
            Editorial vision
          </p>
          <p className="mt-4 text-lg leading-9 text-[var(--foreground)]">
            The visual language blends warm neutrals, rose accents, confident
            type, and generous space to create a premium feel that still
            supports performance, SEO, and easy markdown publishing.
          </p>
        </div>
      </section>
    </main>
  );
}
