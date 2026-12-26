export interface PendingInstitutionAdmin {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
}

export interface PendingInstitutionSubscription {
  planName?: string;
  planSlug?: string;
  status?: string;
}

export interface PendingInstitutionItem {
  id: string;
  name: string;
  slug: string;
  status: string;
  createdAt: string;
  admin?: PendingInstitutionAdmin;
  subscription?: PendingInstitutionSubscription;
}

export interface DashboardPaginationMetadata {
  totalData: number;
  totalPage: number;
  perPage: number;
  currentPage: number;
  nextPage: number | null;
  previousPage: number | null;
}

export interface PendingInstitutionsResponse {
  data: PendingInstitutionItem[];
  metadata: DashboardPaginationMetadata;
}

export interface EnrollmentTrendItem {
  label: string;
  newEnrollments: number;
  upgrades: number;
  total: number;
}

export interface EnrollmentTrendsTotals {
  newEnrollments: number;
  upgrades: number;
  combined: number;
}

export interface EnrollmentTrendsData {
  tenantName?: string;
  academicYear?: string;
  monthsCount?: number;
  trends: EnrollmentTrendItem[];
  totals: EnrollmentTrendsTotals;
}

export interface MetricGrowthIndicator {
  total?: number;
  count?: number;
  active?: number;
  activelyEnrolled?: number;
  growthText?: string;
  trend?: "up" | "down" | "neutral" | string;
  trendDirection?: "up" | "down" | "neutral" | string;
  teachers?: number;
  staff?: number;
  breakdown?: {
    teachers?: number;
    staff?: number;
  };
}

export interface AcademicYearSummary {
  id?: string;
  name?: string;
  startDate?: string;
  endDate?: string;
  status?: string;
}

export interface DashboardSummaryData {
  // Direct API response keys
  students_count?: number;
  student_average?: string;
  student_average_trend?: "up" | "down" | "neutral" | string;
  Student_avergae_trend?: "up" | "down" | "neutral" | string;

  facultyAndStaff_count?: number;
  facultyAndStaff_average?: string;
  facultyAndStaff_trend?: "up" | "down" | "neutral" | string;

  pendingOnboarding_count?: number;

  institutions_count?: number;
  tenants_count?: number;
  institution_average?: string;
  tenant_average?: string;
  institution_trend?: string;
  tenant_trend?: string;

  academicYear?: AcademicYearSummary | string;

  // Flexible fallback / legacy keys
  institutions?: MetricGrowthIndicator | number;
  tenants?: MetricGrowthIndicator | number;
  totalTenants?: number;
  totalInstitutions?: number;
  students?: MetricGrowthIndicator | number;
  totalStudents?: number;
  faculty?: MetricGrowthIndicator | number;
  staff?: MetricGrowthIndicator | number;
  facultyAndStaff?: MetricGrowthIndicator | number;
  totalFaculty?: number;
  pending?: MetricGrowthIndicator | number;
  pendingInstitutions?: MetricGrowthIndicator | number;
  pendingApprovals?: MetricGrowthIndicator | number;
  [key: string]: unknown;
}

export interface GetDashboardSummaryParams {
  compare?: "month" | "year";
  tenantName?: string;
}

export interface GetEnrollmentTrendsParams {
  academicYear?: string;
  tenantName?: string;
  months?: number;
}

export interface GetPendingInstitutionsParams {
  page?: number;
  limit?: number;
}

// --- Student Dashboard Types ---

export type StudentAttendanceStatus = "PRESENT" | "ABSENT" | "LATE" | "EXCUSED";
export type ClassLiveStatus = "ONGOING" | "UPCOMING" | "COMPLETED";

export interface StudentDashboardStudentInfo {
  id: string;
  userId?: string;
  admissionNumber: string;
  name: string;
  email?: string;
  avatarUrl?: string | null;
  status?: string;
  class?: {
    id: string;
    name: string;
    section?: string | null;
    rollNumber?: number | null;
  };
  academicYear?: AcademicYearSummary;
}

export interface StudentDashboardDateContext {
  timezone: string;
  currentDate: string;
  currentDay: string;
  currentTime: string;
}

export interface StudentAttendanceSummary {
  totalDays: number;
  daysPresent: number;
  daysAbsent: number;
  lateCount: number;
  excusedDays: number;
  presentPercentage: number;
  absentPercentage: number;
}

export interface StudentLeaveSummary {
  approvedLeaveDays: number;
  pendingLeaveDays: number;
  rejectedLeaveDays: number;
  totalLeaveRequests: number;
  approvedLeaveCount: number;
  pendingLeaveCount: number;
  rejectedLeaveCount: number;
}

export interface StudentCalendarMonthSummary {
  totalDays: number;
  presentDays: number;
  absentDays: number;
  lateDays: number;
  excusedDays: number;
  presentPercentage: number;
  absentPercentage: number;
}

export interface StudentCalendarEvent {
  date: string;
  status: StudentAttendanceStatus;
}

