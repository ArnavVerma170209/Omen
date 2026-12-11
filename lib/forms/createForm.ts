"use server"

import createFormSchema from "@/lib/form-schema/createForm"
import { currentUser } from "@clerk/nextjs/server";
import * as z from "zod";
import { prisma } from "../prisma";
import { nanoid } from "nanoid";
import { getDefaultFormCover } from "./default-cover";
import { DEFAULT_FORM_THEME } from "@/lib/form-schema/appearance.schema";

async function createForm(data: z.infer<typeof createFormSchema>) {

  const clerk_user = await currentUser();

  if (!clerk_user) return null;

  const user = await prisma.user.findUnique({
    where: {
      clerkId: clerk_user.id
    }
  });

  if (!user) return null;

  const slug = nanoid(12);
  const coverImg = getDefaultFormCover(slug);

  const form = await prisma.$transaction(async (tx) => {

    const newForm = await tx.form.create({
      data: {
        name: data.title,
        creatorId: user.id,
        slug,
        coverImg,
      },
    });

    const version = await tx.formVersion.create({
      data: {
        formId: newForm.id,
        versionNumber: 1,
        structure: {
          title: data.title,
          description: "",
          theme: DEFAULT_FORM_THEME,
          fields: [],
        },
      },
    });

    await tx.form.update({
      where: {
        id: newForm.id,
      },
      data: {
        currentVersionId: version.id,
      },
    });

    return newForm;
  });

  return form;
}

export default createForm;