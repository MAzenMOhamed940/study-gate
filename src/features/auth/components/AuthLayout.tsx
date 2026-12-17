import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import AuthArtwork from "@/features/auth/components/AuthArtwork";

type AuthLayoutProps = {
  title: ReactNode;
  description: ReactNode;
  footerPrompt: string;
  footerLink: string;
  footerHref: string;
  children: ReactNode;
};
// lg:min-h-202.5
export default function AuthLayout({
  title,
  description,
  footerPrompt,
  footerLink,
  footerHref,
  children,
}: AuthLayoutProps) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-x-hidden bg-background px-4 py-8 sm:px-8">
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-32  w-125 rounded-full bg-primary-light/15 blur-3xl" />

      <div className="relative isolate grid w-full max-w-312.5 grid-cols-1 overflow-hidden rounded-[28px] border border-border bg-surface/85 shadow-(--sg-card-shadow) backdrop-blur-sm  lg:grid-cols-2">
        <section className="flex min-w-0 flex-col px-6 py-10 sm:px-12 lg:px-14 xl:px-16">
          <Link
            href="/"
            aria-label="Study Gate home"
            className="mb-5 flex items-center justify-center gap-2"
          >
            <Image
              src="/images/StudyGate_logo_image-removebg-preview.png"
              alt=""
              width={80}
              height={80}
              priority
              className="size-16 object-contain sm:size-20"
            />
            <span className="text-3xl font-bold tracking-tight text-text-main sm:text-4xl">
              Study<span className="text-primary">Gate</span>
            </span>
          </Link>

          <div className="mb-7">
            <h1 className="text-3xl font-bold tracking-tight text-text-main sm:text-4xl">
              {title}
            </h1>
            <p className="mt-3 max-w-md text-sm leading-6 text-text-secondary sm:text-base">
              {description}
            </p>
          </div>

          {children}

          <div className="my-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-border" />
            <span className="text-sm text-text-muted">Or</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <p className="text-center text-sm text-text-secondary">
            {footerPrompt}{" "}
            <Link
              href={footerHref}
              className="font-semibold text-primary underline-offset-4 transition hover:text-primary-light hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {footerLink}
            </Link>
          </p>
        </section>

        <section className="relative hidden overflow-hidden bg-linear-to-br from-background via-soft-blue to-surface-secondary lg:block">
          <AuthArtwork className="absolute inset-0" />
          <div className="pointer-events-none absolute inset-y-0 -left-1 z-10 w-[45%] bg-linear-to-r from-surface via-surface/80 to-transparent" />
          <div className="absolute right-10 top-10 z-20 text-right">
            <p className="rotate-[-5deg] font-serif text-xl font-semibold italic leading-8 text-primary-light/80">
              Better Learning
              <br />
              Brighter Future
            </p>
            <div className="ml-auto mt-1 h-1 w-24 -rotate-12 rounded-full bg-primary/60" />
          </div>
        </section>
      </div>
    </main>
  );
}
