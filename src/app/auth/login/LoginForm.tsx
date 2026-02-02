"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLogin } from "@/features/auth/hooks/useLogin";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Eye, EyeOff, User } from "lucide-react";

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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Logo from "@/components/common/Logo";

const formSchema = z.object({
  emailOrUsername: z.string().min(1, {
    message: "Email or username is required.",
  }),
  password: z.string().min(1, {
    message: "Password is required.",
  }),
  rememberMe: z.boolean(),
  role: z.enum(["student", "instructor", "admin"]),
});

export default function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const { mutate: login, isPending: isLoading } = useLogin();

  // 1. Define your form.
  type LoginFormValues = z.infer<typeof formSchema>;
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      emailOrUsername: "",
      password: "",
      rememberMe: false,
      role: "student",
    },
  });

  // 2. Define a submit handler.
  function onSubmit(values: LoginFormValues) {
    login(
      { 
        email: values.emailOrUsername, 
        password: values.password,
        role: values.role 
      },
      {
        onError: (error) => {
           // You can handle specific errors here or in the hook
           console.error("Login failed", error);
        },
        onSuccess: (user) => {
            if (user.role === 'admin') {
                router.push('/dashboard/admin');
            } else if (user.role === 'instructor') {
                router.push('/dashboard/teacher');
            } else {
                router.push('/dashboard/student');
            }
        }
      }
    );
  }

  return (
    <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 md:p-12 lg:p-24 bg-[#fafafa]">
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col space-y-2">
           <div className=" mb-6">
                <Logo />
           </div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Welcome Back!
          </h1>
          <p className="text-primary">
            Continue your learning journey.
          </p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <FormField
              control={form.control}
              name="emailOrUsername"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email or Username</FormLabel>
                  <FormControl>
                    <div className="relative">
                        <Input placeholder="Enter your email" {...field} className="bg-white pr-10" />
                        <User className="absolute right-3 top-2.5 h-5 w-5 text-muted-foreground" />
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
                <FormLabel>Password</FormLabel>
                <FormControl>
                    <div className="relative">
                        <Input 
                            type={showPassword ? "text" : "password"} 
                            placeholder="Enter your password" 
                            {...field} 
                            className="bg-white pr-10"
                        />
                            <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-2.5 text-muted-foreground hover:text-foreground"
                        >
                            {showPassword ? (
                            <EyeOff className="h-5 w-5" />
                            ) : (
                            <Eye className="h-5 w-5" />
                            )}
                        </button>
                    </div>
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />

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
                        />
                    </FormControl>
                    <FormLabel className="font-normal text-foreground">
                        Remember Me
                    </FormLabel>
                    </FormItem>
                )}
                />
                <Link href="/auth/forgot-password" className="text-sm font-bold text-primary hover:underline">
                    Forgot Password?
                </Link>
            </div>

            <FormField
              control={form.control}
              name="role"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Dev Role (For Testing)</FormLabel>
                   <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a role" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="student">Student</SelectItem>
                      <SelectItem value="instructor">Instructor</SelectItem>
                      <SelectItem value="admin">Admin</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" size="lg" className="w-full h-12 text-base font-bold" disabled={isLoading}>
              {isLoading ? "Logging in..." : "Log In"}
            </Button>
          </form>
        </Form>
        
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-[#fafafa] px-2 text-muted-foreground">
              Or continue with
            </span>
          </div>
        </div>

        <Button variant="outline" className="w-full h-12 text-base font-medium bg-white border-gray-200 hover:bg-gray-50 text-foreground">
            <svg className="mr-2 h-5 w-5" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
                <path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path>
            </svg>
            Log in with Google
        </Button>

        <div className="text-center text-sm mt-4">
            <span className="text-muted-foreground" >Don't have an account? </span>
            <Link href="/auth/register" className="font-bold text-foreground hover:underline">
                Sign up for free
            </Link>
        </div>
      </div>
    </div>
  );
}
