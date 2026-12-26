import { apiClient } from "@/lib/api-client";
import { LoginFormData } from "../schemas/authSchemas";
import type { CaslRule } from "@/lib/ability";

export type LoginResponse = {
  accessToken: string;
  user: {
    id: string;
    email: string;
    name?: string;
    role?: string;
    roleId?: string;
    tenantId?: string | null;
    rules?: CaslRule[];
  };
};

export interface AssignedClassAcademicYear {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  status: string;
}

export interface AssignedClassInfo {
  id: string;
  name: string;
  section?: string | null;
  academicYearId: string;
  rollNumber?: number | null;
  academicYear?: AssignedClassAcademicYear | null;
}

export interface AuthUser {
  avatarUrl: string | null;
  createdAt: string;
  email: string;
  firstName: string;
  googleId: string | null;
  id: string;
  isActive: boolean;
  lastLoginAt: string;
  lastName: string;
  role: string;
  roleId: string;
  tenant: { id: string; name: string } | null;
  tenantId: string | null;
  rules?: CaslRule[];
  assignedClass?: AssignedClassInfo | null;
  assignedClasses?: AssignedClassInfo[];
  updatedAt: string;
}

export interface AuthMeResponse {
  statusCode: number;
  success: boolean;
  message: string;
  timestamp: string;
  path: string;
  data: AuthUser;
}

export const loginWithEmail = async (
  data: LoginFormData,
): Promise<LoginResponse> => {
  const response = await apiClient.post<LoginResponse>("/auth/login", data);
  return response.data;
};

export const logoutApi = async (data?: unknown): Promise<void> => {
  await apiClient.post("/auth/logout", data);
};

export const getAuthMe = async (): Promise<AuthMeResponse> => {
  const response = await apiClient.get<AuthMeResponse>("/auth/me");
  return response.data;
};

export const changePassword = async (data: Record<string, unknown>) => {
  const response = await apiClient.post("/auth/change-password", data);
  return response.data;
};
