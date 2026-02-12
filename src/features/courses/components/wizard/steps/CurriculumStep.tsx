"use client";

import { useFieldArray, useFormContext } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import { 
    Plus, 
    Trash2, 
    GripVertical, 
    FileText, 
    Video as VideoIcon, 
    HelpCircle,
    LayoutList,
    Pencil,
    Clock
} from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select";

export function CurriculumStep() {
  const { control } = useFormContext();
  
  const { fields: sectionFields, append: appendSection, remove: removeSection } = useFieldArray({
    control,
    name: "sections",
  });

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      
      {/* Curriculum Card */}
      <div className="bg-card rounded-xl border border-border p-6 space-y-6">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
             <LayoutList className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-foreground">Course Curriculum</h3>
            <p className="text-sm text-muted-foreground">
              Build your course curriculum by adding sections and lectures
            </p>
          </div>
        </div>

        <Separator />

        <div className="space-y-6">
            <Accordion type="multiple" defaultValue={sectionFields.map((_, i) => `item-${i}`)} className="w-full space-y-4">
            {sectionFields.map((section, sectionIndex) => (
                <AccordionItem key={section.id} value={`item-${sectionIndex}`} className="border border-border rounded-lg bg-background/50 px-4">
                    <div className="flex items-center py-4 gap-4">
                        <GripVertical className="h-5 w-5 text-muted-foreground cursor-grab" />
                        <div className="flex-1">
                            <FormField
                                control={control}
                                name={`sections.${sectionIndex}.title`}
                                render={({ field }) => (
                                <FormItem className="mb-0 space-y-0 relative group/input">
                                    <FormControl>
                                    <div className="relative">
                                        <Input 
                                            placeholder={`Section ${sectionIndex + 1} Title`} 
                                            className="font-semibold text-lg border-transparent hover:border-input focus:border-ring h-auto py-1 px-2 -ml-2 bg-transparent shadow-none transition-colors pr-8"
                                            {...field} 
                                        />
                                        <Pencil className="w-3 h-3 text-muted-foreground absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover/input:opacity-100 transition-opacity" />
                                    </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                        </div>
                        <div className="flex items-center gap-2">
                            <Button 
                                type="button"
                                variant="ghost" 
                                size="icon" 
                                onClick={() => removeSection(sectionIndex)}
                                className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 h-8 w-8"
                            >
                                <Trash2 className="h-4 w-4" />
                            </Button>
                            <AccordionTrigger className="hover:no-underline py-0" />
                        </div>
                    </div>
                
                <AccordionContent className="pt-2 pb-6 pl-4 border-t border-border">
                    <LecturesList nestingIndex={sectionIndex} control={control} />
                </AccordionContent>
                </AccordionItem>
            ))}
            </Accordion>

            <Button
            type="button"
            variant="outline"
            className="w-full border-dashed py-6 text-primary border-primary/20 hover:bg-primary/5 hover:text-primary hover:border-primary/50"
            onClick={() => appendSection({ title: "", lectures: [] })}
            >
            <Plus className="mr-2 h-4 w-4" /> Add Section
            </Button>
        </div>
      </div>
    </div>
  );
}

function LecturesList({ nestingIndex, control }: { nestingIndex: number; control: any }) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: `sections.${nestingIndex}.lectures`,
  });

  return (
    <div className="space-y-3 mt-4">
      {fields.map((item, k) => (
        <div key={item.id} className="flex items-start gap-3 p-3 bg-muted/40 border border-border/50 rounded-md group hover:border-border transition-colors">
            <div className="mt-3">
                <VideoIcon className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="flex-1 grid gap-4 md:grid-cols-[2fr,1fr,1fr]">
                <FormField
                    control={control}
                    name={`sections.${nestingIndex}.lectures.${k}.title`}
                    render={({ field }) => (
                    <FormItem>
                        <FormControl>
                        <Input placeholder="Lecture title" {...field} className="bg-background border-gray-300 dark:border-gray-600 h-10" />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                 <FormField
                    control={control}
                    name={`sections.${nestingIndex}.lectures.${k}.type`}
                    render={({ field }) => (
                    <FormItem>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger className="bg-background border-gray-300 dark:border-gray-600 h-10">
                                <SelectValue placeholder="Type" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="VIDEO">Video</SelectItem>
                                <SelectItem value="ARTICLE">Article</SelectItem>
                                <SelectItem value="QUIZ">Quiz</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                 <FormField
                    control={control}
                    name={`sections.${nestingIndex}.lectures.${k}.duration`}
                    render={({ field }) => (
                    <FormItem>
                        <FormControl>
                        <div className="relative">
                            <Clock className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
                            <Input 
                                type="number" 
                                min="0" 
                                placeholder="Min" 
                                {...field} // This binds value, onChange, onBlur
                                onChange={(e) => field.onChange(e.target.valueAsNumber)} // Ensure number type
                                className="bg-background border-gray-300 dark:border-gray-600 h-10 pl-9" 
                            />
                        </div>
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
            </div>
            <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => remove(k)}
                className="opacity-0 group-hover:opacity-100 transition-all text-muted-foreground hover:text-destructive hover:bg-destructive/10 h-10 w-10"
            >
                <Trash2 className="h-4 w-4" />
            </Button>
        </div>
      ))}

      <div className="flex items-center gap-4">
        <Button
            type="button"
            variant="ghost"
            size="sm"
            className="text-primary hover:text-primary/90 hover:bg-primary/10 ml-1"
            onClick={() => {
            append({ title: "", type: "VIDEO", isPreview: false, duration: 0 });
            }}
        >
            <Plus className="mr-2 h-4 w-4" /> Add Lecture
        </Button>
        
        {/* Show error for the lecture array if any */}
        {/* We need to access errors safely. Typescript might complain about dynamic access */}
        {(() => {
            const { formState: { errors } } = useFormContext();
            const sectionErrors = (errors.sections as any)?.[nestingIndex];
            const lectureError = sectionErrors?.lectures?.message || sectionErrors?.lectures?.root?.message;
            
            if (lectureError && typeof lectureError === 'string') {
                return <p className="text-destructive text-sm font-medium">{lectureError}</p>;
            }
            return null;
        })()}
      </div>
    </div>
  );
}
