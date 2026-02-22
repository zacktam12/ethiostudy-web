import { useFormContext } from "react-hook-form";
import { CourseFormValues } from "@/features/courses/schemas";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, AlertCircle, BadgeCheck } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { FormField, FormItem, FormLabel, FormControl, FormDescription } from "@/components/ui/form";
import Image from "next/image";

export function PublishStep({ courseStatus }: { courseStatus?: string }) {
  const { watch, control } = useFormContext<CourseFormValues>();
  const values = watch();

  const isComplete = 
    values.title && 
    values.description && 
    values.category && 
    values.sections.length > 0 && 
    values.price >= 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold">
           {courseStatus === "PUBLISHED" ? "Course Published" : "Review and Submit"}
        </h2>
        <p className="text-muted-foreground">
          {courseStatus === "PUBLISHED" 
            ? "This course is currently live and available to students. Any changes you save here will be updated immediately."
            : "Review your course details. Once everything is ready, you can submit your course for admin review. It will become visible to students after approval."}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="pt-6">
          <CardHeader>
            <CardTitle>Course Preview</CardTitle>
            <CardDescription>How your course looks to students</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="aspect-video relative rounded-md overflow-hidden bg-muted">
                {values.thumbnail ? (
                    (values.thumbnail instanceof File) ? (
                        <img 
                            src={URL.createObjectURL(values.thumbnail)} 
                            alt="Course thumbnail" 
                            className="object-cover w-full h-full"
                        />
                    ) : (
                        <img 
                            src={values.thumbnail as string} 
                            alt="Course thumbnail" 
                            className="object-cover w-full h-full"
                        />
                    )
                ) : (
                    <div className="flex items-center justify-center h-full text-muted-foreground">
                        No Thumbnail
                    </div>
                )}
             </div>
             <div>
                <h3 className="font-bold text-lg">{values.title || "Untitled Course"}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2">{values.shortDescription || "No short description provided"}</p>
             </div>
             <div className="flex items-center gap-2">
                <Badge variant="secondary">{values.category || "Uncategorized"}</Badge>
                <span className="text-sm font-bold ml-auto">
                    {values.discountPrice ? (
                        <span className="flex items-center gap-2">
                            <span className="line-through text-muted-foreground text-xs">{values.price} ETB</span>
                            <span className="text-primary">{values.discountPrice} ETB</span>
                        </span>
                    ) : (
                        <span>{values.price > 0 ? `${values.price} ETB` : "Free"}</span>
                    )}
                </span>
             </div>
          </CardContent>
        </Card>

        <Card className="pt-6">
           <CardHeader>
             <CardTitle>{courseStatus === "PUBLISHED" ? "Course Status" : "Submission Checklist"}</CardTitle>
             <CardDescription>
               {courseStatus === "PUBLISHED" ? "Your course is currently live on the platform" : "Ensure you have everything ready"}
             </CardDescription>
           </CardHeader>
           <CardContent className="space-y-4">
              <div className="space-y-2">
                  <div className="flex items-center gap-2">
                      {values.title ? <CheckCircle2 className="h-4 w-4 text-green-500" /> : <AlertCircle className="h-4 w-4 text-amber-500" />}
                      <span className="text-sm">Course Title & Subtitle</span>
                  </div>
                  <div className="flex items-center gap-2">
                      {values.description ? <CheckCircle2 className="h-4 w-4 text-green-500" /> : <AlertCircle className="h-4 w-4 text-amber-500" />}
                      <span className="text-sm">Description</span>
                  </div>
                  <div className="flex items-center gap-2">
                      {values.sections.length > 0 ? <CheckCircle2 className="h-4 w-4 text-green-500" /> : <AlertCircle className="h-4 w-4 text-amber-500" />}
                      <span className="text-sm">Curriculum Content ({values.sections.length} sections)</span>
                  </div>
                  <div className="flex items-center gap-2">
                      {values.price !== undefined ? <CheckCircle2 className="h-4 w-4 text-green-500" /> : <AlertCircle className="h-4 w-4 text-amber-500" />}
                      <span className="text-sm">Pricing Set</span>
                  </div>
                  <div className="flex items-center gap-2">
                      {values.thumbnail ? <CheckCircle2 className="h-4 w-4 text-green-500" /> : <AlertCircle className="h-4 w-4 text-amber-500" />}
                      <span className="text-sm">Thumbnail Image</span>
                  </div>
              </div>
              
              {!isComplete && courseStatus !== "PUBLISHED" && (
                  <div className="bg-amber-500/10 text-amber-600 dark:text-amber-400 p-3 rounded-md text-sm mt-4">
                      Please complete all required fields before publishing.
                  </div>
              )}

              {/* Show the Visibility toggle for both Complete Drafts and Published courses */}
              {(isComplete || courseStatus === "PUBLISHED") && (
                  <FormField
                      control={control}
                      name="isPublished"
                      render={({ field }) => (
                          <FormItem className="flex flex-row items-center justify-between rounded-lg border border-border p-4 bg-muted/20 mt-4">
                          <div className="space-y-0.5">
                              <FormLabel className="text-base font-medium text-foreground flex items-center gap-2">
                                  <BadgeCheck className="w-4 h-4 text-primary" />
                                  Course Visibility
                              </FormLabel>
                              <FormDescription className="text-sm text-muted-foreground">
                                {field.value ? "Public: Your course will be visible to students." : "Private: Your course will be hidden from students."}
                              </FormDescription>
                          </div>
                          <FormControl>
                              <Switch
                              checked={field.value}
                              onCheckedChange={field.onChange}
                              />
                          </FormControl>
                          </FormItem>
                      )}
                  />
              )}
           </CardContent>
        </Card>
      </div>
    </div>
  );
}
