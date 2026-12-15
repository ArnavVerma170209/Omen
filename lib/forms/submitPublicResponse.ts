"use server";

import { FormSchema, type FormField } from "@/lib/form-schema/form.schema";
import { prisma } from "@/lib/prisma";

type ResponseAnswers = Record<string, string | number | string[]>;
type SubmitPublicResponseResult =
  | { ok: true }
  | { ok: false; error: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isValidDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

function isAllowedStringArray(
  value: unknown,
  allowedValues: string[],
): value is string[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item): item is string =>
        typeof item === "string" && allowedValues.includes(item),
    )
  );
}

function parseAnswers(
  fields: FormField[],
  input: unknown,
): ResponseAnswers | null {
  if (!isRecord(input)) return null;

  const answers: ResponseAnswers = {};

  for (const field of fields) {
    if (field.isHidden) continue;

    const value = input[field.id];
    const isEmpty = value === undefined || value === null || value === "";

    if (field.type === "CHECKBOX") {
      if (isEmpty) {
        if (field.required) return null;
        continue;
      }

      const optionIds = field.settings.options.map((option) => option.id);
      if (
        !isAllowedStringArray(value, optionIds) ||
        (value.length === 0 && field.required) ||
        new Set(value).size !== value.length
      ) {
        return null;
      }

      if (value.length > 0) answers[field.id] = value;
      continue;
    }

    if (isEmpty) {
      if (field.required) return null;
      continue;
    }

    if (field.type === "SHORT_TEXT" || field.type === "LONG_TEXT") {
      if (typeof value !== "string") return null;
      const answer = value.trim();
      const { minLength, maxLength } = field.settings;
      if (
        (field.required && answer.length === 0) ||
        (minLength !== undefined && answer.length < minLength) ||
        (maxLength !== undefined && answer.length > maxLength)
      ) {
        return null;
      }
      if (answer.length > 0) answers[field.id] = answer;
      continue;
    }

    if (field.type === "EMAIL") {
      if (typeof value !== "string") return null;
      const answer = value.trim();
      if (answer.length === 0) {
        if (field.required) return null;
        continue;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answer)) return null;
      answers[field.id] = answer;
      continue;
    }

    if (field.type === "NUMBER") {
      if (typeof value !== "number" || !Number.isFinite(value)) return null;
      const { min, max } = field.settings;
      if (
        (min !== undefined && value < min) ||
        (max !== undefined && value > max)
      ) {
        return null;
      }
      answers[field.id] = value;
      continue;
    }

    if (field.type === "DATE") {
      if (typeof value !== "string" || !isValidDate(value)) return null;
      answers[field.id] = value;
      continue;
    }

    if (
      field.type === "MULTIPLE_CHOICE" ||
      field.type === "DROPDOWN"
    ) {
      if (
        typeof value !== "string" ||
        !field.settings.options.some((option) => option.id === value)
      ) {
        return null;
      }
      answers[field.id] = value;
      continue;
    }

    if (
      typeof value !== "number" ||
      !Number.isInteger(value) ||
      value < 1 ||
      value > field.settings.maxRating
    ) {
      return null;
    }
    answers[field.id] = value;
  }

  return answers;
}

export default async function submitPublicResponse(
  slug: string,
  expectedVersionId: string,
  input: unknown,
): Promise<SubmitPublicResponseResult> {
  if (!slug || slug.length > 200 || !expectedVersionId) {
    return { ok: false, error: "This form is no longer accepting responses." };
  }

  const form = await prisma.form.findFirst({
    where: { slug, status: "PUBLISHED" },
    select: {
      currentVersion: {
        select: { id: true, structure: true, publishedAt: true },
      },
    },
  });

  if (!form?.currentVersion?.publishedAt) {
    return { ok: false, error: "This form is no longer accepting responses." };
  }
  if (form.currentVersion.id !== expectedVersionId) {
    return {
      ok: false,
      error: "This form has changed. Reload the page before submitting.",
    };
  }

  const structure = FormSchema.safeParse(form.currentVersion.structure);
  if (!structure.success) {
    return { ok: false, error: "This form is currently unavailable." };
  }

  const answers = parseAnswers(structure.data.fields, input);
  if (!answers) {
    return {
      ok: false,
      error: "Please review your answers and try again.",
    };
  }

  await prisma.response.create({
    data: {
      versionId: form.currentVersion.id,
      answers,
    },
  });

  return { ok: true };
}
