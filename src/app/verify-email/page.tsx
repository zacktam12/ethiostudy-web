"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2, CheckCircle2, XCircle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useVerifyEmail } from "@/features/auth/hooks/useVerifyEmail";
import Logo from "@/components/common/Logo";

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const router = useRouter();
  
  const { mutate: verifyEmail, isPending, isSuccess, isError, error, data: authData } = useVerifyEmail();
  const [hasVerified, setHasVerified] = useState(false);

  useEffect(() => {
    if (token && !hasVerified) {
      setHasVerified(true);
      verifyEmail({ token });
    }
  }, [token, verifyEmail, hasVerified]);

  useEffect(() => {
    if (isSuccess && authData) {
      const timer = setTimeout(() => {
        const user = authData?.data?.user;
        const role = (user?.role || "").toString().toUpperCase();
        
        switch (role) {
          case "ADMIN":
            router.replace("/admin/dashboard");
            break;
          case "TEACHER":
          case "INSTRUCTOR":
            router.replace("/instructor");
            break;
          case "STUDENT":
            router.replace("/student");
            break;
          default:
            router.replace("/");
        }
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isSuccess, authData, router]);

  if (!token) {
    return (
      <div className="flex flex-col items-center justify-center space-y-4 text-center">
        <XCircle className="h-16 w-16 text-destructive" />
        <h1 className="text-2xl font-bold">Invalid Link</h1>
        <p className="text-muted-foreground">
          No verification token provided. Please check your email link.
        </p>
        <Button asChild className="mt-4">
          <Link href="/auth/login">Return to Login</Link>
        </Button>
      </div>
    );
  }

  if (isPending || !hasVerified) {
    return (
      <div className="flex flex-col items-center justify-center space-y-4 text-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <h1 className="text-2xl font-bold">Verifying your email...</h1>
        <p className="text-muted-foreground">Please wait while we verify your email address.</p>
      </div>
    );
  }

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center space-y-4 text-center animate-in fade-in zoom-in duration-300">
        <CheckCircle2 className="h-16 w-16 text-green-500" />
        <h1 className="text-2xl font-bold">Email Verified Successfully!</h1>
        <p className="text-muted-foreground">
          Your email has been verified. Redirecting you to your dashboard...
        </p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center space-y-4 text-center">
        <XCircle className="h-16 w-16 text-destructive" />
        <h1 className="text-2xl font-bold">Verification Failed</h1>
        <p className="text-muted-foreground">
          {error instanceof Error ? error.message : "The verification link is invalid or has expired."}
        </p>
        <Button asChild className="mt-4" variant="outline">
          <Link href="/auth/login?resend=true">Resend Verification Email</Link>
        </Button>
      </div>
    );
  }

  return null;
}

export default function VerifyEmailPage() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-8 rounded-xl border bg-card p-8 shadow-sm">
        <div className="flex justify-center mb-8">
          <Logo />
        </div>
        <Suspense fallback={
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <Loader2 className="h-16 w-16 animate-spin text-primary" />
          </div>
        }>
          <VerifyEmailContent />
        </Suspense>
      </div>
    </div>
  );
}
