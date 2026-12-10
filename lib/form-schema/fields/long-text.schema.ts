import z from "zod";

export const LongTextSchema = z.object({
      id: z.string(),
      type: z.literal("LONG_TEXT"),
      label: z.string().trim().min(1).max(500),
      description: z.string().trim().max(1000).optional(),
      required: z.boolean(),
      isHidden: z.boolean(),
      placeholder: z.string().trim().max(500).optional(),
    
      settings: z.object({
        minLength: z.number().int().min(0).max(100000).optional(),
        maxLength: z.number().int().min(1).max(100000).optional()
      })
}).superRefine((field, ctx) => {
  const { minLength, maxLength } = field.settings;
  if (
    minLength !== undefined &&
    maxLength !== undefined &&
    minLength > maxLength
  ) {
    ctx.addIssue({
      code: "custom",
      message: "minLength cannot be greater than maxLength",
      path: ["settings", "minLength"]
    });
  }
});