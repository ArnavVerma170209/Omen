import { currentUser } from "@clerk/nextjs/server";
import { notFound, redirect } from "next/navigation";
import { FormSchema } from "@/lib/form-schema/form.schema";
import getForm from "@/lib/forms/getForm";
import FormEditor from "@/components/form-editor/FormEditor";

type Props = {
  params: Promise<{
    slug?: string[];
  }>;
};

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const user = await currentUser();

  if (!user) redirect("/sign-in");
  if (!slug || slug.length !== 1) notFound();

  const form = await getForm(user.id, slug[0]);
  if (!form) notFound();
  if (!form.currentVersion) {
    throw new Error(`Form "${form.id}" does not have a current version.`);
  }

  const structure = FormSchema.parse(form.currentVersion.structure);

  return (
    <FormEditor
      key={form.id}
      formId={form.id}
      slug={form.slug}
      coverImg={form.coverImg}
      status={form.status}
      versionId={form.currentVersion.id}
      initialStructure={structure}
      versions={form.versions.map((version) => ({
        id: version.id,
        versionNumber: version.versionNumber,
        createdAt: version.createdAt.toISOString(),
        publishedAt: version.publishedAt?.toISOString() ?? null,
      }))}
    />
  );
}
