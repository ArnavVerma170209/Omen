import { z } from "zod";
import { FieldAppearanceSchema } from "../appearance.schema";

const OptionSchema = z.object({
  id: z.string().trim().min(1),
  label: z.string().trim().min(1).max(500)
});

export const MultipleChoiceSchema = z.object({
  id: z.string(),
  type: z.literal("MULTIPLE_CHOICE"),
  label: z.string().trim().min(1).max(500),
  description: z.string().trim().max(1000).optional(),
  required: z.boolean(),
  isHidden: z.boolean(),
  placeholder: z.string().trim().max(500).optional(),
  appearance: FieldAppearanceSchema.optional(),

  settings: z.object({
    options: z.array(OptionSchema).min(1).max(200)
  })
}).superRefine((field, ctx) => {
  const optionIds = field.settings.options.map((option) => option.id);
  if (new Set(optionIds).size !== optionIds.length) {
    ctx.addIssue({
      code: "custom",
      message: "Option IDs must be unique",
      path: ["settings", "options"]
    });
  }
});