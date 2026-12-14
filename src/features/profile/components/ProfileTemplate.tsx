"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { useGetProfile } from "../api/get-profile";
import { useFormatDate } from "@/hooks/use-format-date";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Loader2,
  User,
  Mail,
  Calendar,
  Clock,
  ShieldCheck,
  School,
  GraduationCap,
  BookOpen,
  Hash,
  CheckCircle2,
  Link2,
} from "lucide-react";
import { ChangePasswordDialog } from "./ChangePasswordDialog";
import { Button } from "@/components/ui/button";
import { AssignedClassInfo } from "@/features/auth/api/auth";

export function ProfileTemplate() {
  const { data: profileResponse, isLoading, isError } = useGetProfile();
  const { formatDate } = useFormatDate();
  const [avatarError, setAvatarError] = useState(false);

  const profile = profileResponse?.data;

  const assignedClassList = useMemo<AssignedClassInfo[]>(() => {
    if (!profile) return [];
    const list: AssignedClassInfo[] = [];
    if (Array.isArray(profile.assignedClasses)) {
      list.push(...profile.assignedClasses);
    }
    if (profile.assignedClass) {
      const exists = list.some((c) => c.id === profile.assignedClass?.id);
      if (!exists) {
        list.push(profile.assignedClass);
      }
    }
    return list;
  }, [profile]);

  if (isLoading) {
    return (
      <div className="flex flex-1 items-center justify-center h-[50vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (isError || !profile) {
    return (
      <div className="flex flex-1 items-center justify-center h-[50vh] flex-col gap-4 text-center">
        <h3 className="text-xl font-bold text-destructive">
          Failed to load profile
        </h3>
        <p className="text-muted-foreground max-w-md">
          There was an error retrieving your profile information.
        </p>
      </div>
    );
  }

  const fullName =
    `${profile?.firstName || ""} ${profile?.lastName || ""}`.trim() ||
    profile?.email;

  const showAvatar = !!profile.avatarUrl && !avatarError;

  return (
    <div className="flex flex-col flex-1 space-y-6 max-w-5xl mx-auto w-full">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Personal Profile</h2>
        <p className="text-muted-foreground mt-1">
          Manage your personal information and account settings.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Profile Card */}
        <Card className="col-span-1 shadow-sm border-border h-fit">
          <CardContent className="p-6 flex flex-col items-center text-center">
            <div className="h-24 w-24 relative rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold overflow-hidden border-4 border-background shadow-sm mb-4">
              {showAvatar ? (
                <Image
                  src={profile.avatarUrl!}
                  alt={fullName || "Avatar"}
                  width={96}
                  height={96}
                  unoptimized
                  onError={() => setAvatarError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <User className="h-12 w-12" />
              )}
            </div>
            <h3 className="text-xl font-bold text-foreground">{fullName}</h3>
            <div className="flex items-center gap-1.5 mt-1 text-sm text-primary font-medium bg-primary/10 px-2.5 py-0.5 rounded-full">
              <ShieldCheck className="h-3.5 w-3.5" />
              {profile?.role}
            </div>

            <div className="w-full mt-6 space-y-3">
              <Button variant="outline" className="w-full">
                Edit Profile
              </Button>
              <ChangePasswordDialog />
            </div>
          </CardContent>
        </Card>

        {/* Details Card */}
        <Card className="col-span-1 md:col-span-2 shadow-sm border-border">
          <CardHeader>
            <CardTitle>Account Details</CardTitle>
            <CardDescription>
              Detailed information about your account.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <User className="h-4 w-4" />
                  First Name
                </div>
                <p className="font-semibold text-foreground">
                  {profile?.firstName || "N/A"}
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <User className="h-4 w-4" />
                  Last Name
                </div>
                <p className="font-semibold text-foreground">
                  {profile?.lastName || "N/A"}
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  Email Address
                </div>
                <p className="font-semibold text-foreground">
                  {profile?.email}
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <ShieldCheck className="h-4 w-4" />
                  Status
                </div>
                <div className="flex items-center">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${profile?.isActive ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400" : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"}`}
                  >
                    {profile?.isActive ? "Active" : "Inactive"}
                  </span>
                </div>
              </div>

              {profile.role !== "Super Admin" && (
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                    <School className="h-4 w-4" />
                    Tenant Name
                  </div>
                  <p className="font-semibold text-foreground">
                    {profile.tenant?.name || "N/A"}
                  </p>
                </div>
              )}

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <Link2 className="h-4 w-4" />
                  Google Account
                </div>
                {profile.googleId ? (
                  <div className="flex items-center gap-2">
                    <Badge
                      variant="outline"
                      className="border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/40 dark:bg-emerald-900/20 dark:text-emerald-300"
                    >
                      Linked
                    </Badge>
                    <span
                      className="text-xs font-mono text-muted-foreground truncate max-w-[160px]"
                      title={profile.googleId}
                    >
                      {profile.googleId}
                    </span>
                  </div>
                ) : (
                  <p className="text-sm font-medium text-muted-foreground">
                    Not linked
                  </p>
                )}
              </div>

              <div className="sm:col-span-2 flex flex-wrap items-center gap-10 text-sm">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    Member Since
                  </div>
                  <p className="text-sm font-medium text-foreground">
                    {formatDate(profile?.createdAt, "WITH_TIME")}
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    Last Login
                  </div>
                  <p className="text-sm font-medium text-foreground">
                    {formatDate(profile?.lastLoginAt, "WITH_TIME")}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Assigned Classes & Academic Session Section (Student / Teacher) */}
      {assignedClassList.length > 0 && (
        <Card className="shadow-sm border-border">
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-primary" />
                  {assignedClassList.length > 1
                    ? "Assigned Classes & Academic Sessions"
                    : "Assigned Class & Academic Session"}
                </CardTitle>
                <CardDescription>
                  {assignedClassList.length > 1
                    ? "Classes, sections, and active academic sessions assigned to your profile."
                    : "Your enrolled class, section, roll number, and active academic session."}
                </CardDescription>
              </div>
              <Badge variant="outline" className="font-mono text-xs">
                {assignedClassList.length}{" "}
                {assignedClassList.length === 1 ? "Class" : "Classes"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {assignedClassList.map((cls) => {
                const year = cls.academicYear;
                const isActiveSession =
                  year?.status?.toUpperCase() === "ACTIVE";

                return (
                  <div
                    key={cls.id}
                    className="rounded-lg border border-border/80 bg-muted/20 p-4 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <BookOpen className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="font-semibold text-base text-foreground">
                              Class {cls.name}
                            </h4>
                            {cls.section && (
                              <Badge variant="secondary" className="text-xs">
                                Section {cls.section}
                              </Badge>
                            )}
                          </div>
                          {cls.rollNumber !== undefined &&
                            cls.rollNumber !== null && (
                              <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                                <Hash className="h-3 w-3" />
                                Roll Number:{" "}
                                <span className="font-semibold text-foreground">
                                  {cls.rollNumber}
                                </span>
                              </div>
                            )}
                        </div>
                      </div>

                      {year && (
                        <div className="flex items-center gap-1.5 shrink-0">
                          <Badge
                            variant="outline"
                            className={
                              isActiveSession
                                ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/40 dark:bg-emerald-900/20 dark:text-emerald-300"
                                : "border-slate-200 bg-slate-50 text-slate-700"
                            }
                          >
                            {isActiveSession && (
                              <CheckCircle2 className="h-3 w-3 mr-1" />
                            )}
                            {year.status}
                          </Badge>
                        </div>
                      )}
                    </div>

                    {year && (
                      <div className="pt-2 border-t border-border/60 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" />
                          <span>
                            Academic Year:{" "}
                            <span className="font-semibold text-foreground">
                              {year.name}
                            </span>
                          </span>
                          {year.isCurrent && (
                            <Badge
                              variant="outline"
                              className="text-[10px] h-4 px-1.5 border-primary/30 text-primary bg-primary/5"
                            >
                              Current Session
                            </Badge>
                          )}
                        </div>
                        <span>
                          {formatDate(year.startDate)} –{" "}
                          {formatDate(year.endDate)}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
