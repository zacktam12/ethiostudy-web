"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2, CircleHelp, Mail, Phone, Pencil } from "lucide-react";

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
import { Card, CardContent } from "@/components/ui/card";
import { profileSchema, ProfileFormValues } from "@/lib/validators/profile";

interface GeneralTabProps {
  user: User;
}

export function GeneralTab({ user }: GeneralTabProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Initialize form with user data
  // Note: We are splitting name into first/last if possible, or using provided fields
  const defaultValues: Partial<ProfileFormValues> = {
    firstName: user.firstName || user.name?.split(" ")[0] || "",
    lastName: user.lastName || user.name?.split(" ").slice(1).join(" ") || "",
    email: user.email || "",
    phoneNumber: user.phoneNumber || "",
    bio: user.bio || "",
    name: user.name, // Keep existing fields to satisfy schema if needed
  };

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues,
  });

  async function onSubmit(data: ProfileFormValues) {
    setIsLoading(true);
    try {
      // Simulate API update
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log("Updated profile:", data);
      toast.success("Profile updated successfully!");
      setIsEditing(false); // Exit edit mode on success
    } catch (error) {
      toast.error("Failed to update profile.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        
        
        
         <Card className="border shadow-sm">
          <CardContent className="space-y-8 p-6">

            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-foreground">
                  Profile Information
                </h2>
                <p className="text-sm text-muted-foreground">
                  Update your personal and contact details
                </p>
              </div>
              {!isEditing && (
                <Button type="button" variant="outline" size="sm" onClick={() => setIsEditing(true)}>
                  <Pencil className="mr-2 h-4 w-4" />
                  Edit Profile
                </Button>
              )}
            </div>

            {/* Form Fields Wrapper */}
            <fieldset disabled={!isEditing} className="group space-y-8">
                {/* Contact Info */}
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
                            <Input {...field} disabled={true} className="bg-muted" /> 
                            {/* Email always disabled usually, or only admin can change */}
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
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                <hr />

                {/* Basic Info */}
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
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                </div>
            </fieldset>

            {/* Footer */}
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
