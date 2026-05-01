"use client";

import { useState, useRef, useEffect } from "react";
import { useForm, FormProvider, Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  DollarSign,
  LayoutDashboard,
  Lightbulb,
  List,
  Send,
  Trash2,
  ArrowLeft,
} from "lucide-react";
import {
  courseSchema,
  CourseFormValues,
  defaultCourseValues,
} from "@/features/courses/schemas";
import { CourseStructureStep } from "./steps/CourseStructureStep";
import { CourseDetailsStep } from "./steps/CourseDetailsStep";
import { LearnerObjectivesStep } from "./steps/LearnerObjectivesStep";
import { toast } from "sonner";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { CurriculumStep } from "./steps/CurriculumStep";
import { FinalAssessmentStep } from "@/features/courses/components/wizard/steps/FinalAssessmentStep";
import { PricingStep } from "./steps/PricingStep";
import { PublishStep } from "./steps/PublishStep";
import { useCreateCourse } from "@/features/courses/hooks/useCreateCourse";
import { useUpdateCourse } from "@/features/courses/hooks/useUpdateCourse";
import { usePublishCourse } from "@/features/courses/hooks/usePublishCourse";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useRouter } from "next/navigation";

const steps = [
  {
    id: "structure",
    title: "Course Structure",
    component: CourseStructureStep,
  },
  { id: "details", title: "Course Details", component: CourseDetailsStep },
  {
    id: "objectives",
    title: "Learner Objectives",
    component: LearnerObjectivesStep,
  },
  { id: "curriculum", title: "Curriculum", component: CurriculumStep },
  {
    id: "final-assessment",
    title: "Final Assessment",
    component: FinalAssessmentStep,
  },
  { id: "pricing", title: "Pricing", component: PricingStep },
  { id: "publish", title: "Publish", component: PublishStep },
];

interface CourseCreationWizardProps {
  mode?: "create" | "update";
  courseId?: string;
  initialData?: Partial<CourseFormValues>;
  courseStatus?: string;
}

