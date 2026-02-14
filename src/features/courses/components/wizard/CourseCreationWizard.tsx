"use client";

import { useState, useRef, useEffect } from "react";
import { useForm, FormProvider, Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { DollarSign, LayoutDashboard, Lightbulb, List, Send, Trash2, ArrowLeft } from "lucide-react";
import { courseSchema, CourseFormValues, defaultCourseValues } from "@/features/courses/schemas";
import { CourseStructureStep } from "./steps/CourseStructureStep";
import { CourseDetailsStep } from "./steps/CourseDetailsStep";
import { LearnerObjectivesStep } from "./steps/LearnerObjectivesStep";
import { toast } from "sonner";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { CurriculumStep } from "./steps/CurriculumStep";
import { PricingStep } from "./steps/PricingStep";
import { useCreateCourse } from "@/features/courses/hooks/useCreateCourse";

const steps = [
  { id: "structure", title: "Course Structure", component: CourseStructureStep },
  { id: "details", title: "Course Details", component: CourseDetailsStep },
  { id: "objectives", title: "Learner Objectives", component: LearnerObjectivesStep },
  { id: "curriculum", title: "Curriculum", component: CurriculumStep },
  { id: "pricing", title: "Pricing", component: PricingStep },
];

export function CourseCreationWizard() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { mutateAsync: createCourse } = useCreateCourse();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo(0, 0);
    }
  }, [currentStep]);

  const methods = useForm<CourseFormValues>({
    resolver: zodResolver(courseSchema) as Resolver<CourseFormValues>,
    defaultValues: defaultCourseValues,
    mode: "onChange",
  });

  const { trigger, getValues, formState: { isValid } } = methods;

  const nextStep = async () => {
    let fieldsToValidate: any[] = [];
    
    // Validate only fields for the current step
    if (currentStep === 0) {
      // Course Structure
      fieldsToValidate = ["title", "subtitle", "category", "educationalLevel", "gradeLevel", "language"];
    } else if (currentStep === 1) {
      // Course Details
       fieldsToValidate = ["description", "thumbnail", "promoVideo"]; // thumbnail/video validation if needed
    } else if (currentStep === 2) {
      // Learner Objectives
      fieldsToValidate = ["objectives", "requirements"];
    } else if (currentStep === 3) {
      // Curriculum
      fieldsToValidate = ["sections"];
    }

    const isStepValid = await trigger(fieldsToValidate);

    if (isStepValid) {
        if (currentStep === 2) {
             setIsSaving(true);
             try {
                 await createCourse(getValues());
                 // The hook handles success toast and redirect
                 return; // Stop here as we are redirecting
             } catch (error) {
                 setIsSaving(false);
                 console.error(error);
                 return; // Don't proceed to next step on error
             }
        }
        setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
    }
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const saveDraft = async () => {
    setIsSaving(true);
    // TODO: Implement save draft API
    await new Promise(resolve => setTimeout(resolve, 1000)); // Placeholder for API call
    setIsSaving(false);
    toast.success("Course draft saved successfully!");
  };

  const onSubmit = async (data: any) => {
    setIsSaving(true);
    // TODO: Implement publish course API
    await new Promise(resolve => setTimeout(resolve, 1500)); // Placeholder for API call
    setIsSaving(false);
    toast.success("Course created successfully!");
    // Redirect or show success
  };

  const isLastStep = currentStep === steps.length - 1;
  const CurrentStepComponent = steps[currentStep].component;

  // Function to navigate to specific step
  const goToStep = (index: number) => {
    // Only allow navigating to steps that are "reachable"
    // If we haven't created the course (step < 3), we can't go to 3 or 4.
    if (currentStep < 3 && index >= 3) return;
    
    setCurrentStep(index); 
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar - Fixed width */}
      <div className="w-64 border-r border-sidebar-border bg-sidebar p-6 flex-shrink-0 hidden md:block">
        <div className="mb-8">
            <Link href="/instructor/courses" className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-4 transition-colors">
                <ArrowLeft className="h-4 w-4" />
                <span className="text-sm font-medium">Back to Your Courses</span>
            </Link>
            <h2 className="font-semibold text-lg text-sidebar-foreground">Introduction to Ethiop...</h2>
            <p className="text-xs text-muted-foreground mt-1">Last saved 2 minutes ago</p>
        </div>

        <div className="space-y-6">
            <div>
                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Course Plan</h3>
                <nav className="space-y-1">
                    {/* Basic Information Group */}
                    <button
                        onClick={() => goToStep(0)}
                        className={cn(
                            "w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                            currentStep >= 0 && currentStep <= 2
                                ? "bg-sidebar-accent text-sidebar-primary" 
                                : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                        )}
                    >
                        <LayoutDashboard className="h-4 w-4" />
                        Basic Information
                    </button>

                    <button
                        onClick={() => goToStep(3)}
                        disabled={currentStep < 3}
                        className={cn(
                            "w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                            currentStep === 3
                                ? "bg-sidebar-accent text-sidebar-primary" 
                                : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
                            currentStep < 3 && "opacity-50 cursor-not-allowed hover:bg-transparent"
                        )}
                    >
                        <List className="h-4 w-4" />
                        Curriculum
                    </button>

                    <button
                        onClick={() => goToStep(4)}
                        disabled={currentStep < 3}
                        className={cn(
                            "w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                            currentStep === 4
                                ? "bg-sidebar-accent text-sidebar-primary" 
                                : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
                             currentStep < 3 && "opacity-50 cursor-not-allowed hover:bg-transparent"
                        )}
                    >
                        <DollarSign className="h-4 w-4" />
                        Pricing
                    </button>

                    <button className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground">
                        <Send className="h-4 w-4" />
                         Publish
                    </button>
                </nav>
            </div>
        </div>

        {/* Tip Card */}
        <div className="mt-auto absolute bottom-6 w-[208px]">
             <div className="bg-sidebar-accent/50 p-4 rounded-lg border border-sidebar-border">
                <div className="flex items-start gap-2">
                    <div className="mt-1 text-sidebar-primary">
                        <Lightbulb className="h-4 w-4" />
                    </div>
                </div>
                <h4 className="font-bold text-xs text-sidebar-foreground mt-2">Enrich Minds, EthioStudy Style!</h4>
                <p className="text-[10px] text-muted-foreground mt-1 leading-snug">
                    Share your unique insights and make learning an unforgettable journey for students.
                </p>
             </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none] [-ms-overflow-style:none] p-6"
        >
             <div className="max-w-4xl mx-auto py-10 px-8">
                 <div className="mb-8">
                     <h1 className="text-2xl font-bold text-foreground">{steps[currentStep].title}</h1>
                     {currentStep === 0 && <p className="text-sm text-muted-foreground mt-1">Edit the basic information about your course. This is what students see first.</p>}
                 </div>

                 <FormProvider {...methods}>
                    <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-8">
                        <CurrentStepComponent />
                    </form>
                 </FormProvider>
             </div>
        </div>

        {/* Footer */}
        <div className="h-20 bg-background border-t border-border flex items-center justify-between px-8 flex-shrink-0">
             {currentStep >= 3 ? (
                 <Button variant="ghost" className="text-muted-foreground hover:text-destructive hover:bg-destructive/10">
                    <Trash2 className="mr-2 h-4 w-4" /> Delete Course
                 </Button>
             ) : (
                <div />
             )}
             
             <div className="flex items-center gap-3">
                 {currentStep > 0 && (
                     <Button type="button" variant="ghost" onClick={prevStep} disabled={isSaving}>
                         Back
                     </Button>
                 )}
                 
                 {currentStep >= 3 && (
                     <Button type="button" variant="outline" onClick={saveDraft} disabled={isSaving} className="bg-background border-border text-foreground">
                        Save Draft
                     </Button>
                 )}
                 
                 {isLastStep ? (
                    <Button onClick={methods.handleSubmit(onSubmit)} disabled={isSaving} className="bg-primary hover:bg-primary/90 text-primary-foreground">
                        {isSaving ? "Publishing..." : "Publish Course"}
                    </Button>
                 ) : (
                    <Button type="button" onClick={nextStep} className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium">
                        {currentStep === 2 ? (
                            <>Create & Continue <ChevronRight className="ml-2 h-4 w-4" /></>
                        ) : (
                            <>Next <ChevronRight className="ml-2 h-4 w-4" /></>
                        )}
                    </Button>
                 )}
             </div>
        </div>
      </div>
    </div>
  );
}
