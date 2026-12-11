import { z } from "zod";

export const HexColorSchema = z
  .string()
  .regex(/^#[0-9a-fA-F]{6}$/, "Use a six-digit hex color.");

export const DEFAULT_FORM_THEME = {
  backgroundColor: "#ffffff",
  surfaceColor: "#f8fafc",
  textColor: "#0f172a",
  accentColor: "#0d9488",
} as const;

export const FormThemeSchema = z.object({
  backgroundColor: HexColorSchema,
  surfaceColor: HexColorSchema,
  textColor: HexColorSchema,
  accentColor: HexColorSchema,
});

export const FieldAppearanceSchema = z.object({
  backgroundColor: HexColorSchema.nullable().optional(),
  textColor: HexColorSchema.nullable().optional(),
});

export type FormTheme = z.infer<typeof FormThemeSchema>;
export type FieldAppearance = z.infer<typeof FieldAppearanceSchema>;
