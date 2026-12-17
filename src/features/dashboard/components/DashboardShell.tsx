"use client";

import { useState, type ReactNode } from "react";

import DashboardSidebar from "@/features/dashboard/components/DashboardSidebar";

export default function DashboardShell({
  children,
  header,
}: {
  children: ReactNode;
  header: ReactNode;
}) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar
        collapsed={sidebarCollapsed}
        onToggleCollapsed={() => setSidebarCollapsed((collapsed) => !collapsed)}
      />
      <main
        className={`min-h-screen transition-[padding] duration-300 motion-reduce:transition-none ${
          sidebarCollapsed ? "md:pl-20" : "md:pl-72"
        }`}
      >
        {header}
        {children}
      </main>
    </div>
  );
}
