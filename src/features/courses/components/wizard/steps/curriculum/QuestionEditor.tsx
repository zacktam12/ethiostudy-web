"use client";

import { useFormContext, useFieldArray } from "react-hook-form";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { X, Plus, CheckCircle2, Circle, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuestionEditorProps {
    questionIndex: number;
    onDelete: () => void;
}

export function QuestionEditor({ questionIndex, onDelete }: QuestionEditorProps) {
    const { control, register, watch, setValue } = useFormContext();
    
    const questionType = watch(`questions.${questionIndex}.type`);
    
    const { fields: optionFields, append: appendOption, remove: removeOption } = useFieldArray({
        control,
        name: `questions.${questionIndex}.choices`
    });

    return (
        <div className="group bg-card border border-border rounded-xl shadow-sm hover:shadow-md transition-all duration-200">
        <div className="p-3 sm:p-4 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <div className="flex items-center gap-3 sm:block">
                <div className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-muted text-muted-foreground flex items-center justify-center font-bold text-xs sm:text-sm group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                    {questionIndex + 1}
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground sm:hidden">Question {questionIndex + 1}</span>
            </div>
            
            <div className="flex-1 space-y-5">
                <div className="flex flex-col md:flex-row gap-4">
                    <FormField
                        control={control}
                        name={`questions.${questionIndex}.question`}
                        render={({ field }) => (
                            <FormItem className="flex-1">
                                <FormControl>
                                    <Input 
                                        placeholder="Enter your question here..." 
                                        {...field} 
                                        value={field.value || ""}
                                        className="font-bold text-sm sm:text-base border-0 border-b rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary placeholder:text-muted-foreground/30 transition-colors bg-transparent py-1 h-auto" 
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={control}
                        name={`questions.${questionIndex}.type`}
                        render={({ field }) => (
                            <FormItem className="w-full md:w-[180px]">
                                <Select 
                                    onValueChange={(value) => {
                                        field.onChange(value);
                                            if (value === "TRUE_FALSE") {
                                                setValue(`questions.${questionIndex}.choices`, [
                                                    { text: "True", isCorrect: true },
                                                    { text: "False", isCorrect: false }
                                                ]);
                                            } else if (value === "MULTIPLE_CHOICE" && (!optionFields.length || (optionFields[0] as any).text === "True")) {
                                                setValue(`questions.${questionIndex}.choices`, [
                                                    { text: "", isCorrect: false },
                                                    { text: "", isCorrect: false }
                                                ]);
                                            }
                                        }} 
                                        defaultValue={field.value}
                                    >
                                        <FormControl>
                                            <SelectTrigger className="h-9">
                                                <SelectValue placeholder="Question Type" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="MULTIPLE_CHOICE">Multiple Choice</SelectItem>
                                            <SelectItem value="TRUE_FALSE">True / False</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </FormItem>
                            )}
                        />
                    </div>

                    <div className="space-y-3 bg-muted/5 rounded-lg p-4 border border-dashed border-border/60">
                        <div className="flex items-center justify-between mb-2">
                             <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3" /> Answer Choices
                            </p>
                            {questionType === "MULTIPLE_CHOICE" && (
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => appendOption({ text: "", isCorrect: false })}
                                    className="h-6 text-xs hover:bg-background"
                                >
                                    <Plus className="h-3 w-3 mr-1" /> Add Option
                                </Button>
                            )}
                        </div>
                        
                        <div className="space-y-2">
                            {optionFields.map((option, optionIndex) => (
                                <div key={option.id} className="group/option flex items-center gap-3">
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        className={cn(
                                            "flex-shrink-0 h-8 w-8 rounded-full transition-all",
                                            watch(`questions.${questionIndex}.choices.${optionIndex}.isCorrect`) 
                                                ? "text-green-600 bg-green-100 hover:bg-green-200 ring-2 ring-green-100 ring-offset-1" 
                                                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                        )}
                                        onClick={() => {
                                            optionFields.forEach((_, idx) => {
                                                setValue(
                                                    `questions.${questionIndex}.choices.${idx}.isCorrect`, 
                                                    idx === optionIndex
                                                );
                                            });
                                        }}
                                        title="Mark as correct answer"
                                    >
                                        {watch(`questions.${questionIndex}.choices.${optionIndex}.isCorrect`) 
                                            ? <CheckCircle2 className="h-5 w-5" /> 
                                            : <Circle className="h-5 w-5" />
                                        }
                                    </Button>
                                    
                                    <FormField
                                        control={control}
                                        name={`questions.${questionIndex}.choices.${optionIndex}.text`}
                                        render={({ field }) => (
                                            <FormItem className="flex-1 space-y-0">
                                                <FormControl>
                                                    <Input 
                                                        placeholder={`Option ${optionIndex + 1}`} 
                                                        {...field} 
                                                        value={field.value || ""}
                                                        className={cn(
                                                            "h-9 bg-card transition-all",
                                                            watch(`questions.${questionIndex}.choices.${optionIndex}.isCorrect`) && "border-green-200 bg-green-50/30 dark:bg-green-900/20"
                                                        )}
                                                        readOnly={questionType === "TRUE_FALSE"}
                                                    />
                                                </FormControl>
                                            </FormItem>
                                        )}
                                    />
                                    
                                    {questionType !== "TRUE_FALSE" && (
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => removeOption(optionIndex)}
                                            disabled={optionFields.length <= 2}
                                            className="h-8 w-8 text-muted-foreground/50 hover:text-destructive opacity-0 group-hover/option:opacity-100 transition-opacity"
                                        >
                                            <X className="h-4 w-4" />
                                        </Button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    <FormField
                        control={control}
                        name={`questions.${questionIndex}.explanation`}
                        render={({ field }) => (
                            <FormItem>
                                <FormControl>
                                    <div className="relative">
                                        <Textarea 
                                            placeholder="Add an explanation for the correct answer (optional)..." 
                                            className="min-h-[60px] resize-none text-sm bg-muted/5 focus:bg-background transition-colors pl-9" 
                                            {...field} 
                                            value={field.value || ""}
                                        />
                                        <div className="absolute top-3 left-3 text-muted-foreground">
                                            <HelpCircle className="w-4 h-4" />
                                        </div>
                                    </div>
                                </FormControl>
                            </FormItem>
                        )}
                    />
                </div>
                
                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={onDelete}
                    className="flex-shrink-0 text-muted-foreground/50 hover:text-destructive hover:bg-destructive/10 -mt-2 -mr-2 h-8 w-8"
                    title="Remove question"
                >
                    <X className="h-4 w-4" />
                </Button>
            </div>
        </div>
    );
}
