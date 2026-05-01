"use client";

import { useFormContext } from "react-hook-form";
import {
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { RichTextEditor } from "@/components/ui/rich-text-editor";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Video, ImageIcon, FileSignature } from "lucide-react";
import { FileUpload } from "@/components/ui/file-upload";
import { toast } from "sonner";
import { getFileUrl } from "@/lib/utils";

export function CourseDetailsStep() {
  const { control } = useFormContext();

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Premium Header Card */}
      <Card className="border-0 shadow-md bg-gradient-to-br from-primary/10 via-background to-background relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
          <FileSignature className="w-48 h-48" />
        </div>
        <CardHeader className="p-6 sm:p-8 pb-6">
          <CardTitle className="text-2xl sm:text-3xl font-bold flex items-center gap-3">
            <div className="p-2.5 bg-primary/20 rounded-xl">
              <FileText className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
            </div>
            Course Identity & Media
          </CardTitle>
          <CardDescription className="text-sm sm:text-base max-w-2xl mt-2 leading-relaxed">
            Craft a compelling description and upload high-quality media to showcase your course. A strong identity helps students understand exactly what they'll learn and why they should enroll.
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Course Description Card */}
      <Card className="border border-border/50 shadow-sm overflow-hidden">
        <div className="bg-muted/30 px-6 py-4 border-b border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <CardTitle className="text-lg font-semibold">Course Description</CardTitle>
            <CardDescription className="text-sm">
              Detailed overview of your curriculum and teaching approach.
            </CardDescription>
          </div>
        </div>
        
        <CardContent className="p-6 sm:p-8">

        <FormField
          control={control}
          name="description"
          render={({ field }) => {
            return (
              <FormItem>
                <div className="flex items-center justify-between mb-2">
                  <FormLabel className="text-sm font-medium text-foreground">
                    Full Description
                  </FormLabel>
                  <span className="text-xs text-muted-foreground">
                    {field.value?.length || 0}/2000
                  </span>
                </div>

                <RichTextEditor
                  value={field.value}
                  onChange={field.onChange}
                  placeholder="Write a comprehensive description that covers what students will learn, why it's valuable, and who it's for."
                  minHeight="min-h-[400px]"
                />

                <div className="text-xs text-muted-foreground space-y-2 mt-2">
                  <span className="font-medium text-foreground block">
                    Recommended structure:
                  </span>
                  <ul className="list-disc pl-4 space-y-1">
                    <li>What students will learn (key skills & knowledge)</li>
                    <li>
                      Why this course is valuable (career, personal growth)
                    </li>
                    <li>Who this course is for (target audience)</li>
                    <li>What makes your teaching approach unique</li>
                  </ul>
                </div>
                <FormMessage />
              </FormItem>
            );
          }}
        />
        </CardContent>
      </Card>

      {/* Course Media Card */}
      <Card className="border border-border/50 shadow-sm overflow-hidden">
        <div className="bg-muted/30 px-6 py-4 border-b border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <ImageIcon className="h-5 w-5 text-primary" />
                Course Media
            </CardTitle>
            <CardDescription className="text-sm">
              Add visual elements that showcase your course quality.
            </CardDescription>
          </div>
        </div>
        
        <CardContent className="p-6 sm:p-8">


        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Thumbnail Upload */}
          <FormField
            control={control}
            name="thumbnail"
            render={({ field }) => (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <FormLabel className="text-sm font-medium text-foreground">
                    Course Thumbnail
                  </FormLabel>
                  <span className="text-xs bg-destructive/10 text-destructive px-2 py-0.5 rounded-full font-medium">
                    Required
                  </span>
                </div>

                <FileUpload
                  onUpload={(url, file) => {
                    // Store the raw File object for the wizard to upload during save
                    field.onChange(file);
                    toast.success("Thumbnail ready for saving");
                  }}
                  value={getFileUrl(field.value)}
                  accept={{ "image/*": [] }}
                  type="image"
                  label="Upload Thumbnail"
                  description="1280×720px • JPG, PNG • Max 3MB"
                  maxSize={3 * 1024 * 1024}
                />

                <p className="text-xs text-muted-foreground mt-3 flex items-center gap-1.5">
                  High-quality thumbnails increase click-through rates by 35%
                </p>
                <FormMessage />
              </div>
            )}
          />

          {/* Promo Video */}
          <FormField
            control={control}
            name="promoVideo"
            render={({ field }) => (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <FormLabel className="text-sm font-medium text-foreground">
                    Promo Video
                  </FormLabel>
                  <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full font-medium">
                    Recommended
                  </span>
                </div>

                <FileUpload
                  onUpload={(url, file) => {
                    // Store the raw File object
                    field.onChange(file);
                    toast.success("Promo video ready for saving");
                  }}
                  value={getFileUrl(field.value)}
                  accept={{ "video/*": [] }}
                  type="video"
                  label="Upload Promo Video"
                  description="30-60 second preview (max 150MB)"
                  maxSize={150 * 1024 * 1024}
                />

                <FormMessage />
                <div className="flex items-start gap-2 p-3 bg-primary/5 rounded-lg">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-primary">
                      Why add a promo video?
                    </p>
                    <p className="text-[10px] text-primary/80 leading-relaxed">
                      Courses with promo videos receive 5x more enrollments and
                      help students make confident decisions.
                    </p>
                  </div>
                </div>
              </div>
            )}
          />
        </div>
        </CardContent>
      </Card>
    </div>
  );
}
