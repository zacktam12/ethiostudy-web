"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Pencil, User as UserIcon } from "lucide-react";

import { User } from "@/features/auth/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { profileSchema, ProfileFormValues } from "@/lib/validators/profile";
import { UpdateProfileData } from "@/features/profile/types";
import { useUpdateProfile } from "@/features/profile/hooks/useUpdateProfile";

interface GeneralTabProps {
  user: User;
}

export function GeneralTab({ user }: GeneralTabProps) {
  const [isEditing, setIsEditing] = useState(false);
  const { mutate: updateProfile, isPending: isLoading } = useUpdateProfile();

  // Initialize form with user data
  const defaultValues: Partial<ProfileFormValues> = {
    firstName: user.firstName || user.name?.split(" ")[0] || "",
    lastName: user.lastName || user.name?.split(" ").slice(1).join(" ") || "",
    email: user.email || "",
    phoneNumber: user.phoneNumber || "",
    bio: user.bio || "",
    name: user.name, 
  };

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues,
  });

  function onSubmit(data: ProfileFormValues) {
    const updateData: UpdateProfileData = {
      firstName: data.firstName,
      lastName: data.lastName,
      phoneNumber: data.phoneNumber,
      bio: data.bio,
    };

    updateProfile(
      { data: updateData },
      {
        onSuccess: () => {
          setIsEditing(false);
        },
      }
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        
         <Card className="border-border/50">
          <CardHeader className="border-b border-border/50 bg-muted/20 px-4 md:px-6 py-4">
            <div className="flex flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 md:gap-3 min-w-0">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <UserIcon className="h-4 w-4 text-primary" />
                </div>
                <div className="min-w-0">
                  <CardTitle className="text-sm md:text-lg font-bold truncate">Profile Information</CardTitle>
                  <CardDescription className="text-[10px] md:text-sm truncate">
                    Update your personal details.
                  </CardDescription>
                </div>
              </div>
              {!isEditing && (
                <Button 
                  type="button" 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setIsEditing(true)}
                  className="gap-2 h-8 px-2 md:h-9 md:px-4 shrink-0 font-bold text-[10px] md:text-xs"
                >
                  <Pencil className="h-3 w-3 md:h-4 md:w-4" />
                  <span className="hidden sm:inline">Edit Profile</span>
                  <span className="sm:hidden">Edit</span>
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-8 p-6">

            <fieldset disabled={!isEditing} className="group space-y-8">
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-foreground">
                    Contact Information
                  </h3>

                  <div className="grid gap-6 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input {...field} disabled={true} className="bg-sidebar" /> 
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="phoneNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone</FormLabel>
                          <FormControl>
                            <Input placeholder="+251 91 234 5678" {...field} className="group-disabled:bg-muted/50 group-disabled:text-muted-foreground" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                <hr />

                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-foreground">
                    Basic Information
                  </h3>

                  <div className="grid gap-6 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>First Name</FormLabel>
                          <FormControl>
                            <Input {...field} className="group-disabled:bg-muted/50 group-disabled:text-muted-foreground" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="lastName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Last Name</FormLabel>
                          <FormControl>
                            <Input {...field} className="group-disabled:bg-muted/50 group-disabled:text-muted-foreground" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="md:col-span-2">
                      <FormField
                        control={form.control}
                        name="bio"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Bio</FormLabel>
                            <FormControl>
                              <Textarea
                                {...field}
                                placeholder="Short professional bio..."
                                className="min-h-[120px] group-disabled:bg-muted/50 group-disabled:text-muted-foreground"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                </div>
            </fieldset>

            {isEditing && (
              <div className="flex justify-end gap-2">
                <Button 
                  type="button" 
                  variant="ghost" 
                  disabled={isLoading} 
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  {isLoading && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  Save Changes
                </Button>
              </div>
            )}

          </CardContent>
        </Card>

      </form>
    </Form>
  );
}
