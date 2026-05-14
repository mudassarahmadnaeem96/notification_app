import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient({
  log: ['error']
})

async function main() {
  console.log("🌱 Seeding database...");

  // Create Super Admin
  const hashedPassword = await bcrypt.hash("superadmin123", 12);

  // Create a default institution for super admin
  const platformInstitution = await prisma.institution.upsert({
    where: { institutionCode: "PLATFORM" },
    update: {},
    create: {
      institutionName: "Platform Admin",
      institutionCode: "PLATFORM",
      institutionSlug: "platform",
      primaryColor: "#3B82F6",
      secondaryColor: "#10B981",
      status: "ACTIVE",
    },
  });

  const superAdmin = await prisma.user.upsert({
    where: { email_institutionId: { email: "superadmin@insticomm.com", institutionId: platformInstitution.id } },
    update: {},
    create: {
      email: "superadmin@insticomm.com",
      username: "superadmin",
      password: hashedPassword,
      firstName: "Super",
      lastName: "Admin",
      role: "SUPER_ADMIN",
      institutionId: platformInstitution.id,
      isActive: true,
    },
  });

  console.log("✅ Created super admin:", superAdmin.email);

  // Create sample institutions
  const institutions = [
    {
      name: "Harvard University",
      code: "HARVARD",
      slug: "harvard",
      primaryColor: "#8B4513",
      secondaryColor: "#D4AF37",
    },
    {
      name: "MIT",
      code: "MIT",
      slug: "mit",
      primaryColor: "#A31F34",
      secondaryColor: "#FFFFFF",
    },
    {
      name: "Stanford University",
      code: "STANFORD",
      slug: "stanford",
      primaryColor: "#8C1515",
      secondaryColor: "#D4AF37",
    },
  ];

  for (const inst of institutions) {
    const institution = await prisma.institution.upsert({
      where: { institutionCode: inst.code },
      update: {},
      create: {
        institutionName: inst.name,
        institutionCode: inst.code,
        institutionSlug: inst.slug,
        primaryColor: inst.primaryColor,
        secondaryColor: inst.secondaryColor,
        status: "ACTIVE",
      },
    });

    // Create institution admin for each
    const adminPassword = await bcrypt.hash("admin123", 12);
    await prisma.user.upsert({
      where: { email_institutionId: { email: `admin@${inst.slug}.com`, institutionId: institution.id } },
      update: {},
      create: {
        email: `admin@${inst.slug}.com`,
        username: `admin_${inst.slug}`,
        password: adminPassword,
        firstName: "Admin",
        lastName: inst.name.split(" ")[0],
        role: "INSTITUTION_ADMIN",
        institutionId: institution.id,
        isActive: true,
      },
    });

    console.log("✅ Created institution:", institution.institutionName);
  }

  console.log("\n🎉 Seeding complete!");
  console.log("\n📋 Login credentials:");
  console.log("   Super Admin: superadmin@insticomm.com / superadmin123");
  console.log("   Institution Admin: admin@harvard.com / admin123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });