import { createStore } from "zustand";
import { FormField } from "../form-schema/types";
import {
  DEFAULT_FORM_THEME,
  FieldAppearance,
  FormTheme,
} from "../form-schema/appearance.schema";

type FormEditorState = {
  formId: string;
  versionId: string;
  title: string;
  description: string;
  theme: FormTheme;
  fields: FormField[];
  selectedFieldId: string | null;
  isDirty: boolean;
};

type FormEditorActions = {
  setVersionId: (versionId: string) => void;
  setTitle: (title: string) => void;
  setDescription: (description: string) => void;
  updateTheme: (theme: Partial<FormTheme>) => void;
  setFieldAppearance: (id: string, appearance: FieldAppearance) => void;

  addField: (field: FormField) => void;

  updateField: (id: string, updatedField: FormField) => void;

  deleteField: (id: string) => void;

  selectField: (id: string | null) => void;

  loadForm: (form: {
    id: string;
    versionId: string;
    title: string;
    description: string;
    theme: FormTheme;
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
    versionId: "",
    title: "Untitled Form",
    description: "",
    theme: { ...DEFAULT_FORM_THEME },
    fields: [],
    selectedFieldId: null,
    isDirty: false,

    // Actions
    setVersionId: (versionId) => set({ versionId }),

    setTitle: (title) => {
      set((state) =>
        state.title === title ? {} : { title, isDirty: true }
      );
    },

    updateTheme: (updates) => {
      set((state) => {
        const theme = { ...state.theme, ...updates };
        const hasChanged =
          theme.backgroundColor !== state.theme.backgroundColor ||
          theme.surfaceColor !== state.theme.surfaceColor ||
          theme.textColor !== state.theme.textColor ||
          theme.accentColor !== state.theme.accentColor;

        return hasChanged ? { theme, isDirty: true } : {};
      });
    },

    setFieldAppearance: (id, appearance) => {
      set((state) => {
        const field = state.fields.find((item) => item.id === id);
        if (!field) return {};

        const nextAppearance = {
          backgroundColor: appearance.backgroundColor ?? null,
          textColor: appearance.textColor ?? null,
        };
        const currentAppearance = {
          backgroundColor: field.appearance?.backgroundColor ?? null,
          textColor: field.appearance?.textColor ?? null,
        };

        if (
          currentAppearance.backgroundColor === nextAppearance.backgroundColor &&
          currentAppearance.textColor === nextAppearance.textColor
        ) {
          return {};
        }

        return {
          fields: state.fields.map((item) =>
            item.id === id ? { ...item, appearance: nextAppearance } : item
          ),
          isDirty: true,
        };
      });
    },

    setDescription: (description) => {
      set((state) =>
        state.description === description ? {} : { description, isDirty: true }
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
        versionId: form.versionId,
        title: form.title,
        description: form.description,
        theme: form.theme,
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
        versionId: "",
        title: "Untitled Form",
        description: "",
        theme: { ...DEFAULT_FORM_THEME },
        fields: [],
        selectedFieldId: null,
        isDirty: false,
      });
    },

    markSaved: () => {
      set({ isDirty: false });
    },
  }))
