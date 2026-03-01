"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState } from "react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, XCircle } from "lucide-react";
import { TwoFactorSetupDialog } from "./TwoFactorSetupDialog";
import { TwoFactorDisableDialog } from "./TwoFactorDisableDialog";

const passwordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string().min(8, "Password must be at least 8 characters"),
}).refine((data) => data.newPassword === data.confirmPassword, {
  path: ["confirmPassword"],
  message: "Passwords do not match",
});

export function SecurityTab() {
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [isTwoFactorEnabled, setIsTwoFactorEnabled] = useState(false); // Mock state
  const [isSetupOpen, setIsSetupOpen] = useState(false);
  const [isDisableOpen, setIsDisableOpen] = useState(false);

  const form = useForm<z.infer<typeof passwordSchema>>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  function onSubmit(values: z.infer<typeof passwordSchema>) {
    console.log(values);
    // TODO: Implement password change logic
  }

  return (
    <div className="space-y-6">
      <Card className="pt-6">
        <CardHeader>
          <CardTitle>Password</CardTitle>
          <CardDescription>Update your password to keep your account secure.</CardDescription>
        </CardHeader>
        <CardContent>
          {!isChangingPassword ? (
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium leading-none">Password</p>
                <p className="text-sm text-muted-foreground">****************</p>
              </div>
              <Button onClick={() => setIsChangingPassword(true)} variant="outline">Change Password</Button>
            </div>
          ) : (
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="currentPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Current Password</FormLabel>
                      <FormControl>
                        <Input type="password" placeholder="********" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="newPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>New Password</FormLabel>
                      <FormControl>
                        <Input type="password" placeholder="********" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Confirm Password</FormLabel>
                      <FormControl>
                        <Input type="password" placeholder="********" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="ghost" onClick={() => setIsChangingPassword(false)}>Cancel</Button>
                  <Button type="submit">Update Password</Button>
                </div>
              </form>
            </Form>
          )}
        </CardContent>
      </Card>

      <Card className="pt-6">
        <CardHeader>
          <CardTitle>Multi-Factor Authentication</CardTitle>
          <CardDescription>Add an extra layer of security to your account.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
             <div className="space-y-1">
                <div className="flex items-center gap-2">
                     <p className="text-sm font-medium leading-none">Two-Factor Authentication</p>
                     {isTwoFactorEnabled ? (
                         <span className="flex items-center text-xs font-normal text-green-600 bg-green-100 px-2 py-0.5 rounded-full">
                            <CheckCircle2 className="w-3 h-3 mr-1" /> Enabled
                         </span>
                     ) : (
                        <span className="flex items-center text-xs font-normal text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                            Disabled
                        </span>
                     )}
                </div>
                <p className="text-sm text-muted-foreground">
                  Protect your account with an authenticator app.
                </p>
            </div>
            
            {isTwoFactorEnabled ? (
                <Button 
                    variant="destructive" 
                    size="sm"
                    onClick={() => setIsDisableOpen(true)}
                >
                    Disable 2FA
                </Button>
            ) : (
                <Button 
                    variant="default" 
                    size="sm"
                    onClick={() => setIsSetupOpen(true)}
                >
                    Enable 2FA
                </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <TwoFactorSetupDialog 
        open={isSetupOpen} 
        onOpenChange={setIsSetupOpen} 
        onSuccess={() => setIsTwoFactorEnabled(true)} 
      />

      <TwoFactorDisableDialog 
        open={isDisableOpen} 
        onOpenChange={setIsDisableOpen} 
        onSuccess={() => setIsTwoFactorEnabled(false)} 
      />
    </div>
  );
}
