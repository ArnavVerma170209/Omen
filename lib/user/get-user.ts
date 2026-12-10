import { prisma } from "../prisma";

async function getUser(clerkId: string) {
  return prisma.user.findUnique({
    where: {
      clerkId,
    },
  });
}

export default getUser;