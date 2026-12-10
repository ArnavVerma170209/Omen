import { useContext } from "react";
import type { FormEditorStore } from "./form-editor.store";
import { useStore } from "zustand";
import { FormEditorContext } from "./form-editor.provider";

export function useFormEditor<T>(
  selector: (state: FormEditorStore) => T
) {
  const store = useContext(FormEditorContext);

  if (!store) {
    throw new Error("useFormEditor must be used within FormEditorProvider");
  }

  return useStore(store, selector);
}