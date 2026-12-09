import { z } from "zod";

export const ShortTextSchema = z.object({
  id: z.string(),
  type: z.literal("SHORT_TEXT"),
  label: z.string(),
  description: z.string().optional(),
  required: z.boolean(),
  isHidden: z.boolean(),
  placeholder: z.string().optional(),

  settings: z.object({
    minLength: z.number().optional(),
    maxLength: z.number().optional()
  })
});