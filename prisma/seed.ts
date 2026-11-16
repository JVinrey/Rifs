import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = "admin@rifa.com";
  const password = "admin123";

  const hashedPassword = await bcrypt.hash(password, 10);

  await prisma.admin.upsert({
    where: { email },
    update: {},
    create: {
      email,
      password: hashedPassword,
    },
  });

  console.log(`Admin created: ${email} / ${password}`);
  console.log("⚠️  Change these credentials in production!");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
