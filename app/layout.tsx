import type { Metadata } from "next";

import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { getSiteUrl } from "@/lib/site";

import "./globals.css";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Trendgo Journal",
    template: "%s",
  },
  description:
    "A clean, production-ready markdown blog built with Next.js App Router.",
  openGraph: {
    title: "Trendgo Journal",
    description:
      "A clean, production-ready markdown blog built with Next.js App Router.",
    url: siteUrl,
    siteName: "Trendgo Journal",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Trendgo Journal",
    description:
      "A clean, production-ready markdown blog built with Next.js App Router.",
  },
};

const themeScript = `
  (function() {
    try {
      var storedTheme = localStorage.getItem("trendgo-theme");
      var systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      var theme = storedTheme || (systemPrefersDark ? "dark" : "light");
      document.documentElement.classList.toggle("dark", theme === "dark");
      document.documentElement.dataset.theme = theme;
    } catch (error) {
      document.documentElement.classList.remove("dark");
      document.documentElement.dataset.theme = "light";
    }
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-[var(--background)] font-sans text-[var(--foreground)] transition-colors duration-300">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <div className="relative flex min-h-screen flex-col">
          <Navbar />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
