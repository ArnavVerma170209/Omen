import { z } from "zod";

export const EmailSchema = z.object({
  id: z.string(),
  type: z.literal("EMAIL"),
  label: z.string(),
  description: z.string().optional(),
  required: z.boolean(),
  isHidden: z.boolean(),
  placeholder: z.string().optional(),
  settings: z.object({})
});