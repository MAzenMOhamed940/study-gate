import { z } from "zod";

export const createChapterSchema = z.object({
  name: z.string().trim().min(1, "Enter a chapter name.").max(120),
  subjectId: z.number().int().positive(),
});

export const chapterSchema = z
  .object({
    id: z.number().int().positive().optional(),
    chapter_id: z.number().int().positive().optional(),
    chapterId: z.number().int().positive().optional(),
    name: z.string().trim().min(1),
  })
  .passthrough();

export type WorkspaceChapter = {
  id: number;
  name: string;
  materials: WorkspaceMaterial[];
};

export type WorkspaceMaterial = {
  id: string;
  name: string;
  url: string | null;
  mimeType: string | null;
  size: number | null;
};
