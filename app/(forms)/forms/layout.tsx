import type { ReactNode } from "react";
import { FormEditorProvider } from "@/lib/stores/form-editor.provider";

export default function FormEditorLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <FormEditorProvider>{children}</FormEditorProvider>;
}
