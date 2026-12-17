import { Suspense, type ReactNode } from "react";

import DashboardShell from "@/features/dashboard/components/DashboardShell";
import DashboardHeader from "@/features/dashboard/components/DashboardHeader";
import { ToastContainer } from "react-toastify";

function DashboardHeaderFallback() {
  return (
    <div
      aria-hidden="true"
      className="h-16 border-b border-border bg-surface/90"
    />
  );
}

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <DashboardShell
      header={
        <Suspense fallback={<DashboardHeaderFallback />}>
          <DashboardHeader />
        </Suspense>
      }
    >
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      {children}
    </DashboardShell>
  );
}
