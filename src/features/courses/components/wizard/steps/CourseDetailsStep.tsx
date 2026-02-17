"use client";

import { useFormContext } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { RichTextEditor } from "@/components/ui/rich-text-editor";
import { FileText, Video, Upload, Play } from "lucide-react";
import { FileUpload } from "@/components/ui/file-upload";
import { toast } from "sonner";

export function CourseDetailsStep() {
  const { control } = useFormContext();

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      
      {/* Course Description Card */}
      <div className="bg-card rounded-xl border border-border p-6 space-y-6">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <FileText className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-foreground">Course Description</h3>
            <p className="text-sm text-muted-foreground">
              Help students understand what they'll learn and why they should enroll
            </p>
          </div>
        </div>

        <Separator />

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
                <span className="font-medium text-foreground block">Recommended structure:</span>
                <ul className="list-disc pl-4 space-y-1">
                  <li>What students will learn (key skills & knowledge)</li>
                  <li>Why this course is valuable (career, personal growth)</li>
                  <li>Who this course is for (target audience)</li>
                  <li>What makes your teaching approach unique</li>
                </ul>
              </div>
              <FormMessage />
            </FormItem>
          )}}
        />
      </div>

      {/* Course Media Card */}
      <div className="bg-card rounded-xl border border-border p-6 space-y-6">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-course-skill/10 flex items-center justify-center flex-shrink-0">
            <Video className="w-5 h-5 text-course-skill" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-foreground">Course Media</h3>
            <p className="text-sm text-muted-foreground">
              Add visual elements that showcase your course quality
            </p>
          </div>
        </div>

        <Separator />
        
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
                        field.onChange(file);
                        toast.success("Thumbnail uploaded");
                    }}
                    value={field.value}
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
                            field.onChange(file);
                            toast.success("Promo video uploaded");
                        }}
                        value={field.value}
                        accept={{ "video/*": [] }}
                        type="video"
                        label="Upload Promo Video"
                        description="30-60 second preview (max 100MB)"
                        maxSize={100 * 1024 * 1024}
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
      </div>
    </div>
  );
}