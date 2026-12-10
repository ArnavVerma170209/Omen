import { createStore } from "zustand";
import { FormField } from "../form-schema/types";

type FormEditorState = {
  formId: string;
  title: string;
  fields: FormField[];
  selectedFieldId: string | null;
  isDirty: boolean;
};

type FormEditorActions = {
  setTitle: (title: string) => void;

  addField: (field: FormField) => void;

  updateField: (id: string, updatedField: FormField) => void;

  deleteField: (id: string) => void;

  selectField: (id: string | null) => void;

  loadForm: (form: {
  id: string;
  title: string;
  fields: FormField[];
  }) => void;

  reorderFields: (activeId : string, overId : string) => void;
  
  duplicateField: (id: string) => void;

  resetEditor: () => void;

  markSaved: () => void;
};

export type FormEditorStore =
  FormEditorState &
  FormEditorActions;

export const createFormEditorStore = () =>
  createStore<FormEditorStore>((set) => ({
    // Initial state
    formId: "",
    title: "Untitled Form",
    fields: [],
    selectedFieldId: null,
    isDirty: false,

    // Actions
    setTitle: (title) => {
      set((state) =>
        state.title === title ? {} : { title, isDirty: true }
      );
    },

    addField: (field) => {
      set((state) => ({
        fields : [...state.fields, field],
        selectedFieldId: field.id,
        isDirty : true
      }));
    },

    updateField: (id, updatedField) => {
      set((state) => {
        const fieldExists = state.fields.some((field) => field.id === id);
        if (!fieldExists) return {};

        return {
          fields: state.fields.map((field) =>
            field.id === id ? { ...updatedField, id } : field
          ),
          isDirty: true,
        };
      });
    },

    deleteField: (id) => {
      set((state) => {
        if (!state.fields.some((field) => field.id === id)) return {};

        return {
          fields: state.fields.filter((field) => field.id !== id),
          selectedFieldId:
            state.selectedFieldId === id ? null : state.selectedFieldId,
          isDirty: true,
        };
      });
    },

    selectField: (id) => {
      set((state) =>
        id !== null &&
        !state.fields.some((field) => field.id === id)
          ? {}
          : { selectedFieldId: id }
      );
    },

    loadForm: (form) => {
      set({
        formId: form.id,
        title: form.title,
        fields: form.fields,
        selectedFieldId: null,
        isDirty: false,
      });
    },
    reorderFields: (activeId, overId) => {
      set((state) => {
        const oldIndex = state.fields.findIndex(
          (field) => field.id === activeId
        );
        const newIndex = state.fields.findIndex(
          (field) => field.id === overId
        );

        if (oldIndex === -1 || newIndex === -1 || oldIndex === newIndex) {
          return {};
        }

        const newFields = [...state.fields];
        const [movedField] = newFields.splice(oldIndex, 1);
        newFields.splice(newIndex, 0, movedField);

        return {
          fields: newFields,
          isDirty: true,
        };
      });
    },

    duplicateField: (id) => {
      set((state) => {
        const originalFieldIndex = state.fields.findIndex(
          (field) => field.id === id
        );

        if (originalFieldIndex === -1) {
          return {};
        }

        const originalField = state.fields[originalFieldIndex];
        const settings =
          "options" in originalField.settings
            ? {
                ...originalField.settings,
                options: originalField.settings.options.map((option) => ({
                  ...option,
                  id: crypto.randomUUID(),
                })),
              }
            : { ...originalField.settings };

        const duplicatedField = {
          ...originalField,
          id: crypto.randomUUID(),
          settings,
        } as FormField;

        const newFields = [...state.fields];
        newFields.splice(originalFieldIndex + 1, 0, duplicatedField);

        return {
          fields: newFields,
          selectedFieldId: duplicatedField.id,
          isDirty: true,
        };
      });
    },

    resetEditor: () => {
      set({
        formId: "",
        title: "Untitled Form",
        fields: [],
        selectedFieldId: null,
        isDirty: false,
      });
    },

    markSaved: () => {
      set({ isDirty: false });
    },
  }))
