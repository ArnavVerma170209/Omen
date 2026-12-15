"use client";

import { useState, useTransition, type FormEvent } from "react";
import type { FormSchemaType } from "@/lib/form-schema/form.schema";
import submitPublicResponse from "@/lib/forms/submitPublicResponse";
import getCoverBackground from "@/components/form-editor/canvas/get-cover-background";
import FormFields from "./FormFields";

type PublicFormProps = {
  slug: string;
  versionId: string;
  coverImg: string | null;
  structure: FormSchemaType;
};

export default function PublicForm({
  slug,
  versionId,
  coverImg,
  structure,
}: PublicFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    const formData = new FormData(event.currentTarget);
    const answers: Record<string, string | number | string[]> = {};

    for (const field of structure.fields) {
      if (field.isHidden) continue;

      if (field.type === "CHECKBOX") {
        const values = formData.getAll(field.id);
        const selected = values.filter(
          (value): value is string => typeof value === "string",
        );
        if (selected.length > 0) answers[field.id] = selected;
        continue;
      }

      const value = formData.get(field.id);
      if (typeof value !== "string" || value === "") continue;
      answers[field.id] =
        field.type === "NUMBER" || field.type === "RATING"
          ? Number(value)
          : value;
    }

    startTransition(async () => {
      const result = await submitPublicResponse(slug, versionId, answers);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setSubmitted(true);
    });
  };

  return (
    <main
      className="min-h-dvh"
      style={{
        backgroundColor: structure.theme.backgroundColor,
        color: structure.theme.textColor,
      }}
    >
      <div
        aria-label="Form cover"
        className="h-56 w-full bg-cover bg-center sm:h-64"
        role="img"
        style={{ backgroundImage: getCoverBackground(coverImg) }}
      />

      <div className="mx-auto w-full max-w-4xl px-5 pb-24 pt-20 sm:px-8 sm:pt-24">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          {structure.title}
        </h1>
        {structure.description && (
          <p className="mt-4 whitespace-pre-wrap text-lg">
            {structure.description}
          </p>
        )}

        {submitted ? (
          <p className="mt-16 text-lg font-medium" role="status">
            Thank you. Your response has been submitted.
          </p>
        ) : (
          <form onSubmit={handleSubmit}>
            <FormFields
              fields={structure.fields}
              theme={structure.theme}
              disabled={isPending}
            />
            {error && (
              <p className="mt-6 text-sm text-rose-600" role="alert">
                {error}
              </p>
            )}
            <div className="mt-12">
              <button
                type="submit"
                disabled={isPending}
                className="rounded-xs px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                style={{
                  backgroundColor: structure.theme.accentColor,
                  outlineColor: structure.theme.accentColor,
                }}
              >
                {isPending ? "Submitting..." : "Submit"}
              </button>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}
