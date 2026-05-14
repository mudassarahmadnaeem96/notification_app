import prisma from "@/lib/prisma";
import { hashPassword } from "@/lib/auth";

export interface CreateUserData {
  email: string;
  username: string;
  password: string;
  firstName: string;
  lastName: string;
  role?: "STAFF" | "STUDENT" | "HOD" | "PRINCIPAL" | "SECURITY" | "IT_STAFF";
  institutionId: string;
  departmentId?: string;
}

export async function createUser(data: CreateUserData) {
  const hashedPassword = await hashPassword(data.password);

  return prisma.user.create({
    data: {
      email: data.email,
      username: data.username,
      password: hashedPassword,
      firstName: data.firstName,
      lastName: data.lastName,
      role: data.role || "STAFF",
      institutionId: data.institutionId,
      isActive: true,
    },
  });
}

export async function getUserByEmail(email: string, institutionId: string) {
  return prisma.user.findUnique({
    where: {
      email_institutionId: {
        email,
        institutionId,
      },
    },
    include: {
      institution: true,
    },
  });
}

export async function getUserById(id: string) {
  return prisma.user.findUnique({
    where: { id },
    include: {
      institution: true,
    },
  });
}

export async function getUsersByInstitution(institutionId: string, options?: {
  search?: string;
  role?: string;
  page?: number;
  limit?: number;
}) {
  const { search, role, page = 1, limit = 20 } = options || {};

  const where: Record<string, unknown> = { institutionId };

  if (search) {
    where.OR = [
      { firstName: { contains: search, mode: "insensitive" } },
      { lastName: { contains: search, mode: "insensitive" } },
      { email: { contains: search, mode: "insensitive" } },
      { username: { contains: search, mode: "insensitive" } },
    ];
  }

  if (role) {
    where.role = role;
  }

  const [users, total] = await Promise.all([
    prisma.user.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        email: true,
        username: true,
        firstName: true,
        lastName: true,
        role: true,
        isActive: true,
        lastLoginAt: true,
        createdAt: true,
      },
    }),
    prisma.user.count({ where }),
  ]);

  return { users, total, pages: Math.ceil(total / limit), currentPage: page };
}

export async function updateUser(id: string, data: Partial<{
  firstName: string;
  lastName: string;
  role: string;
  isActive: boolean;
}>) {
  return prisma.user.update({
    where: { id },
    data,
  });
}

export async function deleteUser(id: string) {
  return prisma.user.delete({
    where: { id },
  });
}

export async function updateLastLogin(id: string) {
  return prisma.user.update({
    where: { id },
    data: { lastLoginAt: new Date() },
  });
}