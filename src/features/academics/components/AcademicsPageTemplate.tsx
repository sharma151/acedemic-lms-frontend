"use client";
import { useState, useMemo } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AcademicYearsTab } from "./AcademicYearsTab";
import { ClassesTab } from "./ClassesTab";
import { SubjectsTab } from "./SubjectsTab";
import { useSearchParams } from "next/navigation";
import { useAppAbility } from "@/components/providers/AbilityProvider";

export const AcademicsPageTemplate = () => {
  const ability = useAppAbility();
  const canReadYears = ability.can("read", "AcademicYear");
  const canReadClasses = ability.can("read", "Class");
  const canReadSubjects = ability.can("read", "Subject");

  const availableTabs = useMemo(() => {
    const tabs: Array<{ value: string; label: string }> = [];
    if (canReadYears) tabs.push({ value: "years", label: "Academic Years" });
    if (canReadClasses) tabs.push({ value: "classes", label: "Classes & Sections" });
    if (canReadSubjects) tabs.push({ value: "subjects", label: "Subjects" });
    return tabs;
  }, [canReadYears, canReadClasses, canReadSubjects]);

  const defaultTab = availableTabs[0]?.value || "subjects";
  const searchParams = useSearchParams();
  const urlTab = searchParams.get("tab");
  const tabFromUrl =
    urlTab && availableTabs.some((t) => t.value === urlTab) ? urlTab : defaultTab;

  const [currentTab, setCurrentTab] = useState(tabFromUrl);
  const [prevTabFromUrl, setPrevTabFromUrl] = useState(tabFromUrl);

  if (tabFromUrl !== prevTabFromUrl) {
    setPrevTabFromUrl(tabFromUrl);
    setCurrentTab(tabFromUrl);
  }

  const handleTabChange = (val: string) => {
    setCurrentTab(val);
    const params = new URLSearchParams(searchParams.toString());
    params.set("tab", val);
    window.history.pushState(null, "", `?${params.toString()}`);
  };

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-slate-800">
          Academic Management
        </h2>
      </div>

      <Tabs
        value={currentTab}
        onValueChange={handleTabChange}
        className="space-y-4"
      >
        <TabsList className="bg-slate-100 border border-slate-200">
          {availableTabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value}>
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {canReadYears && (
          <TabsContent value="years" className="space-y-4">
            <AcademicYearsTab />
          </TabsContent>
        )}
        {canReadClasses && (
          <TabsContent value="classes" className="space-y-4">
            <ClassesTab />
          </TabsContent>
        )}
        {canReadSubjects && (
          <TabsContent value="subjects" className="space-y-4">
            <SubjectsTab />
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
};
