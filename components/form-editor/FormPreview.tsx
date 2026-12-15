"use client";

import { useState } from "react";
import Link from "next/link";
import { useFormEditor } from "@/lib/stores/use-form-editor";
import getCoverBackground from "./canvas/get-cover-background";
import FormFields from "@/components/forms/FormFields";

type FormPreviewProps = {
  formId: string;
  slug: string;
  coverImg: string | null;
};

export default function FormPreview({
  formId,
  slug,
  coverImg,
}: FormPreviewProps) {
  const [submitted, setSubmitted] = useState(false);
  const storedFormId = useFormEditor((state) => state.formId);
  const title = useFormEditor((state) => state.title);
  const description = useFormEditor((state) => state.description);
  const theme = useFormEditor((state) => state.theme);
  const fields = useFormEditor((state) => state.fields);
  const hasCurrentForm = storedFormId === formId;
  const visibleFields = fields.filter((field) => !field.isHidden);

  return (
    <main
      className="min-h-dvh"
      style={{ backgroundColor: theme.backgroundColor, color: theme.textColor }}
    >
      <header className="flex min-h-14 items-center justify-between border-b border-slate-200 bg-white px-5">
        <Link
          href={`/forms/${slug}`}
          className="rounded-xs px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
        >
          Back to editor
        </Link>
        <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-800">
          Preview only
        </span>
      </header>

      <div
        aria-label="Form cover"
        className="h-56 w-full bg-cover bg-center sm:h-64"
        role="img"
        style={{ backgroundImage: getCoverBackground(coverImg) }}
      />

      <div className="mx-auto w-full max-w-4xl px-5 pb-24 pt-20 sm:px-8 sm:pt-24">
        {!hasCurrentForm ? (
          <p className="text-sm opacity-70">
            Open Preview from the form editor to see its current unsaved changes.
          </p>
        ) : (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              setSubmitted(true);
            }}
          >
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              {title}
            </h1>
            {description && (
              <p className="mt-4 whitespace-pre-wrap text-lg">{description}</p>
            )}

            {visibleFields.length === 0 ? (
              <p className="mt-16 text-sm opacity-60">
                This form does not have any questions yet.
              </p>
            ) : (
              <FormFields fields={fields} theme={theme} />
            )}

            {visibleFields.length > 0 && (
              <div className="mt-12">
                <button
                  type="submit"
                  className="rounded-xs px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: theme.accentColor,
                    outlineColor: theme.accentColor,
                  }}
                >
                  Submit
                </button>
                {submitted && (
                  <p className="mt-4 text-sm" role="status">
                    Preview only — responses are not saved.
                  </p>
                )}
              </div>
            )}
          </form>
        )}
      </div>
    </main>
  );
}
