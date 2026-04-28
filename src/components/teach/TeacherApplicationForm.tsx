"use client";

import { useState, useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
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
import { Textarea } from "@/components/ui/textarea";  
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Loader2, Plus, Trash2, CheckCircle2, ChevronRight, ChevronLeft } from "lucide-react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { FileUploadDropzone } from "@/components/common/FileUploadDropzone";
import { ApplicationSuccess } from "./ApplicationSuccess";
import { ApplicationStatus } from "./ApplicationStatus";
import { cn } from "@/lib/utils";
import { useTeacherApply } from "@/features/teacher/hooks/useTeacherApply";
import { toast } from "sonner";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_FILE_TYPES = ["application/pdf", "image/jpeg", "image/png"];

const formSchema = z.object({
  headline: z.string().min(10, "Headline must be at least 10 characters").max(100),
  bio: z.string().min(50, "Bio must be at least 50 characters").max(500, "Bio must not exceed 500 characters"),
  expertise: z.array(z.object({ value: z.string().min(1, "Required") })).min(1, "Add at least one area of expertise"),
  documentType: z.enum(["degree_certificate", "teaching_license", "other"]),
  document: z
    .instanceof(File, { message: "Verification document is required" })
    .refine((file) => file.size <= MAX_FILE_SIZE, "Max file size is 5MB")
    .refine(
      (file) => ACCEPTED_FILE_TYPES.includes(file.type),
      "Only .pdf, .jpg, and .png formats are supported"
    ),
});

const steps = [
    { id: 1, title: "Basic Info", description: "Personal details" },
    { id: 2, title: "Expertise", description: "Your subjects" },
    { id: 3, title: "Verification", description: "Identity proof" },
];

