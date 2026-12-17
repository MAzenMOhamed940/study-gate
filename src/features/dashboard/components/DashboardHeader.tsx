import { Bell, Play, Search, UserRound } from "lucide-react";

import { auth } from "@/lib/auth";
import { connection } from "next/server";

export default async function DashboardHeader() {
   await connection();
  const session = await auth();
  const user = session?.user;
  const firstName = user?.first_name || user?.name?.split(" ")[0] || "Student";
  const role = user?.role
    ? user.role
        .toLowerCase()
        .replace(/(^|[_\s])\w/g, (letter) => letter.toUpperCase())
    : "Student";

  return (
    <header className="sticky top-0 z-30 flex min-h-16 w-full flex-col justify-center gap-2 border-b border-border/70 bg-surface/90 py-3 pr-4 pl-16 shadow-[0_1px_8px_color-mix(in_srgb,var(--sg-primary-dark)_4%,transparent)] backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:pr-6 sm:pl-16 sm:py-0 md:px-6">
      <label className="flex h-11 w-full min-w-0 items-center gap-3 rounded-lg border border-input-border bg-soft-blue/40 px-4 text-primary transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 sm:max-w-md">
        <Search aria-hidden="true" size={16} className="shrink-0" />
        <span className="sr-only">Search the dashboard</span>
        <input
          type="search"
          name="dashboard-search"
          placeholder="Search materials, tasks, or insights..."
          className="min-w-0 flex-1 bg-transparent text-[13px] text-text-main outline-none placeholder:text-text-secondary"
        />
      </label>

      <div className="flex shrink-0 items-center justify-end gap-3 sm:gap-4">
        <button
          type="button"
          className="inline-flex h-6 min-h-6 items-center gap-1 rounded-lg bg-linear-to-r from-primary to-primary-light px-4 py-0 text-xs font-semibold leading-4 tracking-[0.02em] text-on-primary shadow-[0_1px_2px_color-mix(in_srgb,var(--sg-primary)_25%,transparent)] outline-none transition-[filter,transform] hover:brightness-105 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface active:scale-[0.98]"
        >
          <Play aria-hidden="true" size={11} fill="currentColor" />
          <span>Quick Focus</span>
        </button>

        <button
          type="button"
          aria-label="Notifications"
          className="relative inline-flex size-8 items-center justify-center rounded-lg text-text-secondary outline-none transition-colors hover:bg-soft-blue hover:text-primary focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Bell aria-hidden="true" size={18} />
          <span className="absolute right-1.5 top-1.25 size-2 rounded-full bg-primary ring-2 ring-surface" />
        </button>

        <div className="flex items-center gap-2 border-l border-border pl-3 sm:pl-4">
          <span
            aria-hidden="true"
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-primary/25 bg-soft-blue text-primary"
          >
            <UserRound size={18} strokeWidth={1.8} />
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="max-w-24 truncate text-xs font-bold leading-3 text-text-main">
              {firstName}
            </span>
            <span className="max-w-24 truncate text-[11px] font-medium leading-3.5 tracking-[0.04em] text-primary">
              {role}
            </span>
          </span>
        </div>
      </div>
    </header>
  );
}
