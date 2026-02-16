"use strict";
"use client";

import { useFormContext } from "react-hook-form";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Clock, Eye, FileText, Video, HelpCircle, Link as LinkIcon, Plus, Trash2, Edit, Upload } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useFieldArray } from "react-hook-form";
import { useState } from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { ArticleEditorModal } from "./ArticleEditorModal";
import { FileUpload } from "@/components/ui/file-upload";
import { fileService } from "@/services/fileService";



import { useRef } from "react";

interface LessonEditorProps {
  sectionIndex: number;
  lessonIndex: number;
}

export function LessonEditor({ sectionIndex, lessonIndex }: LessonEditorProps) {
  const { control, register, watch, setValue, getValues } = useFormContext();
  
  // We need the lesson ID to update
  const lessonId = watch(`sections.${sectionIndex}.lectures.${lessonIndex}.id`);
  
  // Track initial values for comparison
  const defaultValuesRef = useRef<Record<string, any>>({});
  
  const handleFocus = (fieldPath: string) => {
      defaultValuesRef.current[fieldPath] = getValues(fieldPath);
  };
  
  const handleUpdate = async (field: string) => {
      // Local update only (handled by react-hook-form usually, but we might want to do something else here if needed)
      // For now, no API call
      return;
  };

  const type = watch(`sections.${sectionIndex}.lectures.${lessonIndex}.type`);
  const isFree = watch(`sections.${sectionIndex}.lectures.${lessonIndex}.isFree`);

  const [isArticleModalOpen, setIsArticleModalOpen] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  
  const articleContent = watch(`sections.${sectionIndex}.lectures.${lessonIndex}.article`) || "";

  const { fields: resourceFields, append: appendResource, remove: removeResource } = useFieldArray({
    control,
    name: `sections.${sectionIndex}.lectures.${lessonIndex}.resources`
  });

  return (
    <div className="space-y-4 pt-4 border-t border-border mt-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={control}
          name={`sections.${sectionIndex}.lectures.${lessonIndex}.title`}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input 
                  placeholder="Lecture title" 
                  {...register(`sections.${sectionIndex}.lectures.${lessonIndex}.title`)}
                  onFocus={() => handleFocus(`sections.${sectionIndex}.lectures.${lessonIndex}.title`)}
                  onBlur={(e) => {
                      register(`sections.${sectionIndex}.lectures.${lessonIndex}.title`).onBlur(e);
                      handleUpdate("title");
                  }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name={`sections.${sectionIndex}.lectures.${lessonIndex}.type`}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Type</FormLabel>
              <Select 
                  onValueChange={(value) => {
                    setValue(`sections.${sectionIndex}.lectures.${lessonIndex}.type`, value);
                    // Immediate update for select
                    // Just local state update for now
                  }}
                  defaultValue={field.value}
                >
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="VIDEO">
                    <div className="flex items-center gap-2">
                      <Video className="w-4 h-4" /> Video Lesson
                    </div>
                  </SelectItem>
                  <SelectItem value="ARTICLE">
                    <div className="flex items-center gap-2">
                       <FileText className="w-4 h-4" /> Article Lesson
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <FormField
          control={control}
          name={`sections.${sectionIndex}.lectures.${lessonIndex}.description`}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Short Description (Optional)</FormLabel>
              <FormControl>
                <Textarea 
                  placeholder="Brief summary of this lesson..." 
                  className="h-20 resize-none" 
                  {...field} 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
         <FormField
            control={control}
            name={`sections.${sectionIndex}.lectures.${lessonIndex}.duration`}
            render={({ field }) => (
            <FormItem>
                <FormLabel>Duration (min)</FormLabel>
                <FormControl>
                <div className="relative">
                    <Clock className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
                    <Input 
                      type="number" 
                      min={0}
                      {...register(`sections.${sectionIndex}.lectures.${lessonIndex}.duration`, { valueAsNumber: true })}
                      onFocus={() => handleFocus(`sections.${sectionIndex}.lectures.${lessonIndex}.duration`)}
                      onBlur={(e) => {
                          register(`sections.${sectionIndex}.lectures.${lessonIndex}.duration`).onBlur(e);
                          handleUpdate("duration");
                      }}
                      className="pl-9" 
                    />
                </div>
                </FormControl>
                <FormMessage />
            </FormItem>
            )}
        />
        
        <FormField
          control={control}
          name={`sections.${sectionIndex}.lectures.${lessonIndex}.isFree`}
          render={({ field }) => (
            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm h-[74px] items-center">
              <div className="space-y-0.5">
                <FormLabel className="text-base flex items-center gap-2 mb-0">
                   <Eye className="w-4 h-4" /> Free Preview
                </FormLabel>
              </div>
              <FormControl>
                <Switch
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
            </FormItem>
          )}
        />
      </div>

      <Tabs defaultValue="content" className="w-full mt-2">
        <TabsList className="grid w-full grid-cols-3 mb-4">
            <TabsTrigger value="content">Lesson Content</TabsTrigger>
            <TabsTrigger value="resources" className="flex items-center gap-2">
                <LinkIcon className="w-3 h-3" /> Resources
            </TabsTrigger>
            <TabsTrigger value="quiz" className="flex items-center gap-2">
                <HelpCircle className="w-3 h-3" /> Associated Quiz
            </TabsTrigger>
        </TabsList>
        
        <TabsContent value="content" className="space-y-4">
            {type === "VIDEO" && (
                <FormField
                control={control}
                name={`sections.${sectionIndex}.lectures.${lessonIndex}.content`}
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Video Source</FormLabel>
                    <FormControl>
                        <div className="space-y-4">
                            <FileUpload
                                onUpload={(url) => field.onChange(url)}
                                value={field.value}
                                accept={{ "video/*": [] }}
                                type="video"
                                label="Upload Lesson Video"
                                description="MP4, WebM or Ogg (max 100MB)"
                                maxSize={100 * 1024 * 1024}
                            />
                        </div>
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
            )}

            {type === "ARTICLE" && (
                <div className="space-y-4">
                  {/* File Extraction Area */}
                  <div className="border border-dashed border-border rounded-lg p-4 bg-muted/10">
                    <div className="flex items-center justify-between mb-3">
                        <div className="space-y-1">
                            <h5 className="text-sm font-medium flex items-center gap-2">
                                <FileText className="w-4 h-4 text-primary" /> 
                                Import Content from File
                            </h5>
                            <p className="text-xs text-muted-foreground">
                                Upload a PDF or Document to extract text automatically.
                            </p>
                        </div>
                        {isExtracting && (
                            <div className="flex items-center gap-2 text-xs text-muted-foreground bg-background px-3 py-1 rounded-full border">
                                <Loader2 className="w-3 h-3 animate-spin" />
                                Extracting...
                            </div>
                        )}
                    </div>
                    
                    <FileUpload
                        onUpload={async (url, file) => {
                            try {
                                setIsExtracting(true);
                                const text = await fileService.extractText(file);
                                // Append or replace? Let's append if there is content, or replace if empty.
                                const currentContent = watch(`sections.${sectionIndex}.lectures.${lessonIndex}.article`);
                                const newContent = currentContent ? `${currentContent}\n\n---\n\n${text}` : text;
                                
                                setValue(`sections.${sectionIndex}.lectures.${lessonIndex}.article`, newContent, { shouldDirty: true, shouldValidate: true });
                                toast.success("Content extracted successfully");
                            } catch (error) {
                                toast.error("Failed to extract content");
                                console.error(error);
                            } finally {
                                setIsExtracting(false);
                            }
                        }}
                        value={null} // Always reset
                        type="file"
                        accept={{ "application/pdf": [], "application/msword": [], "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [], "text/plain": [] }}
                        label="Drop PDF or Doc to extract"
                        description="PDF, DOCX, TXT (max 5MB)"
                        variant="compact"
                        className="min-h-[80px]"
                        disabled={isExtracting}
                    />
                  </div>

                  <div className="border border-border rounded-lg p-4 bg-card shadow-sm/50">
                    <div className="flex items-start justify-between mb-4">
                        <div className="space-y-1">
                            <h4 className="text-sm font-medium flex items-center gap-2">
                                <FileText className="w-4 h-4 text-primary" />
                                Article Content
                            </h4>
                            <p className="text-xs text-muted-foreground">
                                Write or paste your article content using the rich text editor.
                            </p>
                        </div>
                        <Button 
                            type="button" 
                            variant="outline" 
                            size="sm"
                            onClick={() => setIsArticleModalOpen(true)}
                            className="bg-background"
                        >
                            <Edit className="w-3.5 h-3.5 mr-2" />
                            Open Editor
                        </Button>
                    </div>

                    <div className="bg-muted/30 rounded-md p-4 min-h-[100px] border border-border/50 text-sm max-h-[200px] overflow-y-auto">
                        {articleContent ? (
                            <div className="prose prose-sm dark:prose-invert max-w-none line-clamp-6" dangerouslySetInnerHTML={{ __html: articleContent }} />
                        ) : (
                            <div className="text-center py-8 text-muted-foreground italic flex flex-col items-center gap-2">
                                <FileText className="w-8 h-8 opacity-20" />
                                No content yet. Click "Open Editor" to start writing.
                            </div>
                        )}
                    </div>

                    <ArticleEditorModal
                        isOpen={isArticleModalOpen}
                        onClose={() => setIsArticleModalOpen(false)}
                        initialContent={articleContent}
                        onSave={(content) => setValue(`sections.${sectionIndex}.lectures.${lessonIndex}.article`, content, { shouldDirty: true })}
                        title={`Lesson ${lessonIndex + 1} Article`}
                    />
                  </div>
                </div>
            )}
        </TabsContent>

        <TabsContent value="resources" className="space-y-4">
            <div className="space-y-3">
                {resourceFields.map((field, index) => (
                    <div key={field.id} className="flex items-start gap-2 p-3 border rounded-md bg-muted/20">
                        <div className="flex-1 space-y-2">
                            <FormField
                                control={control}
                                name={`sections.${sectionIndex}.lectures.${lessonIndex}.resources.${index}.title`}
                                render={({ field }) => (
                                    <FormItem className="space-y-0">
                                        <FormControl>
                                            <Input placeholder="Resource Title (e.g. Slide Deck)" className="h-8 text-sm" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                             <FormField
                                control={control}
                                name={`sections.${sectionIndex}.lectures.${lessonIndex}.resources.${index}.url`}
                                render={({ field }) => (
                                    <FormItem className="space-y-0">
                                        <FormControl>
                                            {watch(`sections.${sectionIndex}.lectures.${lessonIndex}.resources.${index}.type`) === "FILE" || watch(`sections.${sectionIndex}.lectures.${lessonIndex}.resources.${index}.type`) === "PDF" ? (
                                                <div className="mt-2">
                                                    <FileUpload
                                                        onUpload={(url, file) => {
                                                            field.onChange(url);
                                                            // Auto-set title if empty
                                                            const titlePath = `sections.${sectionIndex}.lectures.${lessonIndex}.resources.${index}.title`;
                                                            const currentTitle = watch(titlePath);
                                                            if (!currentTitle && file) {
                                                                setValue(titlePath, file.name.split('.').slice(0, -1).join('.') || file.name);
                                                            }
                                                        }}
                                                        value={field.value}
                                                        type="file"
                                                        label="Upload Resource"
                                                        description="Max 10MB"
                                                        variant="compact"
                                                        className="min-h-[60px]"
                                                    />
                                                </div>
                                            ) : (
                                                <div className="flex items-center mt-2">
                                                    <LinkIcon className="w-3 h-3 mr-2 text-muted-foreground" />
                                                    <Input 
                                                        placeholder="https://..." 
                                                        className="h-8 text-sm" 
                                                        value={field.value ?? ""}
                                                        onChange={field.onChange}
                                                        onBlur={field.onBlur}
                                                        disabled={field.disabled}
                                                        name={field.name}
                                                        ref={field.ref}
                                                    />
                                                </div>
                                            )}
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-muted-foreground hover:text-destructive"
                                onClick={() => removeResource(index)}
                            >
                                <Trash2 className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                ))}
                
                <div className="grid grid-cols-2 gap-2">
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="w-full"
                        onClick={() => appendResource({ title: "", url: "", type: "LINK" })}
                    >
                        <LinkIcon className="w-3 h-3 mr-2" /> Add Link
                    </Button>
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="w-full"
                        onClick={() => appendResource({ title: "", url: "", type: "FILE" })}
                    >
                        <Upload className="w-3 h-3 mr-2" /> Upload File
                    </Button>
                </div>
            </div>
        </TabsContent>

        <TabsContent value="quiz">
            <div className="bg-muted/30 p-8 rounded-lg text-center border-2 border-dashed border-border flex flex-col items-center justify-center gap-3">
                <div className="bg-primary/10 p-3 rounded-full">
                    <HelpCircle className="w-6 h-6 text-primary" />
                </div>
                <div>
                     <h4 className="font-medium">Quiz Association</h4>
                     <p className="text-sm text-muted-foreground mt-1 max-w-sm">
                        You can attach a quiz to this lesson to test student knowledge after they complete the video or article.
                    </p>
                </div>
                <Button variant="outline" size="sm" className="mt-2">
                    Create/Select Quiz
                </Button>
            </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
