import { z } from "zod";

export const DateSchema = z.object({
  id: z.string(),
  type: z.literal("DATE"),
  label: z.string().trim().min(1).max(500),
  description: z.string().trim().max(1000).optional(),
  required: z.boolean(),
  isHidden: z.boolean(),
  placeholder: z.string().trim().max(500).optional(),

  settings: z.object({})
});