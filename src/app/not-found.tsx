
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function NotFound() {
  const router = useRouter();

  const transition = {
    duration: 0.8,
    ease: "easeOut" as const,
  };

  const handleGoBack = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-5 py-12 text-text-main">
      {/* Background Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute left-1/2 top-1/2 h-150 w-150 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px] opacity-30"
          style={{
            background:
              "radial-gradient(circle, var(--sg-primary) 0%, transparent 70%)",
          }}
        />

        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full border border-primary/10" />
        <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full border border-primary/10" />

        <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full border border-primary/10" />
        <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full border border-primary/10" />

        {/* Floating particles */}
        {Array.from({ length: 12 }).map((_, index) => (
          <motion.span
            key={index}
            className="absolute h-1.5 w-1.5 rounded-full bg-primary/40"
            style={{
              left: `${(index * 37 + 8) % 100}%`,
              top: `${(index * 53 + 12) % 100}%`,
            }}
            animate={{
              y: [0, -18, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.4, 1],
            }}
            transition={{
              duration: 3 + (index % 3),
              repeat: Infinity,
              delay: index * 0.2,
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        {/* Brand */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transition}
          className="mb-8 flex items-center gap-2.5"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-lg shadow-primary/20">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-6 w-6"
              aria-hidden="true"
            >
              <path
                d="M4 5.5C4 4.67 4.67 4 5.5 4H11V19H6C4.9 19 4 18.1 4 17V5.5Z"
                fill="currentColor"
                opacity=".95"
              />
              <path
                d="M20 5.5C20 4.67 19.33 4 18.5 4H13V19H18C19.1 19 20 18.1 20 17V5.5Z"
                fill="currentColor"
                opacity=".65"
              />
              <path
                d="M12 6V21"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <span className="text-xl font-bold tracking-tight">
            Study<span className="text-primary">Gate</span>
          </span>
        </motion.div>

        {/* 404 Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            ...transition,
            delay: 0.15,
          }}
          className="relative mb-8 flex h-[280px] w-full max-w-[500px] items-center justify-center sm:h-[330px]"
        >
          {/* Large 404 Typography */}
          <div
            className="absolute inset-0 flex items-center justify-center gap-3 select-none"
            aria-hidden="true"
          >
            <span
              className="text-[115px] font-black leading-none tracking-tighter sm:text-[160px]"
              style={{
                color: "var(--sg-primary)",
                opacity: 0.13,
              }}
            >
              4
            </span>

            <span
              className="text-[115px] font-black leading-none tracking-tighter sm:text-[160px]"
              style={{
                background:
                  "linear-gradient(135deg, var(--sg-primary-dark), var(--sg-primary-light))",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              0
            </span>

            <span
              className="text-[115px] font-black leading-none tracking-tighter sm:text-[160px]"
              style={{
                color: "var(--sg-primary)",
                opacity: 0.13,
              }}
            >
              4
            </span>
          </div>

          {/* Orbit */}
          <motion.div
            aria-hidden="true"
            className="absolute h-62.5 w-62.5 rounded-full border border-dashed border-primary/30 sm:h-72.5 sm:w-72.5"
            animate={{ rotate: 360 }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <div className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-primary shadow-lg shadow-primary/50" />
            <div className="absolute bottom-10 -right-1 h-2.5 w-2.5 rounded-full bg-primary-light" />
          </motion.div>

          {/* Inner glow */}
          <motion.div
            aria-hidden="true"
            className="absolute h-44 w-44 rounded-full blur-3xl"
            style={{
              background: "var(--sg-primary)",
            }}
            animate={{
              opacity: [0.08, 0.24, 0.08],
              scale: [0.85, 1.15, 0.85],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
          />

          {/* The Gate */}
          <motion.div
            className="relative z-10 flex h-[180px] w-[155px] items-end justify-center overflow-hidden rounded-t-[85px] border-[5px] border-primary/60 bg-surface shadow-2xl shadow-primary/20 sm:h-[205px] sm:w-[175px]"
            style={{
              boxShadow:
                "0 0 50px color-mix(in srgb, var(--sg-primary) 20%, transparent), inset 0 0 30px color-mix(in srgb, var(--sg-primary) 8%, transparent)",
            }}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              ...transition,
              delay: 0.3,
            }}
          >
            {/* Light coming from inside */}
            <motion.div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, var(--sg-primary-light), var(--sg-primary-dark))",
              }}
              animate={{ opacity: [0.65, 1, 0.65] }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
            />

            {/* Light rays */}
            <div className="absolute inset-0 z-[1] bg-gradient-to-t from-white/20 to-transparent" />

            {/* Gate doors */}
            <div className="absolute inset-0 z-[2] flex overflow-hidden">
              <motion.div
                className="h-full w-1/2 origin-left border-r border-white/30"
                style={{
                  background:
                    "linear-gradient(135deg, var(--sg-primary-dark), var(--sg-primary))",
                }}
                animate={{ rotateY: [0, -18, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="absolute right-2 top-1/2 h-2 w-2 rounded-full bg-white/80 shadow-[0_0_12px_white]" />
              </motion.div>

              <motion.div
                className="h-full w-1/2 origin-right"
                style={{
                  background:
                    "linear-gradient(225deg, var(--sg-primary), var(--sg-primary-dark))",
                }}
                animate={{ rotateY: [0, 18, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="absolute left-2 top-1/2 h-2 w-2 rounded-full bg-white/80 shadow-[0_0_12px_white]" />
              </motion.div>
            </div>

            {/* Gate top ornament */}
            <div className="absolute left-1/2 top-5 z-[3] -translate-x-1/2">
              <svg
                viewBox="0 0 40 40"
                className="h-9 w-9 text-white"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M20 4L24 16L36 20L24 24L20 36L16 24L4 20L16 16L20 4Z"
                  fill="currentColor"
                  opacity=".9"
                />
              </svg>
            </div>
          </motion.div>

          {/* Floating Book */}
          <motion.div
            aria-hidden="true"
            className="absolute right-[5%] top-[10%] z-20 flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-surface shadow-xl sm:right-[12%]"
            animate={{
              y: [0, -14, 0],
              rotate: [-8, 5, -8],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-7 w-7 text-primary"
              fill="none"
            >
              <path
                d="M4 5.5C4 4.67 4.67 4 5.5 4H11V19H6C4.9 19 4 18.1 4 17V5.5Z"
                fill="currentColor"
                opacity=".8"
              />
              <path
                d="M20 5.5C20 4.67 19.33 4 18.5 4H13V19H18C19.1 19 20 18.1 20 17V5.5Z"
                fill="currentColor"
                opacity=".5"
              />
              <path
                d="M12 6V21"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </motion.div>

          {/* Floating Graduation Cap */}
          <motion.div
            aria-hidden="true"
            className="absolute bottom-[12%] left-[4%] z-20 flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-surface shadow-xl sm:left-[10%]"
            animate={{
              y: [0, 12, 0],
              rotate: [8, -5, 8],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6 text-primary"
              fill="none"
            >
              <path
                d="M2 9L12 4L22 9L12 14L2 9Z"
                fill="currentColor"
              />
              <path
                d="M6 11V16C9.5 19 14.5 19 18 16V11"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
              <path
                d="M22 9V15"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </motion.div>

          {/* Small sparkle */}
          <motion.span
            aria-hidden="true"
            className="absolute left-[20%] top-[12%] text-2xl text-primary"
            animate={{
              rotate: [0, 90, 180, 270, 360],
              scale: [0.8, 1.2, 0.8],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
            }}
          >
            ✦
          </motion.span>
        </motion.div>

        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            ...transition,
            delay: 0.35,
          }}
          className="max-w-2xl"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-soft-blue px-4 py-2 text-xs font-semibold tracking-wide text-primary sm:text-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
            LOST IN THE LEARNING JOURNEY?
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
            Oops! This page is
            <span className="mt-2 block text-primary">
              nowhere to be found.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-text-secondary sm:text-base">
            Looks like this page took a little study break!
            The page you&apos;re looking for might have been moved,
            deleted, or never existed.
          </p>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            ...transition,
            delay: 0.5,
          }}
          className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
        >
          <Link
            href="/"
            className="sg-button group flex w-full items-center justify-center gap-3 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-all hover:shadow-xl hover:shadow-primary/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:w-auto"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5 transition-transform group-hover:-translate-x-1"
              aria-hidden="true"
            >
              <path
                d="M15 18L9 12L15 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Back to Home
          </Link>

          <button
            onClick={handleGoBack}
            className="sg-button flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface px-7 py-3.5 text-sm font-semibold text-text-main shadow-sm transition-all hover:border-primary/40 hover:bg-soft-blue focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:w-auto"
          >
            Go Back
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path
                d="M19 12H5M12 19L5 12L12 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            ...transition,
            delay: 0.8,
          }}
          className="mt-14 flex items-center gap-2 text-xs text-text-muted"
        >
          <span>Made for better learning</span>
          <span className="text-primary">✦</span>
        </motion.div>
      </div>
    </main>
  );
}
