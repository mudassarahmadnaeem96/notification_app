import prisma from "@/lib/prisma";
import { generateSlug } from "@/lib/utils";

type PrismaTx = Parameters<Parameters<typeof prisma.$transaction>[0]>[0];

export interface CreateInstitutionData {
  institutionName: string;
  institutionCode: string;
  institutionSlug?: string;
  logoUrl?: string;
  faviconUrl?: string;
  loginBackgroundUrl?: string;
  primaryColor?: string;
  secondaryColor?: string;
  adminFirstName: string;
  adminLastName: string;
  adminEmail: string;
  adminUsername: string;
  adminPassword: string;
}

export async function createInstitution(data: CreateInstitutionData) {
  const slug = data.institutionSlug || generateSlug(data.institutionName);

  // Check for existing slug
  const existingSlug = await prisma.institution.findUnique({
    where: { institutionSlug: slug },
  });

  if (existingSlug) {
    throw new Error("Institution slug already exists");
  }

  // Check for existing code
  const existingCode = await prisma.institution.findUnique({
    where: { institutionCode: data.institutionCode },
  });

  if (existingCode) {
    throw new Error("Institution code already exists");
  }

  // Create institution with admin in a transaction
  const result = await prisma.$transaction(async (tx: PrismaTx) => {
    const institution = await tx.institution.create({
      data: {
        institutionName: data.institutionName,
        institutionCode: data.institutionCode,
        institutionSlug: slug,
        logoUrl: data.logoUrl,
        faviconUrl: data.faviconUrl,
        loginBackgroundUrl: data.loginBackgroundUrl,
        primaryColor: data.primaryColor || "#3B82F6",
        secondaryColor: data.secondaryColor || "#10B981",
        status: "ACTIVE",
      },
    });

    const admin = await tx.user.create({
      data: {
        email: data.adminEmail,
        username: data.adminUsername,
        password: data.adminPassword,
        firstName: data.adminFirstName,
        lastName: data.adminLastName,
        role: "INSTITUTION_ADMIN",
        institutionId: institution.id,
        isActive: true,
      },
    });

    return { institution, admin };
  });

  return result;
}

export async function getAllInstitutions(options?: {
  search?: string;
  status?: string;
  page?: number;
  limit?: number;
}) {
  const { search, status, page = 1, limit = 10 } = options || {};

  const where: Record<string, unknown> = {};

  if (search) {
    where.OR = [
      { institutionName: { contains: search, mode: "insensitive" } },
      { institutionCode: { contains: search, mode: "insensitive" } },
      { institutionSlug: { contains: search, mode: "insensitive" } },
    ];
  }

  if (status) {
    where.status = status;
  }

  const [institutions, total] = await Promise.all([
    prisma.institution.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: "desc" },
      include: {
        _count: {
          select: { users: true, notifications: true },
        },
      },
    }),
    prisma.institution.count({ where }),
  ]);

  return {
    institutions: institutions.map((inst: typeof institutions[number]) => ({
      ...inst,
      totalUsers: inst._count.users,
      totalNotifications: inst._count.notifications,
    })),
    total,
    pages: Math.ceil(total / limit),
    currentPage: page,
  };
}

export async function getInstitutionById(id: string) {
  return prisma.institution.findUnique({
    where: { id },
    include: {
      _count: {
        select: { users: true, notifications: true, departments: true },
      },
    },
  });
}

export async function getInstitutionBySlug(slug: string) {
  return prisma.institution.findUnique({
    where: { institutionSlug: slug },
  });
}

export async function updateInstitution(
  id: string,
  data: Partial<{
    institutionName: string;
    logoUrl: string;
    faviconUrl: string;
    loginBackgroundUrl: string;
    primaryColor: string;
    secondaryColor: string;
    status: "ACTIVE" | "SUSPENDED" | "PENDING" | "ARCHIVED";
  }>
) {
  return prisma.institution.update({
    where: { id },
    data,
  });
}

export async function deleteInstitution(id: string) {
  return prisma.institution.delete({
    where: { id },
  });
}

export async function getInstitutionStats() {
  const [totalInstitutions, activeInstitutions, totalUsers, pendingInstitutions] =
    await Promise.all([
      prisma.institution.count(),
      prisma.institution.count({ where: { status: "ACTIVE" } }),
      prisma.user.count(),
      prisma.institution.count({ where: { status: "PENDING" } }),
    ]);

  return {
    totalInstitutions,
    activeInstitutions,
    totalUsers,
    pendingInstitutions,
  };
}