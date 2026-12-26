import { apiClient, unwrapApiResponse as unwrapData } from "@/lib/api-client";
import {
  AttendanceFilterOptions,
  FilterSectionOption,
  AttendanceRegisterResponse,
  SubmitAttendancePayload,
  AttendanceSummary,
  SubjectWiseAttendance,
  CalendarDayAttendance,
  LeaveRequest,
  ReviewLeaveRequestPayload,
  CreateLeaveRequestPayload,
  AttendanceOverviewStats,
  DailyMatrixRow,
  ChronicAbsenteeismStudent,
  RemindTeacherPayload,
  AttendanceStatus,
} from "../types";
import {
  asArray,
  asRecord,
  extractLeaveList,
  mapLeaveRequest,
  mapRegisterStudent,
  type UnknownRecord,
} from "./attendance.mappers";

function isUuid(str?: string | null): boolean {
  if (!str) return false;
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(str);
}

export const attendanceService = {
  getFilterOptions: async (): Promise<AttendanceFilterOptions> => {
    let raw: UnknownRecord;
    try {
      const res = await apiClient.get<unknown>("/attendance/filters");
      raw = asRecord(unwrapData<unknown>(res));
    } catch {
      const res2 = await apiClient.get<unknown>("/attendance/filter-options");
      raw = asRecord(unwrapData<unknown>(res2));
    }

    const rawClasses = asArray(raw.classes);
    const classes = rawClasses.map((c) => {
      const name = String(c.name || "");
      return {
        id: String(c.id || ""),
        name: name.startsWith("Grade") ? name : `Grade ${name}`,
      };
    });

    let sections: FilterSectionOption[] = [];
    if (Array.isArray(raw.sections) && raw.sections.length > 0) {
      sections = raw.sections as FilterSectionOption[];
    } else {
      for (const cls of rawClasses) {
        for (const s of asArray(cls.sections)) {
          sections.push({
            id: String(s.id || ""),
            classId: String(cls.id || ""),
            name: String(s.name || ""),
          });
        }
      }
    }

    const periods = asArray(raw.periods).map((p) => ({
      id: String(p.id || ""),
      name: String(p.name || p.code || "Period"),
      startTime: typeof p.startTime === "string" ? p.startTime : undefined,
      endTime: typeof p.endTime === "string" ? p.endTime : undefined,
    }));

    return {
      classes,
      sections,
      periods,
      defaultClassId: classes[0]?.id,
      defaultSectionId: sections[0]?.id,
      defaultPeriodId: periods[0]?.id,
    };
  },

  getRegister: async (params: {
    class_id?: string;
    classId?: string;
    section_id?: string;
    sectionId?: string;
    date: string;
    period_id?: string | null;
    periodId?: string | null;
  }): Promise<AttendanceRegisterResponse> => {
    const classId = params.classId || params.class_id;
    const sectionId = params.sectionId || params.section_id;
    const periodId = params.periodId || params.period_id;

    if (!classId || !isUuid(classId)) {
      return {
        classId: classId || "",
        sectionId: sectionId || "",
        date: params.date,
        isLocked: false,
        students: [],
      };
    }

    const queryParams: Record<string, string> = {
      date: params.date,
      classId,
    };
    if (sectionId) queryParams.sectionId = sectionId;
    if (periodId && isUuid(periodId)) queryParams.periodId = periodId;

    const res = await apiClient.get<unknown>("/attendance/register", {
      params: queryParams,
    });
    const raw = asRecord(unwrapData<unknown>(res));
    const classObj = asRecord(raw.class);
    const sectionObj = asRecord(raw.section);
    const periodObj = asRecord(raw.period);

    return {
      classId: String(classObj.id || raw.classId || classId || ""),
      className: typeof (classObj.name ?? raw.className) === "string"
        ? String(classObj.name ?? raw.className)
        : undefined,
      sectionId: String(sectionObj.id || raw.sectionId || sectionId || ""),
      sectionName: typeof (sectionObj.name ?? raw.sectionName) === "string"
        ? String(sectionObj.name ?? raw.sectionName)
        : undefined,
      date: String(raw.date || params.date),
      periodId: typeof (periodObj.id ?? raw.periodId ?? periodId) === "string"
        ? String(periodObj.id ?? raw.periodId ?? periodId)
        : undefined,
      periodName: typeof (periodObj.name ?? raw.periodName) === "string"
        ? String(periodObj.name ?? raw.periodName)
        : undefined,
      isLocked: Boolean(raw.isSubmitted ?? raw.isLocked ?? false),
      students: asArray(raw.students).map(mapRegisterStudent),
    };
  },

  submitAttendance: async (
    payload: Omit<SubmitAttendancePayload, "records"> & {
      classId?: string;
      sectionId?: string;
      periodId?: string | null;
      records: Array<{
        student_id?: string;
        studentId?: string;
        status: AttendanceStatus;
        remarks?: string;
        note?: string;
      }>;
    },
  ): Promise<{ message: string }> => {
    const classId = payload.classId || payload.class_id;
    const sectionId = payload.sectionId || payload.section_id;
    const periodId = payload.periodId || payload.period_id;

    const body = {
      date: payload.date,
      classId,
      ...(sectionId ? { sectionId } : {}),
      ...(periodId && isUuid(periodId) ? { periodId } : {}),
      records: (payload.records || []).map((r) => ({
        studentId: r.studentId || r.student_id || "",
        status: r.status,
        note: r.note || r.remarks || null,
      })),
    };

    const res = await apiClient.post<{ message: string }>("/attendance/submit", body);
    return unwrapData<{ message: string }>(res);
  },

  getSummary: async (params?: {
    student_id?: string;
    studentId?: string;
    date_range?: string;
    term_id?: string;
  }): Promise<AttendanceSummary> => {
    const studentId = params?.studentId || params?.student_id;
    const queryParams: Record<string, string> = {};
    if (studentId && isUuid(studentId)) {
      queryParams.studentId = studentId;
    }

    const res = await apiClient.get<unknown>("/attendance/summary", {
      params: queryParams,
    });
    const raw = asRecord(unwrapData<unknown>(res));

    return {
      studentId: typeof raw.studentId === "string" ? raw.studentId : undefined,
      studentName: typeof raw.studentName === "string" ? raw.studentName : undefined,
      className: typeof raw.className === "string" ? raw.className : undefined,
      sectionName: typeof raw.sectionName === "string" ? raw.sectionName : undefined,
      rollNumber: typeof raw.rollNumber === "string" ? raw.rollNumber : undefined,
      attendanceRate: Number(raw.attendanceRate ?? raw.overallRate ?? 0),
      totalDays: Number(raw.totalDays ?? 0),
      presentDays: Number(raw.presentDays ?? raw.daysPresent ?? 0),
      absentDays: Number(raw.absentDays ?? raw.daysAbsent ?? 0),
      lateDays: Number(raw.lateDays ?? raw.lateCount ?? 0),
      excusedDays: Number(raw.excusedDays ?? 0),
    };
  },

  getSubjectWise: async (params?: {
    student_id?: string;
    studentId?: string;
    term_id?: string;
  }): Promise<SubjectWiseAttendance[]> => {
    const studentId = params?.studentId || params?.student_id;
    const queryParams: Record<string, string> = {};
    if (studentId && isUuid(studentId)) {
      queryParams.studentId = studentId;
    }

    const res = await apiClient.get<unknown>("/attendance/subject-wise", {
      params: queryParams,
    });
    const raw = unwrapData<unknown>(res);
    return asArray(raw).map((item) => ({
      subjectId: String(item.subjectId || item.id || ""),
      subjectName: String(item.subjectName || item.name || "Subject"),
      classesHeld: Number(item.classesHeld ?? item.totalClasses ?? 0),
      classesAttended: Number(item.classesAttended ?? item.attendedClasses ?? 0),
      percentage: Number(item.percentage ?? item.rate ?? 0),
      status: (String(item.status || "Safe") as SubjectWiseAttendance["status"]),
    }));
  },

  getCalendar: async (params: {
    student_id?: string;
    studentId?: string;
    month: number;
    year: number;
  }): Promise<CalendarDayAttendance[]> => {
    const studentId = params.studentId || params.student_id;
    const queryParams: Record<string, string | number> = {
      month: params.month,
      year: params.year,
    };
    if (studentId && isUuid(studentId)) {
      queryParams.studentId = studentId;
    }

    const res = await apiClient.get<unknown>("/attendance/calendar", {
      params: queryParams,
    });
    const raw = unwrapData<unknown>(res);
    const events = Array.isArray(raw) ? asArray(raw) : asArray(asRecord(raw).events);

    return events.map((e) => ({
      date: String(e.date || ""),
      status: String(e.status || "PRESENT") as AttendanceStatus,
      note: typeof e.note === "string" ? e.note : undefined,
    }));
  },

  getLeaveRequests: async (params?: {
    student_id?: string;
    studentId?: string;
    status?: string;
    page?: number;
    limit?: number;
    search?: string;
  }): Promise<LeaveRequest[]> => {
    const studentId = params?.studentId || params?.student_id;
    const queryParams: Record<string, string | number> = {};
    if (studentId && isUuid(studentId)) queryParams.studentId = studentId;
    if (params?.status && params.status !== "ALL") queryParams.status = params.status;
    if (params?.page) queryParams.page = params.page;
    if (params?.limit) queryParams.limit = params.limit;
    if (params?.search) queryParams.search = params.search;

    try {
      const res = await apiClient.get<unknown>("/attendance/leave-requests", {
        params: queryParams,
      });
      const raw = unwrapData<unknown>(res);
      return extractLeaveList(raw).map(mapLeaveRequest);
    } catch (err) {
      console.error("Failed to fetch leave requests:", err);
      return [];
    }
  },

  reviewLeaveRequest: async (payload: ReviewLeaveRequestPayload): Promise<LeaveRequest> => {
    const { id, status, reviewNote } = payload;
    const body: { status: "APPROVED" | "REJECTED"; reviewNote?: string } = {
      status,
      ...(reviewNote !== undefined ? { reviewNote } : {}),
    };

    const res = await apiClient.post<unknown>(`/attendance/leave-requests/${id}/review`, body);
    const raw = asRecord(unwrapData<unknown>(res));
    const mapped = mapLeaveRequest(raw);
    return {
      ...mapped,
      id: mapped.id || id,
      status: mapped.status || status,
      reviewNote: mapped.reviewNote ?? reviewNote ?? null,
    };
  },

  createLeaveRequest: async (
    payload: CreateLeaveRequestPayload & {
      studentId?: string;
      startDate?: string;
      endDate?: string;
      type?: string;
    },
  ): Promise<LeaveRequest> => {
    const studentId = payload.studentId || payload.student_id;
    const body: Record<string, string> = {
      startDate: payload.startDate || payload.from_date || "",
      endDate: payload.endDate || payload.to_date || "",
      type: payload.type || payload.leave_type || "General",
      reason: payload.reason,
    };
    if (studentId && isUuid(studentId)) {
      body.studentId = studentId;
    }

    const res = await apiClient.post<unknown>("/attendance/leave-requests", body);
    const raw = asRecord(unwrapData<unknown>(res));
    return {
      id: String(raw.id || raw.leaveId || ""),
      studentId: String(raw.studentId || studentId || ""),
      fromDate: String(raw.startDate || body.startDate),
      toDate: String(raw.endDate || body.endDate),
      leaveType: String(raw.type || body.type),
      reason: String(raw.reason || body.reason),
      appliedOn: String(raw.appliedOn || new Date().toISOString()),
      status: String(raw.status || "PENDING") as LeaveRequest["status"],
    };
  },

  getOverviewStats: async (date?: string): Promise<AttendanceOverviewStats> => {
    const res = await apiClient.get<unknown>("/attendance/overview-stats", {
      params: date ? { date } : undefined,
    });
    const raw = asRecord(unwrapData<unknown>(res));

    return {
      submittedClassesCount: Number(raw.submittedClassesCount ?? raw.submittedCount ?? 0),
      totalClassesCount: Number(raw.totalClassesCount ?? raw.totalClasses ?? 0),
      pendingClassesCount: Number(raw.pendingClassesCount ?? raw.pendingCount ?? 0),
      totalStudentsEnrolled: Number(raw.totalStudentsEnrolled ?? raw.totalStudents ?? 0),
      totalStudentsPresentToday: Number(raw.totalStudentsPresentToday ?? raw.presentToday ?? 0),
      schoolAttendanceRate: Number(raw.schoolAttendanceRate ?? raw.overallAttendanceRate ?? 0),
    };
  },

  getDailyMatrix: async (date?: string): Promise<DailyMatrixRow[]> => {
    const res = await apiClient.get<unknown>("/attendance/daily-matrix", {
      params: date ? { date } : undefined,
    });
    const raw = unwrapData<unknown>(res);
    const list = Array.isArray(raw) ? asArray(raw) : asArray(asRecord(raw).data);

    return list.map((item) => {
      const teacherObj = asRecord(item.teacher);
      return {
        classId: String(item.classId || ""),
        className: String(item.className || "Class"),
        sectionId: String(item.sectionId || ""),
        sectionName: String(item.sectionName || item.section || "A"),
        teacherId: String(item.teacherId || teacherObj.id || ""),
        teacherName: String(item.teacherName || teacherObj.name || "Unassigned"),
        teacherAvatar: typeof (item.teacherAvatar ?? teacherObj.initials) === "string"
          ? String(item.teacherAvatar ?? teacherObj.initials)
          : undefined,
        totalStudents: Number(item.totalStudents ?? 0),
        presentStudents: item.presentStudents !== null && item.presentStudents !== undefined
          ? Number(item.presentStudents)
          : null,
        status: item.status === "SUBMITTED" || item.status === "Submitted" ? "Submitted" : "Pending",
        submittedAt: typeof item.submittedAt === "string" ? item.submittedAt : undefined,
      };
    });
  },

  remindTeacher: async (
    payload: RemindTeacherPayload & {
      teacher_id?: string;
      className?: string;
      sectionName?: string;
    },
  ): Promise<{ message: string }> => {
    const body = {
      teacherId: payload.teacherId || payload.teacher_id,
      class: payload.class || payload.className || "Grade 10",
      section: payload.section || payload.sectionName || "A",
      date: payload.date || new Date().toISOString().split("T")[0],
    };

    const res = await apiClient.post<{ message: string }>("/attendance/remind-teacher", body);
    return unwrapData<{ message: string }>(res);
  },

  getChronicAbsenteeism: async (params?: {
    threshold_percentage?: number;
    thresholdRate?: number;
    search?: string;
    page?: number;
    limit?: number;
  }): Promise<ChronicAbsenteeismStudent[]> => {
    const res = await apiClient.get<unknown>("/attendance/chronic-absenteeism", {
      params: {
        thresholdRate: params?.thresholdRate ?? params?.threshold_percentage ?? 75,
        search: params?.search,
      },
    });
    const raw = unwrapData<unknown>(res);
    const list = Array.isArray(raw) ? asArray(raw) : asArray(asRecord(raw).data);

    return list.map((item) => {
      const parentContactObj = asRecord(item.parentContact);
      const parentObj = asRecord(item.parent);
      const classStr = typeof item.class === "string" ? item.class : "";
      return {
        studentId: String(item.studentId || ""),
        rollNumber: String(item.rollNumber || item.rollNo || "01"),
        studentName: String(item.studentName || item.name || ""),
        className: String(item.className || (classStr ? classStr.split(" - ")[0] : "Grade 10")),
        sectionName: String(item.sectionName || (classStr ? classStr.split(" - ")[1] || "A" : "A")),
        absentDays: Number(item.absentDays ?? 0),
        attendancePercentage: Number(item.attendancePercentage ?? item.attendanceRate ?? 0),
        lastPresentDate: String(item.lastPresentDate || "N/A"),
        parentContact: {
          phone: String(parentContactObj.phone || parentObj.phone || "+1 (555) 000 0000"),
          email: typeof (parentContactObj.email ?? parentObj.email) === "string"
            ? String(parentContactObj.email ?? parentObj.email)
            : undefined,
        },
      };
    });
  },

  exportChronicAbsenteeismCsv: async (date?: string): Promise<void> => {
    const exportDate = date || new Date().toISOString().split("T")[0];
    const res = await apiClient.get("/attendance/chronic-absenteeism/export", {
      params: { date: exportDate },
      responseType: "blob",
    });

    const blob = new Blob([res.data], { type: "text/csv;charset=utf-8;" });
    const downloadUrl = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.setAttribute("download", `chronic_absenteeism_${exportDate}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(downloadUrl);
  },
};
