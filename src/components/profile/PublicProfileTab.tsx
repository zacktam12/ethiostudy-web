"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useEffect, useState } from "react";
import { Pencil, Loader2, Youtube, Github, Facebook, Instagram, Twitter, Linkedin, Globe, BookOpen } from "lucide-react";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useCurrentUser } from "@/features/auth/hooks/useCurrentUser";
// import { useUpdateTeacherProfile } from "@/features/teacher/hooks/useUpdateTeacherProfile";

const publicProfileSchema = z.object({
  headline: z.string().max(100, "Headline must be 100 characters or less").optional(),
  bio: z.string().max(1000, "Bio must be 1000 characters or less").optional(),
  expertise: z.string().optional(), // Comma separated for now
  website: z.string().url("Invalid URL").optional().or(z.literal("")),
  twitter: z.string().url("Invalid URL").optional().or(z.literal("")),
  linkedin: z.string().url("Invalid URL").optional().or(z.literal("")),
  youtube: z.string().url("Invalid URL").optional().or(z.literal("")),
  github: z.string().url("Invalid URL").optional().or(z.literal("")),
  facebook: z.string().url("Invalid URL").optional().or(z.literal("")),
  instagram: z.string().url("Invalid URL").optional().or(z.literal("")),
});

export function PublicProfileTab() {
  const { data: user } = useCurrentUser();
  // const updateProfile = useUpdateTeacherProfile();
  const teacherProfile = user?.teacherProfile;

  const form = useForm<z.infer<typeof publicProfileSchema>>({
    resolver: zodResolver(publicProfileSchema),
    defaultValues: {
      headline: teacherProfile?.headline || "",
      bio: teacherProfile?.bio || "",
      expertise: teacherProfile?.expertise?.join(", ") || "",
      website: (teacherProfile?.socialLinks as any)?.website || "",
      twitter: (teacherProfile?.socialLinks as any)?.twitter || "",
      linkedin: (teacherProfile?.socialLinks as any)?.linkedin || "",
      youtube: (teacherProfile?.socialLinks as any)?.youtube || "",
      github: (teacherProfile?.socialLinks as any)?.github || "",
      facebook: (teacherProfile?.socialLinks as any)?.facebook || "",
      instagram: (teacherProfile?.socialLinks as any)?.instagram || "",
    },
  });

  // Sync with user data when it loads
  useEffect(() => {
    if (teacherProfile) {
      form.reset({
        headline: teacherProfile.headline || "",
        bio: teacherProfile.bio || "",
        expertise: teacherProfile.expertise?.join(", ") || "",
        website: (teacherProfile.socialLinks as any)?.website || "",
        twitter: (teacherProfile.socialLinks as any)?.twitter || "",
        linkedin: (teacherProfile.socialLinks as any)?.linkedin || "",
        youtube: (teacherProfile.socialLinks as any)?.youtube || "",
        github: (teacherProfile.socialLinks as any)?.github || "",
        facebook: (teacherProfile.socialLinks as any)?.facebook || "",
        instagram: (teacherProfile.socialLinks as any)?.instagram || "",
      });
    }
  }, [teacherProfile, form]);

  const [isEditing, setIsEditing] = useState(false);

  async function onSubmit(values: z.infer<typeof publicProfileSchema>) {
    const socialLinks: Record<string, string> = {};
    if (values.website) socialLinks.website = values.website;
    if (values.twitter) socialLinks.twitter = values.twitter;
    if (values.linkedin) socialLinks.linkedin = values.linkedin;
    if (values.youtube) socialLinks.youtube = values.youtube;
    if (values.github) socialLinks.github = values.github;
    if (values.facebook) socialLinks.facebook = values.facebook;
    if (values.instagram) socialLinks.instagram = values.instagram;

    // updateProfile.mutate({
    //   headline: values.headline,
    //   bio: values.bio,
    //   expertise: values.expertise ? values.expertise.split(",").map(s => s.trim()).filter(Boolean) : [],
    //   socialLinks,
    // }, {
    //   onSuccess: () => {
    //     setIsEditing(false);
    //   }
    // });
  }

  return (
    <Card className="pt-6">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="space-y-1">
          <CardTitle>Public Profile</CardTitle>
          <CardDescription>Information visible to other users.</CardDescription>
        </div>
        {!isEditing && (
           <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
             <Pencil className="mr-2 h-4 w-4" />
             Edit Public Profile
           </Button>
        )}
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
           <fieldset disabled={!isEditing} className="group space-y-4">
            <div className="grid gap-6 md:grid-cols-2">
              <FormField
                control={form.control}
                name="headline"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Headline</FormLabel>
                    <FormControl>
                      <Input placeholder="Instructor & Software Engineer" {...field} className="group-disabled:bg-muted/50 group-disabled:text-muted-foreground" />
                    </FormControl>
                    <FormDescription>A short description of what you do.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="expertise"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2">
                       <BookOpen className="h-4 w-4" />
                       Expertise
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="Next.js, React, Tailwind (comma separated)" {...field} className="group-disabled:bg-muted/50 group-disabled:text-muted-foreground" />
                    </FormControl>
                    <FormDescription>Skills shown on your profile.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="bio"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Bio</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Tell us about yourself..." 
                      className="min-h-[120px] resize-none group-disabled:bg-muted/50 group-disabled:text-muted-foreground" 
                      {...field} 
                    />
                  </FormControl>
                  <FormDescription>Your professional biography.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="space-y-4">
              <h3 className="text-sm font-medium flex items-center gap-2">
                <Globe className="h-4 w-4" />
                Social Links
              </h3>
              
              <div className="grid gap-4 md:grid-cols-2">
                 <FormField
                  control={form.control}
                  name="website"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <Globe className="h-4 w-4 text-muted-foreground" />
                        Website
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="https://example.com" {...field} className="group-disabled:bg-muted/50 group-disabled:text-muted-foreground" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="twitter"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <Twitter className="h-4 w-4 text-[#1DA1F2]" />
                        Twitter
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="https://twitter.com/username" {...field} className="group-disabled:bg-muted/50 group-disabled:text-muted-foreground" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="linkedin"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <Linkedin className="h-4 w-4 text-[#0A66C2]" />
                        LinkedIn
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="https://linkedin.com/in/username" {...field} className="group-disabled:bg-muted/50 group-disabled:text-muted-foreground" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="github"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <Github className="h-4 w-4" />
                        Github
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="https://github.com/username" {...field} className="group-disabled:bg-muted/50 group-disabled:text-muted-foreground" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="youtube"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <Youtube className="h-4 w-4 text-[#FF0000]" />
                        YouTube
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="https://youtube.com/@c/channel" {...field} className="group-disabled:bg-muted/50 group-disabled:text-muted-foreground" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="facebook"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <Facebook className="h-4 w-4 text-[#1877F2]" />
                        Facebook
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="https://facebook.com/username" {...field} className="group-disabled:bg-muted/50 group-disabled:text-muted-foreground" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="instagram"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <Instagram className="h-4 w-4 text-[#E4405F]" />
                        Instagram
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="https://instagram.com/username" {...field} className="group-disabled:bg-muted/50 group-disabled:text-muted-foreground" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
            </fieldset>

            {/* {isEditing && (
              <div className="flex justify-end gap-2">
                 <Button type="button" variant="ghost" onClick={() => setIsEditing(false)} disabled={updateProfile.isPending}>
                   Cancel
                 </Button>
                 <Button type="submit" disabled={updateProfile.isPending}>
                   {updateProfile.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                   Save Changes
                 </Button>
              </div>
            )} */}

          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
