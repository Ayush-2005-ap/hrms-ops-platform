import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// 1️⃣ Get profile with mentor
export const getUserProfile = async (userId: string) => {
  return prisma.user.findUnique({
    where: { id: userId },
    include: {
      role: true,
      mentor: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });
};

// 2️⃣ Get direct team members
export const getMyTeam = async (userId: string) => {
  return prisma.user.findMany({
    where: {
      mentorId: userId,
    },
    include: {
      role: true,
    },
  });
};

// 3️⃣ Recursive hierarchy builder
export const getHierarchyTree = async (userId: string): Promise<any> => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      role: true,
    },
  });

  if (!user) return null;

  const children = await prisma.user.findMany({
    where: { mentorId: userId },
  });

  const childTrees = await Promise.all(
    children.map((child) => getHierarchyTree(child.id))
  );

  return {
    id: user.id,
    name: user.name,
    role: user.role.name,
    children: childTrees,
  };
};