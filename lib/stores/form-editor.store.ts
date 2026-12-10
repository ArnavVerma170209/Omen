import { create, createStore } from "zustand";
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

  resetEditor: () => void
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
      set({ title, isDirty: true });
    },

    addField: (field) => {
      set((state) => ({
        fields : [...state.fields, field],
        isDirty : true
      }))
    },

    updateField: (id, updatedField) => {
    set((state) => ({
        fields: state.fields.map((field) =>
        field.id === id ? updatedField : field
        ),
        isDirty: true,
    }));
    },

    deleteField: (id) => {
    set((state) => ({
        fields: state.fields.filter(
        (field) => field.id !== id
        ),
        selectedFieldId:
        state.selectedFieldId === id
            ? null
            : state.selectedFieldId,
        isDirty: true,
    }));
    },

    selectField: (id) => {
        set((state) => ({
            selectedFieldId : id,
        }))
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

    if (oldIndex === -1 || newIndex === -1) {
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
    const newFields = [...state.fields];

    const originalFieldIndex = newFields.findIndex(
      (field) => field.id === id
    );

    if (originalFieldIndex === -1) {
      return {};
    }

    const duplicatedField = {
      ...newFields[originalFieldIndex],
      id: crypto.randomUUID(),
    };

    newFields.splice(
      originalFieldIndex + 1,
      0,
      duplicatedField
    );

    return {
      fields: newFields,
      isDirty: true,
    };
  });
},

resetEditor: () => {
  set((state) => ({
    formId: state.formId,
    title: "Untitled Form",
    fields: [],
    selectedFieldId: null,
    isDirty: true,
  }));
},
  }))
