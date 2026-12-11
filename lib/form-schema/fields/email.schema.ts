import { z } from "zod";
import { FieldAppearanceSchema } from "../appearance.schema";

export const EmailSchema = z.object({
  id: z.string(),
  type: z.literal("EMAIL"),
  label: z.string().trim().min(1).max(500),
  description: z.string().trim().max(1000).optional(),
  required: z.boolean(),
  isHidden: z.boolean(),
  placeholder: z.string().trim().max(500).optional(),
  appearance: FieldAppearanceSchema.optional(),
  settings: z.object({})
});