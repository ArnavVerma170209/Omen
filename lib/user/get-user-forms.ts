import { prisma } from "../prisma";
import getUser from "./get-user";

async function getUserForms(clerkId: string, take?: number) {
  const user = await getUser(clerkId)
  
  if (!user){ 
    return null
  }

  return prisma.form.findMany({
    where: {
      creatorId: user.id,
    },
    orderBy: {
      updatedAt: "desc",
    },
    ...(take !== undefined ? { take } : {}),
    include: {
      currentVersion: {
        select: {
          structure: true,
        },
      },
      versions: {
        select: {
          _count: {
            select: { responses: true },
          },
        },
      },
    },
  });
}

export default getUserForms;