export function CourseCreationWizard({
  mode = "create",
  courseId,
  initialData,
  courseStatus,
}: CourseCreationWizardProps) {
  const router = useRouter();
  const [createdCourseId, setCreatedCourseId] = useState<string | null>(null);

  // Use either the prop id (edit mode) or the locally created id (create flow)
  const activeCourseId = courseId || createdCourseId;

  const [currentStep, setCurrentStep] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const { mutateAsync: createCourse } = useCreateCourse();
  const { mutateAsync: updateCourse } = useUpdateCourse();
  const { mutateAsync: publishCourse, isPending: isPublishing } =
    usePublishCourse();

  const handleSubmitForReview = async () => {
    if (!activeCourseId) return;
    try {
      await publishCourse(activeCourseId);
      router.push("/instructor/courses");
    } catch {
      // error handling inside hook
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo(0, 0);
    }
  }, [currentStep]);

  const methods = useForm<CourseFormValues>({
    resolver: zodResolver(courseSchema) as Resolver<CourseFormValues>,
    defaultValues:
      mode === "update" && initialData
        ? { ...defaultCourseValues, ...initialData }
        : defaultCourseValues,
    mode: "onChange",
  });

  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    if (mode === "update" && initialData && !initialized) {
      methods.reset({ ...defaultCourseValues, ...initialData });
      setInitialized(true);
    }
  }, [mode, initialData, methods, initialized]);

  const {
    trigger,
    getValues,
    formState: { isValid, isDirty },
  } = methods;

  const getFieldsForStep = (step: number): (keyof CourseFormValues)[] => {
    if (step === 0)
      return [
        "title",
        "shortDescription",
        "category",
        "educationalLevel",
        "gradeLevel",
        "language",
      ];
    if (step === 1) return ["description", "thumbnail", "promoVideo"];
    if (step === 2) return ["objectives", "requirements"];
    if (step === 3) return ["sections"];
    if (step === 5) return ["price", "discountPrice"];
    return [];
  };

  const nextStep = async () => {
    const fieldsToValidate = getFieldsForStep(currentStep);
    const isStepValid = await trigger(fieldsToValidate as any);

    if (isStepValid) {
      if (currentStep === 2 && !activeCourseId) {
        setIsSaving(true);
        try {
          const newCourse = await createCourse(getValues());
          if (newCourse && (newCourse.id || newCourse.data?.id)) {
            const newId = newCourse.id || newCourse.data?.id;
            setCreatedCourseId(newId);
            window.history.replaceState(
              null,
              "",
              `/instructor/courses/${newId}/edit`,
            );
          }
        } catch (error) {
          setIsSaving(false);
          console.error(error);
          return;
        }
        setIsSaving(false);
        setLastSaved(new Date());
      } else if (activeCourseId && isDirty) {
        // Auto-save on every step transition if we have a course ID AND changes
        setIsSaving(true);
        try {
          await updateCourse({ id: activeCourseId, data: getValues() });
          setLastSaved(new Date());
          methods.reset(getValues()); // Reset dirty state after successful save
        } catch (error) {
          console.error("Failed to auto-save", error);
          // We still allow moving to the next step, but we log the error
        }
        setIsSaving(false);
      }
      setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
    }
  };

  const handleManualSave = async () => {
    const fieldsToValidate = getFieldsForStep(currentStep);
    const isStepValid = await trigger(fieldsToValidate as any);

    if (isStepValid && activeCourseId) {
      setIsSaving(true);
      try {
        const currentValues = getValues();
        await updateCourse({ id: activeCourseId, data: currentValues });
        toast.success("Changes saved successfully");
        methods.reset(currentValues); // Reset form state to mark as not dirty
        setLastSaved(new Date());
      } catch (error) {
        console.error("Failed to save", error);
        toast.error("Failed to save changes");
      }
      setIsSaving(false);
    }
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const saveDraft = async () => {
    setIsSaving(true);
    try {
      if (activeCourseId) {
        const currentValues = getValues();
        await updateCourse({ id: activeCourseId, data: currentValues });
        methods.reset(currentValues);
      }
    } catch (error) {
      console.error(error);
    }
    setIsSaving(false);
    setLastSaved(new Date());
  };

  const onSubmit = async (data: any) => {
    setIsSaving(true);
    try {
      if (activeCourseId) {
        const updatedData = { ...data, isPublished: true };
        await updateCourse({ id: activeCourseId, data: updatedData });

        const wasPublished = methods.getValues("isPublished");
        if (wasPublished) {
          toast.success("Course changes saved successfully!");
        } else {
          toast.success("Course published successfully!");
        }
        methods.reset(updatedData); // Reset form state
      }
    } catch (error) {
      console.error(error);
    }
    setIsSaving(false);
    setLastSaved(new Date());
  };

  const isLastStep = currentStep === steps.length - 1;
  const CurrentStepComponent = steps[currentStep].component;

  // Function to navigate to specific step
  const goToStep = (index: number) => {
    if (index >= 3 && !activeCourseId) return;

    setCurrentStep(index);
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <div className="w-64 border-r border-sidebar-border bg-sidebar p-6 flex-shrink-0 hidden md:block">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <Link
              href="/instructor/courses"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="text-sm font-medium">Back to Courses</span>
            </Link>
            
            {activeCourseId && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleManualSave}
                disabled={isSaving || !isDirty}
                className="h-8 text-[10px] uppercase tracking-wider font-bold md:hidden"
              >
                {isSaving ? "Saving..." : "Save Changes"}
              </Button>
            )}
          </div>
          <h2
            className="font-semibold text-lg text-sidebar-foreground truncate"
            title={methods.watch("title")}
          >
            {methods.watch("title") || "New Course"}
          </h2>
        </div>

        <nav className="space-y-1">
          <button
            onClick={() => goToStep(0)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
              currentStep >= 0 && currentStep <= 2
                ? "bg-sidebar-accent text-sidebar-primary"
                : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
            )}
          >
            <LayoutDashboard className="h-4 w-4" />
            Basic Information
          </button>

          <button
            onClick={() => goToStep(3)}
            disabled={!activeCourseId}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
              currentStep === 3
                ? "bg-sidebar-accent text-sidebar-primary"
                : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
              !activeCourseId &&
                "opacity-50 cursor-not-allowed hover:bg-transparent",
            )}
          >
            <List className="h-4 w-4" />
            Curriculum
          </button>

          <button
            onClick={() => goToStep(4)}
            disabled={!activeCourseId}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
              currentStep === 4
                ? "bg-sidebar-accent text-sidebar-primary"
                : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
              !activeCourseId &&
                "opacity-50 cursor-not-allowed hover:bg-transparent",
            )}
          >
            <List className="h-4 w-4" />
            Final Assessment
          </button>

          <button
            onClick={() => goToStep(5)}
            disabled={!activeCourseId}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
              currentStep === 5
                ? "bg-sidebar-accent text-sidebar-primary"
                : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
              !activeCourseId &&
                "opacity-50 cursor-not-allowed hover:bg-transparent",
            )}
          >
            <DollarSign className="h-4 w-4" />
            Pricing
          </button>

          <button
            onClick={() => goToStep(6)}
            disabled={!activeCourseId}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
              currentStep === 6
                ? "bg-sidebar-accent text-sidebar-primary"
                : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
              !activeCourseId &&
                "opacity-50 cursor-not-allowed hover:bg-transparent",
            )}
          >
            <Send className="h-4 w-4" />
            Publish
          </button>
        </nav>
      </div>

      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Mobile Fixed Top Header */}
        <div className="md:hidden bg-background/80 backdrop-blur-md border-b border-border/50 p-4 sticky top-0 z-50">
           <div className="flex items-center justify-between mb-4">
             <Link
                href="/instructor/courses"
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span className="text-sm font-medium">Back to Courses</span>
              </Link>
              
              {activeCourseId && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleManualSave}
                  disabled={isSaving || !isDirty}
                  className="h-8 text-[10px] uppercase tracking-wider font-bold"
                >
                  {isSaving ? "Saving..." : "Save"}
                </Button>
              )}
           </div>
           <div className="flex items-center gap-3">
             <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary transition-all duration-300 rounded-full" 
                  style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                />
             </div>
             <span className="text-[10px] font-bold text-muted-foreground shrink-0">
                {currentStep + 1} / {steps.length}
             </span>
           </div>

           {/* Mobile Step Navigation */}
           <div className="flex overflow-x-auto gap-2 pb-1 mt-4 -mx-4 px-4 no-scrollbar">
              {[
                { id: 0, label: "Basic Info", icon: LayoutDashboard },
                { id: 3, label: "Curriculum", icon: List },
                { id: 4, label: "Assessment", icon: List },
                { id: 5, label: "Pricing", icon: DollarSign },
                { id: 6, label: "Publish", icon: Send }
              ].map((stepNav) => {
                const isActive = 
                   (stepNav.id === 0 && currentStep <= 2) || 
                   (stepNav.id === currentStep);
                const isDisabled = stepNav.id >= 3 && !activeCourseId;
                
                const Icon = stepNav.icon;
                return (
                  <button
                    type="button"
                    key={stepNav.id}
                    onClick={() => goToStep(stepNav.id)}
                    disabled={isDisabled}
                    className={cn(
                      "flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-full border whitespace-nowrap transition-colors shrink-0",
                      isActive 
                        ? "bg-primary text-primary-foreground border-primary shadow-sm" 
                        : "bg-background text-muted-foreground border-border hover:bg-muted",
                      isDisabled && "opacity-50 cursor-not-allowed"
                    )}
                  >
                    <Icon className="h-3 w-3" />
                    {stepNav.label}
                  </button>
                )
              })}
           </div>
        </div>

        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none] [-ms-overflow-style:none] p-4 sm:p-6 pb-24 sm:pb-6"
        >
          <div className="max-w-4xl mx-auto py-6 sm:py-10 px-2 sm:px-8">
            {/* Desktop-only title/info if needed, mobile header removed from here */}
            <div className="hidden md:flex flex-col mb-8">
               <h1 className="text-3xl font-bold tracking-tight">
                 {steps[currentStep].title}
               </h1>
            </div>

            <FormProvider {...methods}>
              <form
                onSubmit={methods.handleSubmit(onSubmit)}
                className="space-y-8"
              >
                <CurrentStepComponent
                  courseId={activeCourseId!}
                  courseStatus={courseStatus}
                />
              </form>
            </FormProvider>
          </div>
        </div>

        <div className="h-auto sm:h-20 bg-background border-t border-border flex flex-col sm:flex-row items-center justify-between p-4 sm:px-8 flex-shrink-0 gap-3 sm:gap-0 z-10 w-full">
          {currentStep >= 3 && mode === "create" ? (
            <Button
              variant="ghost"
              className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 w-full sm:w-auto order-last sm:order-first"
            >
              <Trash2 className="mr-2 h-4 w-4" /> Delete Course
            </Button>
          ) : mode === "update" && !isLastStep ? (
            <Button
              onClick={handleManualSave}
              disabled={isSaving || !isDirty}
              className="bg-primary hover:bg-primary/90 text-primary-foreground min-w-[130px] w-full sm:w-auto order-last sm:order-first hidden lg:flex"
            >
              {isSaving ? "Saving..." : "Save Changes"}
            </Button>
          ) : (
            <div className="hidden sm:block" />
          )}

          <div className="flex flex-row items-center gap-2 sm:gap-3 w-full sm:w-auto justify-between sm:justify-end">
            {currentStep > 0 && (
              <Button
                type="button"
                variant="ghost"
                onClick={prevStep}
                disabled={isSaving}
                className="text-muted-foreground hover:text-foreground h-11 px-6 font-medium"
              >
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </Button>
            )}

            {/* Only show "Save Draft" if the course is NOT published yet AND we are in create mode (in update mode, we have Save Changes) */}
            {currentStep >= 3 &&
              !methods.watch("isPublished") &&
              mode === "create" && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={saveDraft}
                  disabled={isSaving}
                  className="bg-background border-border text-foreground hidden lg:flex"
                >
                  Save Draft
                </Button>
              )}

            {isLastStep ? (
              <div className="flex gap-2 w-full sm:w-auto flex-1 sm:flex-none">
                {(!courseStatus ||
                  courseStatus === "DRAFT" ||
                  courseStatus === "REJECTED") &&
                activeCourseId ? (
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        disabled={isSaving || isPublishing}
                        className="bg-primary hover:bg-primary/90 text-primary-foreground w-full"
                      >
                        {isPublishing ? "Submitting..." : "Submit for Review"}
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent className="w-[95vw] sm:w-full">
                      <AlertDialogHeader>
                        <AlertDialogTitle>
                          Submit Course for Review?
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to submit this course for
                          review? You won't be able to edit it after submission
                          until it is reviewed.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter className="flex-col sm:flex-row gap-2 sm:gap-0 mt-4 sm:mt-0">
                        <AlertDialogCancel className="w-full sm:w-auto mt-0">Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={handleSubmitForReview}
                          className="bg-primary hover:bg-primary/90 text-primary-foreground w-full sm:w-auto"
                        >
                          Continue
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                ) : (
                  <Button
                    onClick={methods.handleSubmit(onSubmit)}
                    disabled={isSaving || isPublishing}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground w-full hidden lg:flex"
                  >
                    {isSaving ? "Saving..." : "Save Changes"}
                  </Button>
                )}
              </div>
            ) : mode === "update" ? (
              <Button
                type="button"
                variant="ghost"
                onClick={nextStep}
                className="ml-auto text-primary hover:text-primary/80 h-11 px-6 font-bold flex"
              >
                Next <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button
                type="button"
                onClick={nextStep}
                disabled={isSaving || (currentStep < 3 && !isDirty)}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold h-11 px-8 rounded-lg shadow-md transition-all active:scale-95 disabled:opacity-50"
              >
                {currentStep === 2 ? (
                  <>
                    Create & Continue <ChevronRight className="ml-2 h-4 w-4" />
                  </>
                ) : (
                  <>
                    Next Step <ChevronRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
