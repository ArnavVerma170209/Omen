"use client"
import { createContext, ReactNode, useState } from "react";
import { createFormEditorStore } from "./form-editor.store";

type FormEditorProviderProps = {
  children: ReactNode;
};

export const FormEditorContext = createContext<ReturnType<
  typeof createFormEditorStore
> | null>(null);

export function FormEditorProvider({
  children,
}: FormEditorProviderProps) {
  const [store] = useState(() => createFormEditorStore());

  return (
    <FormEditorContext.Provider value={store}>
      {children}
    </FormEditorContext.Provider>
  );
}