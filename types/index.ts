import type {
  Institution,
  User,
  Department,
  Notification,
  Analytics,
} from "@prisma/client";

export type InstitutionStatus = "ACTIVE" | "SUSPENDED" | "PENDING" | "ARCHIVED";
export type UserRole = "SUPER_ADMIN" | "INSTITUTION_ADMIN" | "PRINCIPAL" | "HOD" | "SECURITY" | "IT_STAFF" | "STAFF" | "STUDENT";

export interface InstitutionWithCounts extends Institution {
  totalUsers?: number;
  totalNotifications?: number;
  totalDepartments?: number;
}

export interface UserWithInstitution extends User {
  institution: Institution;
}

export interface AuthState {
  user: UserWithInstitution | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface InstitutionBranding {
  logoUrl?: string | null;
  faviconUrl?: string | null;
  loginBackgroundUrl?: string | null;
  primaryColor: string;
  secondaryColor: string;
  institutionName: string;
  institutionSlug: string;
}

export interface DashboardStats {
  totalInstitutions: number;
  activeInstitutions: number;
  totalUsers: number;
  pendingInstitutions: number;
  notificationsSent: number;
  storageUsed: number;
}

export interface AnalyticsData {
  date: string;
  notificationsSent: number;
  activeUsers: number;
  notificationsRead: number;
}

export interface PaginationParams {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export type NavItem = {
  title: string;
  href: string;
  icon?: string;
  badge?: number;
};