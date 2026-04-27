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
      } else if (currentStep === 2 && activeCourseId) {
        setIsSaving(true);
        try {
          await updateCourse({ id: activeCourseId, data: getValues() });
        } catch (error) {
          console.error("Failed to auto-save", error);
          setIsSaving(false);
          return;
        }
        setIsSaving(false);
        setLastSaved(new Date());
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
          <Link
            href="/instructor/courses"
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-4 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm font-medium">Back to Your Courses</span>
          </Link>
          <h2
            className="font-semibold text-lg text-sidebar-foreground truncate"
            title={methods.watch("title")}
          >
            {methods.watch("title") || "Untitled Course"}
          </h2>
          <p className="text-xs text-muted-foreground mt-1">
            {isSaving
              ? "Saving..."
              : lastSaved
                ? `Last saved ${lastSaved.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`
                : "No changes saved yet"}
          </p>
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">
              Course Plan
            </h3>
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
        </div>

        <div className="mt-auto absolute bottom-6 w-[208px]">
          <div className="bg-sidebar-accent/50 p-4 rounded-lg border border-sidebar-border">
            <div className="flex items-start gap-2">
              <div className="mt-1 text-sidebar-primary">
                <Lightbulb className="h-4 w-4" />
              </div>
            </div>
            <h4 className="font-bold text-xs text-sidebar-foreground mt-2">
              Enrich Minds, EthioStudy Style!
            </h4>
            <p className="text-[10px] text-muted-foreground mt-1 leading-snug">
              Share your unique insights and make learning an unforgettable
              journey for students.
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none] [-ms-overflow-style:none] p-6"
        >
          <div className="max-w-4xl mx-auto py-10 px-8">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  {steps[currentStep].title}
                </h1>
                {currentStep === 0 && (
                  <p className="text-sm text-muted-foreground mt-1">
                    Edit the basic information about your course. This is what
                    students see first.
                  </p>
                )}
              </div>
              {mode === "update" && <div />}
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

        <div className="h-20 bg-background border-t border-border flex items-center justify-between px-8 flex-shrink-0">
          {currentStep >= 3 && mode === "create" ? (
            <Button
              variant="ghost"
              className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
            >
              <Trash2 className="mr-2 h-4 w-4" /> Delete Course
            </Button>
          ) : mode === "update" && !isLastStep ? (
            <Button
              onClick={handleManualSave}
              disabled={isSaving || !isDirty}
              className="bg-primary hover:bg-primary/90 text-primary-foreground min-w-[130px]"
            >
              {isSaving ? "Saving..." : "Save Changes"}
            </Button>
          ) : (
            <div />
          )}

          <div className="flex items-center gap-3">
            {currentStep > 0 && (
              <Button
                type="button"
                variant="ghost"
                onClick={prevStep}
                disabled={isSaving}
              >
                Back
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
                  className="bg-background border-border text-foreground"
                >
                  Save Draft
                </Button>
              )}

            {isLastStep ? (
              <div className="flex gap-2">
                {(!courseStatus ||
                  courseStatus === "DRAFT" ||
                  courseStatus === "REJECTED") &&
                activeCourseId ? (
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        disabled={isSaving || isPublishing}
                        className="bg-primary hover:bg-primary/90 text-primary-foreground"
                      >
                        {isPublishing ? "Submitting..." : "Submit for Review"}
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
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
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={handleSubmitForReview}
                          className="bg-primary hover:bg-primary/90 text-primary-foreground"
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
                    className="bg-primary hover:bg-primary/90 text-primary-foreground"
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
                className="hidden md:flex ml-auto text-muted-foreground hover:text-foreground"
              >
                Next <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button
                type="button"
                onClick={nextStep}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
              >
                {currentStep === 2 ? (
                  <>
                    Create & Continue <ChevronRight className="ml-2 h-4 w-4" />
                  </>
                ) : (
                  <>
                    Next <ChevronRight className="ml-2 h-4 w-4" />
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
