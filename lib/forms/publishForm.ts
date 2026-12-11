"use server";

import { currentUser } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { FormSchema } from "@/lib/form-schema/form.schema";
import getUser from "@/lib/user/get-user";
import { prisma } from "@/lib/prisma";

type PublishFormResult =
  | { ok: true; status: "PUBLISHED" }
  | { ok: false; error: string };

export default async function publishForm(
  formId: string,
  expectedVersionId: string,
): Promise<PublishFormResult> {
  const clerkUser = await currentUser();
  if (!clerkUser) {
    return { ok: false, error: "Sign in to publish this form." };
  }

  const user = await getUser(clerkUser.id);
  if (!user) {
    return { ok: false, error: "Your account could not be found." };
  }

  const result = await prisma.$transaction(
    async (tx): Promise<PublishFormResult> => {
      const form = await tx.form.findFirst({
        where: {
          id: formId,
          creatorId: user.id,
        },
        select: {
          id: true,
          slug: true,
          status: true,
          currentVersionId: true,
          currentVersion: {
            select: {
              id: true,
              structure: true,
              publishedAt: true,
            },
          },
        },
      });

      if (!form) {
        return { ok: false, error: "Form not found." };
      }

      if (form.status === "ARCHIVED") {
        return { ok: false, error: "Archived forms cannot be published." };
      }

      if (
        !form.currentVersion ||
        form.currentVersionId !== expectedVersionId ||
        form.currentVersion.id !== expectedVersionId
      ) {
        return {
          ok: false,
          error: "This form changed elsewhere. Reload it before publishing.",
        };
      }

      const structure = FormSchema.safeParse(form.currentVersion.structure);
      if (!structure.success) {
        return {
          ok: false,
          error: "The current form version has invalid content.",
        };
      }

      if (structure.data.fields.length === 0) {
        return {
          ok: false,
          error: "Add at least one block before publishing.",
        };
      }

      if (!form.currentVersion.publishedAt) {
        await tx.formVersion.update({
          where: { id: form.currentVersion.id },
          data: { publishedAt: new Date() },
        });
      }

      await tx.form.update({
        where: { id: form.id },
        data: { status: "PUBLISHED" },
      });

      return { ok: true, status: "PUBLISHED" };
    },
  );

  if (result.ok) {
    revalidatePath("/dashboard");
  }

  return result;
}
