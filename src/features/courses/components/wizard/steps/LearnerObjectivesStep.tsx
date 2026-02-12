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

export function LearnerObjectivesStep() {
    return (
        <div className="max-w-3xl mx-auto space-y-8">
             {/* Learning Objectives */}
            <div className="bg-card rounded-xl border border-border p-6 space-y-6">
                 <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Target className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                        <h3 className="text-base font-semibold text-foreground">What will students learn?</h3>
                        <p className="text-sm text-muted-foreground">List at least 4 key learning objectives.</p>
                    </div>
                 </div>
                 
                 <Separator />
                 
                 <ObjectivesSection />
            </div>
    
            {/* Requirements */}
            <div className="bg-card rounded-xl border border-border p-6 space-y-6">
                 <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-course-skill/10 flex items-center justify-center flex-shrink-0">
                        <ListChecks className="w-5 h-5 text-course-skill" />
                    </div>
                    <div>
                        <h3 className="text-base font-semibold text-foreground">Requirements</h3>
                        <p className="text-sm text-muted-foreground">Any prerequisites or materials needed.</p>
                    </div>
                 </div>

                 <Separator />

                 <RequirementsSection />
            </div>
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
