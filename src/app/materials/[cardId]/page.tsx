import { Suspense } from "react";
import { notFound } from "next/navigation";

import SubjectWorkspace from "@/features/materials/components/SubjectWorkspace";
import { getSubjectWorkspace } from "@/features/materials/services/workspace.server";

type SubjectWorkspacePageProps = {
  params: Promise<{ cardId: string }>;
};

export default function SubjectWorkspacePage({ params }: SubjectWorkspacePageProps) {
  return (
    <Suspense fallback={<WorkspaceLoading />}>
      <SubjectWorkspaceContent params={params} />
    </Suspense>
  );
}

async function SubjectWorkspaceContent({ params }: SubjectWorkspacePageProps) {
  const { cardId: rawCardId } = await params;
  if (!/^\d+$/.test(rawCardId)) notFound();

  const cardId = Number(rawCardId);
  if (!Number.isSafeInteger(cardId) || cardId <= 0) notFound();

  const { subject, chapters, error } = await getSubjectWorkspace(cardId);

  return (
    <SubjectWorkspace
      key={cardId}
      cardId={cardId}
      subject={subject ?? { card_id: cardId, name: "Subject" }}
      initialChapters={chapters}
      error={error}
    />
  );
}

function WorkspaceLoading() {
  return (
    <div className="fixed inset-0 z-40 bg-background p-2 sm:p-3 lg:p-4">
      <div className="flex h-full overflow-hidden rounded-[22px] border border-border bg-surface shadow-(--sg-card-shadow) sm:rounded-[24px]">
        <div className="hidden w-[260px] shrink-0 border-r border-border bg-surface p-5 md:block">
          <div className="h-10 animate-pulse rounded-xl bg-surface-secondary" />
          <div className="mt-6 h-4 w-28 animate-pulse rounded bg-surface-secondary" />
          <div className="mt-4 space-y-3">
            <div className="h-16 animate-pulse rounded-xl bg-surface-secondary" />
            <div className="h-12 animate-pulse rounded-xl bg-surface-secondary" />
            <div className="h-12 animate-pulse rounded-xl bg-surface-secondary" />
          </div>
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="h-[76px] animate-pulse border-b border-border bg-surface-secondary" />
          <div className="m-5 h-14 animate-pulse rounded-xl bg-surface-secondary" />
          <div className="flex-1 animate-pulse bg-background" />
          <div className="m-5 h-16 animate-pulse rounded-2xl bg-surface-secondary" />
        </div>
      </div>
    </div>
  );
}
