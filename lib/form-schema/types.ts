
import { z } from "zod";
import { CheckboxSchema } from "./fields/checkbox.schema";
import { DateSchema } from "./fields/date.schema";
import { DropdownSchema } from "./fields/dropdown.schema";
import { EmailSchema } from "./fields/email.schema";
import { LongTextSchema } from "./fields/long-text.schema";
import { MultipleChoiceSchema } from "./fields/multiple-choice.schema";
import { NumberSchema } from "./fields/number.schema";
import { RatingSchema } from "./fields/rating.schema";
import { ShortTextSchema } from "./fields/short-text.schema";

export type ShortTextField = z.infer<typeof ShortTextSchema>;
export type LongTextField = z.infer<typeof LongTextSchema>;
export type EmailField = z.infer<typeof EmailSchema>;
export type NumberField = z.infer<typeof NumberSchema>;
export type MultipleChoiceField = z.infer<typeof MultipleChoiceSchema>;
export type CheckboxField = z.infer<typeof CheckboxSchema>;
export type DropdownField = z.infer<typeof DropdownSchema>;
export type DateField = z.infer<typeof DateSchema>;
export type RatingField = z.infer<typeof RatingSchema>;

export type Option =
  | z.infer<typeof MultipleChoiceSchema>["settings"]["options"][number]
  | z.infer<typeof CheckboxSchema>["settings"]["options"][number]
  | z.infer<typeof DropdownSchema>["settings"]["options"][number];

export type FormField =
  | ShortTextField
  | LongTextField
  | EmailField
  | NumberField
  | MultipleChoiceField
  | CheckboxField
  | DropdownField
  | DateField
  | RatingField;

export type FieldType = FormField["type"];
