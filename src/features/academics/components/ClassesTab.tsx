"use client";
import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Plus, Pencil, MoreHorizontal, Trash, UserCog } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DataTable, ColumnDef } from "@/components/ui/data-table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useQueryParam } from "@/hooks/use-query-params";
import { useGetClassSections, useDeleteClassSection, useGetTeachers } from "../api/classes";
import { useGetAcademicYears } from "../api/years";
import { ClassSection } from "../types";
import { ClassDialog } from "./ClassDialog";
import { AssignClassTeacherDialog } from "./AssignClassTeacherDialog";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import useFilterSearch from "@/hooks/use-filter-search";
import { Can, useAppAbility } from "@/components/providers/AbilityProvider";

export const ClassesTab = () => {
  const ability = useAppAbility();
  const canManageClasses = ability.can("update", "Class") || ability.can("delete", "Class");
  const canReadTeachers = ability.can("read", "Teacher");
  const {
    value: academicYearName,
    setValue: setAcademicYearName,
    remove: removeAcademicYearName,
  } = useQueryParam("academicYearName");

  const selectedYearName = academicYearName || "all";

  const searchParams = useSearchParams();
  const { setQueryParams } = useQueryParam("");

  const currentPage = Number(searchParams.get("page")) || 1;
  const pageSize = Number(searchParams.get("limit")) || 10;

  const { data: classResponse, isLoading: isLoadingClasses } =
    useGetClassSections({
      academicYearName:
        academicYearName && academicYearName !== "all"
          ? academicYearName
          : undefined,
      page: currentPage,
      limit: pageSize,
    });

  const classes = useMemo<ClassSection[]>(
    () => classResponse?.data || [],
    [classResponse],
  );
  const metadata = classResponse?.metadata;

  const { data: yearsResponse, isLoading: isLoadingYears } =
    useGetAcademicYears();
  const years = useMemo(
    () => yearsResponse?.data || [],
    [yearsResponse],
  );

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingClass, setEditingClass] = useState<ClassSection | null>(null);
  const [assigningTeacherClass, setAssigningTeacherClass] =
    useState<ClassSection | null>(null);
  const [deletingClass, setDeletingClass] = useState<ClassSection | null>(null);

  const { data: teachers = [], isLoading: isLoadingTeachers } = useGetTeachers(
    { limit: 100 },
    { enabled: canReadTeachers },
  );

  const teacherMap = useMemo(() => {
    return teachers.reduce<Record<string, string>>((acc, t) => {
      acc[t.id] = `${t.firstName} ${t.lastName}`.trim();
      return acc;
    }, {});
  }, [teachers]);

  const deleteMutation = useDeleteClassSection();

  // Filters
  const { renderSearch, debouncedSearch: searchQuery } = useFilterSearch({
    id: "search-classes",
    placeholder: "Search classes...",
    initialValue: searchParams.get("search") || "",
    onSearchChange: (next) => {
      setQueryParams({ search: next || null, page: "1" });
    },
  });

  const handleEdit = (classSection: ClassSection) => {
    setEditingClass(classSection);
    setIsDialogOpen(true);
  };

  const handleAdd = () => {
    setEditingClass(null);
    setIsDialogOpen(true);
  };

  // Build a lookup map for faster academic year name resolution
  const yearMap = useMemo(() => {
    return years.reduce(
      (acc, year) => {
        acc[year.id] = year.name;
        return acc;
      },
      {} as Record<string, string>,
    );
  }, [years]);

  // Filter classes based on search query (API handles academic year filtering now)
  const filteredClasses = useMemo(() => {
    return classes.filter((cls: ClassSection) => {
      const matchesSearch =
        cls.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (cls.section &&
          cls.section.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesSearch;
    });
  }, [classes, searchQuery]);

  const columns: ColumnDef<ClassSection>[] = [
    {
      header: "S.N.",
      className: "w-16 font-medium text-slate-500",
      cell: (_, index) => (currentPage - 1) * pageSize + index + 1,
    },
    {
      header: "Class Name",
      accessorKey: "name",
      className: "font-medium",
    },
    {
      header: "Section",
      cell: (cls) =>
        cls.section || <span className="text-muted-foreground">—</span>,
    },
    {
      header: "Academic Year",
      cell: (cls) =>
        yearMap[cls.academicYearId] || (
          <span className="text-muted-foreground">Unknown</span>
        ),
    },
    {
      header: "Class Teacher",
      cell: (cls) => {
        const name = cls.classTeacher
          ? `${cls.classTeacher.firstName} ${cls.classTeacher.lastName}`.trim()
          : cls.classTeacherId
          ? teacherMap[cls.classTeacherId]
          : null;
        return name ? (
          <span className="font-medium text-foreground">{name}</span>
        ) : (
          <span className="text-muted-foreground text-sm italic">
            Not assigned
          </span>
        );
      },
    },
    ...(canManageClasses
      ? [
          {
            header: "Actions",
            cell: (cls: ClassSection) => (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="h-8 w-8 p-0">
                    <MoreHorizontal className="h-4 w-4 rotate-90" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <Can I="update" a="Class">
                    <DropdownMenuItem onClick={() => handleEdit(cls)}>
                      <Pencil className="mr-2 h-4 w-4" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => setAssigningTeacherClass(cls)}
                    >
                      <UserCog className="mr-2 h-4 w-4" />
                      Assign Class Teacher
                    </DropdownMenuItem>
                  </Can>
                  <Can I="delete" a="Class">
                    <DropdownMenuItem
                      onClick={() => setDeletingClass(cls)}
                      className="text-destructive focus:text-destructive"
                    >
                      <Trash className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </Can>
                </DropdownMenuContent>
              </DropdownMenu>
            ),
          },
        ]
      : []),
  ];

  const isLoading = isLoadingClasses || isLoadingYears;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-800">
            Classes & Sections
          </h3>
          <p className="text-sm text-slate-500">
            Manage the classes and their respective sections for the academic
            years.
          </p>
        </div>
        <Can I="create" a="Class">
          <Button onClick={handleAdd}>
            <Plus className="mr-2 h-4 w-4" />
            Add Class
          </Button>
        </Can>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-slate-50 p-3 rounded-lg border border-slate-100">
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <Select
            value={selectedYearName}
            onValueChange={(val) => {
              if (val === "all") {
                removeAcademicYearName();
              } else {
                setAcademicYearName(val);
              }
            }}
          >
            <SelectTrigger className="w-full sm:w-62.5 bg-white">
              <SelectValue placeholder="Filter by Academic Year" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Academic Years</SelectItem>
              {years.map((year) => (
                <SelectItem key={year.id} value={year.name}>
                  {year.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="w-full sm:w-62.5">{renderSearch()}</div>
        </div>
      </div>

      <DataTable
        data={filteredClasses}
        columns={columns}
        isLoading={isLoading}
        emptyMessage="No classes found."
        showPagination={true}
        currentPage={metadata?.currentPage || currentPage}
        totalPages={metadata?.totalPage || 1}
        totalItems={metadata?.totalData || filteredClasses.length}
        pageSize={metadata?.perPage || pageSize}
        onPageChange={(page) => setQueryParams({ page: page.toString() })}
        onPageSizeChange={(size) =>
          setQueryParams({ limit: size.toString(), page: "1" })
        }
      />

      <ClassDialog
        open={isDialogOpen}
        onOpenChange={(open) => {
          setIsDialogOpen(open);
          if (!open) setTimeout(() => setEditingClass(null), 300);
        }}
        classSection={editingClass}
      />

      <AssignClassTeacherDialog
        open={!!assigningTeacherClass}
        onOpenChange={(open) => {
          if (!open) setTimeout(() => setAssigningTeacherClass(null), 300);
        }}
        classSection={assigningTeacherClass}
        teachers={teachers}
        isLoadingTeachers={isLoadingTeachers}
      />

      <ConfirmDialog
        isOpen={!!deletingClass}
        onClose={() => setDeletingClass(null)}
        onConfirm={() => {
          if (deletingClass) {
            deleteMutation.mutate(deletingClass.id, {
              onSuccess: () => setDeletingClass(null),
              onError: () => setDeletingClass(null), // toast handled in mutation hook
            });
          }
        }}
        title="Delete Class"
        description={`Are you sure you want to delete the class "${deletingClass?.name}"? This action cannot be undone.`}
        confirmText="Delete"
        variant="destructive"
        isLoading={deleteMutation.isPending}
      />
    </div>
  );
};
