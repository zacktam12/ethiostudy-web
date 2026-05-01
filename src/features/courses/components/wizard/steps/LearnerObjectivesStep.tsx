"use client";

import { useEffect } from "react";
import { useFormContext, useFieldArray } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Plus, Trash2, Target, ListChecks, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function LearnerObjectivesStep() {
    return (
        <div className="space-y-8 animate-in fade-in duration-300">
            {/* Premium Header Card */}
            <Card className="border-0 shadow-md bg-gradient-to-br from-primary/10 via-background to-background relative overflow-hidden">
                <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                    <Target className="w-48 h-48" />
                </div>
                <CardHeader className="p-6 sm:p-8 pb-6">
                <CardTitle className="text-2xl sm:text-3xl font-bold flex items-center gap-3">
                    <div className="p-2.5 bg-primary/20 rounded-xl">
                        <Target className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
                    </div>
                    Learner Objectives & Requirements
                </CardTitle>
                <CardDescription className="text-sm sm:text-base max-w-2xl mt-2 leading-relaxed">
                    Set clear expectations for your students. Define what they will learn by the end of the course, and specify any prerequisites they need before enrolling.
                </CardDescription>
                </CardHeader>
            </Card>

             {/* Learning Objectives */}
            <Card className="border border-border/50 shadow-sm overflow-hidden">
                 <div className="bg-muted/30 px-6 py-4 border-b border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <CardTitle className="text-lg font-semibold flex items-center gap-2">
                            <Target className="h-5 w-5 text-primary" />
                            What will students learn?
                        </CardTitle>
                        <CardDescription className="text-sm">
                            List at least 4 key learning objectives.
                        </CardDescription>
                    </div>
                 </div>
                 
                 <CardContent className="p-6 sm:p-8">
                     <ObjectivesSection />
                 </CardContent>
            </Card>
    
            {/* Requirements */}
            <Card className="border border-border/50 shadow-sm overflow-hidden">
                 <div className="bg-muted/30 px-6 py-4 border-b border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <CardTitle className="text-lg font-semibold flex items-center gap-2">
                            <ListChecks className="h-5 w-5 text-primary" />
                            Requirements & Prerequisites
                        </CardTitle>
                        <CardDescription className="text-sm">
                            Any prior knowledge or materials needed.
                        </CardDescription>
                    </div>
                 </div>

                 <CardContent className="p-6 sm:p-8">
                     <RequirementsSection />
                 </CardContent>
            </Card>
        </div>
    )
}

function ObjectivesSection() {
    const { control, register, watch, formState: { errors } } = useFormContext();
    const { fields, append, remove } = useFieldArray({
        control,
        name: "objectives"
    });

    // Watch objectives to check if they are all filled
    const objectives = watch("objectives");
    const allObjectivesFilled = objectives?.every((obj: string) => obj && obj.trim().length > 0);

    // Ensure at least 4 objectives are shown by default
    useEffect(() => {
        if (fields.length < 4) {
            const itemsToAdd = 4 - fields.length;
            append(Array(itemsToAdd).fill(""));
        }
    }, [fields.length, append]);

    return (
        <div className="space-y-4">
            <div className="space-y-3">
                {fields.map((field, index) => (
                    <div key={field.id} className="group flex gap-3 items-center">
                        <li className="list-disc list-inside text-muted-foreground text-sm hidden sm:block">•</li>
                        <div className="flex-1">
                            <Input 
                                {...register(`objectives.${index}` as const)} 
                                placeholder={`Example: Define the key concepts of...`}
                                className="h-11 bg-background border-input border-gray-300 dark:border-gray-600 focus:border-primary focus:ring-primary text-sm" 
                            />
                        </div>
                        {fields.length > 4 ? (
                            <Button 
                                type="button" 
                                variant="ghost" 
                                size="icon" 
                                onClick={() => remove(index)} 
                                className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                            >
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        ) : (
                             <div className="w-10 flex justify-center opacity-50">
                                {objectives?.[index]?.trim().length > 5 && <CheckCircle2 className="h-4 w-4 text-green-500 opacity-100" />}
                             </div>
                        )}
                    </div>
                ))}
            </div>
            {errors.objectives && (
                <p className="text-destructive text-sm mt-2 flex items-center gap-2">
                    <Trash2 className="h-3 w-3" />
                    {(errors.objectives as any)?.message || "At least 4 objectives are required."}
                </p>
            )}
            
            <div className="pt-2">
                <Button
                    type="button"
                    variant="outline"
                    onClick={() => append("")}
                    disabled={!allObjectivesFilled}
                    className="text-primary border-primary/20 hover:bg-primary/10 hover:text-primary"
                >
                    <Plus className="h-4 w-4 mr-2" /> Add Objective
                </Button>
            </div>
        </div>
    );
}

function RequirementsSection() {
    const { control, register } = useFormContext();
    const { fields, append, remove } = useFieldArray({
        control,
        name: "requirements"
    });

    return (
        <div className="space-y-4">
            <div className="space-y-3">
                {fields.map((field, index) => (
                    <div key={field.id} className="flex gap-3 items-center">
                         <li className="list-disc list-inside text-muted-foreground text-sm hidden sm:block">•</li>
                        <div className="flex-1">
                            <Input 
                                {...register(`requirements.${index}` as const)} 
                                placeholder={`Example: No prior experience required`} 
                                className="h-11 bg-background border-input border-gray-300 dark:border-gray-600 focus:border-course-skill focus:ring-course-skill text-sm"
                            />
                        </div>
                        <Button 
                            type="button" 
                            variant="ghost" 
                            size="icon" 
                            onClick={() => remove(index)} 
                            className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                        >
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    </div>
                ))}
            </div>

            <div className="pt-2">
                <Button
                    type="button"
                    variant="outline"
                    onClick={() => append("")}
                    className="text-course-skill border-course-skill/20 hover:bg-course-skill/10 hover:text-course-skill"
                >
                    <Plus className="h-4 w-4 mr-2" /> Add Requirement
                </Button>
            </div>
        </div>
    );
}
