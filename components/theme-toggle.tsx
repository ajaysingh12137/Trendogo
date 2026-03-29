"use client";

const STORAGE_KEY = "trendgo-theme";

type Theme = "light" | "dark";

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  document.documentElement.dataset.theme = theme;
  localStorage.setItem(STORAGE_KEY, theme);
}

export function ThemeToggle() {
  function toggleTheme() {
    const currentTheme: Theme =
      document.documentElement.dataset.theme === "dark" ||
      document.documentElement.classList.contains("dark")
        ? "dark"
        : "light";
    const nextTheme = currentTheme === "dark" ? "light" : "dark";

    applyTheme(nextTheme);
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="glass-panel inline-flex h-11 items-center gap-2 rounded-full border border-[var(--border)] px-4 text-sm font-medium text-[var(--foreground)] transition-transform hover:-translate-y-0.5 hover:text-[var(--accent)]"
      aria-label="Toggle theme"
    >
      <span className="text-base">◐</span>
      <span>Theme</span>
    </button>
  );
}
