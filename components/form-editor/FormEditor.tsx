"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  FormSchema,
  type FormSchemaType,
} from "@/lib/form-schema/form.schema";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useFormEditor } from "@/lib/stores/use-form-editor";
import saveForm from "@/lib/forms/saveForm";
import publishForm from "@/lib/forms/publishForm";
import FormCanvas from "./FormCanvas";
import FormEditorLeftSidebar from "./FormEditorLeftSidebar";
import FormEditorNavbar from "./FormEditorNavbar";
import FormEditorRightSidebar from "./FormEditorRightSidebar";
import type {
  FormEditorPanel,
  FormEditorStatus,
  FormVersionSummary,
} from "./types";

type FormEditorProps = {
  formId: string;
  slug: string;
  coverImg: string | null;
  status: FormEditorStatus;
  versionId: string;
  initialStructure: FormSchemaType;
  versions: FormVersionSummary[];
};

export default function FormEditor({
  formId,
  slug,
  coverImg,
  status: initialStatus,
  versionId: initialVersionId,
  initialStructure,
  versions,
}: FormEditorProps) {
  const router = useRouter();
  const loadForm = useFormEditor((state) => state.loadForm);
  const storedFormId = useFormEditor((state) => state.formId);
  const currentVersionId = useFormEditor((state) => state.versionId);
  const setVersionId = useFormEditor((state) => state.setVersionId);
  const title = useFormEditor((state) => state.title);
  const description = useFormEditor((state) => state.description);
  const theme = useFormEditor((state) => state.theme);
  const fields = useFormEditor((state) => state.fields);
  const canSave = FormSchema.safeParse({
    title,
    description,
    theme,
    fields,
  }).success;
  const isDirty = useFormEditor((state) => state.isDirty);
  const markSaved = useFormEditor((state) => state.markSaved);
  const [leftWidth, setLeftWidth] = useState(240);
  const [rightWidth, setRightWidth] = useState(300);
  const [leftCollapsed, setLeftCollapsed] = useState(false);
  const [rightCollapsed, setRightCollapsed] = useState(false);
  const [activePanel, setActivePanel] =
    useState<FormEditorPanel | null>("customize");
  const [status, setStatus] = useState(initialStatus);
  const [isPending, startTransition] = useTransition();
  const [publishDialogOpen, setPublishDialogOpen] = useState(false);
  const [publishedUrl, setPublishedUrl] = useState("");
  const [saveError, setSaveError] = useState<{
    formId: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (
      storedFormId === formId &&
      currentVersionId === initialVersionId
    ) {
      return;
    }

    loadForm({
      id: formId,
      versionId: initialVersionId,
      ...initialStructure,
    });
  }, [
    formId,
    initialVersionId,
    initialStructure,
    loadForm,
    storedFormId,
    currentVersionId,
  ]);

  const handleSave = () => {
    setSaveError(null);
    startTransition(async () => {
      const result = await saveForm(formId, currentVersionId, {
        title,
        description,
        theme,
        fields,
      });

      if (!result.ok) {
        setSaveError({ formId, message: result.error });
        return;
      }

      setVersionId(result.versionId);
      markSaved();
      router.refresh();
    });
  };

  const handlePublish = () => {
    setSaveError(null);
    startTransition(async () => {
      const result = await publishForm(formId, currentVersionId);

      if (!result.ok) {
        setSaveError({ formId, message: result.error });
        return;
      }

      setStatus(result.status);
      setPublishedUrl(`${window.location.origin}/r/${slug}`);
      setPublishDialogOpen(true);
      router.refresh();
    });
  };

  const openPanel = (panel: FormEditorPanel) => {
    if (!rightCollapsed && activePanel === panel) {
      setRightCollapsed(true);
      setActivePanel(null);
      return;
    }

    setRightCollapsed(false);
    setActivePanel(panel);
  };

  if (storedFormId !== formId) {
    return (
      <main className="flex h-dvh items-center justify-center bg-slate-50 text-slate-700">
        Loading editor...
      </main>
    );
  }

  return (
    <main className="flex h-dvh w-full flex-col overflow-hidden bg-slate-50 text-slate-900">
      <Dialog open={publishDialogOpen} onOpenChange={setPublishDialogOpen}>
        <DialogContent className="gap-0 sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Form published</DialogTitle>
            <DialogDescription>
              Your form is live. Share this public URL:
            </DialogDescription>
          </DialogHeader>
          <a
            href={publishedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 break-all rounded-md bg-muted px-3 py-2 text-sm text-foreground underline underline-offset-4"
          >
            {publishedUrl}
          </a>
        </DialogContent>
      </Dialog>
      <FormEditorNavbar
        title={title}
        slug={slug}
        status={status}
        activePanel={activePanel}
        isDirty={isDirty}
        canSave={canSave}
        isPending={isPending}
        saveError={saveError?.formId === formId ? saveError.message : null}
        onSave={handleSave}
        onPublish={handlePublish}
        onOpenPanel={openPanel}
      />
      <div className="flex min-h-0 flex-1 overflow-hidden">
        <FormEditorLeftSidebar
          width={leftWidth}
          onWidthChange={setLeftWidth}
          disabled={isPending}
          collapsed={leftCollapsed}
          onToggleCollapsed={() => setLeftCollapsed((collapsed) => !collapsed)}
        />
        <FormCanvas coverImg={coverImg} disabled={isPending} />
        <FormEditorRightSidebar
          width={rightWidth}
          onWidthChange={setRightWidth}
          disabled={isPending}
          collapsed={rightCollapsed}
          onToggleCollapsed={() =>
            setRightCollapsed((collapsed) => !collapsed)
          }
          mode={activePanel ?? "customize"}
          status={status}
          slug={slug}
          versions={versions}
        />
      </div>
    </main>
  );
}
