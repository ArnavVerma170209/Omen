export type FormEditorStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export type FormEditorPanel = "customize" | "settings" | "versions";

export type FormVersionSummary = {
  id: string;
  versionNumber: number;
  createdAt: string;
  publishedAt: string | null;
};
