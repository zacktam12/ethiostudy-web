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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Plus, Trash2, Upload, CheckCircle2 } from "lucide-react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { FileUploadDropzone } from "@/components/common/FileUploadDropzone";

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
        { title: "Personal Info", description: "Your teaching profile" },
        { title: "Verification", description: "Credentials & documents" }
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
        return (
            <Card className="max-w-2xl mx-auto border-green-200 bg-green-50">
                <CardContent className="pt-6 flex flex-col items-center text-center space-y-4">
                    <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center">
                        <CheckCircle2 className="h-10 w-10 text-green-600" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-green-800">Application Submitted!</h2>
                        <p className="text-green-700 mt-2">
                            Thanks for applying to teach on EthioStudy. We've received your application and will review it shortly.
                        </p>
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
  <div className="max-w-3xl mx-auto pb-12 space-y-10">
    
    {/* Header */}
    <div className="space-y-2">
      <h1 className="text-3xl font-bold tracking-tight">
        Apply to Teach
      </h1>
      <p className="text-muted-foreground max-w-xl">
        Tell us about your experience and upload your credentials for review.
      </p>
    </div>

    {/* Step indicator */}
    <div className="flex items-center gap-6">
      {steps.map((step, index) => (
        <div key={index} className="flex items-center gap-2">
          <div
            className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-semibold
              ${index <= currentStep
                ? "bg-primary text-white"
                : "bg-muted text-muted-foreground"
              }
            `}
          >
            {index + 1}
          </div>
          <span
            className={`text-sm font-medium
              ${index === currentStep ? "text-foreground" : "text-muted-foreground"}
            `}
          >
            {step.title}
          </span>
        </div>
      ))}
    </div>

    {/* Form card */}
    <Card className="border border-border/60 shadow-sm pt-6">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl">
          {steps[currentStep].title}
        </CardTitle>
        <CardDescription>
          {steps[currentStep].description}
        </CardDescription>
      </CardHeader>

      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">

            {/* STEP 1 */}
            {currentStep === 0 && (
              <div className="space-y-6">
                <FormField
                  control={form.control}
                  name="headline"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Professional headline</FormLabel>
                      <FormControl>
                        <Input placeholder="Senior Mathematics Instructor" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="bio"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Bio</FormLabel>
                      <FormControl>
                        <Textarea
                          className="min-h-[120px]"
                          placeholder="Describe your teaching experience and background…"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="space-y-3">
                  <FormLabel>Areas of expertise</FormLabel>
                  {fields.map((field, index) => (
                    <div key={field.id} className="flex gap-2">
                      <FormField
                        control={form.control}
                        name={`expertise.${index}.value`}
                        render={({ field }) => (
                          <FormItem className="flex-1">
                            <FormControl>
                              <Input placeholder="e.g. Calculus" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => remove(index)}
                        disabled={fields.length === 1}
                      >
                        <Trash2 className="h-4 w-4 text-muted-foreground" />
                      </Button>
                    </div>
                  ))}

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => append({ value: "" })}
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Add expertise
                  </Button>
                </div>
              </div>
            )}

            {/* STEP 2 */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <FormField
                  control={form.control}
                  name="documentType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Document type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select document type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="degree_certificate">Degree certificate</SelectItem>
                          <SelectItem value="teaching_license">Teaching license</SelectItem>
                          <SelectItem value="other">Other certification</SelectItem>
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
                      <FormLabel>Verification document</FormLabel>
                      <FormControl>
                        <FileUploadDropzone
                          value={field.value}
                          onChange={field.onChange}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            )}

            {/* Actions */}
            <div className="flex justify-between pt-6 border-t">
              {currentStep > 0 ? (
                <Button type="button" variant="outline" onClick={prevStep}>
                  Back
                </Button>
              ) : <div />}

              {currentStep < steps.length - 1 ? (
                <Button type="button" onClick={nextStep}>
                  Continue
                </Button>
              ) : (
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  Submit application
                </Button>
              )}
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  </div>
);
}