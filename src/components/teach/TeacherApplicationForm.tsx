"use client";

import { useState } from "react";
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
import { Loader2, Plus, Trash2, Upload, CheckCircle2, User, FileText, Briefcase, GraduationCap, ChevronRight, ChevronLeft } from "lucide-react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { FileUploadDropzone } from "@/components/common/FileUploadDropzone";
import { ApplicationStatus } from "./ApplicationStatus";
import { cn } from "@/lib/utils";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_FILE_TYPES = ["application/pdf", "image/jpeg", "image/png"];

const formSchema = z.object({
  headline: z.string().min(10, "Headline must be at least 10 characters").max(100),
  bio: z.string().min(50, "Bio must be at least 50 characters"),
  expertise: z.array(z.object({ value: z.string().min(1, "Required") })).min(1, "Add at least one area of expertise"),
  documentType: z.enum(["degree_certificate", "teaching_license", "other"]),
  document: z
    .any()
    .refine((files) => files?.length > 0, "Verification document is required")
    .refine((files) => files?.[0]?.size <= MAX_FILE_SIZE, "Max file size is 5MB")
    .refine(
      (files) => ACCEPTED_FILE_TYPES.includes(files?.[0]?.type),
      "Only .pdf, .jpg, and .png formats are supported"
    ),
});

