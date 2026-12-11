"use client";

import { useFormEditor } from "@/lib/stores/use-form-editor";
import FieldAnswerPreview from "./canvas/FieldAnswerPreview";
import getCoverBackground from "./canvas/get-cover-background";

type FormCanvasProps = {
  coverImg: string | null;
  disabled: boolean;
};

export default function FormCanvas({ coverImg, disabled }: FormCanvasProps) {
  const theme = useFormEditor((state) => state.theme);
  const title = useFormEditor((state) => state.title);
  const setTitle = useFormEditor((state) => state.setTitle);
  const description = useFormEditor((state) => state.description);
  const setDescription = useFormEditor((state) => state.setDescription);
  const fields = useFormEditor((state) => state.fields);
  const selectField = useFormEditor((state) => state.selectField);
  const updateField = useFormEditor((state) => state.updateField);

  return (
    <section
      className="min-h-0 min-w-0 flex-1 overflow-y-auto"
      style={{
        backgroundColor: theme.backgroundColor,
        color: theme.textColor,
      }}
    >
      <div
        aria-label="Form cover"
        className="h-56 w-full bg-cover bg-center sm:h-64"
        role="img"
        style={{ backgroundImage: getCoverBackground(coverImg) }}
      />

      <div className="mx-auto w-full max-w-4xl px-5 pb-24 pt-24 sm:px-8 sm:pt-28">
        <input
          aria-label="Form title"
          className="w-full rounded-xs border-0 bg-transparent px-2 py-1 text-4xl font-bold tracking-tight outline-none transition-colors hover:bg-black/[0.03] focus:bg-black/[0.03] placeholder:opacity-50 sm:text-5xl"
          maxLength={200}
          value={title}
          disabled={disabled}
          onBlur={(event) =>
            setTitle(event.currentTarget.value.trim() || "Untitled Form")
          }
          onChange={(event) => setTitle(event.target.value)}
        />
        <textarea
          aria-label="Form description"
          className="mt-4 min-h-10 w-full resize-y rounded-xs border-0 bg-transparent px-2 py-1 text-lg outline-none transition-colors hover:bg-black/[0.03] focus:bg-black/[0.03] placeholder:opacity-50"
          maxLength={1000}
          placeholder="Add a description..."
          value={description}
          disabled={disabled}
          onChange={(event) => setDescription(event.target.value)}
        />

        {fields.length === 0 ? (
          <p className="mt-16 text-sm opacity-60">
            Choose a block from the left to start building your form.
          </p>
        ) : (
          <ol className="mt-16 space-y-12">
            {fields.map((field, index) => {
              const fieldTextColor =
                field.appearance?.textColor ?? theme.textColor;
              const fieldBackgroundColor =
                field.appearance?.backgroundColor ?? theme.surfaceColor;

              return (
                <li key={field.id}>
                  <div
                    className="rounded-xs px-2 py-3"
                    onClick={() => selectField(field.id)}
                    onMouseEnter={() => selectField(field.id)}
                  >
                    <input
                      aria-label={`Question ${index + 1}`}
                      className="w-full rounded-xs border-0 bg-transparent px-1 py-1 text-xl font-semibold outline-none transition-colors hover:bg-black/[0.03] focus:bg-black/[0.03] placeholder:opacity-50 sm:text-2xl"
                      maxLength={500}
                      value={field.label}
                      disabled={disabled}
                      style={{ color: fieldTextColor }}
                      onFocus={() => selectField(field.id)}
                      onBlur={(event) => {
                        const label = event.currentTarget.value.trim();
                        const normalizedLabel = label || "Untitled question";
                        if (normalizedLabel !== field.label) {
                          updateField(field.id, {
                            ...field,
                            label: normalizedLabel,
                          });
                        }
                      }}
                      onChange={(event) =>
                        updateField(field.id, {
                          ...field,
                          label: event.target.value,
                        })
                      }
                    />
                    <div className="mt-5">
                      <FieldAnswerPreview
                        field={field}
                        backgroundColor={fieldBackgroundColor}
                        textColor={fieldTextColor}
                        accentColor={theme.accentColor}
                        disabled={disabled}
                        onSelect={() => selectField(field.id)}
                        onFieldChange={(updatedField) =>
                          updateField(field.id, updatedField)
                        }
                      />
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </section>
  );
}
