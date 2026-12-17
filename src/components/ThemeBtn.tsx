"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { usePathname } from "next/navigation";

const THEME_STORAGE_KEY = "study-gate-theme";
const THEME_CHANGE_EVENT = "study-gate-theme-change";
let sessionThemeOverride: boolean | null = null;

function getThemeSnapshot() {
  if (sessionThemeOverride !== null) return sessionThemeOverride;

  try {
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === "dark") return true;
    if (savedTheme === "light") return false;
  } catch {
    // Fall back to the operating system preference.
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function getServerThemeSnapshot() {
  return false;
}

function subscribeToTheme(onChange: () => void) {
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const handleStorage = (event: StorageEvent) => {
    if (event.key && event.key !== THEME_STORAGE_KEY) return;
    sessionThemeOverride = null;
    onChange();
  };

  window.addEventListener(THEME_CHANGE_EVENT, onChange);
  window.addEventListener("storage", handleStorage);
  mediaQuery.addEventListener("change", onChange);

  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, onChange);
    window.removeEventListener("storage", handleStorage);
    mediaQuery.removeEventListener("change", onChange);
  };
}

export default function ThemeBtn({
  placement = "floating",
}: {
  placement?: "floating" | "inline";
}) {
  const pathname = usePathname();
  const isDark = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  function switchTheme() {
    const nextIsDark = !isDark;

    sessionThemeOverride = nextIsDark;
    document.documentElement.classList.toggle("dark", nextIsDark);

    try {
      window.localStorage.setItem(
        THEME_STORAGE_KEY,
        nextIsDark ? "dark" : "light",
      );
    } catch {
      // Keep the current session toggle usable when storage is unavailable.
    }

    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }

  // The settings page places this same control in its Appearance section.
  if (placement === "floating" && pathname === "/settings") return null;

  return (
    <button
      type="button"
      role="switch"
      aria-label="Dark mode"
      aria-checked={isDark}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={switchTheme}
      className={`${
        placement === "inline"
          ? "inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-surface/90 px-3 text-text-secondary shadow-(--sg-card-shadow) backdrop-blur-sm"
          : "fixed right-5 bottom-5 z-50 inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-surface/90 px-3 text-text-secondary shadow-(--sg-card-shadow) backdrop-blur-sm"
      } transition-colors hover:border-primary-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`}
    >
      <Sun
        aria-hidden="true"
        size={18}
        className={isDark ? "text-text-muted" : "text-warning"}
      />

      <span
        aria-hidden="true"
        className={`relative inline-flex h-7 w-14 shrink-0 items-center rounded-full p-0.5 transition-colors ${
          isDark ? "bg-primary" : "bg-input-border"
        }`}
      >
        <span
          className={`flex size-6 items-center justify-center rounded-full bg-surface text-primary shadow-sm transition-transform ${
            isDark ? "translate-x-7" : "translate-x-0"
          }`}
        />
      </span>

      <Moon
        aria-hidden="true"
        size={18}
        className={isDark ? "text-primary" : "text-text-muted"}
      />
    </button>
  );
}
