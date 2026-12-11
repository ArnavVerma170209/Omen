import Link from "next/link";
import {
  Eye,
  History,
  Save,
  Settings,
  SlidersHorizontal,
  Upload,
} from "lucide-react";
import DynamicBreadcrumb from "@/components/MyBreadcrumb";
import type { FormEditorPanel, FormEditorStatus } from "./types";

type FormEditorNavbarProps = {
  title: string;
  slug: string;
  status: FormEditorStatus;
  activePanel: FormEditorPanel | null;
  isDirty: boolean;
  canSave: boolean;
  isPending: boolean;
  saveError: string | null;
  onSave: () => void;
  onPublish: () => void;
  onOpenPanel: (panel: FormEditorPanel) => void;
};

const statusStyles: Record<FormEditorStatus, string> = {
  DRAFT: "bg-slate-100 text-slate-600",
  PUBLISHED: "bg-emerald-50 text-emerald-700",
  ARCHIVED: "bg-amber-50 text-amber-700",
};

export default function FormEditorNavbar({
  title,
  slug,
  status,
  activePanel,
  isDirty,
  canSave,
  isPending,
  saveError,
  onSave,
  onPublish,
  onOpenPanel,
}: FormEditorNavbarProps) {
  const iconButtonClass =
    "inline-flex size-9 items-center justify-center rounded-md text-slate-600 transition hover:bg-teal-50 hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400";

  return (
    <header className="relative z-30 flex min-h-16 shrink-0 flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 text-slate-900 sm:px-6">
      <DynamicBreadcrumb currentLabel={title || "Untitled form"} variant="light" />

      <div className="flex flex-wrap items-center justify-end gap-2">
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[status]}`}
        >
          {status.charAt(0) + status.slice(1).toLowerCase()}
        </span>
        <button
          type="button"
          aria-label="Save changes"
          title={isDirty ? "Save changes" : "All changes saved"}
          disabled={!isDirty || !canSave || isPending}
          onClick={onSave}
          className={`${iconButtonClass} disabled:cursor-not-allowed disabled:opacity-40`}
        >
          <Save size={18} aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Past versions"
          title="Past versions"
          aria-pressed={activePanel === "versions"}
          onClick={() => onOpenPanel("versions")}
          className={`${iconButtonClass} ${
            activePanel === "versions" ? "bg-teal-50 text-teal-700" : ""
          }`}
        >
          <History size={19} aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Form settings"
          title="Form settings"
          aria-pressed={activePanel === "settings"}
          onClick={() => onOpenPanel("settings")}
          className={`${iconButtonClass} ${
            activePanel === "settings" ? "bg-teal-50 text-teal-700" : ""
          }`}
        >
          <Settings size={19} aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-pressed={activePanel === "customize"}
          onClick={() => onOpenPanel("customize")}
          className={`rounded-md border px-3 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${
            activePanel === "customize"
              ? "border-teal-200 bg-teal-50 text-teal-800"
              : "border-slate-200 bg-white text-slate-700 hover:border-teal-200 hover:bg-teal-50"
          }`}
        >
          <SlidersHorizontal
            className="mr-2 inline-block text-teal-600"
            size={16}
            aria-hidden="true"
          />
          Customize
        </button>
        <Link
          href={`/forms/${slug}/preview`}
          className="rounded-md px-2 py-2 text-sm font-medium text-slate-600 hover:bg-teal-50 hover:text-teal-700"
        >
          <Eye className="mr-1.5 inline-block" size={16} aria-hidden="true" />
          Preview
        </Link>
        <button
          type="button"
          disabled={status === "ARCHIVED" || isDirty || isPending}
          onClick={onPublish}
          className="rounded-md bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Upload className="mr-1.5 inline-block" size={16} aria-hidden="true" />
          Publish
        </button>
      </div>

      <span className="sr-only" role="status">
        {isDirty ? "Unsaved changes" : "All changes saved"}
      </span>
      {saveError && (
        <p className="w-full text-right text-sm text-rose-600" role="alert">
          {saveError}
        </p>
      )}
    </header>
  );
}
