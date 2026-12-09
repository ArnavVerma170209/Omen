
import {
  createCheckboxField,
  createDateField,
  createDropdownField,
  createEmailField,
  createLongTextField,
  createMultipleChoiceField,
  createNumberField,
  createRatingField,
  createShortTextField
} from "./defaults";
import { CheckboxSchema } from "./fields/checkbox.schema";
import { DateSchema } from "./fields/date.schema";
import { DropdownSchema } from "./fields/dropdown.schema";
import { EmailSchema } from "./fields/email.schema";
import { LongTextSchema } from "./fields/long-text.schema";
import { MultipleChoiceSchema } from "./fields/multiple-choice.schema";
import { NumberSchema } from "./fields/number.schema";
import { RatingSchema } from "./fields/rating.schema";
import { ShortTextSchema } from "./fields/short-text.schema";
import type { FieldType, FormField } from "./types";
import type { ZodType } from "zod";

export interface FieldRegistryEntry {
  schema: ZodType<FormField>;
  createDefault: () => FormField;
}

export const fieldRegistry = {
  SHORT_TEXT: {
    schema: ShortTextSchema,
    createDefault: createShortTextField
  },
  LONG_TEXT: {
    schema: LongTextSchema,
    createDefault: createLongTextField
  },
  EMAIL: {
    schema: EmailSchema,
    createDefault: createEmailField
  },
  NUMBER: {
    schema: NumberSchema,
    createDefault: createNumberField
  },
  MULTIPLE_CHOICE: {
    schema: MultipleChoiceSchema,
    createDefault: createMultipleChoiceField
  },
  CHECKBOX: {
    schema: CheckboxSchema,
    createDefault: createCheckboxField
  },
  DROPDOWN: {
    schema: DropdownSchema,
    createDefault: createDropdownField
  },
  DATE: {
    schema: DateSchema,
    createDefault: createDateField
  },
  RATING: {
    schema: RatingSchema,
    createDefault: createRatingField
  }
} satisfies Record<FieldType, FieldRegistryEntry>;