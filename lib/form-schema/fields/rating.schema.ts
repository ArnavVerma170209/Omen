import { z } from "zod";
import { FieldAppearanceSchema } from "../appearance.schema";

export const RatingSchema = z.object({
  id: z.string(),
  type: z.literal("RATING"),
  label: z.string().trim().min(1).max(500),
  description: z.string().trim().max(1000).optional(),
  required: z.boolean(),
  isHidden: z.boolean(),
  placeholder: z.string().trim().max(500).optional(),
  appearance: FieldAppearanceSchema.optional(),

  settings: z.object({
    maxRating: z.number().int().min(1).max(100)
  })
});