"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState } from "react";
import { CircleHelp, Pencil, Loader2 } from "lucide-react";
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
// Textarea missing, using native or input
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const publicProfileSchema = z.object({
  headline: z.string().max(100, "Headline must be 100 characters or less").optional(),
  website: z.string().url("Invalid URL").optional().or(z.literal("")),
  twitter: z.string().url("Invalid URL").optional().or(z.literal("")),
  linkedin: z.string().url("Invalid URL").optional().or(z.literal("")),
});

export function PublicProfileTab() {
  const form = useForm<z.infer<typeof publicProfileSchema>>({
    resolver: zodResolver(publicProfileSchema),
    defaultValues: {
      headline: "",
      website: "",
      twitter: "",
      linkedin: "",
    },
  });

  const [isEditing, setIsEditing] = useState(false);

  async function onSubmit(values: z.infer<typeof publicProfileSchema>) {
    console.log(values);
    // TODO: Implement profile update logic
    setIsEditing(false);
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

            <div className="grid gap-4 md:grid-cols-2">
                 <FormField
                  control={form.control}
                  name="website"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Website</FormLabel>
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
                      <FormLabel>Twitter</FormLabel>
                      <FormControl>
                        <Input placeholder="https://twitter.com/username" {...field} className="group-disabled:bg-muted/50 group-disabled:text-muted-foreground" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
            </div>
             <FormField
              control={form.control}
              name="linkedin"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>LinkedIn</FormLabel>
                  <FormControl>
                    <Input placeholder="https://linkedin.com/in/username" {...field} className="group-disabled:bg-muted/50 group-disabled:text-muted-foreground" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            </fieldset>

            {isEditing && (
              <div className="flex justify-end gap-2">
                 <Button type="button" variant="ghost" onClick={() => setIsEditing(false)}>Cancel</Button>
                 <Button type="submit">Save Changes</Button>
              </div>
            )}
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
