import {
  CheckboxField,
  DateField,
  DropdownField,
  EmailField,
  FieldType,
  FormField,
  LongTextField,
  MultipleChoiceField,
  NumberField,
  RatingField,
  ShortTextField
} from "./types";

const createBaseField = () => ({
  id: crypto.randomUUID(),
  label: "Untitled question",
  description: "",
  required: false,
  isHidden: false
});

export const createShortTextField = (): ShortTextField => ({
  ...createBaseField(),
  type: "SHORT_TEXT",
  placeholder: "Enter your answer",
  settings: {}
});

export const createLongTextField = (): LongTextField => ({
  ...createBaseField(),
  type: "LONG_TEXT",
  placeholder: "Enter your answer",
  settings: {}
});

export const createEmailField = (): EmailField => ({
  ...createBaseField(),
  type: "EMAIL",
  placeholder: "email@example.com",
  settings: {}
});

export const createNumberField = (): NumberField => ({
  ...createBaseField(),
  type: "NUMBER",
  placeholder: "Enter a number",
  settings: {}
});

export const createMultipleChoiceField = (): MultipleChoiceField => ({
  ...createBaseField(),
  type: "MULTIPLE_CHOICE",
  placeholder: "",
  settings: {
    options: [{ id: crypto.randomUUID(), label: "Option 1" }]
  }
});

export const createCheckboxField = (): CheckboxField => ({
  ...createBaseField(),
  type: "CHECKBOX",
  placeholder: "",
  settings: {
    options: [{ id: crypto.randomUUID(), label: "Option 1" }]
  }
});

export const createDropdownField = (): DropdownField => ({
  ...createBaseField(),
  type: "DROPDOWN",
  placeholder: "Select an option",
  settings: {
    options: [{ id: crypto.randomUUID(), label: "Option 1" }]
  }
});

export const createDateField = (): DateField => ({
  ...createBaseField(),
  type: "DATE",
  placeholder: "Select a date",
  settings: {}
});

export const createRatingField = (): RatingField => ({
  ...createBaseField(),
  type: "RATING",
  placeholder: "",
  settings: {
    maxRating: 5
  }
});

export const createField = (type: FieldType): FormField => {
  switch (type) {
    case "SHORT_TEXT":
      return createShortTextField();
    case "LONG_TEXT":
      return createLongTextField();
    case "EMAIL":
      return createEmailField();
    case "NUMBER":
      return createNumberField();
    case "MULTIPLE_CHOICE":
      return createMultipleChoiceField();
    case "CHECKBOX":
      return createCheckboxField();
    case "DROPDOWN":
      return createDropdownField();
    case "DATE":
      return createDateField();
    case "RATING":
      return createRatingField();
  }
};