import z from "zod";

export const NumberSchema = z.object({
      id: z.string(),
      type: z.literal("NUMBER"),
      label: z.string(),
      description: z.string().optional(),
      required: z.boolean(),
      isHidden: z.boolean(),
      placeholder: z.string().optional(),
    
      settings: z.object({
        min: z.number().optional(),
        max: z.number().optional()
      })
})