import z from "zod";
import { FieldAppearanceSchema } from "../appearance.schema";

export const NumberSchema = z.object({
      id: z.string(),
      type: z.literal("NUMBER"),
      label: z.string().trim().min(1).max(500),
      description: z.string().trim().max(1000).optional(),
      required: z.boolean(),
      isHidden: z.boolean(),
      placeholder: z.string().trim().max(500).optional(),
      appearance: FieldAppearanceSchema.optional(),
    
      settings: z.object({
        min: z.number().optional(),
        max: z.number().optional()
      })
}).superRefine((field, ctx) => {
  const { min, max } = field.settings;
  if (min !== undefined && max !== undefined && min > max) {
    ctx.addIssue({
      code: "custom",
      message: "min cannot be greater than max",
      path: ["settings", "min"]
    });
  }
});