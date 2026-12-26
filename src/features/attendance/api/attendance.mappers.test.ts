import { describe, expect, it } from "vitest";
import {
  asArray,
  asRecord,
  extractLeaveList,
  mapLeaveRequest,
  mapRegisterStudent,
} from "./attendance.mappers";

describe("attendance.mappers", () => {
  it("safely coerces unknown values to records and arrays", () => {
    expect(asRecord(null)).toEqual({});
    expect(asRecord({ id: "1" })).toEqual({ id: "1" });
    expect(asArray("not-array")).toEqual([]);
    expect(asArray([{ id: "1" }, null])).toEqual([{ id: "1" }, {}]);
  });

  it("maps register student with approvedLeave or leaveNotice", () => {
    const withApproved = mapRegisterStudent({
      studentId: "s1",
      rollNo: "05",
      name: "Alex Turner",
      status: { status: "EXCUSED" },
      approvedLeave: { id: "l1", type: { name: "Sick" }, status: "APPROVED" },
    });
    expect(withApproved.firstName).toBe("Alex");
    expect(withApproved.lastName).toBe("Turner");
    expect(withApproved.status).toBe("EXCUSED");
    expect(withApproved.approvedLeave).toEqual({
      leaveId: "l1",
      type: "Sick",
      status: "APPROVED",
    });

    const withNotice = mapRegisterStudent({
      studentId: "s2",
      firstName: "Maya",
      lastName: "Lin",
      status: "PRESENT",
      leaveNotice: "Family Event",
    });
    expect(withNotice.approvedLeave).toEqual({
      leaveId: "leave",
      type: "Family Event",
      status: "APPROVED",
    });
  });

  it("extracts leave lists from multiple envelope shapes and maps fields", () => {
    expect(extractLeaveList([{ id: "1" }])).toHaveLength(1);
    expect(extractLeaveList({ items: [{ id: "2" }] })).toHaveLength(1);
    expect(extractLeaveList({ leaveRequests: [{ id: "3" }] })).toHaveLength(1);

    const mapped = mapLeaveRequest({
      id: "lr-1",
      student: { firstName: "Alex", lastName: "Turner", rollNumber: 1, class: { name: "10" }, section: { name: "A" } },
      reviewer: { firstName: "Sarah", lastName: "Jenkins" },
      startDate: "2026-12-22",
      endDate: "2026-12-23",
      type: "Sick",
      reason: "Fever",
      status: "approved",
      note: "Take rest",
    });

    expect(mapped.studentName).toBe("Alex Turner");
    expect(mapped.reviewedBy).toBe("Sarah Jenkins");
    expect(mapped.status).toBe("APPROVED");
    expect(mapped.reviewNote).toBe("Take rest");
    expect(mapped.className).toBe("10");
    expect(mapped.sectionName).toBe("A");
  });
});
