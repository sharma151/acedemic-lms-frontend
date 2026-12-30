export function formatLeaveTypeLabel(
  value: unknown,
  fallback = "Leave",
): string {
  if (typeof value === "string" && value.trim()) {
    return value;
  }
  if (value && typeof value === "object") {
    const obj = value as { type?: unknown; name?: unknown; title?: unknown };
    if (typeof obj.type === "string" && obj.type.trim()) return obj.type;
    if (typeof obj.name === "string" && obj.name.trim()) return obj.name;
    if (typeof obj.title === "string" && obj.title.trim()) return obj.title;
  }
  return fallback;
}
