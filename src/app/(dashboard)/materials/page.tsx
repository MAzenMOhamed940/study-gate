import SubjectsGrid from "@/features/materials/components/SubjectsGrid";
import { getSubjects } from "@/features/materials/services/subjects.server";

export default async function MaterialsPage() {
  const { subjects, error } = await getSubjects();

  return (
    <section className="min-h-[calc(100dvh-4rem)] w-full px-4 pb-10 pt-6 text-text-main sm:px-6 sm:pt-8 lg:px-8 lg:pt-9">
      <div className="mx-auto w-full max-w-360">
        <header className="mb-8">
          <h1 className="text-[30px] font-extrabold leading-10 tracking-[-0.75px] text-text-main sm:text-4xl sm:tracking-[-0.9px]">
            My Subjects
          </h1>
          <p className="mt-1 text-sm font-medium leading-6 text-text-secondary sm:text-base">
            Manage and access your learning courses
          </p>
        </header>

        {error && (
          <p
            role="alert"
            className="mb-6 rounded-xl border border-error/25 bg-error/5 px-4 py-3 text-sm text-error"
          >
            {error}
          </p>
        )}

        <SubjectsGrid initialSubjects={subjects} />
      </div>
    </section>
  );
}
