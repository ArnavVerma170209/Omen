"use client";

import { createField } from "@/lib/form-schema/defaults";
import type { FieldType } from "@/lib/form-schema/types";
import { useFormEditor } from "@/lib/stores/use-form-editor";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import ResizableHandle from "./ResizableHandle";

const fieldTypes: { type: FieldType; label: string }[] = [
  { type: "SHORT_TEXT", label: "Short text" },
  { type: "LONG_TEXT", label: "Long text" },
  { type: "EMAIL", label: "Email" },
  { type: "NUMBER", label: "Number" },
  { type: "MULTIPLE_CHOICE", label: "Multiple choice" },
  { type: "CHECKBOX", label: "Checkboxes" },
  { type: "DROPDOWN", label: "Dropdown" },
  { type: "DATE", label: "Date" },
  { type: "RATING", label: "Rating" },
];

type FormEditorLeftSidebarProps = {
  width: number;
  onWidthChange: (width: number) => void;
  disabled: boolean;
  collapsed: boolean;
  onToggleCollapsed: () => void;
};

export default function FormEditorLeftSidebar({
  width,
  onWidthChange,
  disabled,
  collapsed,
  onToggleCollapsed,
}: FormEditorLeftSidebarProps) {
  const addField = useFormEditor((state) => state.addField);

  return (
    <aside
      className="relative flex h-full shrink-0 flex-col border-r border-slate-200 bg-white text-slate-900"
      style={{ width: collapsed ? 48 : width }}
    >
      {collapsed ? (
        <button
          type="button"
          aria-label="Expand blocks sidebar"
          title="Expand blocks sidebar"
          onClick={onToggleCollapsed}
          className="mx-auto mt-3 inline-flex size-9 items-center justify-center rounded-md text-slate-600 hover:bg-teal-50 hover:text-teal-700"
        >
          <PanelLeftOpen size={18} aria-hidden="true" />
        </button>
      ) : (
        <>
          <div className="flex items-start justify-between border-b border-slate-200 px-4 py-4">
            <div>
              <h2 className="text-sm font-semibold">Add a block</h2>
              <p className="mt-1 text-xs text-slate-500">
                Click to add to your form
              </p>
            </div>
            <button
              type="button"
              aria-label="Collapse blocks sidebar"
              title="Collapse blocks sidebar"
              onClick={onToggleCollapsed}
              className="inline-flex size-8 shrink-0 items-center justify-center rounded-md text-slate-500 hover:bg-teal-50 hover:text-teal-700"
            >
              <PanelLeftClose size={18} aria-hidden="true" />
            </button>
          </div>
          <div className="flex-1 space-y-1 overflow-y-auto p-3">
            {fieldTypes.map(({ type, label }) => (
              <button
                key={type}
                type="button"
                disabled={disabled}
                onClick={() => addField(createField(type))}
                className="w-full rounded-md border border-transparent px-3 py-2 text-left text-sm hover:border-teal-200 hover:bg-teal-50/60 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <span className="mr-2 text-teal-600" aria-hidden="true">
                  +
                </span>
                {label}
              </button>
            ))}
          </div>
          <ResizableHandle
            side="left"
            width={width}
            onWidthChange={onWidthChange}
          />
        </>
      )}
    </aside>
  );
}
