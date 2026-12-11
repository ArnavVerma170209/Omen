import { ChevronDown, Star } from "lucide-react";
import type { FormField } from "@/lib/form-schema/types";
import OptionEditor from "./OptionEditor";

type FieldAnswerPreviewProps = {
  field: FormField;
  backgroundColor: string;
  textColor: string;
  accentColor: string;
  disabled: boolean;
  onFieldChange: (updatedField: FormField) => void;
  onSelect: () => void;
};

export default function FieldAnswerPreview({
  field,
  backgroundColor,
  textColor,
  accentColor,
  disabled,
  onFieldChange,
  onSelect,
}: FieldAnswerPreviewProps) {
  const controlStyle = {
    backgroundColor,
    borderColor: "#cbd5e1",
    color: textColor,
    accentColor,
  };
  const inputClassName =
    "h-14 w-full max-w-2xl rounded-xs border px-4 text-base outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/15";

  switch (field.type) {
    case "SHORT_TEXT":
    case "EMAIL":
    case "NUMBER":
    case "DATE":
      return (
        <input
          aria-label="Answer placeholder"
          className={inputClassName}
          maxLength={500}
          value={field.placeholder ?? ""}
          disabled={disabled}
          onFocus={onSelect}
          onChange={(event) =>
            onFieldChange({ ...field, placeholder: event.target.value })
          }
          placeholder="Type your answer"
          style={{ ...controlStyle, color: "#94a3b8" }}
        />
      );
    case "LONG_TEXT":
      return (
        <textarea
          aria-label="Answer placeholder"
          className="min-h-28 w-full max-w-2xl resize-y rounded-xs border px-4 py-3 text-base outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/15"
          maxLength={500}
          value={field.placeholder ?? ""}
          disabled={disabled}
          onFocus={onSelect}
          onChange={(event) =>
            onFieldChange({ ...field, placeholder: event.target.value })
          }
          placeholder="Type your answer"
          style={{ ...controlStyle, color: "#94a3b8" }}
        />
      );
    case "MULTIPLE_CHOICE":
    case "CHECKBOX":
      return (
        <OptionEditor
          options={field.settings.options}
          variant={field.type === "CHECKBOX" ? "checkbox" : "radio"}
          backgroundColor={backgroundColor}
          textColor={textColor}
          disabled={disabled}
          onFocus={onSelect}
          onChange={(options) =>
            onFieldChange({
              ...field,
              settings: { ...field.settings, options },
            })
          }
        />
      );
    case "DROPDOWN":
      return (
        <>
          <div className="relative w-full max-w-2xl">
            <input
              aria-label="Dropdown placeholder"
              className={inputClassName}
              maxLength={500}
              value={field.placeholder ?? ""}
              disabled={disabled}
              onFocus={onSelect}
              onChange={(event) =>
                onFieldChange({ ...field, placeholder: event.target.value })
              }
              placeholder="Select an option"
              style={{ ...controlStyle, color: "#94a3b8" }}
            />
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />
          </div>
          <OptionEditor
            options={field.settings.options}
            variant="dropdown"
            backgroundColor={backgroundColor}
            textColor={textColor}
            disabled={disabled}
            onFocus={onSelect}
            onChange={(options) =>
              onFieldChange({
                ...field,
                settings: { ...field.settings, options },
              })
            }
          />
        </>
      );
    case "RATING":
      return (
        <div
          aria-label={`Rating scale preview, out of ${field.settings.maxRating}`}
          className="flex gap-2 text-3xl leading-none"
          style={{ color: textColor }}
        >
          {Array.from(
            { length: Math.min(field.settings.maxRating, 10) },
            (_, index) => (
              <Star
                key={index}
                aria-hidden="true"
                size={30}
                strokeWidth={1.8}
              />
            ),
          )}
        </div>
      );
  }
}
