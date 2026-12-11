import z from "zod";
import { ShortTextSchema } from "./fields/short-text.schema";
import { LongTextSchema } from "./fields/long-text.schema";
import { EmailSchema } from "./fields/email.schema";
import { NumberSchema } from "./fields/number.schema";
import { MultipleChoiceSchema } from "./fields/multiple-choice.schema";
import { CheckboxSchema } from "./fields/checkbox.schema";
import { DropdownSchema } from "./fields/dropdown.schema";
import { DateSchema } from "./fields/date.schema";
import { RatingSchema } from "./fields/rating.schema";
import { DEFAULT_FORM_THEME, FormThemeSchema } from "./appearance.schema";

export const FormFieldSchema = z.discriminatedUnion("type", [
    ShortTextSchema,
    LongTextSchema,
    EmailSchema,
    NumberSchema,
    MultipleChoiceSchema,
    CheckboxSchema,
    DropdownSchema,
    DateSchema,
    RatingSchema
])

export const FormSchema = z.object({
    title: z.string().trim().min(1).max(200),
    description: z.string().trim().max(1000).default(""),
    theme: FormThemeSchema.default(DEFAULT_FORM_THEME),
    fields: z.array(FormFieldSchema).max(500)
})

export type FormField = z.infer<typeof FormFieldSchema>;
export type FormSchemaType = z.infer<typeof FormSchema>;