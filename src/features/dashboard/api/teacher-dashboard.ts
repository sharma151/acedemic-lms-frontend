import { useQuery } from "@tanstack/react-query";
import { apiClient, unwrapApiResponse } from "@/lib/api-client";
import { QUERY_KEYS } from "@/configs/querykey";
import { useCustomMutation } from "@/hooks/use-custom-mutation";
import type {
  TeacherDashboardOverviewData,
  TeacherTodayClassesData,
  TeacherWarningsData,
  TeacherAttendanceRegisterData,
  TeacherLeaveRequestItem,
  TeacherAttendanceReportData,
  GetTeacherDashboardParams,
  GetTeacherWarningsParams,
  GetTeacherRegisterParams,
  SubmitTeacherAttendancePayload,
  GetTeacherLeavesParams,
  ReviewTeacherLeavePayload,
  GetTeacherReportParams,
  TeacherStudentsOnLeaveData,
  GetTeacherStudentsOnLeaveParams,
} from "../types";

// 1. Teacher Dashboard Overview
// GET /api/v1/dashboard/teacher
export const getTeacherDashboard = async (
  params?: GetTeacherDashboardParams,
): Promise<TeacherDashboardOverviewData> => {
  const res = await apiClient.get<unknown>("/dashboard/teacher", { params });
  return unwrapApiResponse<TeacherDashboardOverviewData>(res);
};

export const useTeacherDashboard = (
  params?: GetTeacherDashboardParams,
  options?: { enabled?: boolean },
) => {
  return useQuery({
    queryKey: [QUERY_KEYS.TEACHER_DASHBOARD, params],
    queryFn: () => getTeacherDashboard(params),
    staleTime: 60 * 1000,
    ...options,
  });
};

// 2. Teacher Today's Assigned Classes (Real-Time)
// GET /api/v1/dashboard/teacher/today-classes
export const getTeacherTodayClasses =
  async (): Promise<TeacherTodayClassesData> => {
    const res = await apiClient.get<unknown>("/dashboard/teacher/today-classes");
    return unwrapApiResponse<TeacherTodayClassesData>(res);
  };

export const useTeacherTodayClasses = (options?: { enabled?: boolean }) => {
  return useQuery({
    queryKey: [QUERY_KEYS.TEACHER_DASHBOARD_TODAY_CLASSES],
    queryFn: getTeacherTodayClasses,
    staleTime: 60 * 1000,
    ...options,
  });
};

// 3. Teacher Missed / Unmarked Attendance Warnings
// GET /api/v1/dashboard/teacher/attendance-warnings
export const getTeacherAttendanceWarnings = async (
  params?: GetTeacherWarningsParams,
): Promise<TeacherWarningsData> => {
  const res = await apiClient.get<unknown>(
    "/dashboard/teacher/attendance-warnings",
    { params },
  );
  return unwrapApiResponse<TeacherWarningsData>(res);
};

export const useTeacherAttendanceWarnings = (
  params?: GetTeacherWarningsParams,
  options?: { enabled?: boolean },
) => {
  return useQuery({
    queryKey: [QUERY_KEYS.TEACHER_DASHBOARD_WARNINGS, params],
    queryFn: () => getTeacherAttendanceWarnings(params),
    staleTime: 60 * 1000,
    ...options,
  });
};

// 4. Fetch Attendance Register (by date, className, section, periodName)
// GET /api/v1/dashboard/teacher/attendance-register
export const getTeacherAttendanceRegister = async (
  params: GetTeacherRegisterParams,
): Promise<TeacherAttendanceRegisterData> => {
  const res = await apiClient.get<unknown>(
    "/dashboard/teacher/attendance-register",
    { params },
  );
  return unwrapApiResponse<TeacherAttendanceRegisterData>(res);
};

export const useTeacherAttendanceRegister = (
  params: GetTeacherRegisterParams,
  options?: { enabled?: boolean },
) => {
  return useQuery({
    queryKey: [QUERY_KEYS.TEACHER_DASHBOARD_REGISTER, params],
    queryFn: () => getTeacherAttendanceRegister(params),
    enabled:
      (options?.enabled ?? true) && Boolean(params.date && params.className),
  });
};

// 5. Mark or Update Today or Past Class Attendance
// POST /api/v1/dashboard/teacher/attendance
export const submitTeacherAttendanceApi = async (
  payload: SubmitTeacherAttendancePayload,
): Promise<unknown> => {
  const res = await apiClient.post<unknown>(
    "/dashboard/teacher/attendance",
    payload,
  );
  return unwrapApiResponse<unknown>(res);
};

