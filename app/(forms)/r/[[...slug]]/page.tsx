import { Suspense } from "react";
import { notFound } from "next/navigation";
import PublicForm from "@/components/forms/PublicForm";
import { FormSchema } from "@/lib/form-schema/form.schema";
import { prisma } from "@/lib/prisma";

type Props = {
  params: Promise<{
    slug?: string[];
  }>;
};

async function PublishedForm({ params }: Props) {
  const { slug } = await params;
  if (!slug || slug.length !== 1) notFound();

  const form = await prisma.form.findFirst({
    where: { slug: slug[0], status: "PUBLISHED" },
    select: {
      coverImg: true,
      currentVersion: {
        select: { id: true, structure: true, publishedAt: true },
      },
    },
  });

  if (!form?.currentVersion?.publishedAt) notFound();

  const structure = FormSchema.parse(form.currentVersion.structure);

  return (
    <PublicForm
      slug={slug[0]}
      versionId={form.currentVersion.id}
      coverImg={form.coverImg}
      structure={structure}
    />
  );
}

export default function Page({ params }: Props) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-dvh items-center justify-center bg-slate-50 text-slate-600">
          Loading form...
        </main>
      }
    >
      <PublishedForm params={params} />
    </Suspense>
  );
}