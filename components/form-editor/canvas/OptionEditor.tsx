import { Plus, X } from "lucide-react";
import type { Option } from "@/lib/form-schema/types";

type OptionEditorProps = {
  options: Option[];
  variant: "radio" | "checkbox" | "dropdown";
  backgroundColor: string;
  textColor: string;
  disabled: boolean;
  onFocus: () => void;
  onChange: (options: Option[]) => void;
};

export default function OptionEditor({
  options,
  variant,
  backgroundColor,
  textColor,
  disabled,
  onFocus,
  onChange,
}: OptionEditorProps) {
  const updateOption = (id: string, label: string) => {
    onChange(
      options.map((option) =>
        option.id === id ? { ...option, label } : option,
      ),
    );
  };

  const addOption = () => {
    if (options.length >= 200) return;
    onChange([
      ...options,
      { id: crypto.randomUUID(), label: `Option ${options.length + 1}` },
    ]);
  };

  const removeOption = (id: string) => {
    if (options.length <= 1) return;
    onChange(options.filter((option) => option.id !== id));
  };

  return (
    <div className="mt-4 max-w-2xl space-y-2">
      {options.map((option, index) => (
        <div
          key={option.id}
          className="group flex items-center gap-3 rounded-xs px-3 py-2 transition-colors hover:bg-black/[0.03] focus-within:bg-black/[0.03]"
          style={{ backgroundColor, color: textColor }}
        >
          {variant !== "dropdown" && (
            <span
              aria-hidden="true"
              className={`size-[18px] shrink-0 border-2 border-slate-300 bg-white ${
                variant === "radio" ? "rounded-full" : "rounded-xs"
              }`}
            />
          )}
          <input
            aria-label={`Option ${index + 1}`}
            className="min-w-0 flex-1 rounded-xs bg-transparent px-1 py-0.5 text-sm outline-none"
            maxLength={500}
            value={option.label}
            disabled={disabled}
            onFocus={onFocus}
            onBlur={(event) => {
              const label = event.currentTarget.value.trim();
              const normalizedLabel = label || `Option ${index + 1}`;
              if (normalizedLabel !== option.label) {
                updateOption(option.id, normalizedLabel);
              }
            }}
            onChange={(event) => updateOption(option.id, event.target.value)}
          />
          <button
            type="button"
            aria-label={`Remove option ${index + 1}`}
            className="rounded-xs p-1 text-slate-400 opacity-50 transition hover:bg-rose-50 hover:text-rose-600 hover:opacity-100 focus:opacity-100 group-hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-30"
            disabled={disabled || options.length <= 1}
            onClick={() => removeOption(option.id)}
          >
            <X aria-hidden="true" size={16} />
          </button>
        </div>
      ))}
      <button
        type="button"
        className="inline-flex items-center gap-2 rounded-xs px-3 py-2 text-sm font-medium transition hover:bg-black/[0.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-50"
        disabled={disabled || options.length >= 200}
        onFocus={onFocus}
        onClick={addOption}
        style={{ color: textColor }}
      >
        <Plus aria-hidden="true" size={16} />
        Add option
      </button>
    </div>
  );
}
