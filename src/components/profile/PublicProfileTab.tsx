"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useEffect, useState } from "react";
import { 
  Pencil, 
  Loader2, 
  Youtube, 
  Github, 
  Facebook, 
  Instagram, 
  Twitter, 
  Linkedin, 
  Globe, 
  BookOpen,
  Check,
  X,
  Award,
  Link2,
  UserCircle,
  Mail
} from "lucide-react";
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
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useCurrentUser } from "@/features/auth/hooks/useCurrentUser";
import { useUpdateTeacherProfile } from "@/features/teacher/hooks/useUpdateTeacherProfile";
import { TagInput } from "@/components/ui/tag-input";

const publicProfileSchema = z.object({
  headline: z.string().max(100, "Headline must be 100 characters or less").optional(),
  bio: z.string().max(1000, "Bio must be 1000 characters or less").optional(),
  expertise: z.array(z.string()).optional(),
  website: z.string().url("Invalid URL").optional().or(z.literal("")),
  twitter: z.string().url("Invalid URL").optional().or(z.literal("")),
  linkedin: z.string().url("Invalid URL").optional().or(z.literal("")),
  youtube: z.string().url("Invalid URL").optional().or(z.literal("")),
  github: z.string().url("Invalid URL").optional().or(z.literal("")),
  facebook: z.string().url("Invalid URL").optional().or(z.literal("")),
  instagram: z.string().url("Invalid URL").optional().or(z.literal("")),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
});

