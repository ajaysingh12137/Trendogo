import Link from "next/link";

import { ThemeToggle } from "@/components/theme-toggle";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[color:var(--nav-bg)]/85 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
        <Link href="/" className="group">
          <div className="rounded-full border border-[var(--border-strong)] bg-white/60 px-4 py-2 shadow-[var(--soft-shadow)] dark:bg-white/6">
            <span className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--foreground)] transition-colors group-hover:text-[var(--accent)]">
              Trendgo
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <nav className="hidden items-center gap-5 text-sm text-[var(--muted)] sm:flex">
            <Link href="/" className="transition-colors hover:text-[var(--accent)]">
              Home
            </Link>
            <span className="text-[var(--border-strong)]">/</span>
            <Link href="/about" className="transition-colors hover:text-[var(--accent)]">
              About
            </Link>
            <span className="text-[var(--border-strong)]">/</span>
            <Link href="/pinterest" className="transition-colors hover:text-[var(--accent)]">
              Pinterest
            </Link>
            <span className="text-[var(--border-strong)]">/</span>
            <Link href="/contact" className="transition-colors hover:text-[var(--accent)]">
              Contact
            </Link>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
