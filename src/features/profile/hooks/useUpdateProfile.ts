"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { userService } from "@/services/userService";
import { User } from "@/features/auth/types";
import { UpdateProfileData } from "../types";
import { USER_QUERY_KEY } from "@/features/auth/hooks/useCurrentUser";
import { getApiErrorMessage } from "@/lib/utils";

interface UpdateProfileVariables {
  data: UpdateProfileData;
  file?: File | null;
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ data, file }: UpdateProfileVariables) =>
      userService.updateProfile(data, file),
    onSuccess: (updatedUser: User) => {
      // Update the user data in the cache immediately
      queryClient.setQueryData(USER_QUERY_KEY, updatedUser);
      
      // Also update local storage if it's being used for persistence
      // (This mimics what useLogin does)
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        localStorage.setItem('user', JSON.stringify(updatedUser));
      }
      const sessionUser = sessionStorage.getItem('user');
      if (sessionUser) {
        sessionStorage.setItem('user', JSON.stringify(updatedUser));
      }

      // Invalidate to ensure freshness
      queryClient.invalidateQueries({ queryKey: USER_QUERY_KEY });
      
      toast.success("Profile updated successfully!");
    },
    onError: (error: unknown) => {
      toast.error(getApiErrorMessage(error));
    },
  });
}
