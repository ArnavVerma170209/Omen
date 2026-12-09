import { z } from "zod";

const OptionSchema = z.object({
  id: z.string(),
  label: z.string()
});

export const MultipleChoiceSchema = z.object({
  id: z.string(),
  type: z.literal("MULTIPLE_CHOICE"),
  label: z.string(),
  description: z.string().optional(),
  required: z.boolean(),
  isHidden: z.boolean(),
  placeholder: z.string().optional(),

  settings: z.object({
    options: z.array(OptionSchema).min(1)
  })
});