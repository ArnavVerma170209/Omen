import { createContext, ReactNode, useRef } from "react";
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
  const storeRef = useRef<ReturnType<
    typeof createFormEditorStore
  > | null>(null);

  if (!storeRef.current) {
    storeRef.current = createFormEditorStore();
  }

  return (
    <FormEditorContext.Provider value={storeRef.current}>
      {children}
    </FormEditorContext.Provider>
  );
}