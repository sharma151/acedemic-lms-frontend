"use client";

import React, { useRef } from "react";
import { useForm, UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  FormProvider,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { KeyRound, Loader2, Eye, EyeOff } from "lucide-react";
import { changePassword } from "@/features/auth/api/auth";
import { useCustomMutation } from "@/hooks/use-custom-mutation";
import {
  changePasswordSchema,
  ChangePasswordFormData,
} from "@/features/auth/schemas/authSchemas";
import { AxiosError } from "axios";

const PASSWORD_FIELDS: Array<{
  name: keyof ChangePasswordFormData;
  label: string;
  placeholder: string;
}> = [
  {
    name: "currentPassword",
    label: "Current Password",
    placeholder: "Enter current password",
  },
  {
    name: "newPassword",
    label: "New Password",
    placeholder: "Enter new password",
  },
  {
    name: "confirmPassword",
    label: "Confirm New Password",
    placeholder: "Re-enter new password",
  },
];

export function ChangePasswordDialog() {
  const [open, setOpen] = React.useState(false);
  const [visibility, setVisibility] = React.useState<
    Record<keyof ChangePasswordFormData, boolean>
  >({
    currentPassword: false,
    newPassword: false,
    confirmPassword: false,
  });

  const form = useForm<ChangePasswordFormData>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const formRef = useRef<UseFormReturn<ChangePasswordFormData>>(null);
  // Synchronize ref for custom mutation error handling
  React.useImperativeHandle(formRef, () => form, [form]);

  const { mutate: doChangePassword, isPending } = useCustomMutation({
    service: changePassword,
    form: formRef as unknown as React.RefObject<UseFormReturn | null>,
    successMessage: "Password changed successfully",
    onSuccess: () => {
      setOpen(false);
      form.reset();
    },
    onError: (err: AxiosError) => {
      const errorMsg =
        (err.response?.data as { message?: string })?.message ||
        "Failed to change password. Please try again.";
      form.setError("root", { type: "server", message: errorMsg });
    },
  });

  const onSubmit = (data: ChangePasswordFormData) => {
    // API only expects currentPassword and newPassword
    doChangePassword({
      currentPassword: data.currentPassword,
      newPassword: data.newPassword,
    });
  };

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (!isOpen) {
      form.reset();
      setVisibility({
        currentPassword: false,
        newPassword: false,
        confirmPassword: false,
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="outline" className="w-full gap-2">
          <KeyRound className="h-4 w-4" />
          Change Password
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-106.25">
        <DialogHeader>
          <DialogTitle>Change Password</DialogTitle>
          <DialogDescription>
            Update your account password below. Make sure it&apos;s at least 8
            characters.
          </DialogDescription>
        </DialogHeader>

        <FormProvider {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-4 pt-4"
          >
            {form.formState.errors.root && (
              <div className="p-3 text-sm text-red-500 bg-red-50 dark:bg-red-900/10 rounded-md border border-red-200 dark:border-red-800">
                {form.formState.errors.root.message}
              </div>
            )}

            {PASSWORD_FIELDS.map((cfg) => {
              const isVisible = visibility[cfg.name];
              return (
                <FormField
                  key={cfg.name}
                  control={form.control}
                  name={cfg.name}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{cfg.label}</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            type={isVisible ? "text" : "password"}
                            placeholder={cfg.placeholder}
                            className="pr-10"
                            {...field}
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            aria-label={isVisible ? `Hide ${cfg.label}` : `Show ${cfg.label}`}
                            className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                            onClick={() =>
                              setVisibility((prev) => ({
                                ...prev,
                                [cfg.name]: !prev[cfg.name],
                              }))
                            }
                          >
                            {isVisible ? (
                              <EyeOff className="h-4 w-4 text-muted-foreground" />
                            ) : (
                              <Eye className="h-4 w-4 text-muted-foreground" />
                            )}
                          </Button>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              );
            })}

            <div className="flex justify-end pt-4 gap-2 border-t mt-6">
              <Button
                type="button"
                variant="ghost"
                onClick={() => handleOpenChange(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isPending}>
                {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Password
              </Button>
            </div>
          </form>
        </FormProvider>
      </DialogContent>
    </Dialog>
  );
}
