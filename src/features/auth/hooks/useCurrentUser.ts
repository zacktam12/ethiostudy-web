"use client";

import { useQuery } from "@tanstack/react-query";
import { AuthService } from "@/services/auth.services";
import { User } from "../types";

export const USER_QUERY_KEY = ["currentUser"];

async function fetchCurrentUser(): Promise<User | null> {
  if (typeof window === "undefined") return null;

  const token =
    localStorage.getItem("accessToken") ||
    sessionStorage.getItem("accessToken");

  if (!token) return null;

  try {
    const user = await AuthService.getCurrentUser();

    return {
      ...user,
      name: user.name || `${user.firstName || ""} ${user.lastName || ""}`.trim(),
    };
  } catch {
    return null;
  }
}

export function useCurrentUser() {
  return useQuery<User | null>({
    queryKey: USER_QUERY_KEY,
    queryFn: fetchCurrentUser,
    retry: false,
    staleTime: 1000 * 60 * 30, // 30 mins
  });
}
