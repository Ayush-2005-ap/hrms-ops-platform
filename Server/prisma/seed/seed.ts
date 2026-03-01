import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcrypt";

const prisma = new PrismaClient();
const DEV_DOMAIN = "example.com";

async function main() {
  console.log(" Seeding database...");

  // 1️⃣ Create Default Company
  const company = await prisma.company.upsert({
    where: { name: "HR Ops Internal" },
    update: {},
    create: {
      name: "HR Ops Internal",
    },
  });

  console.log(" Company ready");

  // 2️⃣ Create Roles
  const roles = [
    "SUPER_ADMIN",
    "CEO",
    "HR",
    "MANAGER",
    "TL",
    "EMPLOYEE",
  ];

  for (const roleName of roles) {
    await prisma.role.upsert({
      where: { name: roleName },
      update: {},
      create: { name: roleName },
    });
  }

  console.log("✔ Roles created");

  // 3️⃣ Create Super Admin
  const superAdminRole = await prisma.role.findUnique({
    where: { name: "SUPER_ADMIN" },
  });

  const hashedPassword = await bcrypt.hash("Admin@123", 10);

  await prisma.user.upsert({
    where: { email: `admin@${DEV_DOMAIN}` },
    update: {},
    create: {
      name: "Super Admin",
      email: `admin@${DEV_DOMAIN}`,
      password: hashedPassword,
      roleId: superAdminRole!.id,
      companyId: company.id,
      isVerified: true,
    },
  });

  console.log(" Super Admin created");

  console.log(" Seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });