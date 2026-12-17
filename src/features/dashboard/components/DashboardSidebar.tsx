"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, PanelLeftClose, PanelLeftOpen, X } from "lucide-react";
import { useState } from "react";

type SidebarItem = {
  label: string;
  href: string;
  icon: string;
  width: number;
  height: number;
};

const primaryItems: SidebarItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: "/images/dashboard/dashboard.svg",
    width: 15,
    height: 15,
  },
  {
    label: "My Materials",
    href: "/materials",
    icon: "/images/dashboard/materials.svg",
    width: 18.333,
    height: 16.25,
  },
  {
    label: "Study Planner",
    href: "/planner",
    icon: "/images/dashboard/planner.svg",
    width: 15,
    height: 16.667,
  },
  {
    label: "Focus Sessions",
    href: "/focus-sessions",
    icon: "/images/dashboard/focus-sessions.svg",
    width: 15,
    height: 17.5,
  },
  {
    label: "Brain Rot Detector",
    href: "/brain-rot-detector",
    icon: "/images/dashboard/brain-rot-detector.svg",
    width: 15.843,
    height: 16.667,
  },
  {
    label: "Focus Guide",
    href: "/focus-guide",
    icon: "/images/dashboard/guide.svg",
    width: 15.843,
    height: 16.667,
  },
];

const utilityItems: SidebarItem[] = [

  {
    label: "Settings",
    href: "/settings",
    icon: "/images/dashboard/settings.svg",
    width: 16.667,
    height: 16.667,
  },
  {
    label: "Help & Support",
    href: "/help",
    icon: "/images/dashboard/help-support.svg",
    width: 16.75,
    height: 16.667,
  },
];

function SidebarIcon({ item }: { item: SidebarItem }) {
  const mask = `url("${item.icon}")`;

  return (
    <span
      aria-hidden="true"
      className="inline-block shrink-0 bg-current"
      style={{
        width: item.width,
        height: item.height,
        maskImage: mask,
        maskPosition: "center",
        maskRepeat: "no-repeat",
        maskSize: "contain",
        WebkitMaskImage: mask,
        WebkitMaskPosition: "center",
        WebkitMaskRepeat: "no-repeat",
        WebkitMaskSize: "contain",
      }}
    />
  );
}

function SidebarLink({
  item,
  active,
  collapsed,
  onNavigate,
}: {
  item: SidebarItem;
  active: boolean;
  collapsed: boolean;
  onNavigate: () => void;
}) {
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      aria-label={item.label}
      title={collapsed ? item.label : undefined}
      onClick={onNavigate}
      className={`group flex min-h-9 w-full items-center gap-2 rounded-lg px-4 py-2 tracking-[0.01em] outline-none transition-[color,background-color] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${collapsed ? "md:justify-center md:gap-0 md:px-0" : ""} ${
        active
          ? "min-h-10 bg-linear-to-r from-primary to-primary-action-end text-base leading-6 font-bold text-on-primary shadow-[0_1px_2px_color-mix(in_srgb,var(--sg-primary)_25%,transparent)]"
          : "text-sm leading-5 font-semibold text-text-secondary hover:bg-soft-blue hover:text-primary"
      }`}
    >
      <SidebarIcon item={item} />
      <span className={`whitespace-nowrap ${collapsed ? "md:hidden" : ""}`}>{item.label}</span>
    </Link>
  );
}

