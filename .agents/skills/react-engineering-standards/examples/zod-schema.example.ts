import { z } from "zod";

export const RoleSchema = z.object({
  name: z
    .string()
    .min(2, "Role name must be at least 2 characters")
    .max(50, "Role name must not exceed 50 characters"),
  description: z
    .string()
    .max(250, "Description must not exceed 250 characters")
    .optional()
    .or(z.literal("")),
});

export type RoleFormData = z.infer<typeof RoleSchema>;
