import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Exam from "@/features/materials/components/Exam";
import { examSettingsSchema } from "@/features/materials/schemas/exam.schema";
import { getSubjectWorkspace } from "@/features/materials/services/workspace.server";

type Props = {
  params: Promise<{ cardId: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default function ExamPage(props: Props) {
  return <Suspense fallback={<p role="status" className="p-6 text-text-secondary">Opening exam…</p>}>
    <ExamContent {...props} />
  </Suspense>;
}

async function ExamContent({ params, searchParams }: Props) {
  const [{ cardId: rawId }, query] = await Promise.all([params, searchParams]);
  const cardId = Number(rawId);
  if (!/^\d+$/.test(rawId) || !Number.isSafeInteger(cardId) || cardId < 1) notFound();
  const settings = examSettingsSchema.safeParse({ ...query, files: query.file });
  const back = <Link href={`/materials/${cardId}`} className="font-semibold text-primary">Back to subject</Link>;
  if (!settings.success) return <main className="space-y-4 p-6"><p>Choose your exam settings from the subject page.</p>{back}</main>;
  const { subject, chapters, error } = await getSubjectWorkspace(cardId);
  const { files, count, minutes, attempt } = settings.data;
  const selected = chapters.flatMap(chapter => chapter.materials).filter(file => files.includes(file.id) && file.url &&
    (file.mimeType === "application/pdf" || /\.pdf$/i.test(file.name)));
  if (!subject || selected.length !== files.length) return <main className="space-y-4 p-6"><p role="alert">{error ?? "One or more selected PDFs are no longer available."}</p>{back}</main>;
  const storageKey = JSON.stringify(["study-exam", cardId, attempt, files, count, minutes]);
  return <main className="fixed inset-0 overflow-y-auto bg-background text-text-main">
    <div className="mx-auto max-w-3xl space-y-5 px-4 py-6 sm:px-6">
      {back}
      <header><h1 className="text-2xl font-bold">{subject.name} exam</h1>
        <p className="mt-1 text-sm text-text-secondary">{count} questions · {minutes} min · {selected.length} PDFs</p>
      </header>
      <Exam key={storageKey} storageKey={storageKey} cardId={cardId} files={selected} count={count} minutes={minutes} />
    </div>
  </main>;
}
