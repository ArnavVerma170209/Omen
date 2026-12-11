"use client";

import { useState } from "react";
import Link from "next/link";
import { Star } from "lucide-react";
import { useFormEditor } from "@/lib/stores/use-form-editor";
import getCoverBackground from "./canvas/get-cover-background";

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
  const controlClassName =
    "h-14 w-full max-w-2xl rounded-xs border border-slate-300 px-4 text-base outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/15";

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
              <ol className="mt-16 space-y-12">
                {visibleFields.map((field) => {
                  const fieldTextColor =
                    field.appearance?.textColor ?? theme.textColor;
                  const fieldBackgroundColor =
                    field.appearance?.backgroundColor ?? theme.surfaceColor;
                  const fieldStyle = {
                    backgroundColor: fieldBackgroundColor,
                    borderColor: "#cbd5e1",
                    color: fieldTextColor,
                    accentColor: theme.accentColor,
                  };

                  return (
                    <li key={field.id}>
                      <fieldset
                        className="min-w-0"
                        aria-required={field.required}
                      >
                        <legend className="text-xl font-semibold sm:text-2xl">
                          {field.label}
                          {field.required && (
                            <span
                              className="ml-1 text-rose-600"
                              aria-hidden="true"
                            >
                              *
                            </span>
                          )}
                        </legend>
                        {field.description && (
                          <p className="mt-2 text-sm opacity-70">
                            {field.description}
                          </p>
                        )}

                        <div className="mt-5">
                          {field.type === "SHORT_TEXT" ||
                          field.type === "EMAIL" ||
                          field.type === "NUMBER" ||
                          field.type === "DATE" ? (
                            <input
                              aria-label={field.label}
                              className={controlClassName}
                              name={field.id}
                              type={
                                field.type === "EMAIL"
                                  ? "email"
                                  : field.type === "NUMBER"
                                    ? "number"
                                    : field.type === "DATE"
                                      ? "date"
                                      : "text"
                              }
                              placeholder={field.placeholder}
                              required={field.required}
                              style={fieldStyle}
                            />
                          ) : field.type === "LONG_TEXT" ? (
                            <textarea
                              aria-label={field.label}
                              className="min-h-28 w-full max-w-2xl resize-y rounded-xs border border-slate-300 px-4 py-3 text-base outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/15"
                              name={field.id}
                              placeholder={field.placeholder}
                              required={field.required}
                              style={fieldStyle}
                            />
                          ) : field.type === "MULTIPLE_CHOICE" ||
                            field.type === "CHECKBOX" ? (
                            <div className="max-w-2xl space-y-2">
                              {field.settings.options.map((option) => (
                                <label
                                  key={option.id}
                                  className="flex items-center gap-3 rounded-xs px-3 py-2 transition-colors hover:bg-black/[0.03]"
                                  style={{
                                    backgroundColor: fieldBackgroundColor,
                                    color: fieldTextColor,
                                  }}
                                >
                                  <input
                                    type={
                                      field.type === "CHECKBOX"
                                        ? "checkbox"
                                        : "radio"
                                    }
                                    name={field.id}
                                    value={option.id}
                                    required={
                                      field.type === "MULTIPLE_CHOICE" &&
                                      field.required
                                    }
                                    style={{ accentColor: theme.accentColor }}
                                  />
                                  {option.label}
                                </label>
                              ))}
                            </div>
                          ) : field.type === "DROPDOWN" ? (
                            <select
                              aria-label={field.label}
                              className={controlClassName}
                              defaultValue=""
                              name={field.id}
                              required={field.required}
                              style={fieldStyle}
                            >
                              <option value="" disabled>
                                {field.placeholder || "Select an option"}
                              </option>
                              {field.settings.options.map((option) => (
                                <option key={option.id} value={option.id}>
                                  {option.label}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <div
                              className="flex flex-wrap gap-3"
                              role="radiogroup"
                              aria-label={field.label}
                              aria-required={field.required}
                            >
                              {Array.from(
                                { length: field.settings.maxRating },
                                (_, index) => {
                                  const rating = index + 1;
                                  return (
                                    <label
                                      key={rating}
                                      className="cursor-pointer text-3xl leading-none"
                                      style={{ color: fieldTextColor }}
                                    >
                                      <input
                                        className="peer sr-only"
                                        type="radio"
                                        name={field.id}
                                        value={rating}
                                        required={
                                          field.required && rating === 1
                                        }
                                      />
                                      <Star
                                        aria-hidden="true"
                                        size={30}
                                        strokeWidth={1.8}
                                        className="transition-transform peer-checked:hidden"
                                      />
                                      <Star
                                        aria-hidden="true"
                                        size={30}
                                        strokeWidth={1.8}
                                        fill="currentColor"
                                        className="hidden transition-transform peer-checked:block peer-checked:scale-110"
                                      />
                                    </label>
                                  );
                                },
                              )}
                            </div>
                          )}
                        </div>
                      </fieldset>
                    </li>
                  );
                })}
              </ol>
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
