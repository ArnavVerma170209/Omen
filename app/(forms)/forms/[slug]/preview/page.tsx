import { currentUser } from "@clerk/nextjs/server";
import { notFound, redirect } from "next/navigation";
import FormPreview from "@/components/form-editor/FormPreview";
import getForm from "@/lib/forms/getForm";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const user = await currentUser();

  if (!user) redirect("/sign-in");

  const form = await getForm(user.id, slug);
  if (!form) notFound();

  return (
    <FormPreview
      formId={form.id}
      slug={form.slug}
      coverImg={form.coverImg}
    />
  );
}
