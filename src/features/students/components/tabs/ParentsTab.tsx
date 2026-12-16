"use client";

import React from "react";
import { Phone, UserRound, CheckCircle2, AlertCircle } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LinkedParent } from "../../types";

interface ParentsTabProps {
  studentId: string;
  parents: LinkedParent[];
}

export const ParentsTab = ({ parents }: ParentsTabProps) => {
  return (
    <div className="space-y-6">
      <div className="bg-slate-50 p-4 border border-slate-100 rounded-lg">
        <h3 className="font-semibold text-slate-800">
          Linked Parents/Guardians
        </h3>
        <p className="text-sm text-slate-500">
          Family members associated with this student.
        </p>
      </div>

      {parents.length === 0 ? (
        <div className="text-center py-12 bg-white border border-dashed border-slate-300 rounded-lg">
          <UserRound className="h-12 w-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-lg font-medium text-slate-900">
            No parents linked
          </h3>
          <p className="text-slate-500 mt-1 max-w-sm mx-auto text-sm">
            This student currently has no parents or guardians linked to their
            account.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {parents.map((lp) => (
            <Card key={lp.id}>
              <CardHeader className="pb-3 space-y-0">
                <CardTitle className="text-lg flex items-center">
                  {lp.parent?.firstName} {lp.parent?.lastName}
                </CardTitle>
                <CardDescription className="flex items-center mt-1">
                  <Badge variant="secondary" className="mr-2">
                    {lp.relationship}
                  </Badge>
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 pt-0 text-sm">
                <div className="flex items-center text-slate-600">
                  <Phone className="h-4 w-4 mr-2 shrink-0" />
                  {lp.parent?.email}
                </div>

                <div className="flex flex-col gap-2 pt-2 border-t">
                  {lp.isEmergencyContact && (
                    <div className="flex items-center text-amber-600">
                      <AlertCircle className="h-4 w-4 mr-2" />
                      Emergency Contact
                    </div>
                  )}
                  {lp.canPickup && (
                    <div className="flex items-center text-emerald-600">
                      <CheckCircle2 className="h-4 w-4 mr-2" />
                      Authorized for Pickup
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
