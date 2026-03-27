"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { AuthService } from "@/services/auth.services";
import { useResetPassword } from "@/features/auth/hooks/usePasswordReset";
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
import { Eye, EyeOff, Loader2, AlertCircle, CheckCircle2, Lock, ArrowLeft } from "lucide-react";
import Logo from "@/components/common/Logo";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const formSchema = z.object({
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

export default function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [isVerifying, setIsVerifying] = useState(true);
  const [tokenValid, setTokenValid] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { mutate: resetPassword, isPending, isSuccess } = useResetPassword();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      newPassword: "",
      confirmPassword: "",
    },
  });

  useEffect(() => {
    async function verifyToken() {
      if (!token) {
        setIsVerifying(false);
        setTokenValid(false);
        return;
      }

      try {
        const response = await AuthService.verifyResetToken(token);
        setTokenValid(response.tokenValid);
      } catch (error) {
        setTokenValid(false);
      } finally {
        setIsVerifying(false);
      }
    }

    verifyToken();
  }, [token]);

  function onSubmit(values: z.infer<typeof formSchema>) {
    if (!token) return;
    resetPassword({
      token,
      newPassword: values.newPassword,
      confirmPassword: values.confirmPassword,
    });
  }

  if (isVerifying) {
    return (
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-6 md:p-10 bg-gradient-to-br from-background via-background to-muted/20">
        <div className="flex flex-col items-center space-y-4">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl animate-pulse" />
            <Loader2 className="relative h-12 w-12 animate-spin text-primary" strokeWidth={1.5} />
          </div>
          <p className="text-muted-foreground animate-pulse font-medium">Verifying reset link...</p>
        </div>
      </div>
    );
  }

  if (!tokenValid) {
    return (
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-6 md:p-10 bg-gradient-to-br from-background via-background to-muted/20">
        <Card className="w-full max-w-md shadow-2xl border-0 bg-card/50 backdrop-blur-sm">
          <CardContent className="pt-8 pb-8">
            <div className="flex flex-col items-center space-y-6 text-center animate-in fade-in zoom-in duration-500">
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-destructive/20 blur-xl animate-pulse" />
                <div className="relative h-24 w-24 rounded-full bg-destructive/10 flex items-center justify-center border-2 border-destructive/20">
                  <AlertCircle className="h-12 w-12 text-destructive" strokeWidth={1.5} />
                </div>
              </div>
              
              <div className="space-y-2">
                <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                  Invalid Reset Link
                </h1>
                <p className="text-muted-foreground leading-relaxed">
                  This password reset link is invalid or has expired. Please request a new one to continue.
                </p>
              </div>

              <Separator className="my-4" />

              <div className="w-full space-y-3">
                <Button asChild className="w-full h-12 font-bold shadow-md bg-gradient-to-r from-primary to-primary/90">
                  <Link href="/forgot-password">Request New Link</Link>
                </Button>
                <Button variant="ghost" asChild className="w-full group">
                  <Link href="/auth/login" className="flex items-center justify-center gap-2">
                    <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                    Back to log in
                  </Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isSuccess) {
    return (
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-6 md:p-10 bg-gradient-to-br from-background via-background to-muted/20">
        <Card className="pt-12 w-full max-w-md shadow-2xl border-0 bg-card/50 backdrop-blur-sm">
          <CardContent className="pt-8 pb-8">
            <div className="flex flex-col items-center space-y-6 text-center animate-in fade-in zoom-in duration-500">
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-green-500/20 blur-xl animate-pulse" />
                <div className="relative h-24 w-24 rounded-full bg-green-500/10 flex items-center justify-center border-2 border-green-500/20">
                  <CheckCircle2 className="h-12 w-12 text-green-600" strokeWidth={1.5} />
                </div>
              </div>
              
              <div className="space-y-2">
                <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                  Password Reset!
                </h1>
                <p className="text-muted-foreground leading-relaxed">
                  Your password has been successfully reset. You can now log in with your new credentials.
                </p>
              </div>

              <Separator className="my-4" />

              <Button asChild className="w-full h-12 text-base font-bold shadow-md bg-gradient-to-r from-primary to-primary/90">
                <Link href="/auth/login">Log In Now</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-6 md:p-10 bg-gradient-to-br from-background via-background to-muted/20">
      <div className="w-full max-w-md space-y-8">
        {/* Logo Section */}
        <div className="flex justify-center">
          <div className="transform hover:scale-105 transition-transform duration-300">
            <Logo />
          </div>
        </div>

        {/* Form Card */}
        <Card className="pt-12 border-0 shadow-xl bg-card/50 backdrop-blur-sm">
          <CardHeader className="space-y-2 text-center pb-6">
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Reset Password
            </CardTitle>
            <CardDescription className="text-base text-muted-foreground">
              Please enter your new secure password below
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="newPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold">New Password</FormLabel>
                      <FormControl>
                        <div className="relative group">
                          <Input 
                            type={showPassword ? "text" : "password"} 
                            placeholder="••••••••" 
                            {...field} 
                            className="bg-background/50 pr-12 h-12 border-muted-foreground/20 focus:border-primary transition-all duration-200 group-hover:border-primary/50"
                            disabled={isPending}
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-3.5 text-muted-foreground/50 hover:text-foreground transition-colors"
                          >
                            {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                          </button>
                        </div>
                      </FormControl>
                      <FormDescription className="text-xs">
                        At least 8 characters with uppercase, lowercase, and numbers
                      </FormDescription>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold">Confirm New Password</FormLabel>
                      <FormControl>
                        <div className="relative group">
                          <Input 
                            type={showConfirmPassword ? "text" : "password"} 
                            placeholder="••••••••" 
                            {...field} 
                            className="bg-background/50 pr-12 h-12 border-muted-foreground/20 focus:border-primary transition-all duration-200 group-hover:border-primary/50"
                            disabled={isPending}
                          />
                          <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute right-3 top-3.5 text-muted-foreground/50 hover:text-foreground transition-colors"
                          >
                            {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                          </button>
                        </div>
                      </FormControl>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />

                <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full h-12 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-r from-primary to-primary/90" 
                    disabled={isPending}
                >
                  {isPending ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Resetting password...
                    </>
                  ) : (
                    "Reset Password"
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Footer Note */}
        <p className="text-center text-xs text-muted-foreground">
          Need help? Contact our support team or{" "}
          <Link href="/auth/login" className="text-primary hover:underline font-semibold">
            Back to login
          </Link>
        </p>
      </div>
    </div>
  );
}
