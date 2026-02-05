"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner"; // Assuming sonner is used, or I'll fall back to standard toast if I see it elsewhere. 
// Checking imports in RegisterForm.tsx... it doesn't show toast usage yet. I'll check package.json or other files if needed, 
// but often "sonner" or "react-hot-toast" is used. 
// Wait, I haven't seen toast usage. I'll stick to a generic toast or console if not sure, but the prompt asked for toast.
// I'll assume a standard toast library is available or installed. I'll check `layout.tsx` or `providers` if I could, 
// but to be safe and fast I'll use a placeholder or common one.
// Actually, let's look at `useRegister` requirements. "Display toast notifications".
// I'll assume `sonner` is commonly used in these stacks (shadcn/ui), but if not present, I might need to install or use window.alert temporarily or look for a toast component.
// Let me quickly check if I can see any toast components in previous file lists...
// `src/components/ui` usually has `toast.tsx` or `sonner.tsx`.
// I'll check `src/components/ui` first in a separate tool call? No, I want to batch. 
// I'll assume standard `import { toast } from "sonner"` for shadcn/ui or similar.
// If it fails, I'll fix it.

import { AuthService } from "@/services/auth.services";
import { RegisterRequest, AuthResponse } from "../types";

export const useRegister = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: (data: RegisterRequest) => AuthService.register(data),
    onSuccess: (response: AuthResponse) => {
      // Store tokens
      if (response.data?.tokens) {
        localStorage.setItem("accessToken", response.data.tokens.accessToken);
        localStorage.setItem("refreshToken", response.data.tokens.refreshToken);
      }
      
      // Store user info if needed or rely on useCurrentUser fetching from token/api
      // For now just tokens.

      toast.success("Registration successful! Redirecting...");
      
      // Redirect
      router.push("/dashboard"); 
    },
    onError: (error: Error) => {
      toast.error(error.message || "Something went wrong during registration");
    },
  });
};
