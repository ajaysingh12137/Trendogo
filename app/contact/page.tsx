import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Trendgo Journal",
  description:
    "Contact Trendgo Journal for collaborations, editorial features, and brand partnerships.",
};

const contactOptions = [
  {
    title: "Editorial inquiries",
    description: "Story pitches, collaborations, and content partnerships.",
    value: "hello@trendgojournal.com",
    href: "mailto:hello@trendgojournal.com",
  },
  {
    title: "Brand partnerships",
    description: "Sponsored features, campaigns, and creative collaborations.",
    value: "partnerships@trendgojournal.com",
    href: "mailto:partnerships@trendgojournal.com",
  },
  {
    title: "Pinterest page",
    description: "Explore the visual side of the brand and pin-based discovery.",
    value: "https://in.pinterest.com/trendogoofficial/",
    href: "https://in.pinterest.com/trendogoofficial/",
  },
];

export default function ContactPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-10 px-5 py-8 sm:px-8 sm:py-12 lg:px-10">
      <section className="hero-shell rounded-[2.25rem] border border-[var(--border-strong)] px-6 py-10 sm:px-10 sm:py-14">
        <div className="max-w-3xl space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--accent-strong)]">
            Contact
          </p>
          <h1 className="text-5xl font-semibold tracking-[-0.06em] text-[var(--foreground)] sm:text-6xl">
            Let&apos;s connect for features, collaborations, and brand work.
          </h1>
          <p className="text-base leading-8 text-[var(--muted)] sm:text-lg">
            This page gives your website a professional destination for
            partnerships, editorial communication, and brand contact on a fully
            curated magazine-style website.
          </p>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {contactOptions.map((option) => (
          <article
            key={option.title}
            className="editorial-card rounded-[1.8rem] border border-[var(--border-strong)] p-6"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
              {option.title}
            </p>
            <p className="mt-4 text-base leading-8 text-[var(--muted)]">
              {option.description}
            </p>
            <a
              href={option.href}
              target={option.href.startsWith("http") ? "_blank" : undefined}
              rel={option.href.startsWith("http") ? "noreferrer" : undefined}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)]"
            >
              {option.value}
              <span aria-hidden="true">→</span>
            </a>
          </article>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="editorial-card rounded-[1.8rem] border border-[var(--border-strong)] p-7 sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
            Quick start
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-[var(--foreground)]">
            How brands or readers can reach you
          </h2>
          <ul className="mt-5 space-y-4 text-base leading-8 text-[var(--muted)]">
            <li>Use a professional email on your own domain for trust.</li>
            <li>Use your Pinterest page as a top traffic source for blog posts.</li>
            <li>Later, you can connect a real contact form with Formspree or Resend.</li>
          </ul>
        </div>

        <div className="rounded-[1.8rem] border border-[var(--border-strong)] bg-[var(--foreground)] p-7 text-[var(--background)] shadow-[var(--shadow)] sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/65">
            Suggested next step
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white">
            Replace the placeholder emails with your real brand details before
            launch.
          </h2>
          <p className="mt-4 text-base leading-8 text-white/82">
            Right now the page is fully presentable, but for a live website you
            should update the email addresses, social links, and domain URL to
            match your actual brand.
          </p>
        </div>
      </section>
    </main>
  );
}
