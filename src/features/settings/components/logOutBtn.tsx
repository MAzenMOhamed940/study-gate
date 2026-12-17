"use client";

import { signOut } from "next-auth/react";
import { toast } from "react-toastify";

export default function logOutBtn() {
  async function handleLogout() {
    toast.success("Logged out successfully", {
      style: {
        backgroundColor: "var(--sg-soft-blue)",
        color: "var(--sg-info)",
        borderRadius: "12px",
        border: "1px solid var(--sg-border)",
      },
      hideProgressBar: true,
      icon: () => (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 fill-current text-info"
          viewBox="0 0 24 24"
        >
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
        </svg>
      ),
    });
    setTimeout(() => {
      signOut({ callbackUrl: "/login" });
    }, 1000);
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="inline-flex min-h-11 items-center justify-center rounded-full border border-primary bg-surface/70 px-8 text-sm font-bold text-primary outline-none transition-colors hover:bg-soft-blue focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface sm:min-w-41.5"
    >
      Log out
    </button>
  );
}
