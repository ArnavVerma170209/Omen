import { prisma } from "../prisma";
import { Prisma } from "@/app/generated/prisma/client";

async function createUser(user: Prisma.UserCreateInput) {
  return await prisma.user.upsert({
    where: {
      clerkId: user.clerkId,
    },

    update: {
      name: user.name,
      email: user.email,
    },

    create: {
      clerkId: user.clerkId,
      name: user.name,
      email: user.email,
    },
  });
}

export default createUser;