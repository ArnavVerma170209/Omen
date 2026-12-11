"use server";

import { currentUser } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { FormSchema } from "@/lib/form-schema/form.schema";
import getUser from "@/lib/user/get-user";
import { prisma } from "@/lib/prisma";

type SaveFormResult =
  | { ok: true; versionId: string; versionNumber: number }
  | { ok: false; error: string };

export default async function saveForm(
  formId: string,
  expectedVersionId: string,
  rawStructure: unknown,
): Promise<SaveFormResult> {
  const clerkUser = await currentUser();
  if (!clerkUser) {
    return { ok: false, error: "Sign in to save this form." };
  }

  const user = await getUser(clerkUser.id);
  if (!user) {
    return { ok: false, error: "Your account could not be found." };
  }

  const parsed = FormSchema.safeParse(rawStructure);
  if (!parsed.success) {
    return {
      ok: false,
      error: "The form has incomplete or invalid content. Review it and try again.",
    };
  }

  const result = await prisma.$transaction(
    async (tx): Promise<SaveFormResult> => {
      const form = await tx.form.findFirst({
        where: {
          id: formId,
          creatorId: user.id,
        },
        select: {
          id: true,
          currentVersionId: true,
          currentVersion: {
            select: {
              id: true,
              versionNumber: true,
              publishedAt: true,
            },
          },
        },
      });

      if (!form) {
        return { ok: false, error: "Form not found." };
      }

      if (!form.currentVersion || !form.currentVersionId) {
        return { ok: false, error: "This form has no current version." };
      }

      if (
        form.currentVersion.id !== expectedVersionId ||
        form.currentVersionId !== expectedVersionId
      ) {
        return {
          ok: false,
          error: "This form changed elsewhere. Reload it before saving.",
        };
      }

      if (form.currentVersion.publishedAt) {
        const latestVersion = await tx.formVersion.aggregate({
          where: { formId: form.id },
          _max: { versionNumber: true },
        });
        const versionNumber = (latestVersion._max.versionNumber ?? 0) + 1;
        const draftVersion = await tx.formVersion.create({
          data: {
            formId: form.id,
            versionNumber,
            structure: parsed.data,
          },
        });

        await tx.form.update({
          where: { id: form.id },
          data: {
            name: parsed.data.title,
            currentVersionId: draftVersion.id,
          },
        });

        return {
          ok: true,
          versionId: draftVersion.id,
          versionNumber: draftVersion.versionNumber,
        };
      }

      await tx.formVersion.update({
        where: { id: form.currentVersion.id },
        data: { structure: parsed.data },
      });
      await tx.form.update({
        where: { id: form.id },
        data: { name: parsed.data.title },
      });

      return {
        ok: true,
        versionId: form.currentVersion.id,
        versionNumber: form.currentVersion.versionNumber,
      };
    },
  );

  if (result.ok) {
    revalidatePath("/dashboard");
  }

  return result;
}
