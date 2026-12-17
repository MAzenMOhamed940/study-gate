import { Suspense } from "react";
import Image from "next/image";

import ThemeBtn from "@/components/ThemeBtn";
import ChangePasswordCard from "@/features/settings/components/ChangePasswordCard";
import PersonalCodeGenerator from "@/features/settings/components/PersonalCodeGenerator";
import LinkAiProject from "@/features/settings/components/LinkAiProject";
import { getAccessToken } from "@/lib/utlis";
import LogOutBtn from "@/features/settings/components/logOutBtn";

function ProfileValue({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-sm text-text-secondary">{label}</dt>
      <dd className="mt-1.5 wrap-break-word text-base font-bold text-text-main sm:text-lg">
        {value || "—"}
      </dd>
    </div>
  );
}

function SettingsFallback() {
  return (
    <div
      className="min-h-dvh w-full px-4 py-4 sm:px-6 sm:py-6 lg:px-8"
      aria-label="Loading settings"
    >
      <div className="mx-auto min-h-[calc(100dvh-2rem)] max-w-312.5 animate-pulse rounded-[27px] border border-border bg-surface/70 p-6 sm:p-10">
        <div className="h-14 max-w-64 rounded-xl bg-soft-blue" />
        <div className="mt-12 h-10 max-w-80 rounded-xl bg-soft-blue" />
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="h-112.5 rounded-[23px] bg-soft-blue" />
          <div className="h-112.5 rounded-[23px] bg-soft-blue" />
        </div>
      </div>
    </div>
  );
}

async function SettingsContent() {


  const token = await getAccessToken();
  console.log("token", token);

  async function getUserData() {
    const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

    if (!apiBaseUrl) {
      throw new Error("NEXT_PUBLIC_API_BASE_URL is not configured");
    }

    const response = await fetch(`${apiBaseUrl}/auth/currentUser`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await response.json();
    return data;
  }
  const user = await getUserData();
  const role = user?.role?.toLowerCase();
  const accountType = role ? role.charAt(0).toUpperCase() + role.slice(1) : "—";

  return (
    <div className="min-h-dvh w-full px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
      <main
        aria-labelledby="settings-title"
        className="relative isolate mx-auto flex min-h-[calc(100dvh-2rem)] w-full max-w-312.5 flex-col gap-6 overflow-hidden rounded-[27px] border border-white bg-surface px-5 py-6 text-text-main shadow-[0_15px_40px_color-mix(in_srgb,var(--sg-primary-dark)_18%,transparent)] sm:min-h-0 sm:px-8 sm:py-8 lg:px-11 lg:py-9 dark:border-border"
        style={{
          backgroundImage:
            "linear-gradient(124deg, var(--sg-surface) 0%, color-mix(in srgb, var(--sg-soft-blue) 56%, var(--sg-background)) 77%)",
        }}
      >
        <Image
          src="/images/login/blue-wave.svg"
          alt=""
          width={1250}
          height={810}
          priority
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 -z-10 max-w-none opacity-75 dark:opacity-15"
        />
        <Image
          src="/images/login/upper-right-ribbon.svg"
          alt=""
          width={1250}
          height={810}
          priority
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 -z-10 max-w-none opacity-80 dark:opacity-15"
        />

        <header className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/images/StudyGate_logo_image-removebg-preview.png"
              alt="Study Gate"
              width={60}
              height={60}
              priority
              className="size-12 shrink-0 object-contain sm:size-15"
            />
            <div>
              <p className="text-[26px] font-bold leading-8 tracking-tight text-text-main sm:text-[30px]">
                Study<span className="text-primary">Gate</span>
              </p>
              <p className="text-[10px] leading-4 text-text-secondary sm:text-[11px]">
                Your AI-Powered Learning Platform
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-surface/55 px-4 py-2 sm:justify-end sm:border-0 sm:bg-transparent sm:px-0 sm:py-0">
            <span className="text-sm font-semibold text-text-secondary">
              Appearance
            </span>
            <ThemeBtn placement="inline" />
          </div>
        </header>

        <section className="relative z-10">
          <h1
            id="settings-title"
            className="text-[32px] font-bold leading-tight tracking-tight sm:text-[40px]"
          >
            Account <span className="text-primary">Settings</span>
          </h1>
          <p className="mt-2 text-sm text-text-secondary sm:text-base">
            A few simple settings. A better learning experience.
          </p>
        </section>

        <div className="relative z-10 grid w-full gap-5 lg:grid-cols-2 lg:gap-6">
          <section
            aria-labelledby="personal-information-heading"
            className="flex min-w-0 flex-col rounded-[23px] border border-border bg-surface/80 p-5 shadow-(--sg-card-shadow) sm:p-7 lg:min-h-112.5"
          >
            <div>
              <h2
                id="personal-information-heading"
                className="text-xl font-bold tracking-tight text-text-main sm:text-[25px]"
              >
                Personal information
              </h2>
              <p className="mt-1.5 text-sm text-text-secondary sm:text-base">
                Your details, all in one place.
              </p>
            </div>

            <dl className="mt-5 flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-5 sm:gap-7">
                <ProfileValue
                  label="First name"
                  value={user?.first_name ?? ""}
                />
                <ProfileValue label="Last name" value={user?.last_name ?? ""} />
              </div>
              <div className="border-t border-border pt-3">
                <ProfileValue label="Email address" value={user?.email ?? ""} />
              </div>
              <div className="grid grid-cols-2 gap-5 border-t border-border pt-3 sm:gap-7">
                <ProfileValue label="Age" value={user.age} />
                <ProfileValue label="Account type" value={accountType} />
              </div>
            </dl>

            {role === "student" && (user.ai_project_id === null
              ? <LinkAiProject />
              : user.ai_project_id != null && <p className="mt-3 text-sm text-text-secondary">AI workspace connected · Project {user.ai_project_id}</p>)}
            <PersonalCodeGenerator />
          </section>

          <ChangePasswordCard />
        </div>

        <footer className="relative z-10 flex flex-col gap-4 border-t border-border/70 pt-5 sm:flex-row sm:items-center sm:justify-between sm:border-0 sm:pt-0">
          <div>
            <h2 className="text-base font-bold text-text-main">
              Done for now?
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              You can log back in anytime to keep learning.
            </p>
          </div>
          <LogOutBtn></LogOutBtn>
        </footer>
      </main>
    </div>
  );
}

export default function SettingsPage() {
  return (
    <Suspense fallback={<SettingsFallback />}>
      <SettingsContent />
    </Suspense>
  );
}