export function TeacherApplicationForm() {
    const { user } = useAuth();
    const { mutateAsync: applyForTeacher, isPending: isSubmitting } = useTeacherApply();
    const [submitted, setSubmitted] = useState(false);
    const [currentStep, setCurrentStep] = useState(1);
    const [isReapplying, setIsReapplying] = useState(false);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            headline: "",
            bio: "",
            expertise: [{ value: "" }],
            documentType: "degree_certificate",
        },
        mode: "onChange",
    });

    // Scroll to top on initial load (Step 1)
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);

    const { fields, append, remove } = useFieldArray({
        control: form.control,
        name: "expertise",
    });

    async function onSubmit(values: z.infer<typeof formSchema>) {
        try {
            // Transform expertise from object array to string array
            const expertiseList = values.expertise.map(e => e.value);
            
            await applyForTeacher({
                headline: values.headline,
                bio: values.bio,
                expertise: expertiseList,
                documentType: values.documentType,
                document: values.document
            });
            
            setSubmitted(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } catch (error) {
            console.error("Submission error:", error);
            // Error handling is already done in the hook via toast
        }
    }

    const nextStep = async () => {
        let isValid = false;
        if (currentStep === 1) {
            isValid = await form.trigger(["headline", "bio"]);
        } else if (currentStep === 2) {
            isValid = await form.trigger(["expertise"]);
        }
        
        if (isValid) {
            setCurrentStep((prev) => Math.min(prev + 1, 3));
            setTimeout(() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }, 100);
        }
    };

    const prevStep = () => {
        setCurrentStep((prev) => Math.max(prev - 1, 1));
        setTimeout(() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 100);
    };

    if (submitted) {
        return <ApplicationSuccess />;
    }

    const handleReapply = () => {
        if (user?.teacherProfile) {
            form.reset({
                headline: user?.teacherProfile?.headline || "",
                bio: user?.teacherProfile?.bio || "",
                expertise: user?.teacherProfile?.expertise?.map((e: string) => ({ value: e })) || [{ value: "" }],
                documentType: "degree_certificate",
            });
        }
        setIsReapplying(true);
        setCurrentStep(1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Check for existing teacher application status
    if (user?.teacherProfile && !isReapplying) {
        return (
            <ApplicationStatus 
                teacherProfile={user.teacherProfile}
                email={user.email}
                onReapply={handleReapply}
            />
        );
    }

    return (
      <div className="max-w-3xl mx-auto py-10 px-4">
        <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight mb-2">Join Our Teaching Community</h1>
            <p className="text-lg text-muted-foreground">
                Complete your application in 3 simple steps to start sharing your knowledge
            </p>
        </div>

        {/* Horizontal Stepper */}
        <div className="mb-12">
            <div className="flex items-center justify-between relative">
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-muted -z-10" />
                <div 
                    className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-primary transition-all duration-300 -z-10" 
                    style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
                />
                
                {steps.map((step) => {
                    const isActive = currentStep >= step.id;
                    const isCompleted = currentStep > step.id;

                    return (
                        <div key={step.id} className="flex flex-col items-center bg-background px-2">
                            <div className={cn(
                                "flex items-center justify-center w-10 h-10 rounded-full border-2 font-semibold text-sm transition-colors duration-300",
                                isActive ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground/30 text-muted-foreground bg-background"
                            )}>
                                {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : step.id}
                            </div>
                            <span className={cn(
                                "absolute -bottom-8 text-xs font-medium whitespace-nowrap", 
                                isActive ? "text-primary" : "text-muted-foreground"
                            )}>
                                {step.title}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>

        {/* Main Card */}
        <Card className="shadow-lg border-border/60 pt-6">
            <CardHeader className="text-left pb-2">
                <CardTitle className="text-2xl font-bold">
                    {steps[currentStep - 1].title}
                </CardTitle>
                <CardDescription className="text-base text-muted-foreground mt-1">
                   {currentStep === 1 && "Start by introducing yourself to your future students."}
                   {currentStep === 2 && "Share your areas of expertise."}
                   {currentStep === 3 && "Securely upload your credentials for verification."}
                </CardDescription>
            </CardHeader>

            <CardContent className="pt-6 px-8">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        
                        {/* STEP 1: Basic Info */}
                        {currentStep === 1 && (
                             <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                                <div className="space-y-1">
                                  <h3 className="text-lg font-semibold">Create Your Teaching Profile</h3>
                                  <p className="text-sm text-muted-foreground">
                                    This information will be visible to students on your instructor profile.
                                  </p>
                                </div>
                                <FormField
                                    control={form.control}
                                    name="headline"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="font-semibold">Professional Headline</FormLabel>
                                            <FormControl>
                                                <Input placeholder="e.g. Grade 12 Physics Specialist" className="h-12 bg-muted/20" {...field} />
                                            </FormControl>
                                            <FormDescription>This is the first thing students will see about you.</FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="bio"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="font-semibold">Short Bio</FormLabel>
                                            <FormControl>
                                                <Textarea 
                                                    placeholder="Share your teaching philosophy, experience, and what makes your classes unique..." 
                                                    className="min-h-[150px] resize-none bg-muted/20" 
                                                    {...field} 
                                                />
                                            </FormControl>
                                            <div className="flex justify-between text-xs text-muted-foreground">
                                                <span>Minimum 50 characters</span>
                                                <span>{field.value?.length || 0} / 500</span>
                                            </div>
                                            <FormMessage />
                                            <div className="flex items-start gap-2 text-xs text-muted-foreground mt-2">
                                                <div className="mt-0.5">💡</div>
                                                <p>Great bios include: teaching experience, qualifications, student success stories, and unique teaching methods.</p>
                                            </div>
                                        </FormItem>
                                    )}
                                />
                            </div>
                        )}

                        {/* STEP 2: Expertise */}
                        {currentStep === 2 && (
                            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
                                <div className="space-y-4">
                                     <div>
                                        <h3 className="text-lg font-semibold mb-1">Your Teaching Expertise</h3>
                                        <p className="text-sm text-muted-foreground">
                                          Add subjects you're qualified to teach. You can add multiple.
                                        </p>
                                      </div>
                                     
                                     {fields.map((field, index) => (
                                        <div key={field.id} className="flex gap-2 items-center">
                                            <FormField
                                                control={form.control}
                                                name={`expertise.${index}.value`}
                                                render={({ field }) => (
                                                    <FormItem className="flex-1">
                                                        <FormControl>
                                                            <div className="relative">
                                                                <Input className="h-11 bg-muted/20" placeholder="Search and select e.g. Physics, Calculus" {...field} />
                                                            </div>
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                className="text-muted-foreground hover:text-destructive shrink-0"
                                                onClick={() => remove(index)}
                                                disabled={fields.length === 1}
                                            >
                                                <Trash2 className="h-5 w-5" />
                                            </Button>
                                        </div>
                                     ))}
                                     
                                      <Button
                                         type="button"
                                         variant="outline"
                                         size="sm"
                                         className="text-primary border-primary/20 hover:bg-primary/5"
                                         onClick={() => append({ value: "" })}
                                     >
                                        <Plus className="mr-2 h-4 w-4" />
                                        Add Subject
                                     </Button>
                                     <div className="bg-primary/5 p-4 rounded-lg flex gap-3 text-sm text-primary/80">
                                        <div className="mt-0.5">ℹ️</div>
                                        <p>Pro-tip: Teachers with multiple subject expertise often receive 3x more student requests.</p>
                                     </div>
                                    </div>
                            </div>
                        )}

                        {/* STEP 3: Verification */}
                        {currentStep === 3 && (
                            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
                                 <div className="space-y-1">
                                  <h3 className="text-lg font-semibold">Verify Your Credentials</h3>
                                  <p className="text-sm text-muted-foreground">
                                    Upload official documents to verify your qualifications
                                  </p>
                                </div>

                                <div className="rounded-lg bg-amber-50 dark:bg-amber-950/20 p-4 border border-amber-200 dark:border-amber-900/30">
                                  <div className="flex items-start gap-3">
                                    <div className="mt-0.5">⚠️</div>
                                    <div>
                                      <p className="text-sm font-medium text-amber-800 dark:text-amber-300">
                                        Important Verification Guidelines
                                      </p>
                                      <ul className="text-xs text-amber-700 dark:text-amber-400 mt-2 space-y-1">
                                        <li>• Ensure documents are clear and all text is readable</li>
                                        <li>• Upload the original, unedited document</li>
                                        <li>• Documents must be valid and not expired</li>
                                        <li>• Verification typically takes 24-48 hours</li>
                                      </ul>
                                    </div>
                                  </div>
                                </div>
                                 <FormField
                                    control={form.control}
                                    name="documentType"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="font-semibold">Document Type</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl>
                                                    <SelectTrigger className="h-12 bg-muted/20">
                                                        <SelectValue placeholder="Select identification type" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    <SelectItem value="degree_certificate">Degree Certificate</SelectItem>
                                                    <SelectItem value="teaching_license">Teaching License</SelectItem>
                                                    <SelectItem value="other">Other Certification</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="document"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="font-semibold">Document File</FormLabel>
                                            <FormControl>
                                                <FileUploadDropzone
                                                    value={field.value}
                                                    onChange={field.onChange}
                                                />
                                            </FormControl>
                                            <FormDescription>
                                                Upload a clear copy of your certificate or license (PDF, JPG, PNG). Max 5MB.
                                            </FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        )}
                        
                        {form.formState.errors.root && (
                            <div className="p-3 bg-destructive/15 text-destructive text-sm rounded-md">
                                {form.formState.errors.root.message}
                            </div>
                        )}
                    </form>
                </Form>
            </CardContent>

            <CardFooter className="flex justify-between items-center p-8 border-t bg-muted/10">
                 {currentStep > 1 ? (
                    <Button type="button" variant="outline" onClick={prevStep} className="h-11 px-6">
                        <ChevronLeft className="w-4 h-4 mr-2" />
                        Back
                    </Button>
                ) : (
                    <Button type="button" variant="ghost" disabled className="h-11 px-6 opacity-0">
                        Back
                    </Button>
                )}

                <div className="text-sm text-muted-foreground font-medium">
                    Step {currentStep} of {steps.length}
                </div>

                {currentStep < steps.length ? (
                    <Button type="button" onClick={nextStep} className="h-11 px-6">
                        Next Step
                        <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                ) : (
                    <Button 
                        type="button" 
                        onClick={form.handleSubmit(onSubmit)} 
                        disabled={isSubmitting} 
                        className="h-11 px-8 min-w-[160px]"
                    >
                        {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : "Submit Application"}
                    </Button>
                )}
            </CardFooter>
        </Card>
      </div>
    );
}