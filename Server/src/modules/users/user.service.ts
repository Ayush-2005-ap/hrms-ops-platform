import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcrypt";

const prisma = new PrismaClient();

export const createUserService = async (data: {
  name: string;
  email: string;
  password: string;
  roleName: string;
  mentorId?: string;
}) => {
  // 1️⃣ Check if user already exists
  const existingUser = await prisma.user.findUnique({
    where: { email: data.email },
  });

  if (existingUser) {
    throw new Error("User with this email already exists");
  }

  // 2️⃣ Validate role
  const role = await prisma.role.findUnique({
    where: { name: data.roleName },
  });

  if (!role) {
    throw new Error("Invalid role provided");
  }

  // 3️⃣ Get company (for now single company system)
  const company = await prisma.company.findFirst();

  if (!company) {
    throw new Error("Company not found");
  }

  // 4️⃣ Validate mentor (if provided)
  if (data.mentorId) {
    const mentorExists = await prisma.user.findUnique({
      where: { id: data.mentorId },
    });

    if (!mentorExists) {
      throw new Error("Provided mentor does not exist");
    }
  }

  // 5️⃣ Hash password
  const hashedPassword = await bcrypt.hash(data.password, 10);

  // 6️⃣ Create user
  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: hashedPassword,
      roleId: role.id,
      companyId: company.id,
      mentorId: data.mentorId || null,
      isVerified: false,
    },
    include: {
      role: true,
    },
  });

  // 7️⃣ Return safe response (NO PASSWORD)
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role.name,
    mentorId: user.mentorId,
    isVerified: user.isVerified,
    createdAt: user.createdAt,
  };
};