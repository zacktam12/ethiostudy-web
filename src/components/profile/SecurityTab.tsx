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
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { 
  Shield, 
  Key, 
  CheckCircle2, 
  XCircle, 
  AlertCircle,
  Smartphone,
  Loader2,
  Eye,
  EyeOff,
  Lock
} from "lucide-react";
import { TwoFactorSetupDialog } from "./TwoFactorSetupDialog";
import { TwoFactorDisableDialog } from "./TwoFactorDisableDialog";
import { useChangePassword } from "@/features/profile/hooks/useChangePassword";
import { useCurrentUser, USER_QUERY_KEY } from "@/features/auth/hooks/useCurrentUser";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";

const passwordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
  confirmPassword: z.string().min(1, "Please confirm your password"),
}).refine((data) => data.newPassword === data.confirmPassword, {
  path: ["confirmPassword"],
  message: "Passwords do not match",
});

export function SecurityTab() {
  const { data: user } = useCurrentUser();
  const queryClient = useQueryClient();
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [isTwoFactorEnabled, setIsTwoFactorEnabled] = useState(false);
  const [isSetupOpen, setIsSetupOpen] = useState(false);
  const [isDisableOpen, setIsDisableOpen] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    if (user) {
      setIsTwoFactorEnabled(!!user.isTwoFactorEnabled);
    }
  }, [user]);

  const form = useForm<z.infer<typeof passwordSchema>>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const { mutate: changePassword, isPending } = useChangePassword();

  function onSubmit(values: z.infer<typeof passwordSchema>) {
    changePassword(values, {
      onSuccess: () => {
        setIsChangingPassword(false);
        form.reset();
      },
    });
  }

  return (
    <div className="space-y-6">
      {/* 2FA Warning Alert */}
      {!isTwoFactorEnabled && (
        <Alert className="bg-amber-500/10 border-amber-500/20 text-amber-900 shadow-sm border-l-4 border-l-amber-500 rounded-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-500">
          <Shield className="h-4 w-4 text-amber-600" />
          <AlertTitle className="text-amber-900 font-bold flex items-center gap-2">
            Security Recommendation
          </AlertTitle>
          <AlertDescription className="text-amber-800/90 mt-1">
            Your account is currently less secure. Two-factor authentication adds an essential layer of protection against unauthorized access.
            <Button 
              variant="link" 
              className="px-2 h-auto text-amber-900 font-bold hover:text-amber-600 underline decoration-2 underline-offset-4 decoration-amber-500/30 hover:decoration-amber-600 transition-all"
              onClick={() => setIsSetupOpen(true)}
            >
              Enable 2FA Now →
            </Button>
          </AlertDescription>
        </Alert>
      )}

      <Card className="border-border/50">
        <CardHeader className="border-b border-border/50 bg-muted/20 px-4 md:px-6 py-4">
          <div className="flex flex-row items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <Key className="h-4 w-4 text-primary" />
            </div>
            <div className="min-w-0">
              <CardTitle className="text-sm md:text-lg font-bold truncate">Password</CardTitle>
              <CardDescription className="text-[10px] md:text-sm truncate">Manage your account security</CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-4 md:p-6">
          {!isChangingPassword ? (
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold text-foreground">Password</p>
                  <Badge variant="secondary" className="bg-green-500/10 text-green-600 border-0 text-[10px] font-black uppercase tracking-widest px-2 py-0.5">
                    Active
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground tracking-widest">••••••••••••••••</p>
                <p className="text-[10px] md:text-xs text-muted-foreground opacity-70">Last changed 30 days ago</p>
              </div>
              <Button 
                onClick={() => setIsChangingPassword(true)} 
                variant="outline"
                size="sm"
                className="gap-2 w-full sm:w-auto font-bold text-xs"
              >
                <Lock className="h-3 w-3 md:h-4 md:w-4" />
                Change Password
              </Button>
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
                        <div className="relative">
                          <Input 
                            type={showCurrentPassword ? "text" : "password"} 
                            placeholder="Enter current password" 
                            {...field} 
                            className="pr-10"
                          />
                          <button
                            type="button"
                            onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                            className="absolute right-3 top-2.5 text-muted-foreground hover:text-foreground"
                          >
                            {showCurrentPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </button>
                        </div>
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
                        <div className="relative">
                          <Input 
                            type={showNewPassword ? "text" : "password"} 
                            placeholder="Enter new password" 
                            {...field} 
                            className="pr-10"
                          />
                          <button
                            type="button"
                            onClick={() => setShowNewPassword(!showNewPassword)}
                            className="absolute right-3 top-2.5 text-muted-foreground hover:text-foreground"
                          >
                            {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </button>
                        </div>
                      </FormControl>
                      <FormDescription>
                        Password must be at least 8 characters with uppercase, lowercase, and numbers
                      </FormDescription>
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
                        <div className="relative">
                          <Input 
                            type={showConfirmPassword ? "text" : "password"} 
                            placeholder="Confirm new password" 
                            {...field} 
                            className="pr-10"
                          />
                          <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute right-3 top-2.5 text-muted-foreground hover:text-foreground"
                          >
                            {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </button>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex items-center justify-end gap-3 pt-2">
                  <Button 
                    type="button" 
                    variant="ghost" 
                    onClick={() => {
                      setIsChangingPassword(false);
                      form.reset();
                    }}
                  >
                    Cancel
                  </Button>
                  <Button 
                    type="submit" 
                    className="gap-2"
                    disabled={isPending}
                  >
                    {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
                    Update Password
                  </Button>
                </div>
              </form>
            </Form>
          )}
        </CardContent>
      </Card>

      {/* Two-Factor Authentication Card */}
      <Card className="border-border/50">
        <CardHeader className="border-b border-border/50 bg-muted/20 px-4 md:px-6 py-4">
          <div className="flex flex-row items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <Shield className="h-4 w-4 text-primary" />
            </div>
            <div className="min-w-0">
              <CardTitle className="text-sm md:text-lg font-bold truncate">Two-Factor Authentication</CardTitle>
              <CardDescription className="text-[10px] md:text-sm truncate">Add an extra layer of security</CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-4 md:p-6">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Smartphone className="h-5 w-5 text-primary" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold text-foreground">Authenticator App</p>
                  {isTwoFactorEnabled ? (
                    <Badge className="bg-green-500/10 text-green-600 border-0 text-[10px] font-black uppercase tracking-widest px-2 py-0.5">
                      Enabled
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="bg-red-500/10 text-red-600 border-0 text-[10px] font-black uppercase tracking-widest px-2 py-0.5">
                      Disabled
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-md">
                  {isTwoFactorEnabled 
                    ? "Your account is protected with two-factor authentication" 
                    : "Protect your account with an authenticator app like Google Authenticator"}
                </p>
              </div>
            </div>
            
            {isTwoFactorEnabled ? (
              <Button 
                variant="destructive" 
                size="sm"
                onClick={() => setIsDisableOpen(true)}
                className="w-full lg:w-auto gap-2 font-bold text-xs h-10 lg:h-9"
              >
                <XCircle className="h-4 w-4" />
                Disable 2FA
              </Button>
            ) : (
              <Button 
                variant="default" 
                size="sm"
                onClick={() => setIsSetupOpen(true)}
                className="w-full lg:w-auto gap-2 font-bold text-xs h-10 lg:h-9 shadow-md"
              >
                <Shield className="h-4 w-4" />
                Enable 2FA
              </Button>
            )}
          </div>

          <div className="mt-4 pt-4 border-t border-border/50">
            <div className="flex items-start gap-2 text-xs text-muted-foreground">
              <AlertCircle className="h-3 w-3 shrink-0 mt-0.5" />
              <p>
                Two-factor authentication adds an extra layer of security by requiring a verification code 
                from your authenticator app in addition to your password when signing in.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <TwoFactorSetupDialog 
        open={isSetupOpen} 
        onOpenChange={setIsSetupOpen} 
        onSuccess={() => {
          setIsTwoFactorEnabled(true);
          queryClient.invalidateQueries({ queryKey: USER_QUERY_KEY });
        }} 
      />

      <TwoFactorDisableDialog 
        open={isDisableOpen} 
        onOpenChange={setIsDisableOpen} 
        onSuccess={() => {
          setIsTwoFactorEnabled(false);
          queryClient.invalidateQueries({ queryKey: USER_QUERY_KEY });
        }} 
      />
    </div>
  );
}