export default function DashboardSidebar({
  collapsed,
  onToggleCollapsed,
}: {
  collapsed: boolean;
  onToggleCollapsed: () => void;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobileSidebar = () => setMobileOpen(false);

  const isActive = (href: string) =>
    pathname === href ||
    (href !== "/" && pathname.startsWith(`${href}/`));

  return (
    <>
      {!mobileOpen && (
        <button
          type="button"
          aria-label="Open dashboard navigation"
          aria-controls="dashboard-sidebar"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(true)}
          className="fixed left-4 top-4 z-60 inline-flex size-11 items-center justify-center rounded-lg border border-border bg-surface text-text-main shadow-(--sg-card-shadow) outline-none transition hover:text-primary focus-visible:ring-2 focus-visible:ring-primary md:hidden"
        >
          <Menu aria-hidden="true" size={20} />
        </button>
      )}

      {mobileOpen && (
        <button
          type="button"
          aria-label="Close dashboard navigation"
          onClick={closeMobileSidebar}
          className="fixed inset-0 z-40 bg-black/30 md:hidden"
        />
      )}

      <aside
        id="dashboard-sidebar"
        aria-label="Dashboard sidebar"
        className={`fixed inset-y-0 left-0 z-50 flex h-dvh w-[288px] flex-col justify-between border-r border-border bg-surface py-6 pr-px text-text-main shadow-[1px_0_4px_color-mix(in_srgb,var(--sg-primary-dark)_8%,transparent)] transition-[width,transform] duration-300 md:translate-x-0 ${
          collapsed ? "md:w-20" : "md:w-[288px]"
        } ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex min-h-0 flex-col gap-4">
          <div className={`flex min-h-[36.5px] items-center gap-2 ${collapsed ? "md:flex-col md:px-2" : "px-6"}`}>
            <button
              type="button"
              aria-label={collapsed ? "Expand dashboard navigation" : "Collapse dashboard navigation"}
              title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              aria-expanded={!collapsed}
              onClick={onToggleCollapsed}
              className="hidden size-9 shrink-0 items-center justify-center rounded-lg text-text-secondary outline-none transition hover:bg-soft-blue hover:text-primary focus-visible:ring-2 focus-visible:ring-primary md:inline-flex"
            >
              {collapsed ? <PanelLeftOpen aria-hidden="true" size={18} /> : <PanelLeftClose aria-hidden="true" size={18} />}
            </button>
            <Link
              href="/dashboard"
              aria-label="Study Gate dashboard"
              onClick={closeMobileSidebar}
              title={collapsed ? "Study Gate dashboard" : undefined}
              className={`flex shrink-0 items-center rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-primary ${collapsed ? "justify-center gap-0 md:w-full" : "gap-2"}`}
            >
              <Image
                src="/images/StudyGate_logo_image-removebg-preview.png"
                alt=""
                width={32}
                height={32}
                priority
                className="size-8 object-contain"
              />
              <span className={`flex flex-col ${collapsed ? "md:hidden" : ""}`}>
                <span className="text-[18px] font-bold leading-[22.5px] tracking-[-0.45px] text-text-main">
                  Study Gate
                </span>
                <span className="text-[11px] font-semibold leading-3.5 tracking-[0.04em] text-primary">
                  Smart Study Partner
                </span>
              </span>
            </Link>

            <button
              type="button"
              aria-label="Close dashboard navigation"
              onClick={closeMobileSidebar}
                className="ml-auto inline-flex size-9 items-center justify-center rounded-lg text-text-secondary outline-none transition hover:bg-soft-blue hover:text-primary focus-visible:ring-2 focus-visible:ring-primary md:hidden"
            >
              <X aria-hidden="true" size={19} />
            </button>
          </div>

          <nav aria-label="Main navigation" className={`pt-2 ${collapsed ? "md:px-0" : ""}`}>
            <ul className="flex flex-col gap-1 px-2">
              {primaryItems.map((item) => (
                <li key={item.href}>
                  <SidebarLink
                    item={item}
                    active={isActive(item.href)}
                    collapsed={collapsed}
                    onNavigate={closeMobileSidebar}
                  />
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <nav aria-label="Support and settings">
          <ul className="flex flex-col gap-1 px-2">
            {utilityItems.map((item) => (
              <li key={item.href}>
                <SidebarLink
                  item={item}
                  active={isActive(item.href)}
                  collapsed={collapsed}
                  onNavigate={closeMobileSidebar}
                />
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}
