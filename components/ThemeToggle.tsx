"use client";

import { useState } from "react";
import { MoonStar, SunMedium } from "lucide-react";

type Theme = "light" | "dark";

type ThemeToggleProps = {
  label: string;
  lightLabel: string;
  darkLabel: string;
};

const STORAGE_KEY = "marsit-theme";

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  root.classList.add("theme-switching");

  window.setTimeout(() => {
    root.classList.remove("theme-switching");
  }, 320);
}

export default function ThemeToggle({
  label,
  lightLabel,
  darkLabel,
}: ThemeToggleProps) {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof document === "undefined") {
      return "light";
    }

    return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  });

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={() => {
        const nextTheme: Theme = isDark ? "light" : "dark";
        setTheme(nextTheme);
        applyTheme(nextTheme);
        window.localStorage.setItem(STORAGE_KEY, nextTheme);
      }}
      className="inline-flex items-center gap-2 rounded-full border border-[var(--border-soft)] bg-[var(--surface-strong)] px-3.5 py-2 text-sm font-semibold text-[var(--text-primary)] shadow-[var(--shadow-soft)] transition hover:-translate-y-0.5"
      aria-label={label}
      title={label}
      suppressHydrationWarning
    >
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--surface-muted)] text-[var(--accent-strong)]">
        {isDark ? <MoonStar className="h-4 w-4" /> : <SunMedium className="h-4 w-4" />}
      </span>
      <span className="hidden sm:inline" suppressHydrationWarning>
        {isDark ? darkLabel : lightLabel}
      </span>
    </button>
  );
}
