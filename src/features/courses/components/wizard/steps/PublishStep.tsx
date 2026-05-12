import { useFormContext } from "react-hook-form";
import { CourseFormValues } from "@/features/courses/schemas";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, AlertCircle, Rocket, Send } from "lucide-react";
import { getFileUrl } from "@/lib/utils";

export function PublishStep({ courseStatus }: { courseStatus?: string }) {
  const { watch } = useFormContext<CourseFormValues>();
  const values = watch();

  const missingFields: string[] = [];
  if (!values.title) missingFields.push("Course title");
  if (!values.thumbnail) missingFields.push("Course thumbnail");
  if (!values.educationalLevel) missingFields.push("Educational level");
  if (!values.category) missingFields.push("Course category");
  
  const hasSections = values.sections && values.sections.length > 0;
  if (!hasSections) missingFields.push("At least one section");
  
  const hasLessons = hasSections && values.sections.every(s => s.lessons && s.lessons.length > 0);
  if (hasSections && !hasLessons) missingFields.push("All sections must have lessons");

  const isComplete = missingFields.length === 0;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Premium Header Card */}
      <Card className="border-0 shadow-md bg-gradient-to-br from-primary/10 via-background to-background relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
          <Rocket className="w-48 h-48" />
        </div>
        <CardHeader className="p-6 sm:p-8 pb-6">
          <CardTitle className="text-2xl sm:text-3xl font-bold flex items-center gap-3">
            <div className="p-2.5 bg-primary/20 rounded-xl">
              <Send className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
            </div>
            {courseStatus === "PUBLISHED"
              ? "Course Published"
              : "Review & Publish"}
          </CardTitle>
          <CardDescription className="text-sm sm:text-base max-w-2xl mt-2 leading-relaxed">
            {courseStatus === "PUBLISHED"
              ? "This course is currently live and available to students. Any changes you save here will be updated immediately."
              : "Review your course details and ensure your checklist is complete. Once everything is ready, submit your course for admin review to go live!"}
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border border-border/50 shadow-sm overflow-hidden flex flex-col">
          <div className="bg-muted/30 px-6 py-4 border-b border-border/50">
            <CardTitle className="text-lg font-semibold">Course Preview</CardTitle>
            <CardDescription className="text-sm">How your course looks to students</CardDescription>
          </div>
          <CardContent className="p-6 flex-1 flex flex-col gap-5">
            <div className="aspect-video relative rounded-lg overflow-hidden bg-muted border border-border/50 shadow-sm">
              {values.thumbnail ? (
                values.thumbnail instanceof File ? (
                  <img
                    src={URL.createObjectURL(values.thumbnail)}
                    alt="Course thumbnail"
                    className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <img
                    src={getFileUrl(values.thumbnail as string)}
                    alt="Course thumbnail"
                    className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
                  />
                )
              ) : (
                <div className="flex items-center justify-center h-full text-muted-foreground/60 bg-muted/50">
                  <span className="text-sm font-medium">No Thumbnail Provided</span>
                </div>
              )}
            </div>
            
            <div className="space-y-1">
              <h3 className="font-bold text-xl leading-tight">
                {values.title || "Untitled Course"}
              </h3>
              <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                {values.shortDescription || "No short description provided"}
              </p>
            </div>
            
            <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
              <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 border-0">
                {values.category || "Uncategorized"}
              </Badge>
              <div className="text-right">
                {values.discountPrice ? (
                  <div className="flex flex-col items-end">
                    <span className="text-lg font-bold text-primary">
                      {values.discountPrice} ETB
                    </span>
                    <span className="line-through text-muted-foreground text-xs font-medium">
                      {values.price} ETB
                    </span>
                  </div>
                ) : (
                  <span className="text-lg font-bold">
                    {values.price > 0 ? `${values.price} ETB` : "Free"}
                  </span>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border/50 shadow-sm overflow-hidden flex flex-col">
          <div className="bg-muted/30 px-6 py-4 border-b border-border/50">
            <CardTitle className="text-lg font-semibold">
              {courseStatus === "PUBLISHED"
                ? "Course Status"
                : "Submission Checklist"}
            </CardTitle>
            <CardDescription className="text-sm">
              {courseStatus === "PUBLISHED"
                ? "Your course is currently live on the platform"
                : "Ensure you have all required elements ready"}
            </CardDescription>
          </div>
          <CardContent className="p-6 flex-1 flex flex-col">
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-3 rounded-lg border border-border/50 bg-background/50 transition-colors hover:bg-muted/30">
                {values.title ? (
                  <div className="mt-0.5 rounded-full bg-emerald-100 p-1 dark:bg-emerald-500/20">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  </div>
                ) : (
                  <div className="mt-0.5 rounded-full bg-amber-100 p-1 dark:bg-amber-500/20">
                    <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  </div>
                )}
                <div>
                    <span className="text-sm font-semibold">Course Identity</span>
                    <p className="text-xs text-muted-foreground mt-0.5">Title and category provided</p>
                </div>
              </div>



              <div className="flex items-start gap-3 p-3 rounded-lg border border-border/50 bg-background/50 transition-colors hover:bg-muted/30">
                {(values.sections?.length || 0) > 0 ? (
                  <div className="mt-0.5 rounded-full bg-emerald-100 p-1 dark:bg-emerald-500/20">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  </div>
                ) : (
                  <div className="mt-0.5 rounded-full bg-amber-100 p-1 dark:bg-amber-500/20">
                    <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  </div>
                )}
                <div>
                    <span className="text-sm font-semibold">Curriculum Content</span>
                    <p className="text-xs text-muted-foreground mt-0.5">{(values.sections?.length || 0)} sections built</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-lg border border-border/50 bg-background/50 transition-colors hover:bg-muted/30">
                {values.price !== undefined ? (
                  <div className="mt-0.5 rounded-full bg-emerald-100 p-1 dark:bg-emerald-500/20">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  </div>
                ) : (
                  <div className="mt-0.5 rounded-full bg-amber-100 p-1 dark:bg-amber-500/20">
                    <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  </div>
                )}
                <div>
                    <span className="text-sm font-semibold">Pricing Strategy</span>
                    <p className="text-xs text-muted-foreground mt-0.5">Course price is configured</p>
                </div>
              </div>



              <div className="flex items-start gap-3 p-3 rounded-lg border border-border/50 bg-background/50 transition-colors hover:bg-muted/30">
                {values.thumbnail ? (
                  <div className="mt-0.5 rounded-full bg-emerald-100 p-1 dark:bg-emerald-500/20">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  </div>
                ) : (
                  <div className="mt-0.5 rounded-full bg-amber-100 p-1 dark:bg-amber-500/20">
                    <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  </div>
                )}
                <div>
                    <span className="text-sm font-semibold">Thumbnail Media</span>
                    <p className="text-xs text-muted-foreground mt-0.5">Course image provided</p>
                </div>
              </div>
            </div>

            {!isComplete && courseStatus !== "PUBLISHED" && (
              <div className="mt-auto pt-6">
                <div className="bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 text-amber-800 dark:text-amber-400 p-5 rounded-xl text-sm space-y-3">
                    <div className="flex items-center gap-3 font-semibold text-base">
                        <AlertCircle className="w-5 h-5 shrink-0" />
                        <span>Submission Blocked</span>
                    </div>
                    <p className="opacity-90">Please resolve the following requirements before submitting your course:</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 ml-1">
                        {missingFields.map((field, idx) => (
                            <li key={idx} className="flex items-center gap-2">
                                <div className="w-1 h-1 rounded-full bg-amber-500" />
                                {field}
                            </li>
                        ))}
                    </ul>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
