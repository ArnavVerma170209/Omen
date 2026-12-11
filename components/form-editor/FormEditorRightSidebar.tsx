"use client";

import { PanelRightClose, PanelRightOpen } from "lucide-react";
import type { FieldAppearance } from "@/lib/form-schema/appearance.schema";
import { useFormEditor } from "@/lib/stores/use-form-editor";
import ResizableHandle from "./ResizableHandle";
import type {
  FormEditorPanel,
  FormEditorStatus,
  FormVersionSummary,
} from "./types";

type FormEditorRightSidebarProps = {
  width: number;
  onWidthChange: (width: number) => void;
  disabled: boolean;
  collapsed: boolean;
  onToggleCollapsed: () => void;
  mode: FormEditorPanel;
  status: FormEditorStatus;
  slug: string;
  versions: FormVersionSummary[];
};

function ColorControl({
  label,
  value,
  disabled,
  onChange,
}: {
  label: string;
  value: string;
  disabled: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <label className="flex items-center justify-between gap-3 text-sm text-slate-700">
      <span>{label}</span>
      <input
        aria-label={label}
        className="size-9 cursor-pointer rounded border border-slate-300 bg-white p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 disabled:cursor-not-allowed disabled:opacity-50"
        type="color"
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

export default function FormEditorRightSidebar({
  width,
  onWidthChange,
  disabled,
  collapsed,
  onToggleCollapsed,
  mode,
  status,
  slug,
  versions,
}: FormEditorRightSidebarProps) {
  const theme = useFormEditor((state) => state.theme);
  const updateTheme = useFormEditor((state) => state.updateTheme);
  const fields = useFormEditor((state) => state.fields);
  const selectedFieldId = useFormEditor((state) => state.selectedFieldId);
  const currentVersionId = useFormEditor((state) => state.versionId);
  const setFieldAppearance = useFormEditor(
    (state) => state.setFieldAppearance,
  );
  const selectedField = fields.find((field) => field.id === selectedFieldId);

  const updateFieldAppearance = (
    appearance: Partial<FieldAppearance>,
  ) => {
    if (!selectedField) return;

    setFieldAppearance(selectedField.id, {
      backgroundColor:
        appearance.backgroundColor ??
        selectedField.appearance?.backgroundColor ??
        null,
      textColor:
        appearance.textColor ?? selectedField.appearance?.textColor ?? null,
    });
  };

  if (collapsed) {
    return (
      <aside className="flex h-full w-12 shrink-0 justify-center border-l border-slate-200 bg-white pt-3 text-slate-900">
        <button
          type="button"
          aria-label="Expand editor sidebar"
          title="Expand editor sidebar"
          onClick={onToggleCollapsed}
          className="inline-flex size-9 items-center justify-center rounded-md text-slate-600 hover:bg-teal-50 hover:text-teal-700"
        >
          <PanelRightOpen size={18} aria-hidden="true" />
        </button>
      </aside>
    );
  }

  const panelTitle = {
    customize: "Customize",
    settings: "Form settings",
    versions: "Past versions",
  }[mode];

  return (
    <aside
      className="relative flex h-full shrink-0 flex-col border-l border-slate-200 bg-white text-slate-900"
      style={{ width }}
    >
      <div className="flex min-h-14 items-center justify-between border-b border-slate-200 px-4">
        <h2 className="text-sm font-semibold">{panelTitle}</h2>
        <button
          type="button"
          aria-label="Collapse editor sidebar"
          title="Collapse editor sidebar"
          onClick={onToggleCollapsed}
          className="inline-flex size-8 items-center justify-center rounded-md text-slate-500 hover:bg-teal-50 hover:text-teal-700"
        >
          <PanelRightClose size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="flex-1 space-y-6 overflow-y-auto p-4">
        {mode === "customize" && (
          <>
            <section className="space-y-3">
              <h3 className="text-sm font-semibold">Page colors</h3>
              <ColorControl
                label="Background"
                value={theme.backgroundColor}
                disabled={disabled}
                onChange={(backgroundColor) =>
                  updateTheme({ backgroundColor })
                }
              />
              <ColorControl
                label="Block surface"
                value={theme.surfaceColor}
                disabled={disabled}
                onChange={(surfaceColor) => updateTheme({ surfaceColor })}
              />
              <ColorControl
                label="Text"
                value={theme.textColor}
                disabled={disabled}
                onChange={(textColor) => updateTheme({ textColor })}
              />
              <ColorControl
                label="Accent"
                value={theme.accentColor}
                disabled={disabled}
                onChange={(accentColor) => updateTheme({ accentColor })}
              />
            </section>

            <section className="space-y-3 border-t border-slate-200 pt-5">
              <h3 className="text-sm font-semibold">Selected block</h3>
              {selectedField ? (
                <>
                  <p className="truncate text-xs text-slate-500">
                    {selectedField.label}
                  </p>
                  <ColorControl
                    label="Background"
                    value={
                      selectedField.appearance?.backgroundColor ??
                      theme.surfaceColor
                    }
                    disabled={disabled}
                    onChange={(backgroundColor) =>
                      updateFieldAppearance({ backgroundColor })
                    }
                  />
                  <ColorControl
                    label="Text"
                    value={
                      selectedField.appearance?.textColor ?? theme.textColor
                    }
                    disabled={disabled}
                    onChange={(textColor) =>
                      updateFieldAppearance({ textColor })
                    }
                  />
                  <button
                    type="button"
                    disabled={disabled}
                    onClick={() =>
                      setFieldAppearance(selectedField.id, {
                        backgroundColor: null,
                        textColor: null,
                      })
                    }
                    className="text-xs text-teal-700 underline underline-offset-4 disabled:opacity-50"
                  >
                    Use page colors
                  </button>
                </>
              ) : (
                <p className="text-xs text-slate-500">
                  Select a block to customize its colors.
                </p>
              )}
            </section>
          </>
        )}

        {mode === "settings" && (
          <section className="space-y-4 text-sm">
            <div>
              <p className="text-xs text-slate-500">Status</p>
              <p className="mt-1 font-medium">
                {status.charAt(0) + status.slice(1).toLowerCase()}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Form URL</p>
              <p className="mt-1 break-all font-medium">/r/{slug}</p>
            </div>
          </section>
        )}

        {mode === "versions" && (
          <ol className="space-y-2">
            {versions.map((version) => (
              <li
                key={version.id}
                className="rounded-md border border-slate-200 p-3 text-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium">
                    Version {version.versionNumber}
                  </span>
                  {version.id === currentVersionId && (
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600">
                      Current
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  {version.publishedAt ? "Published" : "Draft"} ·{" "}
                  {new Date(version.createdAt).toLocaleDateString()}
                </p>
              </li>
            ))}
          </ol>
        )}
      </div>
      <ResizableHandle
        side="right"
        width={width}
        onWidthChange={onWidthChange}
      />
    </aside>
  );
}