export function TeacherApplicationForm() {
    const { user } = useAuth();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);

    const steps = [
        { 
          id: "personal",
          title: "Personal Profile", 
          description: "Tell us about yourself",
          icon: User 
        },
        { 
          id: "verification",
          title: "Verification", 
          description: "Prove your expertise",
          icon: FileText
        }
    ];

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

    const { fields, append, remove } = useFieldArray({
        control: form.control,
        name: "expertise",
    });

    async function onSubmit(values: z.infer<typeof formSchema>) {
        setIsSubmitting(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 2000));
        
        console.log("Form Values:", values);
        // Here we would handle the multipart/form-data upload
        
        setIsSubmitting(false);
        setSubmitted(true);
    }

    const nextStep = async () => {
        let isValid = false;
        if (currentStep === 0) {
            isValid = await form.trigger(["headline", "bio", "expertise"]);
        }
        
        if (isValid) {
            setCurrentStep(1);
        }
    };

    const prevStep = () => {
        setCurrentStep(0);
    };

    if (submitted) {
        return <ApplicationStatus status="under_review" />;
    }

    return (
      <div className="max-w-4xl mx-auto pb-12">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Instructor Application</h1>
          <p className="text-muted-foreground">Complete the steps below to join our teaching community.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Sidebar Steps */}
          <div className="md:col-span-4 space-y-6">
             <div className="bg-card border rounded-xl p-6 shadow-sm">
                <nav aria-label="Progress">
                  <ol role="list" className="overflow-hidden">
                    {steps.map((step,StepIdx) => (
                      <li key={step.title} className={cn("relative", StepIdx !== steps.length - 1 ? "pb-10" : "")}>
                        {StepIdx !== steps.length - 1 ? (
                          <div className={cn("absolute top-4 left-4 -ml-px h-full w-0.5", StepIdx < currentStep ? "bg-primary" : "bg-border")} aria-hidden="true" />
                        ) : null}
                        <div className="group relative flex items-start">
                          <span className="flex h-9 items-center">
                            <span className={cn(
                              "relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 transition-colors",
                              StepIdx < currentStep ? "bg-primary border-primary" : 
                              StepIdx === currentStep ? "border-primary bg-background" : "border-border bg-background"
                            )}>
                              {StepIdx < currentStep ? (
                                <CheckCircle2 className="h-5 w-5 text-primary-foreground" />
                              ) : (
                                <step.icon className={cn("h-4 w-4", StepIdx === currentStep ? "text-primary" : "text-muted-foreground")} />
                              )}
                            </span>
                          </span>
                          <span className="ml-4 flex min-w-0 flex-col pt-0.5">
                            <span className={cn("text-sm font-medium", StepIdx === currentStep ? "text-primary" : "text-foreground")}>{step.title}</span>
                            <span className="text-xs text-muted-foreground">{step.description}</span>
                          </span>
                        </div>
                      </li>
                    ))}
                  </ol>
                </nav>
             </div>
             
             {/* Help Box */}
             <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 text-sm md:block hidden">
                <h4 className="font-semibold text-blue-900 mb-2">Need Help?</h4>
                <p className="text-blue-700 mb-3">
                  If you have questions about the application process, contact our support team.
                </p>
                <Button variant="link" className="p-0 h-auto text-blue-800 font-semibold">
                  Contact Support &rarr;
                </Button>
             </div>
          </div>

          {/* Main Form Area */}
          <div className="md:col-span-8">
            <Card className="border-border/60 shadow-md">
              <CardHeader className="pb-6 border-b bg-muted/20 rounded-t-xl">
                <CardTitle className="flex items-center gap-2">
                  {currentStep === 0 ? <User className="h-5 w-5 text-primary" /> : <FileText className="h-5 w-5 text-primary" />}
                  {steps[currentStep].title}
                </CardTitle>
                <CardDescription>
                  {steps[currentStep].description}
                </CardDescription>
              </CardHeader>

              <CardContent className="pt-6">
                <ApplicationStatus status="under_review" />
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

                    {/* STEP 1: Personal Info */}
                    {currentStep === 0 && (
                      <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                        <FormField
                          control={form.control}
                          name="headline"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Professional Headline</FormLabel>
                              <FormControl>
                                <div className="relative">
                                  <Briefcase className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                  <Input className="pl-9" placeholder="e.g. Senior Mathematics Instructor" {...field} />
                                </div>
                              </FormControl>
                              <FormDescription>
                                A catchy title that describes your expertise (visible to students).
                              </FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="bio"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Professional Bio</FormLabel>
                              <FormControl>
                                <Textarea
                                  className="min-h-[150px] resize-none"
                                  placeholder="Describe your teaching experience, education, and what makes you a great instructor..."
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <div className="space-y-3">
                          <FormLabel>Areas of Expertise</FormLabel>
                          {fields.map((field, index) => (
                            <div key={field.id} className="flex gap-2">
                              <FormField
                                control={form.control}
                                name={`expertise.${index}.value`}
                                render={({ field }) => (
                                  <FormItem className="flex-1">
                                    <FormControl>
                                      <div className="relative">
                                        <GraduationCap className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                        <Input className="pl-9" placeholder="e.g. Calculus, Physics, Web Development" {...field} />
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
                                className="text-muted-foreground hover:text-destructive"
                                onClick={() => remove(index)}
                                disabled={fields.length === 1}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          ))}

                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="mt-2 text-primary"
                            onClick={() => append({ value: "" })}
                          >
                            <Plus className="mr-2 h-4 w-4" />
                            Add Another Subject
                          </Button>
                        </div>
                      </div>
                    )}

                    {/* STEP 2: Verification */}
                    {currentStep === 1 && (
                      <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                        <FormField
                          control={form.control}
                          name="documentType"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Document Type</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select document type" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="degree_certificate">Degree Certificate</SelectItem>
                                  <SelectItem value="teaching_license">Teaching License</SelectItem>
                                  <SelectItem value="other">Other Certification</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormDescription>
                                Choose the type of credential you are uploading.
                              </FormDescription>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="document"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Upload Document</FormLabel>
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
                  </form>
                </Form>
              </CardContent>

              <CardFooter className="flex justify-between border-t bg-muted/10 p-6">
                {currentStep > 0 ? (
                  <Button type="button" variant="outline" onClick={prevStep} className="pl-2.5">
                    <ChevronLeft className="h-4 w-4 mr-1" />
                    Back
                  </Button>
                ) : <div />}

                {currentStep < steps.length - 1 ? (
                  <Button type="button" onClick={nextStep} className="pr-2.5">
                    Continue
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                ) : (
                  <Button type="button" onClick={form.handleSubmit(onSubmit)} disabled={isSubmitting} className="min-w-[140px]">
                    {isSubmitting ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <CheckCircle2 className="mr-2 h-4 w-4" />
                    )}
                    Submit Application
                  </Button>
                )}
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    );
}