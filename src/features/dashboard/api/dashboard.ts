import { useQuery } from "@tanstack/react-query";
import { apiClient, unwrapApiResponse } from "@/lib/api-client";
import { QUERY_KEYS } from "@/configs/querykey";
import {
  DashboardSummaryData,
  EnrollmentTrendsData,
  PendingInstitutionItem,
  PendingInstitutionsResponse,
  GetDashboardSummaryParams,
  GetEnrollmentTrendsParams,
  GetPendingInstitutionsParams,
  StudentDashboardOverviewData,
  StudentAttendanceRecordsResponse,
  StudentAttendanceCalendarData,
  StudentUpcomingData,
  GetStudentDashboardParams,
  GetStudentAttendanceRecordsParams,
  GetStudentAttendanceCalendarParams,
  GetStudentUpcomingParams,
} from "../types";

// 1. Dashboard Metric Cards Summary
// GET /api/v1/dashboard/summary
export const getDashboardSummary = async (
  params?: GetDashboardSummaryParams
): Promise<DashboardSummaryData> => {
  const res = await apiClient.get<unknown>("/dashboard/summary", { params });
  return unwrapApiResponse<DashboardSummaryData>(res);
};

export const useDashboardSummary = (
  params?: GetDashboardSummaryParams,
  options?: { enabled?: boolean }
) => {
  return useQuery({
    queryKey: [QUERY_KEYS.DASHBOARD_SUMMARY, params],
    queryFn: () => getDashboardSummary(params),
    staleTime: 60 * 1000,
    ...options,
  });
};

// 2. 6-Month Enrollment Trends Bar Chart
// GET /api/v1/dashboard/charts/enrollment-trends
export const getEnrollmentTrends = async (
  params?: GetEnrollmentTrendsParams
): Promise<EnrollmentTrendsData> => {
  const res = await apiClient.get<unknown>("/dashboard/charts/enrollment-trends", { params });
  return unwrapApiResponse<EnrollmentTrendsData>(res);
};

export const useEnrollmentTrends = (
  params?: GetEnrollmentTrendsParams,
  options?: { enabled?: boolean }
) => {
  return useQuery({
    queryKey: [QUERY_KEYS.DASHBOARD_ENROLLMENT_TRENDS, params],
    queryFn: () => getEnrollmentTrends(params),
    staleTime: 60 * 1000,
    ...options,
  });
};

// 3. Pending Institution Onboardings (Super Admin Only)
// GET /api/v1/dashboard/pending-institutions
export const getPendingInstitutions = async (
  params?: GetPendingInstitutionsParams
): Promise<PendingInstitutionsResponse> => {
  const res = await apiClient.get<{
    data?: PendingInstitutionItem[];
    metadata?: PendingInstitutionsResponse["metadata"];
  }>("/dashboard/pending-institutions", { params });
  const body = res.data;
  return {
    data: Array.isArray(body?.data) ? body.data : [],
    metadata: body?.metadata || {
      totalData: Array.isArray(body?.data) ? body.data.length : 0,
      totalPage: 1,
      perPage: params?.limit || 20,
      currentPage: params?.page || 1,
      nextPage: null,
      previousPage: null,
    },
  };
};

export const usePendingInstitutions = (
  params?: GetPendingInstitutionsParams,
  options?: { enabled?: boolean }
) => {
  return useQuery({
    queryKey: [QUERY_KEYS.DASHBOARD_PENDING_INSTITUTIONS, params],
    queryFn: () => getPendingInstitutions(params),
    staleTime: 60 * 1000,
    ...options,
  });
};

// --- Student Dashboard APIs ---

// 4. Student Dashboard Overview
// GET /api/v1/dashboard/student
export const getStudentDashboard = async (
  params?: GetStudentDashboardParams,
): Promise<StudentDashboardOverviewData> => {
  const res = await apiClient.get<unknown>("/dashboard/student", { params });
  return unwrapApiResponse<StudentDashboardOverviewData>(res);
};

export const useStudentDashboard = (
  params?: GetStudentDashboardParams,
  options?: { enabled?: boolean },
) => {
  return useQuery({
    queryKey: [QUERY_KEYS.STUDENT_DASHBOARD, params],
    queryFn: () => getStudentDashboard(params),
    staleTime: 60 * 1000,
    ...options,
  });
};

// 5. Student Attendance Records
// GET /api/v1/dashboard/student/attendance-records
export const getStudentAttendanceRecords = async (
  params?: GetStudentAttendanceRecordsParams,
): Promise<StudentAttendanceRecordsResponse> => {
  const res = await apiClient.get<{
    data?: StudentAttendanceRecordsResponse["data"];
    metadata?: StudentAttendanceRecordsResponse["metadata"];
  }>("/dashboard/student/attendance-records", {
    params,
  });
  const body = res.data;
  return {
    data: body?.data as StudentAttendanceRecordsResponse["data"],
    metadata: body?.metadata || {
      totalData: Array.isArray(body?.data?.records) ? body.data.records.length : 0,
      totalPage: 1,
      perPage: params?.limit || 20,
      currentPage: params?.page || 1,
      nextPage: null,
      previousPage: null,
    },
  };
};

export const useStudentAttendanceRecords = (
  params?: GetStudentAttendanceRecordsParams,
  options?: { enabled?: boolean },
) => {
  return useQuery({
    queryKey: [QUERY_KEYS.STUDENT_DASHBOARD_RECORDS, params],
    queryFn: () => getStudentAttendanceRecords(params),
    staleTime: 60 * 1000,
    ...options,
  });
};

// 6. Student Attendance Calendar
// GET /api/v1/dashboard/student/attendance-calendar
export const getStudentAttendanceCalendar = async (
  params?: GetStudentAttendanceCalendarParams,
): Promise<StudentAttendanceCalendarData> => {
  const res = await apiClient.get<unknown>(
    "/dashboard/student/attendance-calendar",
    { params },
  );
  return unwrapApiResponse<StudentAttendanceCalendarData>(res);
};

export const useStudentAttendanceCalendar = (
  params?: GetStudentAttendanceCalendarParams,
  options?: { enabled?: boolean },
) => {
  return useQuery({
    queryKey: [QUERY_KEYS.STUDENT_DASHBOARD_CALENDAR, params],
    queryFn: () => getStudentAttendanceCalendar(params),
    staleTime: 60 * 1000,
    ...options,
  });
};

// 7. Student Upcoming Classes & Events
// GET /api/v1/dashboard/student/upcoming
export const getStudentUpcoming = async (
  params?: GetStudentUpcomingParams,
): Promise<StudentUpcomingData> => {
  const res = await apiClient.get<unknown>("/dashboard/student/upcoming", {
    params,
  });
  return unwrapApiResponse<StudentUpcomingData>(res);
};

export const useStudentUpcoming = (
  params?: GetStudentUpcomingParams,
  options?: { enabled?: boolean },
) => {
  return useQuery({
    queryKey: [QUERY_KEYS.STUDENT_DASHBOARD_UPCOMING, params],
    queryFn: () => getStudentUpcoming(params),
    staleTime: 60 * 1000,
    ...options,
  });
};
