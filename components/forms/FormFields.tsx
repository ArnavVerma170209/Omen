"use client";

import { Star } from "lucide-react";
import type { FormField, FormSchemaType } from "@/lib/form-schema/form.schema";

type FormFieldsProps = {
  fields: FormField[];
  theme: FormSchemaType["theme"];
  disabled?: boolean;
};

export default function FormFields({
  fields,
  theme,
  disabled = false,
}: FormFieldsProps) {
  const visibleFields = fields.filter((field) => !field.isHidden);
  const controlClassName =
    "h-14 w-full max-w-2xl rounded-xs border border-slate-300 px-4 text-base outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/15";

  return (
    <ol className="mt-16 space-y-12">
      {visibleFields.map((field) => {
        const fieldTextColor = field.appearance?.textColor ?? theme.textColor;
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
              disabled={disabled}
            >
              <legend className="text-xl font-semibold sm:text-2xl">
                {field.label}
                {field.required && (
                  <span className="ml-1 text-rose-600" aria-hidden="true">
                    *
                  </span>
                )}
              </legend>
              {field.description && (
                <p className="mt-2 text-sm opacity-70">{field.description}</p>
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
                    min={field.type === "NUMBER" ? field.settings.min : undefined}
                    max={field.type === "NUMBER" ? field.settings.max : undefined}
                    minLength={
                      field.type === "SHORT_TEXT"
                        ? field.settings.minLength
                        : undefined
                    }
                    maxLength={
                      field.type === "SHORT_TEXT"
                        ? field.settings.maxLength
                        : undefined
                    }
                    style={fieldStyle}
                  />
                ) : field.type === "LONG_TEXT" ? (
                  <textarea
                    aria-label={field.label}
                    className="min-h-28 w-full max-w-2xl resize-y rounded-xs border border-slate-300 px-4 py-3 text-base outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/15"
                    name={field.id}
                    placeholder={field.placeholder}
                    required={field.required}
                    minLength={field.settings.minLength}
                    maxLength={field.settings.maxLength}
                    style={fieldStyle}
                  />
                ) : field.type === "MULTIPLE_CHOICE" ||
                  field.type === "CHECKBOX" ? (
                  <div className="max-w-2xl space-y-2">
                    {field.settings.options.map((option, index) => (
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
                            field.type === "CHECKBOX" ? "checkbox" : "radio"
                          }
                          name={field.id}
                          value={option.id}
                          required={
                            field.type === "MULTIPLE_CHOICE" &&
                            field.required &&
                            index === 0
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
                              required={field.required && rating === 1}
                              style={{ accentColor: theme.accentColor }}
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
  );
}
