import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 items-center px-5 py-14 sm:px-8 lg:px-10">
      <section className="hero-shell w-full rounded-[2.25rem] border border-[var(--border-strong)] px-6 py-12 text-center sm:px-10 sm:py-16">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--accent-strong)]">
          404
        </p>
        <h1 className="mt-4 text-5xl font-semibold tracking-[-0.06em] text-[var(--foreground)] sm:text-6xl">
          That page could not be found.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
          The link may be outdated, or the page may have moved. Head back to
          the homepage and continue exploring the journal.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--foreground)] px-6 py-3 text-sm font-semibold text-[var(--background)] transition-transform hover:-translate-y-0.5"
        >
          Return home
          <span aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  );
}