export interface StudentAttendanceRecordItem {
  id: string;
  date: string;
  status: StudentAttendanceStatus;
  note?: string | null;
  class?: { id: string; name: string; section?: string | null };
  subject?: { id: string; name: string; code?: string };
  period?: {
    id: string;
    name: string;
    shortName?: string | null;
    startTime: string;
    endTime: string;
  };
  markedBy?: { id: string; name: string };
}

export interface StudentScheduledClassItem {
  timetableId: string;
  date: string;
  day: string;
  isToday: boolean;
  liveStatus: ClassLiveStatus;
  slot: string;
  periodId?: string;
  startTime: string;
  endTime: string;
  tag?: string | null;
  status?: string;
  remark?: string | null;
  class?: { id: string; name: string; section?: string | null };
  subject?: { id: string; name: string; code?: string };
  teacher?: { id: string; name: string; isSubstitute?: boolean };
}

export interface StudentDashboardOverviewData {
  student: StudentDashboardStudentInfo;
  dateContext: StudentDashboardDateContext;
  attendanceSummary: StudentAttendanceSummary;
  leaveSummary: StudentLeaveSummary;
  attendanceCalendar: {
    month: number;
    year: number;
    monthSummary: StudentCalendarMonthSummary;
    events: StudentCalendarEvent[];
  };
  attendanceRecords: {
    items: StudentAttendanceRecordItem[];
    total: number;
    page: number;
    limit: number;
  };
  timetableEnabled: boolean;
  todayClasses: StudentScheduledClassItem[];
  upcomingClasses: StudentScheduledClassItem[];
  upcomingEvents: unknown[];
}

export interface StudentAttendanceRecordsResponse {
  data: {
    student: StudentDashboardStudentInfo;
    attendanceSummary: StudentAttendanceSummary;
    leaveSummary: StudentLeaveSummary;
    records: StudentAttendanceRecordItem[];
  };
  metadata: DashboardPaginationMetadata;
}

export interface StudentAttendanceCalendarData {
  student: StudentDashboardStudentInfo;
  month: number;
  year: number;
  monthSummary: StudentCalendarMonthSummary;
  overallSummary: StudentAttendanceSummary;
  leaveSummary: StudentLeaveSummary;
  events: StudentCalendarEvent[];
}

export interface StudentUpcomingData {
  timezone: string;
  currentDate: string;
  currentDay: string;
  currentTime: string;
  timetableEnabled: boolean;
  todayClasses: StudentScheduledClassItem[];
  upcomingClasses: StudentScheduledClassItem[];
  upcomingEvents: unknown[];
}

export interface GetStudentDashboardParams {
  year?: number;
  month?: number;
  startDate?: string;
  endDate?: string;
  upcomingDays?: number;
  page?: number;
  limit?: number;
}

export interface GetStudentAttendanceRecordsParams {
  page?: number;
  limit?: number;
  startDate?: string;
  endDate?: string;
  status?: StudentAttendanceStatus;
  subjectName?: string;
}

export interface GetStudentAttendanceCalendarParams {
  year?: number;
  month?: number;
}

export interface GetStudentUpcomingParams {
  days?: number;
}

// --- Teacher Dashboard Types ---

export interface TeacherDashboardInfo {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string | null;
}

export interface TeacherClassSlotItem {
  timetableId: string;
  date?: string;
  day?: string;
  slot: string;
  periodId?: string;
  startTime: string;
  endTime: string;
  tag?: string | null;
  status?: string;
  isSubstitute?: boolean;
  realTimeStatus: ClassLiveStatus;
  attendanceMarked: boolean;
  attendanceActionRequired: boolean;
  attendanceSubmittedAt?: string | null;
  class: { id: string; name: string; section?: string | null };
  subject: { id: string; name: string; code?: string };
  attendanceSummary?: {
    totalStudents: number;
    present: number;
    absent: number;
    late: number;
    excused: number;
  };
}

export interface TeacherMissedWarningItem {
  timetableId: string;
  date: string;
  day: string;
  isToday: boolean;
  class: { id: string; name: string; section?: string | null };
  subject: { id: string; name: string; code?: string };
  period: { id: string; name: string; startTime: string; endTime: string };
  enrolledStudentsCount: number;
  warningMessage: string;
}

export interface TeacherLeaveRequestItem {
  id: string;
  studentId: string;
  student: {
    id: string;
    name: string;
    admissionNumber: string;
    rollNumber?: number | null;
  };
  class: {
    id: string;
    name: string;
    section?: string | null;
    label?: string;
  };
  startDate: string;
  endDate: string;
  type: string;
  reason: string;
  status: "PENDING" | "APPROVED" | "REJECTED" | string;
  appliedOn: string;
  reviewedBy?: { id: string; name: string } | null;
  reviewedAt?: string | null;
  reviewNote?: string | null;
}

export interface TeacherAttendanceReportStudentRow {
  studentId: string;
  rollNumber?: number | null;
  admissionNumber: string;
  name: string;
  totalMarked: number;
  presentCount: number;
  absentCount: number;
  lateCount: number;
  excusedCount: number;
  presentPercentage: number;
  absentPercentage: number;
}

