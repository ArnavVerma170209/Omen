import { prisma } from "../prisma";
import getUser from "../user/get-user";

async function getForm(clerkId: string, slug: string) {
  if (!clerkId || !slug) return null;

  const user = await getUser(clerkId);

  if (!user) return null;

  return prisma.form.findFirst({
    where: {
      slug,
      creatorId: user.id,
    },
    include: {
      currentVersion: true,
      versions: {
        orderBy: { versionNumber: "desc" },
        select: {
          id: true,
          versionNumber: true,
          createdAt: true,
          publishedAt: true,
        },
      },
    },
  });
}

export default getForm;