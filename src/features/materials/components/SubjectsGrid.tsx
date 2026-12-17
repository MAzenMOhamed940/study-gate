"use client";

import { useActionState, useCallback, useEffect, useRef, useState } from "react";
import { LoaderCircle, Plus } from "lucide-react";
import ItemControls from "./ItemControls";
import Link from "next/link";
import { toast } from "react-toastify";

import {
  createSubjectAction,
  type CreateSubjectActionState,
} from "../actions/createSubject.action";
import type { Subject } from "../schemas/subject.schema";

const initialActionState: CreateSubjectActionState = { status: "idle" };

export default function SubjectsGrid({
  initialSubjects,
}: {
  initialSubjects: Subject[];
}) {
  const subjects = initialSubjects;
  const handleSubjectCreated = useCallback(() => {
    toast.success("Subject created successfully.", {
      hideProgressBar: true,
    });
  }, []);

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {subjects.map((subject) => (
        <article key={subject.card_id} className="relative">
          <div className="absolute right-2 top-2 z-10">
            <ItemControls kind="subjects" id={subject.card_id} subjectId={subject.card_id} name={subject.name}/>
          </div>
          <Link
            href={`/materials/${subject.card_id}`}
            aria-label={`Open ${subject.name} workspace`}
            className="flex min-h-55 min-w-0 items-center justify-center rounded-2xl border border-border bg-surface p-6 text-center shadow-(--sg-card-shadow) transition-[border-color,transform] hover:-translate-y-0.5 hover:border-primary/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <h2 className="wrap-break-word text-lg font-bold leading-6 text-text-main">{subject.name}</h2>
          </Link>
        </article>
      ))}

      <NewSubjectCard onCreated={handleSubjectCreated} />
    </div>
  );
}

function NewSubjectCard({ onCreated }: { onCreated: (subject: Subject) => void }) {
  const [isCreating, setIsCreating] = useState(false);
  const createTriggerRef = useRef<HTMLButtonElement>(null);
  const handleCreated = useCallback(
    (subject: Subject) => {
      onCreated(subject);
      setIsCreating(false);
      requestAnimationFrame(() => createTriggerRef.current?.focus());
    },
    [onCreated],
  );

  if (isCreating) {
    return (
      <CreateSubjectForm
        onCancel={() => setIsCreating(false)}
        onCreated={handleCreated}
      />
    );
  }

  return (
    <button
      type="button"
      ref={createTriggerRef}
      onClick={() => setIsCreating(true)}
      className="group flex min-h-55 w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-primary/35 bg-surface-secondary px-5 py-5 text-center transition-colors hover:border-primary hover:bg-soft-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <span className="mb-3 flex size-10 items-center justify-center rounded-full bg-soft-blue text-primary transition-transform group-hover:scale-105 motion-reduce:transition-none">
        <Plus aria-hidden="true" className="size-5" strokeWidth={2.25} />
      </span>
      <span className="text-base font-bold text-primary-dark">Create New Subject</span>
      <span className="mt-1 text-xs leading-4 text-text-secondary">
        Add courses or syllabus tracks
      </span>
    </button>
  );
}

function CreateSubjectForm({
  onCancel,
  onCreated,
}: {
  onCancel: () => void;
  onCreated: (subject: Subject) => void;
}) {
  const [state, formAction, isPending] = useActionState(
    createSubjectAction,
    initialActionState,
  );

  useEffect(() => {
    if (state.status === "success") onCreated(state.subject);
  }, [onCreated, state]);

  return (
    <section
      aria-labelledby="create-subject-title"
      className="flex min-h-[220px] min-w-0 flex-col justify-center rounded-2xl border-2 border-primary/40 bg-surface p-5 shadow-(--sg-card-shadow)"
    >
      <h2 id="create-subject-title" className="text-base font-bold text-text-main">
        Create New Subject
      </h2>

      <form action={formAction} className="mt-3 space-y-3" noValidate>
        <div>
          <label
            htmlFor="subject-name"
            className="mb-1.5 block text-xs font-semibold text-text-secondary"
          >
            Subject name
          </label>
          <input
            id="subject-name"
            name="name"
            type="text"
            autoFocus
            autoComplete="off"
            required
            aria-invalid={state.status === "error"}
            aria-describedby={state.status === "error" ? "subject-error" : undefined}
            placeholder="e.g. Mathematics"
            className="h-10 w-full rounded-xl border border-input-border bg-input-bg px-3 text-sm text-text-main outline-none transition placeholder:text-text-muted focus:border-primary focus:ring-4 focus:ring-primary/15"
          />
          {state.status === "error" && (
            <p id="subject-error" role="alert" className="mt-1.5 text-xs text-error">
              {state.message}
            </p>
          )}
        </div>

        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={isPending}
            className="rounded-lg px-3 py-2 text-sm font-semibold text-text-secondary transition-colors hover:bg-surface-secondary hover:text-text-main focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isPending}
            className="inline-flex min-w-24 items-center justify-center gap-2 rounded-xl bg-primary-dark px-4 py-2 text-sm font-semibold text-on-primary transition-colors hover:bg-primary disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {isPending && <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />}
            {isPending ? "Creating" : "Create"}
          </button>
        </div>
      </form>
    </section>
  );
}
