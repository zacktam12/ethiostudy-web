"use client";

import { useState, useRef, KeyboardEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLogin } from "@/features/auth/hooks/useLogin";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Eye, EyeOff, User } from "lucide-react";
import { useResendVerification } from "@/features/auth/hooks/useResendVerification";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import Logo from "@/components/common/Logo";

const formSchema = z.object({
  emailOrUsername: z.string().min(1, {
    message: "Email or username is required.",
  }),
  password: z.string().min(1, {
    message: "Password is required.",
  }),
  rememberMe: z.boolean(),
});

export default function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [otpCode, setOtpCode] = useState<string[]>(Array(6).fill(""));
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const {
    login,
    isPending: isLoading,
    error: loginError,
    twoFactorRequired,
    userId,
    verify2FA,
  } = useLogin();

  const { mutate: resend, isPending: isResending } = useResendVerification();

  const isUnverifiedError =
    loginError?.message?.includes("not verified") || false;

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      emailOrUsername: "",
      password: "",
      rememberMe: false,
    },
  });

  const handleResend = () => {
    const email = form.getValues().emailOrUsername;
    if (email) {
      resend({ email });
    }
  };

  const handleGoogleLogin = () => {
    const BACKEND_URL =
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:3002/api/v1";
    window.location.href = `${BACKEND_URL}/auth/google`;
  };

  const handleOtpKeyDown = (
    e: KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (e.key === "Backspace" && !otpCode[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpChange = (value: string, index: number) => {
    const numericValue = value.replace(/\D/g, "");

    if (numericValue.length > 1) {
      // Handle paste
      const pastedCode = numericValue.slice(0, 6).split("");
      const newCode = [...otpCode];
      for (let i = 0; i < pastedCode.length; i++) {
        if (index + i < 6) newCode[index + i] = pastedCode[i];
      }
      setOtpCode(newCode);
      const nextIndex = Math.min(index + pastedCode.length, 5);
      inputRefs.current[nextIndex]?.focus();
      return;
    }

    const newCode = [...otpCode];
    newCode[index] = numericValue;
    setOtpCode(newCode);

    if (numericValue && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  function onSubmit(values: z.infer<typeof formSchema>) {
    login({
      data: {
        email: values.emailOrUsername,
        password: values.password,
      },
      rememberMe: values.rememberMe,
    });
  }

  function onVerify2FA(e: React.FormEvent) {
    e.preventDefault();
    const fullCode = otpCode.join("");
    if (userId && fullCode.length === 6) {
      verify2FA(
        {
          userId,
          totpCode: fullCode,
          rememberMe: form.getValues().rememberMe,
        },
        {
          onError: () => {
            setOtpCode(Array(6).fill(""));
            inputRefs.current[0]?.focus();
          },
        },
      );
    }
  }

  return (
    <div className="w-full lg:w-1/2 flex flex-col justify-center items-center px-6 py-10 md:p-12 lg:p-24 bg-background relative overflow-hidden">
      {/* Decorative background elements for mobile */}
      <div className="absolute top-0 left-0 w-full h-full lg:hidden pointer-events-none opacity-30">
        <div className="absolute top-[-10%] right-[-10%] w-[300px] h-[300px] rounded-full bg-primary/20 blur-3xl"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[250px] h-[250px] rounded-full bg-primary/10 blur-3xl"></div>
      </div>

      <div className="w-full max-w-md space-y-8 z-10">
        {!twoFactorRequired && (
          <div className="flex flex-col space-y-3">
            <div className="mb-2">
              <Logo />
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground">
              Welcome Back!
            </h1>
            <p className="text-muted-foreground font-medium">
              Continue your learning journey with EthioStudy.
            </p>
          </div>
        )}

        {twoFactorRequired && (
          <div className="flex flex-col items-center justify-center space-y-4 text-center pt-8">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-2">
              <User className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              Verify Identity
            </h1>
            <p className="text-muted-foreground">
              Enter the 6-digit code from your authenticator app to continue.
            </p>
          </div>
        )}

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {!twoFactorRequired ? (
              <>
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="emailOrUsername"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-foreground/80">
                          Email or Username
                        </FormLabel>
                        <FormControl>
                          <div className="relative group">
                            <Input
                              placeholder="Enter your email"
                              {...field}
                              className="bg-background/50 border-border/50 focus:border-primary/50 transition-all duration-300 pr-10 h-12 rounded-xl"
                            />
                            <User className="absolute right-3 top-3.5 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-foreground/80">
                          Password
                        </FormLabel>
                        <FormControl>
                          <div className="relative group">
                            <Input
                              type={showPassword ? "text" : "password"}
                              placeholder="Enter your password"
                              {...field}
                              className="bg-background/50 border-border/50 focus:border-primary/50 transition-all duration-300 pr-10 h-12 rounded-xl"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-3.5 text-muted-foreground hover:text-foreground transition-colors"
                              aria-label={
                                showPassword ? "Hide password" : "Show password"
                              }
                            >
                              {showPassword ? (
                                <EyeOff
                                  className="h-5 w-5"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Eye className="h-5 w-5" aria-hidden="true" />
                              )}
                            </button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <FormField
                    control={form.control}
                    name="rememberMe"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center space-x-2 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            className="rounded-md"
                          />
                        </FormControl>
                        <FormLabel className="font-medium text-sm text-muted-foreground cursor-pointer">
                          Remember Me
                        </FormLabel>
                      </FormItem>
                    )}
                  />
                  <Link
                    href="/forgot-password"
                    aria-disabled={isLoading}
                    className={`text-sm font-semibold text-primary hover:text-primary/80 transition-colors ${isLoading ? "pointer-events-none opacity-50" : ""}`}
                  >
                    Forgot Password?
                  </Link>
                </div>

                {isUnverifiedError && (
                  <div className="text-center text-sm w-full animate-in fade-in zoom-in duration-300">
                    <button
                      type="button"
                      onClick={handleResend}
                      disabled={isResending}
                      className="text-primary hover:text-primary/80 font-semibold hover:underline flex items-center justify-center w-full gap-2 p-3 bg-primary/5 border border-primary/10 rounded-xl disabled:opacity-50 transition-all"
                    >
                      {isResending
                        ? "Sending..."
                        : "Email not verified. Click to resend link."}
                    </button>
                  </div>
                )}

                <Button
                  type="submit"
                  size="lg"
                  className="w-full h-12 text-base font-bold rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all duration-300 transform active:scale-[0.98]"
                  disabled={isLoading}
                >
                  {isLoading ? "Logging in..." : "Log In"}
                </Button>
              </>
            ) : (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2">
                <div className="space-y-6">
                  <div className="flex justify-center gap-3">
                    {otpCode.map((digit, index) => (
                      <Input
                        key={index}
                        ref={(el) => {
                          inputRefs.current[index] = el;
                        }}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(e.target.value, index)}
                        onKeyDown={(e) => handleOtpKeyDown(e, index)}
                        className="w-12 h-14 text-center text-2xl font-bold bg-muted/30 border-muted-foreground/20 rounded-xl focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all shadow-sm"
                        aria-label={`Digit ${index + 1} of verification code`}
                        autoFocus={index === 0}
                      />
                    ))}
                  </div>
                  {loginError && (
                    <p
                      role="alert"
                      className="text-sm text-destructive font-medium text-center animate-in fade-in slide-in-from-top-1 bg-destructive/10 p-2 rounded-lg"
                    >
                      {loginError.message}
                    </p>
                  )}
                </div>
                <div className="space-y-3">
                  <Button
                    type="button"
                    onClick={onVerify2FA}
                    size="lg"
                    className="w-full h-12 text-base font-bold rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all transform active:scale-[0.98]"
                    disabled={isLoading || otpCode.join("").length !== 6}
                  >
                    {isLoading ? "Verifying..." : "Verify & Log In"}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => window.location.reload()}
                    className="w-full h-12 font-medium text-muted-foreground hover:text-foreground"
                  >
                    Back to Login
                  </Button>
                </div>
              </div>
            )}
          </form>
        </Form>

        {!twoFactorRequired && (
          <div className="space-y-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border/50" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-4 text-muted-foreground font-medium tracking-widest">
                  Or continue with
                </span>
              </div>
            </div>

            <Button
              type="button"
              onClick={handleGoogleLogin}
              variant="outline"
              className="w-full h-12 text-base font-semibold bg-background border-border/60 hover:bg-muted/50 text-foreground rounded-xl transition-all duration-300 hover:border-primary/30 group"
            >
              <svg
                className="mr-3 h-5 w-5 transition-transform group-hover:scale-110"
                aria-hidden="true"
                focusable="false"
                data-prefix="fab"
                data-icon="google"
                role="img"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 488 512"
              >
                <path
                  fill="currentColor"
                  d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"
                ></path>
              </svg>
              Sign in with Google
            </Button>

            <div className="text-center text-sm pt-2">
              <span className="text-muted-foreground">
                Don't have an account?{" "}
              </span>
              <Link
                href="/auth/register"
                className="font-bold text-primary hover:text-primary/80 transition-colors"
              >
                Sign up for free
              </Link>
            </div>
            
            <div className="text-center text-xs text-muted-foreground/80 mt-8">
              By logging in, you agree to our{" "}
              <Link href="/terms" className="underline hover:text-primary transition-colors">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="underline hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              .
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
