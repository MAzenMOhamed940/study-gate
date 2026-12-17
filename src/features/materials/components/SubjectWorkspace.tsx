"use client";

import PdfPreview from "./PdfPreview";
import StudyChat from "./StudyChat";
import ItemControls from "./ItemControls";
import UploadMaterialForm from "./UploadMaterialForm";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  FileText,
  MessageSquareText,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Sparkles,
  X,
} from "lucide-react";
import {
  type FormEvent,
  useState,
  useTransition,
} from "react";
import { toast } from "react-toastify";

import {
  createChapterAction,
  uploadMaterialAction,
} from "../actions/workspace.actions";
import type { Subject } from "../schemas/subject.schema";
import type { WorkspaceChapter, WorkspaceMaterial } from "../schemas/workspace.schema";

type SubjectWorkspaceProps = {
  cardId: number;
  subject: Subject;
  initialChapters: WorkspaceChapter[];
  error: string | null;
};

function formatFileSize(size: number | null) {
  if (size === null || !Number.isFinite(size)) return "Study material";
  if (size < 1024 * 1024) return `${Math.max(1, Math.round(size / 1024))} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

function isPdf(material: WorkspaceMaterial) {
  return material.mimeType === "application/pdf" || material.name.toLowerCase().endsWith(".pdf");
}

function showReader(dialog: HTMLDialogElement | null) {
  if (!dialog) return;
  dialog.showModal();
  return () => dialog.close();
}

export default function SubjectWorkspace({
  cardId,
  subject,
  initialChapters,
  error,
}: SubjectWorkspaceProps) {
  const chapters = initialChapters;
  const firstChapterId = initialChapters[0]?.id ?? null;
  const [activeChapterId, setActiveChapterId] = useState<number | null>(firstChapterId);
  const [expandedChapters, setExpandedChapters] = useState<Set<number>>(
    () => new Set(firstChapterId === null ? [] : [firstChapterId]),
  );
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedFileId, setSelectedFileId] = useState<string | null>(null);
  const activeMaterial = chapters.flatMap(chapter => chapter.materials).find(file => file.id === selectedFileId);
  const [activePanel, setActivePanel] = useState<"chat" | "pdf">("chat");
  const [chapterName, setChapterName] = useState("");
  const [isAddingChapter, setIsAddingChapter] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [isUploading, setUploading] = useState(false);
  const activeChapter = chapters.find((chapter) => chapter.id === activeChapterId) ?? chapters[0] ?? null;
  const totalMaterials = chapters.reduce((sum, chapter) => sum + chapter.materials.length, 0);

  function selectChapter(chapter: WorkspaceChapter) {
    setActiveChapterId(chapter.id);
    setExpandedChapters((current) => new Set(current).add(chapter.id));
  }

  function toggleExpanded(chapterId: number) {
    setExpandedChapters((current) => {
      const next = new Set(current);
      if (next.has(chapterId)) next.delete(chapterId);
      else next.add(chapterId);
      return next;
    });
  }

  function handleCreateChapter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = chapterName.trim();
    if (!trimmedName) return;

    startTransition(async () => {
      const result = await createChapterAction(cardId, trimmedName);
      if (!result.ok) {
        toast.error(result.message);
        return;
      }
      setActiveChapterId(result.chapter.id);
      setExpandedChapters((current) => new Set(current).add(result.chapter.id));
      setChapterName("");
      setIsAddingChapter(false);
      toast.success("Chapter created.", { hideProgressBar: true });
    });
  }

  async function uploadFile(chapter: WorkspaceChapter, data: FormData) {
    setUploading(true);
    try {
      if (conversationId) data.set("conversation_id", conversationId);
      const result = await uploadMaterialAction(cardId, chapter.id, data);
      if (!result.ok) { toast.error(result.message); return false; }
      selectChapter(chapter);
      if (result.conversationId) setConversationId(result.conversationId);
      if (result.warning) toast.warning(result.warning);
      else toast.success("Material uploaded.");
      if (isPdf(result.material)) openMaterial(result.material);
      return true;
    } catch {
      toast.error("Upload interrupted. Check your chapter before trying again.");
      return false;
    } finally {
      setUploading(false);
    }
  }

  const openMaterial = (material: WorkspaceMaterial) => {
    if (!isPdf(material)) {
      if (material.url) window.open(material.url, "_blank", "noopener,noreferrer");
      else toast.info("Preview is available for PDF files.");
      return;
    }
    setSelectedFileId(material.id);
    setActivePanel("pdf");
    if (window.matchMedia("(max-width: 767px)").matches) setSidebarOpen(false);
  };

  return (
    <div className="fixed inset-0 z-40 bg-background p-2 sm:p-3 lg:p-4">
      <div className="relative flex h-full w-full overflow-hidden rounded-[22px] border border-border bg-surface shadow-(--sg-card-shadow) sm:rounded-[24px]">
        {sidebarOpen && (
          <button
            type="button"
            aria-label="Close chapters panel"
            className="absolute inset-0 z-20 bg-slate-950/35 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <aside
          aria-label="Subject chapters and materials"
          style={!sidebarOpen ? { width: 0, minWidth: 0 } : undefined}
          className={`absolute inset-y-0 left-0 z-30 flex w-[min(86vw,290px)] shrink-0 flex-col overflow-hidden border-r border-border bg-surface transition-[width,transform] duration-300 ease-out md:relative md:z-0 md:w-[260px] md:min-w-0 md:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:w-0 md:border-r-0"}`}
        >
          <div className="flex min-h-[76px] items-center justify-between border-b border-border px-4 sm:px-5">
            <Link
              href="/materials"
              className="flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              aria-label="Back to My Subjects"
            >
              <Image
                src="/images/StudyGate_logo_image-removebg-preview.png"
                alt=""
                width={38}
                height={38}
                className="size-[38px] shrink-0 object-contain"
                priority
              />
              <span className="min-w-0">
                <span className="block truncate text-base font-bold leading-5 text-text-main">
                  StudyGate
                </span>
                <span className="block text-[11px] leading-4 text-text-secondary">Your study space</span>
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Collapse chapters panel"
              title="Collapse chapters panel"
              className="ml-2 hidden size-8 shrink-0 items-center justify-center rounded-lg text-text-secondary transition hover:bg-surface-secondary hover:text-text-main focus-visible:outline-2 focus-visible:outline-primary md:inline-flex"
            >
              <PanelLeftClose aria-hidden="true" className="size-[18px]" />
            </button>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close chapters panel"
              className="ml-2 flex size-8 shrink-0 items-center justify-center rounded-lg text-text-secondary hover:bg-surface-secondary md:hidden"
            >
              <X aria-hidden="true" className="size-[18px]" />
            </button>
          </div>

          <div className="scrollbar-thin flex-1 overflow-y-auto px-4 py-4 sm:px-5">
            <button
              type="button"
              onClick={() => setIsAddingChapter((value) => !value)}
              className="flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-primary-action-start to-primary-action-end px-3 text-sm font-semibold text-on-primary shadow-(--sg-card-shadow) transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Plus aria-hidden="true" className="size-4" />
              Create chapter
            </button>

            {isAddingChapter && (
              <form onSubmit={handleCreateChapter} className="mt-3 rounded-xl border border-border bg-surface-secondary p-3">
                <label htmlFor="new-chapter-name" className="mb-1.5 block text-xs font-semibold text-text-secondary">
                  Chapter name
                </label>
                <input
                  id="new-chapter-name"
                  autoFocus
                  value={chapterName}
                  onChange={(event) => setChapterName(event.target.value)}
                  maxLength={120}
                  placeholder="e.g. Cell structure"
                  className="h-9 w-full rounded-lg border border-input-border bg-input-bg px-2.5 text-sm text-text-main outline-none placeholder:text-text-muted focus:border-primary focus:ring-4 focus:ring-primary/15"
                />
                <div className="mt-2 flex justify-end gap-2">
                  <button type="button" onClick={() => setIsAddingChapter(false)} className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-text-secondary hover:bg-surface hover:text-text-main">Cancel</button>
                  <button type="submit" disabled={isPending || !chapterName.trim()} className="rounded-lg bg-primary-dark px-3 py-1.5 text-xs font-semibold text-on-primary disabled:cursor-not-allowed disabled:opacity-60">Create</button>
                </div>
              </form>
            )}

            <div className="mb-3 mt-6 flex items-center justify-between">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-text-secondary">Your chapters</p>
              <span className="text-xs font-semibold tabular-nums text-text-muted">{String(chapters.length).padStart(2, "0")}</span>
            </div>

            {chapters.length === 0 ? (
              <div className="rounded-xl border border-dashed border-border px-3 py-5 text-center">
                <BookOpen aria-hidden="true" className="mx-auto size-5 text-primary" />
                <p className="mt-2 text-xs font-semibold text-text-main">Start with a chapter</p>
                <p className="mt-1 text-[11px] leading-4 text-text-secondary">Your study materials will be organized here.</p>
              </div>
            ) : (
              <div className="space-y-2">
                {chapters.map((chapter) => {
                  const isActive = chapter.id === activeChapter?.id;
                  const isExpanded = expandedChapters.has(chapter.id);
                  return (
                    <section key={chapter.id} className={`overflow-hidden rounded-xl border transition-colors ${isActive ? "border-primary/15 bg-soft-blue/70" : "border-transparent bg-transparent"}`}>
                      <div className="flex items-center gap-1 px-2 py-2">
                        <button
                          type="button"
                          onClick={() => toggleExpanded(chapter.id)}
                          aria-label={`${isExpanded ? "Collapse" : "Expand"} ${chapter.name}`}
                          aria-expanded={isExpanded}
                          className="flex size-6 shrink-0 items-center justify-center rounded-md text-primary hover:bg-surface/70"
                        >
                          {isExpanded ? <ChevronDown aria-hidden="true" className="size-3.5" /> : <ChevronRight aria-hidden="true" className="size-3.5" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => selectChapter(chapter)}
                          className="min-w-0 flex-1 rounded-md py-0.5 text-left focus-visible:outline-2 focus-visible:outline-primary"
                        >
                          <span className={`block truncate text-sm font-semibold ${isActive ? "text-text-main" : "text-text-secondary"}`}>{chapter.name}</span>
                          <span className="mt-0.5 block text-[11px] leading-4 text-text-secondary">
                            {chapter.materials.length} {chapter.materials.length === 1 ? "material" : "materials"}
                          </span>
                        </button>
                        <ItemControls kind="chapters" id={chapter.id} subjectId={cardId} name={chapter.name}/>
                      </div>

                      {isExpanded && (
                        <div className="space-y-1.5 px-2 pb-2 pl-8">
                          {chapter.materials.map((material) => (
                            <div key={material.id} className="flex items-center">
                            <button
                              type="button"
                              onClick={() => {
                                selectChapter(chapter);
                                openMaterial(material);
                              }}
                              className={`flex w-full min-w-0 items-center gap-2 rounded-lg border px-2 py-2 text-left transition hover:border-primary/30 hover:bg-surface ${activeMaterial?.id === material.id && activePanel === "pdf" ? "border-primary/30 bg-surface" : "border-border/70 bg-surface/80"}`}
                            >
                              <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-soft-blue text-primary">
                                <FileText aria-hidden="true" className="size-4" />
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block truncate text-[11px] font-semibold text-text-main">{material.name}</span>
                                <span className="mt-0.5 block truncate text-[10px] text-text-secondary">
                                  {isPdf(material) ? "PDF" : (material.mimeType?.split("/")[0]?.toUpperCase() || "FILE")} · {formatFileSize(material.size)}
                                </span>
                              </span>
                              {activeMaterial?.id === material.id && activePanel === "pdf" && <Check aria-hidden="true" className="size-3.5 shrink-0 text-primary" />}
                            </button>
                            <ItemControls kind="materials" id={Number(material.id)} subjectId={cardId} name={material.name}/>
                            </div>
                          ))}
                          <UploadMaterialForm pending={isUploading} onUpload={data => uploadFile(chapter, data)}/>
                        </div>
                      )}
                    </section>
                  );
                })}
              </div>
            )}
          </div>

          <div className="border-t border-border px-4 py-3 sm:px-5">
            <Link href="/materials" className="inline-flex items-center gap-2 text-xs font-semibold text-text-secondary transition hover:text-primary focus-visible:outline-2 focus-visible:outline-primary">
              <ArrowLeft aria-hidden="true" className="size-3.5" />
              Back to My Subjects
            </Link>
          </div>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col bg-background">
          <header className="flex min-h-[76px] items-center gap-3 border-b border-border bg-surface px-3 sm:px-5 lg:px-6">
            {!sidebarOpen && (
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open chapters panel"
                title="Open chapters panel"
                className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-text-secondary transition hover:bg-surface-secondary hover:text-text-main focus-visible:outline-2 focus-visible:outline-primary"
              >
                <PanelLeftOpen aria-hidden="true" className="size-[18px]" />
              </button>
            )}
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-soft-blue text-primary">
              <Sparkles aria-hidden="true" className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <h1 className="truncate text-lg font-bold leading-6 text-text-main sm:text-xl">AI Study Helper</h1>
              <p className="truncate text-xs leading-5 text-text-secondary sm:text-sm">A little guidance. A lot more understanding.</p>
            </div>
            <div className="hidden items-center gap-2 rounded-full border border-border bg-surface-secondary px-3 py-1.5 sm:flex">
              <span className={`size-2 rounded-full ${totalMaterials > 0 ? "bg-success" : "bg-text-muted"}`} />
              <span className="text-xs font-semibold text-text-secondary">{totalMaterials > 0 ? "Ready to study" : "Add study materials"}</span>
            </div>
          </header>

          {error && (
            <div role="alert" className="mx-3 mt-3 rounded-xl border border-error/25 bg-error/5 px-4 py-2.5 text-sm text-error sm:mx-6">
              {error}
            </div>
          )}

          <div className="mx-3 mt-3 flex min-h-[58px] items-center justify-between gap-3 rounded-xl border border-border bg-surface px-3.5 py-2.5 shadow-(--sg-card-shadow) sm:mx-6 sm:mt-4 sm:px-4">
            <div className="min-w-0">
              <h2 className="truncate text-sm font-bold leading-5 text-text-main sm:text-base">{subject.name}</h2>
              <p className="mt-0.5 truncate text-[11px] leading-4 text-text-secondary sm:text-xs">
                Answers grounded in your {totalMaterials} {totalMaterials === 1 ? "material" : "materials"}
                {activeChapter ? ` · ${activeChapter.name}` : ""}
              </p>
            </div>
            {totalMaterials > 0 && (
              <span className="inline-flex shrink-0 items-center gap-1.5 text-[11px] font-semibold text-primary sm:text-xs">
                <span className="size-1.5 rounded-full bg-success" />
                Ready to study
              </span>
            )}
          </div>

          {activePanel === "pdf" && activeMaterial ? (
            <dialog ref={showReader} aria-labelledby="reader-title"
              onCancel={event => { event.preventDefault(); setActivePanel("chat"); }}
              className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none flex-col overflow-hidden border-0 bg-surface p-0 text-text-main open:flex">
              <div className="flex min-h-12 items-center gap-3 border-b border-border px-3 sm:px-4">
                <FileText aria-hidden="true" className="size-4 shrink-0 text-primary" />
                <h2 id="reader-title" className="min-w-0 flex-1 truncate text-sm font-semibold text-text-main">{activeMaterial.name}</h2>
                <button
                  type="button"
                  onClick={() => setActivePanel("chat")}
                  aria-label="Return to AI chat"
                  title="Return to AI chat"
                  className="inline-flex h-8 shrink-0 items-center gap-2 rounded-lg border border-border bg-surface px-2.5 text-xs font-semibold text-primary transition hover:bg-soft-blue focus-visible:outline-2 focus-visible:outline-primary sm:px-3"
                >
                  <MessageSquareText aria-hidden="true" className="size-4" />
                  Back to chat
                </button>
              </div>
              {activeMaterial?.url ? (
                <PdfPreview key={activeMaterial.url} url={activeMaterial.url} name={activeMaterial.name} />
              ) : (
                <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-6 text-center">
                  <FileText aria-hidden="true" className="size-10 text-primary/70" />
                  <p className="mt-3 text-sm font-semibold text-text-main">Preview link unavailable</p>
                  <p className="mt-1 max-w-sm text-xs leading-5 text-text-secondary">
                    This material is saved, but the API did not return a PDF URL to display here.
                  </p>
                </div>
              )}
            </dialog>
          ) : null}
          <StudyChat hidden={activePanel === "pdf" && Boolean(activeMaterial)} cardId={cardId}
            subjectName={subject.name} chapters={chapters} activeChapter={activeChapter} selectedFileId={selectedFileId} totalMaterials={totalMaterials}
            conversationId={conversationId} setConversationId={setConversationId}/>
        </section>
      </div>
    </div>
  );
}