export const useSubmitTeacherAttendance = () => {
  return useCustomMutation<SubmitTeacherAttendancePayload, unknown>({
    queryKey: [
      [QUERY_KEYS.TEACHER_DASHBOARD],
      [QUERY_KEYS.TEACHER_DASHBOARD_TODAY_CLASSES],
      [QUERY_KEYS.TEACHER_DASHBOARD_WARNINGS],
      [QUERY_KEYS.TEACHER_DASHBOARD_REGISTER],
      [QUERY_KEYS.TEACHER_DASHBOARD_REPORT],
    ],
    service: submitTeacherAttendanceApi,
    successTitle: "Attendance Submitted",
    successMessage: "Class attendance has been recorded successfully.",
  });
};

// 6. Student Leave Requests for Assigned Classes
// GET /api/v1/dashboard/teacher/leave-requests
export const getTeacherLeaveRequests = async (
  params?: GetTeacherLeavesParams,
): Promise<TeacherLeaveRequestItem[]> => {
  const res = await apiClient.get<unknown>(
    "/dashboard/teacher/leave-requests",
    { params },
  );
  const data = unwrapApiResponse<TeacherLeaveRequestItem[]>(res);
  return Array.isArray(data) ? data : [];
};

export const useTeacherLeaveRequests = (
  params?: GetTeacherLeavesParams,
  options?: { enabled?: boolean },
) => {
  return useQuery({
    queryKey: [QUERY_KEYS.TEACHER_DASHBOARD_LEAVES, params],
    queryFn: () => getTeacherLeaveRequests(params),
    staleTime: 60 * 1000,
    ...options,
  });
};

// 7. Review & Update Student Leave Request Status
// PATCH /api/v1/dashboard/teacher/leave-requests/{id}/review
export const reviewTeacherLeaveApi = async ({
  id,
  status,
  reviewNote,
}: ReviewTeacherLeavePayload): Promise<unknown> => {
  const res = await apiClient.patch<unknown>(
    `/dashboard/teacher/leave-requests/${id}/review`,
    { status, ...(reviewNote ? { reviewNote } : {}) },
  );
  return unwrapApiResponse<unknown>(res);
};

export const useReviewTeacherLeave = () => {
  return useCustomMutation<ReviewTeacherLeavePayload, unknown>({
    queryKey: [
      [QUERY_KEYS.TEACHER_DASHBOARD],
      [QUERY_KEYS.TEACHER_DASHBOARD_LEAVES],
      [QUERY_KEYS.TEACHER_DASHBOARD_STUDENTS_ON_LEAVE],
      [QUERY_KEYS.TEACHER_DASHBOARD_REPORT],
    ],
    service: reviewTeacherLeaveApi,
    successTitle: "Leave Request Reviewed",
    successMessage: "Leave request status updated successfully.",
  });
};

// 8. Class-Wise & Student-Wise Attendance Report
// GET /api/v1/dashboard/teacher/attendance-report
export const getTeacherAttendanceReport = async (
  params?: GetTeacherReportParams,
): Promise<TeacherAttendanceReportData> => {
  const res = await apiClient.get<unknown>(
    "/dashboard/teacher/attendance-report",
    { params },
  );
  return unwrapApiResponse<TeacherAttendanceReportData>(res);
};

export const useTeacherAttendanceReport = (
  params?: GetTeacherReportParams,
  options?: { enabled?: boolean },
) => {
  return useQuery({
    queryKey: [QUERY_KEYS.TEACHER_DASHBOARD_REPORT, params],
    queryFn: () => getTeacherAttendanceReport(params),
    staleTime: 60 * 1000,
    ...options,
  });
};

// 9. Date-wise Students on Approved Leave (Present & Future Only)
// GET /api/v1/dashboard/teacher/students-on-leave
export const getTeacherStudentsOnLeave = async (
  params?: GetTeacherStudentsOnLeaveParams,
): Promise<TeacherStudentsOnLeaveData> => {
  const res = await apiClient.get<unknown>(
    "/dashboard/teacher/students-on-leave",
    { params },
  );
  return unwrapApiResponse<TeacherStudentsOnLeaveData>(res);
};

export const useTeacherStudentsOnLeave = (
  params?: GetTeacherStudentsOnLeaveParams,
  options?: { enabled?: boolean },
) => {
  return useQuery({
    queryKey: [QUERY_KEYS.TEACHER_DASHBOARD_STUDENTS_ON_LEAVE, params],
    queryFn: () => getTeacherStudentsOnLeave(params),
    staleTime: 60 * 1000,
    ...options,
  });
};