export function PublicProfileTab() {
  const { data: user } = useCurrentUser();
  const updateProfile = useUpdateTeacherProfile();
  const [isEditing, setIsEditing] = useState(false);
  
  const teacherProfile = user?.teacherProfile;

  const form = useForm<z.infer<typeof publicProfileSchema>>({
    resolver: zodResolver(publicProfileSchema),
    defaultValues: {
      headline: teacherProfile?.headline || "",
      bio: teacherProfile?.bio || "",
      expertise: teacherProfile?.expertise || [],
      website: (teacherProfile?.socialLinks as any)?.website || "",
      twitter: (teacherProfile?.socialLinks as any)?.twitter || "",
      linkedin: (teacherProfile?.socialLinks as any)?.linkedin || "",
      youtube: (teacherProfile?.socialLinks as any)?.youtube || "",
      github: (teacherProfile?.socialLinks as any)?.github || "",
      facebook: (teacherProfile?.socialLinks as any)?.facebook || "",
      instagram: (teacherProfile?.socialLinks as any)?.instagram || "",
      email: (teacherProfile?.socialLinks as any)?.email || "",
    },
  });

  useEffect(() => {
    if (teacherProfile) {
      form.reset({
        headline: teacherProfile.headline || "",
        bio: teacherProfile.bio || "",
        expertise: teacherProfile.expertise || [],
        website: (teacherProfile.socialLinks as any)?.website || "",
        twitter: (teacherProfile.socialLinks as any)?.twitter || "",
        linkedin: (teacherProfile.socialLinks as any)?.linkedin || "",
        youtube: (teacherProfile.socialLinks as any)?.youtube || "",
        github: (teacherProfile.socialLinks as any)?.github || "",
        facebook: (teacherProfile.socialLinks as any)?.facebook || "",
        instagram: (teacherProfile.socialLinks as any)?.instagram || "",
        email: (teacherProfile.socialLinks as any)?.email || "",
      });
    }
  }, [teacherProfile, form]);

  async function onSubmit(values: z.infer<typeof publicProfileSchema>) {
    const socialLinks: Record<string, string> = {};
    if (values.website) socialLinks.website = values.website;
    if (values.twitter) socialLinks.twitter = values.twitter;
    if (values.linkedin) socialLinks.linkedin = values.linkedin;
    if (values.youtube) socialLinks.youtube = values.youtube;
    if (values.github) socialLinks.github = values.github;
    if (values.facebook) socialLinks.facebook = values.facebook;
    if (values.instagram) socialLinks.instagram = values.instagram;
    if (values.email) socialLinks.email = values.email;

    updateProfile.mutate({
      headline: values.headline,
      bio: values.bio,
      expertise: values.expertise || [],
      socialLinks,
    }, {
      onSuccess: () => {
        setIsEditing(false);
      }
    });
  }

  const handleCancel = () => {
    form.reset();
    setIsEditing(false);
  };

  const socialPlatforms = [
    { name: "website", icon: Globe, placeholder: "https://example.com", color: "text-muted-foreground" },
    { name: "twitter", icon: Twitter, placeholder: "https://twitter.com/username", color: "text-[#1DA1F2]" },
    { name: "linkedin", icon: Linkedin, placeholder: "https://linkedin.com/in/username", color: "text-[#0A66C2]" },
    { name: "github", icon: Github, placeholder: "https://github.com/username", color: "text-foreground" },
    { name: "youtube", icon: Youtube, placeholder: "https://youtube.com/@channel", color: "text-[#FF0000]" },
    { name: "facebook", icon: Facebook, placeholder: "https://facebook.com/username", color: "text-[#1877F2]" },
    { name: "instagram", icon: Instagram, placeholder: "https://instagram.com/username", color: "text-[#E4405F]" },
  ];

  return (
    <Card className="border-border/50">
      <CardHeader className="border-b border-border/50 bg-muted/20 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
              <Globe className="h-4 w-4 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg font-semibold">Public Profile</CardTitle>
              <CardDescription>Information visible to other users on the platform</CardDescription>
            </div>
          </div>
          {!isEditing && (
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setIsEditing(true)}
              className="gap-2"
            >
              <Pencil className="h-4 w-4" />
              Edit Profile
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent className="p-6">
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <fieldset disabled={!isEditing} className="space-y-8">
              {/* Profile Header Preview */}
              {!isEditing && teacherProfile?.headline && (
                <div className="bg-muted/30 rounded-lg p-4 border border-border/50">
                  <div className="flex items-start gap-3">
                    <UserCircle className="h-10 w-10 text-primary/60" />
                    <div>
                      <h3 className="font-semibold text-foreground">{teacherProfile.headline}</h3>
                      <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{teacherProfile.bio}</p>
                      {teacherProfile.expertise && teacherProfile.expertise.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {teacherProfile.expertise.slice(0, 3).map((skill, i) => (
                            <Badge key={i} variant="secondary" className="bg-muted text-xs">
                              {skill}
                            </Badge>
                          ))}
                          {teacherProfile.expertise.length > 3 && (
                            <Badge variant="secondary" className="bg-muted text-xs">
                              +{teacherProfile.expertise.length - 3}
                            </Badge>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Headline & Expertise */}
              <div className="grid gap-6 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="headline"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <UserCircle className="h-4 w-4 text-muted-foreground" />
                        Professional Headline
                      </FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="e.g., Senior Software Engineer & Instructor" 
                          {...field} 
                          value={field.value || ""}
                          className="disabled:bg-muted/50 disabled:text-muted-foreground"
                          disabled={!isEditing}
                        />
                      </FormControl>
                      <FormDescription>
                        A brief title that describes your profession
                      </FormDescription>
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
                        <Award className="h-4 w-4 text-muted-foreground" />
                        Areas of Expertise
                      </FormLabel>
                      <FormControl>
                        <TagInput 
                          placeholder="Add skills (press Enter)" 
                          tags={field.value || []}
                          setTags={(newTags) => {
                            field.onChange(typeof newTags === 'function' ? newTags(field.value || []) : newTags);
                          }}
                          disabled={!isEditing}
                          className="disabled:bg-muted/50 disabled:text-muted-foreground"
                        />
                      </FormControl>
                      <FormDescription>
                        Skills and topics you specialize in
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Bio */}
              <FormField
                control={form.control}
                name="bio"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Biography</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Tell your story, experience, and teaching philosophy..." 
                        className="min-h-[150px] resize-none disabled:bg-muted/50 disabled:text-muted-foreground"
                        {...field} 
                        value={field.value || ""}
                        disabled={!isEditing}
                      />
                    </FormControl>
                    <FormDescription>
                      Your professional background and what students can expect
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Separator />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2">
                       <Mail className="h-4 w-4 text-primary" />
                       Public Contact Email
                    </FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="contact@example.com" 
                        {...field} 
                        value={field.value || ""}
                        className="disabled:bg-muted/50 disabled:text-muted-foreground"
                        disabled={!isEditing}
                      />
                    </FormControl>
                    <FormDescription>
                      An email address where students or clients can reach out to you directly
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Social Links */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Link2 className="h-4 w-4 text-muted-foreground" />
                  <h3 className="text-sm font-medium text-foreground">Social Media & Links</h3>
                </div>
                
                <div className="grid gap-4 md:grid-cols-2">
                  {socialPlatforms.map(({ name, icon: Icon, placeholder, color }) => (
                    <FormField
                      key={name}
                      control={form.control}
                      name={name as any}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2 capitalize">
                            <Icon className={`h-4 w-4 ${color}`} />
                            {name}
                          </FormLabel>
                          <FormControl>
                            <Input 
                              placeholder={placeholder} 
                              {...field} 
                              value={field.value || ""}
                              className="disabled:bg-muted/50 disabled:text-muted-foreground"
                              disabled={!isEditing}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  ))}
                </div>
              </div>
            </fieldset>

            {/* Form Actions */}
            {isEditing && (
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-border/50">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={handleCancel}
                  disabled={updateProfile.isPending}
                  className="gap-2"
                >
                  <X className="h-4 w-4" />
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  disabled={updateProfile.isPending}
                  className="gap-2"
                >
                  {updateProfile.isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Check className="h-4 w-4" />
                  )}
                  Save Changes
                </Button>
              </div>
            )}
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}