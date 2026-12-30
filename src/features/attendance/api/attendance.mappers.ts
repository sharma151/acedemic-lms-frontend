import {
  AttendanceStudentRow,
  ApprovedLeaveBadge,
  AttendanceStatus,
  LeaveRequest,
  LeaveStatus,
} from "../types";

export type UnknownRecord = Record<string, unknown>;

export function asRecord(value: unknown): UnknownRecord {
  return value && typeof value === "object" ? (value as UnknownRecord) : {};
}

export function asArray(value: unknown): UnknownRecord[] {
  return Array.isArray(value) ? value.map(asRecord) : [];
}

function extractLeaveType(rawType: unknown): string {
  if (typeof rawType === "string" && rawType) return rawType;
  if (rawType && typeof rawType === "object") {
    const obj = asRecord(rawType);
    return String(obj.type || obj.name || obj.title || "Leave");
  }
  return "Leave";
}

function extractLeaveStatus(rawStatus: unknown): "APPROVED" {
  void rawStatus;
  return "APPROVED";
}

function mapApprovedLeave(s: UnknownRecord): ApprovedLeaveBadge | null {
  if (s.approvedLeave && typeof s.approvedLeave === "object") {
    const leave = asRecord(s.approvedLeave);
    return {
      leaveId: String(leave.id || leave.leaveId || "leave"),
      type: extractLeaveType(leave.type),
      status: extractLeaveStatus(leave.status),
    };
  }
  if (s.leaveNotice) {
    const notice =
      typeof s.leaveNotice === "object" ? asRecord(s.leaveNotice) : null;
    return {
      leaveId: "leave",
      type: notice
        ? extractLeaveType(notice.type || notice.name || notice.title)
        : String(s.leaveNotice),
      status: notice ? extractLeaveStatus(notice.status) : "APPROVED",
    };
  }
  return null;
}

export function mapRegisterStudent(raw: UnknownRecord): AttendanceStudentRow {
  const name = typeof raw.name === "string" ? raw.name : "";
  const parts = name.split(" ");
  const rawStatus = raw.status;
  const statusStr =
    typeof rawStatus === "string"
      ? rawStatus
      : rawStatus && typeof rawStatus === "object"
        ? String(asRecord(rawStatus).status || asRecord(rawStatus).type || "PRESENT")
        : "PRESENT";

  return {
    studentId: String(raw.studentId || ""),
    rollNumber: String(raw.rollNumber || raw.rollNo || "01"),
    firstName: String(raw.firstName || parts[0] || ""),
    lastName: String(raw.lastName || parts.slice(1).join(" ") || ""),
    avatarUrl: typeof raw.avatarUrl === "string" ? raw.avatarUrl : undefined,
    status: statusStr as AttendanceStatus,
    remarks: String(raw.remarks || raw.note || ""),
    approvedLeave: mapApprovedLeave(raw),
  };
}

export function extractLeaveList(raw: unknown): UnknownRecord[] {
  if (Array.isArray(raw)) return asArray(raw);
  const obj = asRecord(raw);
  const candidate =
    obj.data ?? obj.leaveRequests ?? obj.items ?? obj.records ?? obj.requests;
  return asArray(candidate);
}

export function mapLeaveRequest(l: UnknownRecord): LeaveRequest {
  const studentObj = asRecord(l.student);
  const reviewerObj = asRecord(l.reviewer ?? l.reviewedByUser);

  const studentName =
    l.studentName ||
    (studentObj.firstName
      ? `${studentObj.firstName} ${studentObj.lastName || ""}`.trim()
      : studentObj.name) ||
    l.name ||
    "Student";

  const reviewerName =
    l.reviewedBy ||
    (reviewerObj.firstName
      ? `${reviewerObj.firstName} ${reviewerObj.lastName || ""}`.trim()
      : reviewerObj.name);

  const classObj = asRecord(l.class);
  const sectionObj = asRecord(l.section);
  const studentClassObj = asRecord(studentObj.class);
  const studentSectionObj = asRecord(studentObj.section);

  const rawStatus = String(l.status || "PENDING").toUpperCase();
  const status = (
    ["PENDING", "APPROVED", "REJECTED"].includes(rawStatus)
      ? rawStatus
      : "PENDING"
  ) as LeaveStatus;

  return {
    id: String(l.id || l.leaveId || ""),
    studentId: String(l.studentId || studentObj.id || ""),
    studentName: String(studentName),
    studentAvatar:
      typeof (l.studentAvatar ?? studentObj.avatarUrl) === "string"
        ? String(l.studentAvatar ?? studentObj.avatarUrl)
        : undefined,
    rollNumber:
      l.rollNumber !== undefined
        ? String(l.rollNumber)
        : studentObj.rollNumber !== undefined
          ? String(studentObj.rollNumber)
          : undefined,
    className: String(
      l.className ||
        studentObj.className ||
        studentClassObj.name ||
        (typeof l.class === "string" ? l.class : classObj.name) ||
        "",
    ) || undefined,
    sectionName: String(
      l.sectionName ||
        studentObj.sectionName ||
        studentSectionObj.name ||
        (typeof l.section === "string" ? l.section : sectionObj.name) ||
        "",
    ) || undefined,
    fromDate: String(l.fromDate || l.startDate || ""),
    toDate: String(l.toDate || l.endDate || ""),
    leaveType: extractLeaveType(l.leaveType ?? l.type ?? "General"),
    reason: String(l.reason || ""),
    appliedOn: String(l.appliedOn || l.createdAt || ""),
    status,
    reviewNote: l.reviewNote
      ? String(l.reviewNote)
      : l.note
        ? String(l.note)
        : l.remarks
          ? String(l.remarks)
          : null,
    reviewedBy: reviewerName ? String(reviewerName) : null,
    reviewedAt: l.reviewedAt
      ? String(l.reviewedAt)
      : l.updatedAt
        ? String(l.updatedAt)
        : null,
    documentUrl: l.documentUrl ? String(l.documentUrl) : null,
  };
}
