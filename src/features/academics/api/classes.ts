import { useQuery } from "@tanstack/react-query";
import { apiClient, unwrapApiResponse } from "@/lib/api-client";
import { ClassSection, PaginationMetadata, TeacherListItem } from "../types";
import { ClassSectionFormData } from "../schemas/academics";
import { QUERY_KEYS } from "@/configs/querykey";
import { useCustomMutation } from "@/hooks/use-custom-mutation";

export interface GetClassSectionsResponse {
  statusCode: number;
  success: boolean;
  message: string;
  timestamp: string;
  path: string;
  data: ClassSection[];
  metadata?: PaginationMetadata;
}

export interface GetClassSectionResponse {
  statusCode: number;
  success: boolean;
  message: string;
  timestamp: string;
  path: string;
  data: ClassSection;
}

export interface GetClassSectionsParams {
  page?: number;
  limit?: number;
  name?: string;
  academicYearName?: string;
}
//get class sections
export const getClassSections = async (
  params?: GetClassSectionsParams,
): Promise<{ data: ClassSection[]; metadata?: PaginationMetadata }> => {
  const response = await apiClient.get<GetClassSectionsResponse>(
    "/academics/classes",
    { params },
  );
  
  let classes: ClassSection[] = [];
  const resData = response.data.data;
  
  if (Array.isArray(resData)) {
    classes = resData;
  } else if (resData && typeof resData === "object") {
    classes = Object.values(resData).flat() as ClassSection[];
  }

  return { data: classes, metadata: response.data.metadata };
};
//get class section details
export const getClassSectionDetails = async (
  id: string,
): Promise<ClassSection> => {
  const response = await apiClient.get<GetClassSectionResponse>(
    `/academics/classes/${id}`,
  );
  return response.data.data;
};
//create class section
export const createClassSection = async (data: ClassSectionFormData) => {
  const response = await apiClient.post(`/academics/classes`, data);
  return response.data;
};
//update class section
export const updateClassSection = async ({
  id,
  data,
}: {
  id: string;
  data: Partial<ClassSectionFormData>;
}) => {
  const { academicYearId: _academicYearId, ...updateData } = data;
  void _academicYearId;
  const response = await apiClient.patch(`/academics/classes/${id}`, updateData);
  return response.data;
};

//delete class section
export const deleteClassSection = async (id: string) => {
  const response = await apiClient.delete(`/academics/classes/${id}`);
  return response.data;
};


//hooks

export const useGetClassSections = (
  params?: GetClassSectionsParams,
  options?: { enabled?: boolean },
) => {
  return useQuery({
    queryKey: [QUERY_KEYS.ACADEMIC_CLASSES, params],
    queryFn: () => getClassSections(params),
    enabled: options?.enabled,
  });
};

export const useGetClassSection = (id?: string) => {
  return useQuery({
    queryKey: [QUERY_KEYS.ACADEMIC_CLASSES, id],
    queryFn: () => getClassSectionDetails(id as string),
    enabled: !!id,
  });
};

export const useCreateClassSection = () => {
  return useCustomMutation<ClassSectionFormData, Error>({
    queryKey: [[QUERY_KEYS.ACADEMIC_CLASSES]],
    service: createClassSection,
    successMessage: "Class created successfully",
  });
};

export const useUpdateClassSection = () => {
  return useCustomMutation<
    { id: string; data: Partial<ClassSectionFormData> },
    Error
  >({
    queryKey: [[QUERY_KEYS.ACADEMIC_CLASSES]],
    service: updateClassSection,
    successMessage: "Class updated successfully",
  });
};

export const useDeleteClassSection = () => {
  return useCustomMutation<string, Error>({
    queryKey: [[QUERY_KEYS.ACADEMIC_CLASSES]],
    service: deleteClassSection,
    successMessage: "Class deleted successfully",
  });
};

// Assign or unassign designated Class Teacher
// PATCH /api/v1/academics/classes/{id}/class-teacher
export const assignClassTeacher = async ({
  id,
  classTeacherId,
}: {
  id: string;
  classTeacherId: string | null;
}): Promise<ClassSection> => {
  const response = await apiClient.patch<unknown>(
    `/academics/classes/${id}/class-teacher`,
    { classTeacherId },
  );
  return unwrapApiResponse<ClassSection>(response);
};

export const useAssignClassTeacher = () => {
  return useCustomMutation<
    { id: string; classTeacherId: string | null },
    ClassSection
  >({
    queryKey: [[QUERY_KEYS.ACADEMIC_CLASSES]],
    service: assignClassTeacher,
    successTitle: "Class Teacher Updated",
    successMessage: "Class teacher assignment updated successfully",
  });
};

// List teachers for tenant
// GET /api/v1/teachers
export const getTeachers = async (params?: {
  search?: string;
  limit?: number;
}): Promise<TeacherListItem[]> => {
  const response = await apiClient.get<unknown>("/teachers", { params });
  const data = unwrapApiResponse<TeacherListItem[]>(response);
  return Array.isArray(data) ? data : [];
};

export const useGetTeachers = (
  params?: { search?: string; limit?: number },
  options?: { enabled?: boolean },
) => {
  return useQuery({
    queryKey: [QUERY_KEYS.TEACHERS, params],
    queryFn: () => getTeachers(params),
    enabled: options?.enabled,
    staleTime: 5 * 60 * 1000,
  });
};
