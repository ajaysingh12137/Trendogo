import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[color:var(--nav-bg)]/70">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[1.2fr_0.8fr_0.8fr] lg:px-10">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--accent-strong)]">
            Trendgo Journal
          </p>
          <h2 className="max-w-md text-2xl font-semibold tracking-[-0.04em] text-[var(--foreground)]">
            A curated editorial destination for beauty, style, and women-first
            Pinterest-inspired stories.
          </h2>
          <p className="max-w-md text-sm leading-7 text-[var(--muted)]">
            Curated and published by the brand team, with every article designed
            to support Pinterest discovery and premium editorial storytelling.
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
            Pages
          </p>
          <div className="flex flex-col gap-3 text-sm text-[var(--foreground)]">
            <Link href="/" className="transition-colors hover:text-[var(--accent)]">
              Home
            </Link>
            <Link href="/about" className="transition-colors hover:text-[var(--accent)]">
              About
            </Link>
            <Link href="/pinterest" className="transition-colors hover:text-[var(--accent)]">
              Pinterest
            </Link>
            <Link href="/contact" className="transition-colors hover:text-[var(--accent)]">
              Contact
            </Link>
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
            Contact
          </p>
          <div className="flex flex-col gap-3 text-sm leading-7 text-[var(--foreground)]">
            <a href="mailto:hello@trendgojournal.com">hello@trendgojournal.com</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href="https://in.pinterest.com/trendogoofficial/" target="_blank" rel="noreferrer">
              Pinterest
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