export interface TeacherAttendanceReportClassItem {
  class: {
    id: string;
    name: string;
    section?: string | null;
    label?: string;
  };
  totalStudents: number;
  totalRecords: number;
  presentCount: number;
  absentCount: number;
  lateCount: number;
  excusedCount: number;
  presentPercentage: number;
  absentPercentage: number;
  students?: TeacherAttendanceReportStudentRow[];
}

export interface TeacherAttendanceReportData {
  period: "week" | "month";
  label: string;
  startDate: string;
  endDate: string;
  summary: {
    totalClasses: number;
    totalStudents: number;
    totalRecords: number;
    presentCount: number;
    absentCount: number;
    lateCount: number;
    excusedCount: number;
    presentPercentage: number;
    absentPercentage: number;
  };
  classes: TeacherAttendanceReportClassItem[];
}

export interface TeacherDashboardOverviewData {
  teacher: TeacherDashboardInfo;
  dateContext: StudentDashboardDateContext;
  academicYear?: AcademicYearSummary;
  timetableEnabled: boolean;
  todayClasses: {
    totalClassesToday: number;
    currentClass: TeacherClassSlotItem | null;
    nextClass: TeacherClassSlotItem | null;
    classes: TeacherClassSlotItem[];
  };
  missedAttendanceWarnings: {
    lookbackStartDate: string;
    lookbackEndDate: string;
    count: number;
    warnings: TeacherMissedWarningItem[];
  };
  pendingLeaveRequests: {
    count: number;
    items: TeacherLeaveRequestItem[];
  };
  classAttendanceReport: TeacherAttendanceReportData;
}

export interface TeacherTodayClassesData {
  dateContext: StudentDashboardDateContext & { nowMinutes?: number };
  totalClassesToday: number;
  currentClass: TeacherClassSlotItem | null;
  nextClass: TeacherClassSlotItem | null;
  classes: TeacherClassSlotItem[];
}

export interface TeacherWarningsData {
  lookbackStartDate: string;
  lookbackEndDate: string;
  count: number;
  warnings: TeacherMissedWarningItem[];
}

export interface TeacherRegisterStudentRow {
  studentId: string;
  rollNo: string;
  name: string;
  initials: string;
  status: StudentAttendanceStatus;
  note?: string | null;
  leaveNotice?: string | null;
}

export interface TeacherAttendanceRegisterData {
  date: string;
  class: { id: string; name: string };
  section: { id: string; name: string };
  period?: { id: string; name: string } | null;
  summary: {
    totalStudents: number;
    present: number;
    absent: number;
    late: number;
    excused: number;
  };
  isSubmitted: boolean;
  students: TeacherRegisterStudentRow[];
}

export interface GetTeacherDashboardParams {
  reportPeriod?: "week" | "month";
  className?: string;
  section?: string;
  lookbackDays?: number;
}

export interface GetTeacherWarningsParams {
  lookbackDays?: number;
  className?: string;
  section?: string;
}

export interface GetTeacherRegisterParams {
  date: string;
  className: string;
  section?: string;
  periodName?: string;
}

export interface SubmitTeacherAttendancePayload {
  date: string;
  classId: string;
  sectionId: string;
  periodId?: string;
  records: Array<{
    studentId: string;
    status: StudentAttendanceStatus;
    note?: string;
  }>;
}

export interface GetTeacherLeavesParams {
  status?: "PENDING" | "APPROVED" | "REJECTED" | "ALL";
  className?: string;
  section?: string;
  startDate?: string;
  endDate?: string;
}

export interface ReviewTeacherLeavePayload {
  id: string;
  status: "APPROVED" | "REJECTED";
  reviewNote?: string;
}

export interface GetTeacherReportParams {
  period?: "week" | "month";
  date?: string;
  year?: number;
  month?: number;
  className?: string;
  section?: string;
}

export interface TeacherLeaveStudentItem {
  leaveId: string;
  studentId: string;
  name: string;
  admissionNumber: string;
  rollNumber?: number | null;
  class: {
    id: string;
    name: string;
    section?: string | null;
    label?: string;
  };
  type: string;
  reason: string;
  startDate: string;
  endDate: string;
  reviewedBy?: { id: string; name: string } | null;
  reviewedAt?: string | null;
}

export interface TeacherStudentsOnLeaveDateGroup {
  date: string;
  day: string;
  isToday: boolean;
  count: number;
  students: TeacherLeaveStudentItem[];
}

export interface TeacherStudentsOnLeaveData {
  currentDate: string;
  todayCount: number;
  totalStudentsOnLeave: number;
  totalLeaveDays: number;
  dates: TeacherStudentsOnLeaveDateGroup[];
}

export interface GetTeacherStudentsOnLeaveParams {
  className?: string;
  section?: string;
  fromDate?: string;
  toDate?: string;
  timezone?: string;
}
