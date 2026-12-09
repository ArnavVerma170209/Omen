import { z } from "zod";

export const RatingSchema = z.object({
  id: z.string(),
  type: z.literal("RATING"),
  label: z.string(),
  description: z.string().optional(),
  required: z.boolean(),
  isHidden: z.boolean(),
  placeholder: z.string().optional(),

  settings: z.object({
    maxRating : z.number()
  })
});