import { FormSchema } from "@/lib/form-schema/form.schema";

const sampleForm = {
  title: "College Feedback Form",
  description: "Share your experience with us.",

  fields: [
    {
      id: "field_1",
      type: "SHORT_TEXT",
      label: "Your name",
      description: "Enter your full name.",
      required: true,
      isHidden: false,
      placeholder: "John Doe",
      settings: {
        minLength: 2,
        maxLength: 50
      }
    },
    {
      id: "field_2",
      type: "EMAIL",
      label: "Your email",
      required: true,
      isHidden: false,
      placeholder: "john@example.com",
      settings: {}
    },
    {
      id: "field_3",
      type: "MULTIPLE_CHOICE",
      label: "Your department",
      required: true,
      isHidden: false,
      settings: {
        options: [
          { id: "opt_1", label: "CSE" },
          { id: "opt_2", label: "ECE" },
          { id: "opt_3", label: "IT" }
        ]
      }
    },
    {
      id: "field_4",
      type: "DATE",
      label: "Date of feedback",
      required: false,
      isHidden: false,
      settings: {}
    }
  ]
};

const result = FormSchema.safeParse(sampleForm);

console.log(result);