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
      // Fetch the previous user data to prevent losing fields like `role`
      const previousUser = queryClient.getQueryData<User>(USER_QUERY_KEY) || {};

      // 1️⃣ Construct derived fields (consistency with useCurrentUser)
      const userWithDerivedName = {
        ...previousUser,
        ...updatedUser,
        name: updatedUser.name || `${updatedUser.firstName || ""} ${updatedUser.lastName || ""}`.trim(),
      };

      // 2️⃣ Update react-query cache
      queryClient.setQueryData(USER_QUERY_KEY, userWithDerivedName);

      // 3️⃣ Invalidate to ensure fresh data
      queryClient.invalidateQueries({ queryKey: USER_QUERY_KEY });

      // 4️⃣ Sync local/session storage
      if (typeof window !== "undefined") {
        if (localStorage.getItem("user")) {
          localStorage.setItem("user", JSON.stringify(userWithDerivedName));
        }
        if (sessionStorage.getItem("user")) {
          sessionStorage.setItem("user", JSON.stringify(userWithDerivedName));
        }
      }

      toast.success("Profile updated successfully!");
    },

    onError: (error: unknown) => {
      toast.error(getApiErrorMessage(error));
    },
  });
}
