"use server"

import createFormSchema from "@/lib/form-schema/createForm"
import { currentUser } from "@clerk/nextjs/server";
import * as z from "zod";
import { prisma } from "../prisma";
import { nanoid } from "nanoid";

const coverImages = [
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1582967788606-a171c1080cb0?auto=format&fit=crop&w=1200&q=80",
];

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
  const coverImg = coverImages[Math.floor(Math.random() * coverImages.length)];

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