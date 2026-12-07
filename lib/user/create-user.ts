import { prisma } from "../prisma";
import { Prisma } from "@/app/generated/prisma/client";

async function createUser(user: Prisma.UserCreateInput) {
  return await prisma.user.upsert({
    where: {
      clerk_id: user.clerk_id,
    },

    update: {
      name: user.name,
      email: user.email,
    },

    create: {
      clerk_id: user.clerk_id,
      name: user.name,
      email: user.email,
    },
  });
}

export default createUser;