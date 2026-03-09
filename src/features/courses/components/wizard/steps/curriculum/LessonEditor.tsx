"use strict";
"use client";

import { useFormContext } from "react-hook-form";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Clock, Eye, FileText, Video, HelpCircle, Link as LinkIcon, Plus, Trash2, Edit, Upload, Save } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
import { useFieldArray } from "react-hook-form";
import { useState } from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { ArticleEditorModal } from "./ArticleEditorModal";
import { FileUpload } from "@/components/ui/file-upload";
import { fileService } from "@/services/fileService";
import { LessonService } from "@/services/lesson.service";
import { useUpdateLesson } from "@/features/courses/hooks/lessons/useUpdateLesson";



import { useRef } from "react";

interface LessonEditorProps {
  sectionIndex: number;
  lessonIndex: number;
}

export function LessonEditor({ sectionIndex, lessonIndex }: LessonEditorProps) {
  const { control, register, watch, setValue, getValues } = useFormContext();
  
  // We need the lesson ID to update
  const lessonId = watch(`sections.${sectionIndex}.lessons.${lessonIndex}.id`);
  
  // Track initial values for comparison
  const defaultValuesRef = useRef<Record<string, any>>({});
  
  const handleFocus = (fieldPath: string) => {
      defaultValuesRef.current[fieldPath] = getValues(fieldPath);
  };
  
  const { mutateAsync: updateLesson } = useUpdateLesson();
  
  const handleUpdate = async (field: string) => {
      const currentValue = getValues(`sections.${sectionIndex}.lessons.${lessonIndex}.${field}`);
      
      // Prevent unnecessary API calls if value hasn't changed
      // Note: for deep objects like resources, simple equality might fail, but for strings/numbers it works.
      if (currentValue === defaultValuesRef.current[field]) return;

      if (lessonId) {
          try {
             await updateLesson({ 
                 id: lessonId, 
                 data: { [field]: currentValue } 
             });
             defaultValuesRef.current[field] = currentValue;
          } catch (error) {
              // Error handled by hook
          }
      }
  };


  const isFree = watch(`sections.${sectionIndex}.lessons.${lessonIndex}.isFree`);

  const [isArticleModalOpen, setIsArticleModalOpen] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  
  // State for resource deletion modal
  const [resourceToDeleteIndex, setResourceToDeleteIndex] = useState<number | null>(null);
  const [isDeletingResource, setIsDeletingResource] = useState(false);
  
  // State for link saving
  const [savingLinkIndex, setSavingLinkIndex] = useState<number | null>(null);
  
  const articleContent = watch(`sections.${sectionIndex}.lessons.${lessonIndex}.article`) || "";

  const { fields: resourceFields, append: appendResource, remove: removeResource } = useFieldArray({
    control,
    name: `sections.${sectionIndex}.lessons.${lessonIndex}.resources`
  });

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <FormField
          control={control}
          name={`sections.${sectionIndex}.lessons.${lessonIndex}.title`}
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground">Title</FormLabel>
              <FormControl>
                <Input 
                  placeholder="Lecture title" 
                  className="bg-background font-medium"
                  {...register(`sections.${sectionIndex}.lessons.${lessonIndex}.title`)}
                  onFocus={() => handleFocus("title")}
                  onBlur={(e) => {
                      register(`sections.${sectionIndex}.lessons.${lessonIndex}.title`).onBlur(e);
                      handleUpdate("title");
                  }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <FormField
          control={control}
          name={`sections.${sectionIndex}.lessons.${lessonIndex}.description`}
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground">Short Description (Optional)</FormLabel>
              <FormControl>
                <Textarea 
                  placeholder="Brief summary of this lesson..." 
                  className="h-20 resize-none" 
                  onFocus={() => handleFocus("description")}
                  onBlur={(e) => {
                      field.onBlur();
                      handleUpdate("description");
                  }} 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

      <div className="space-y-4">
        <FormField
          control={control}
          name={`sections.${sectionIndex}.lessons.${lessonIndex}.isFree`}
          render={({ field }) => (
            <FormItem className="flex flex-row items-center justify-between rounded-lg border border-border/50 bg-background p-3 shadow-sm h-[70px] items-center">
              <div className="space-y-0.5">
                <FormLabel className="text-sm font-medium flex items-center gap-2 mb-0">
                   <Eye className="w-4 h-4 text-primary" /> Free Preview
                </FormLabel>
                <p className="text-[10px] text-muted-foreground">Allow students to watch for free</p>
              </div>
              <FormControl>
                <Switch
                  checked={field.value}
                  onCheckedChange={(checked) => {
                      field.onChange(checked);
                      handleUpdate("isFree");
                  }}
                />
              </FormControl>
            </FormItem>
          )}
        />
      </div>

      <Tabs defaultValue="video" className="w-full mt-2">
        <TabsList className="flex w-full justify-start gap-2 bg-transparent p-0 mb-6 h-auto flex-wrap">
            <TabsTrigger 
                value="video" 
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-border/50 bg-background data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:border-primary transition-all"
            >
                <Video className="w-3.5 h-3.5" /> Video
            </TabsTrigger>
            <TabsTrigger 
                value="article" 
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-border/50 bg-background data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:border-primary transition-all"
            >
                <FileText className="w-3.5 h-3.5" /> Article
            </TabsTrigger>
            <TabsTrigger 
                value="resources" 
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-border/50 bg-background data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:border-primary transition-all"
            >
                <LinkIcon className="w-3.5 h-3.5" /> Resources
            </TabsTrigger>
            <TabsTrigger 
                value="preview" 
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-border/50 bg-background data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:border-primary transition-all ml-auto"
            >
                <Eye className="w-3.5 h-3.5" /> Preview
            </TabsTrigger>
        </TabsList>
        
        <TabsContent value="video" className="space-y-6">
            <div className="space-y-4">
                <div className="bg-muted/10 p-4 rounded-lg border border-dashed border-border flex flex-col items-center justify-center text-center gap-2 mb-4">
                     <div className="bg-primary/10 p-2 rounded-full">
                         <Video className="w-5 h-5 text-primary" />
                     </div>
                     <div>
                         <h4 className="font-medium text-sm">Video Content</h4>
                         <p className="text-xs text-muted-foreground max-w-xs">
                             Upload a video file for this lesson. We support MP4, WebM, and Ogg formats.
                         </p>
                     </div>
                </div>

                <FormField
                control={control}
                name={`sections.${sectionIndex}.lessons.${lessonIndex}.content`}
                render={({ field }) => (
                    <FormItem>
                    <FormControl>
                        <FileUpload
                            onUpload={async (url, file) => {
                                field.onChange(url);
                                
                                const getVideoDuration = (file: File): Promise<number> => {
                                    return new Promise((resolve) => {
                                        const video = document.createElement('video');
                                        video.preload = 'metadata';
                                        video.onloadedmetadata = () => {
                                            window.URL.revokeObjectURL(video.src);
                                            resolve(video.duration);
                                        };
                                        video.onerror = () => resolve(0);
                                        video.src = URL.createObjectURL(file);
                                    });
                                }

                                try {
                                    let durationMin = 0;
                                    try {
                                        const durationSec = await getVideoDuration(file);
                                        if (durationSec > 0) {
                                            durationMin = Math.max(1, Math.round(durationSec / 60));
                                            setValue(`sections.${sectionIndex}.lessons.${lessonIndex}.duration`, durationMin, { shouldDirty: true });
                                        }
                                    } catch (e) {
                                        console.error("Failed to extract duration", e);
                                    }

                                    if (lessonId && file) {
                                        await updateLesson({ 
                                            id: lessonId, 
                                            data: { 
                                                video: file,
                                                ...(durationMin > 0 ? { duration: durationMin } : {})
                                            } 
                                        });
                                        toast.success("Video uploaded successfully");
                                    }
                                } catch (err) {
                                    toast.error("Failed to upload video");
                                    console.error("Upload error", err);
                                }
                            }}
                            value={field.value}
                            accept={{ "video/*": [] }}
                            type="video"
                            label="Upload Lesson Video"
                            description="MP4, WebM or Ogg (max 100MB)"
                            maxSize={100 * 1024 * 1024}
                        />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </div>
        </TabsContent>

        <TabsContent value="article" className="space-y-6">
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
                            const currentContent = watch(`sections.${sectionIndex}.lessons.${lessonIndex}.article`);
                            const newContent = currentContent ? `${currentContent}\n\n---\n\n${text}` : text;
                            
                            // Update local form
                            setValue(`sections.${sectionIndex}.lessons.${lessonIndex}.article`, newContent, { shouldDirty: true, shouldValidate: true });
                            
                            // Save to backend immediately
                            if (lessonId) {
                                await updateLesson({
                                    id: lessonId,
                                    data: { article: newContent }
                                });
                                toast.success("Content extracted and saved");
                            } else {
                                toast.success("Content extracted (save course to persist)");
                            }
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
                    onSave={async (content) => {
                        setValue(`sections.${sectionIndex}.lessons.${lessonIndex}.article`, content, { shouldDirty: true });
                        if (lessonId) {
                            try {
                                await updateLesson({
                                    id: lessonId,
                                    data: { article: content }
                                });
                                toast.success("Article content saved");
                            } catch (e) {
                                // handled
                            }
                        }
                    }}
                    title={`Lesson ${lessonIndex + 1} Article`}
                />
                </div>
            </div>
        </TabsContent>

        <TabsContent value="resources" className="space-y-4">
            <div className="space-y-3">
                {resourceFields.map((field, index) => (
                    <div key={field.id} className="flex items-start gap-2 p-3 border rounded-md bg-muted/20">
                        <div className="flex-1 space-y-2">
                            <FormField
                                control={control}
                                name={`sections.${sectionIndex}.lessons.${lessonIndex}.resources.${index}.title`}
                                render={({ field }) => (
                                    <FormItem className="space-y-0">
                                        <FormControl>
                                            <Input 
                                              placeholder="Resource Title (e.g. Slide Deck)" 
                                              className="h-8 text-sm" 
                                              {...field}
                                              onBlur={(e) => {
                                                  field.onBlur();
                                                  handleUpdate("resources");
                                              }}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                             <FormField
                                control={control}
                                name={`sections.${sectionIndex}.lessons.${lessonIndex}.resources.${index}.url`}
                                render={({ field }) => (
                                    <FormItem className="space-y-0">
                                        <FormControl>
                                            {watch(`sections.${sectionIndex}.lessons.${lessonIndex}.resources.${index}.type`) === "FILE" || watch(`sections.${sectionIndex}.lessons.${lessonIndex}.resources.${index}.type`) === "PDF" ? (
                                                <div className="mt-2">
                                                    <FileUpload
                                                        onUpload={async (url, file) => {
                                                            field.onChange(url);
                                                            // Auto-set title if empty
                                                            const titlePath = `sections.${sectionIndex}.lessons.${lessonIndex}.resources.${index}.title`;
                                                            const currentTitle = watch(titlePath);
                                                            const actualTitle = currentTitle || (file ? file.name.split('.').slice(0, -1).join('.') || file.name : "Resource");
                                                            
                                                            if (!currentTitle && file) {
                                                                setValue(titlePath, actualTitle);
                                                            }
                                                            
                                                            if (lessonId && file) {
                                                                try {
                                                                    const res = await LessonService.addResourceFile(lessonId, file, actualTitle);
                                                                    // We might want to save the new resource ID if the backend returns it
                                                                    if (res?.data?.id) {
                                                                        setValue(`sections.${sectionIndex}.lessons.${lessonIndex}.resources.${index}.id`, res.data.id);
                                                                    }
                                                                    toast.success("Resource uploaded successfully");
                                                                } catch (error) {
                                                                    toast.error("Failed to save resource to database");
                                                                }
                                                            } else {
                                                                handleUpdate("resources");
                                                                toast.success("Resource attached");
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
                                                <div className="flex items-center mt-2 gap-2">
                                                    <div className="flex-1 flex items-center relative">
                                                        <LinkIcon className="w-3 h-3 ml-3 absolute text-muted-foreground" />
                                                        <Input 
                                                            placeholder="https://..." 
                                                            className="h-8 text-sm pl-8" 
                                                            value={field.value ?? ""}
                                                            onChange={field.onChange}
                                                            disabled={field.disabled || savingLinkIndex === index}
                                                            name={field.name}
                                                            ref={field.ref}
                                                        />
                                                    </div>
                                                    
                                                    {!watch(`sections.${sectionIndex}.lessons.${lessonIndex}.resources.${index}.id`) && (
                                                        <Button
                                                            type="button"
                                                            variant="default"
                                                            size="sm"
                                                            className="h-8"
                                                            disabled={savingLinkIndex === index || !field.value || !watch(`sections.${sectionIndex}.lessons.${lessonIndex}.resources.${index}.title`)}
                                                            onClick={async () => {
                                                                const currentUrl = field.value;
                                                                const currentTitle = watch(`sections.${sectionIndex}.lessons.${lessonIndex}.resources.${index}.title`);
                                                                
                                                                if (lessonId && currentUrl && currentTitle) {
                                                                    setSavingLinkIndex(index);
                                                                    try {
                                                                        const res = await LessonService.addResourceLink(lessonId, currentTitle, currentUrl);
                                                                        if (res?.data?.id) {
                                                                            setValue(`sections.${sectionIndex}.lessons.${lessonIndex}.resources.${index}.id`, res.data.id);
                                                                            handleUpdate("resources");
                                                                        }
                                                                        toast.success("Resource link saved");
                                                                    } catch (error) {
                                                                        toast.error("Failed to save resource link");
                                                                    } finally {
                                                                        setSavingLinkIndex(null);
                                                                    }
                                                                }
                                                            }}
                                                        >
                                                            {savingLinkIndex === index ? (
                                                                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                                            ) : (
                                                                <Save className="w-4 h-4 mr-2" />
                                                            )}
                                                            Save
                                                        </Button>
                                                    )}
                                                </div>
                                            )}
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <AlertDialog open={resourceToDeleteIndex === index} onOpenChange={(open) => !open && setResourceToDeleteIndex(null)}>
                                <AlertDialogTrigger asChild>
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        className="h-8 w-8 text-muted-foreground hover:text-destructive"
                                        onClick={() => setResourceToDeleteIndex(index)}
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>Delete Resource</AlertDialogTitle>
                                        <AlertDialogDescription>
                                            Are you sure you want to delete this resource? This action cannot be undone.
                                        </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                        <AlertDialogCancel disabled={isDeletingResource}>Cancel</AlertDialogCancel>
                                        <AlertDialogAction
                                            className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
                                            disabled={isDeletingResource}
                                            onClick={async (e) => {
                                                e.preventDefault();
                                                setIsDeletingResource(true);
                                                
                                                const resourceId = getValues(`sections.${sectionIndex}.lessons.${lessonIndex}.resources.${index}.id`);
                                                
                                                if (resourceId) {
                                                    try {
                                                        await LessonService.deleteResource(resourceId);
                                                        toast.success("Resource deleted");
                                                    } catch (error) {
                                                        toast.error("Failed to delete resource");
                                                        setIsDeletingResource(false);
                                                        setResourceToDeleteIndex(null);
                                                        return; // Avoid UI removal if DB delete fails
                                                    }
                                                }
                                                
                                                removeResource(index);
                                                
                                                if (lessonId && !resourceId) {
                                                    // Update fallback for unpersisted items
                                                    const allRes = getValues(`sections.${sectionIndex}.lessons.${lessonIndex}.resources`) || [];
                                                    const newRes = allRes.filter((_: any, i: number) => i !== index);
                                                    await updateLesson({ id: lessonId, data: { resources: newRes } });
                                                }
                                                
                                                setIsDeletingResource(false);
                                                setResourceToDeleteIndex(null);
                                            }}
                                        >
                                            {isDeletingResource ? (
                                                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                            ) : (
                                                <Trash2 className="w-4 h-4 mr-2" />
                                            )}
                                            {isDeletingResource ? "Deleting..." : "Delete"}
                                        </AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        </div>
                    </div>
                ))}
                
                <div className="grid grid-cols-2 gap-2">
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="w-full"
                        onClick={async () => {
                            const newRes = { title: "", url: "", type: "LINK" };
                            appendResource(newRes);
                            const allRes = getValues(`sections.${sectionIndex}.lessons.${lessonIndex}.resources`) || [];
                            if (lessonId) {
                                await updateLesson({ id: lessonId, data: { resources: [...allRes, newRes] } });
                            }
                        }}
                    >
                        <LinkIcon className="w-3 h-3 mr-2" /> Add Link
                    </Button>
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="w-full"
                        onClick={async () => {
                            const newRes = { title: "", url: "", type: "FILE" };
                            appendResource(newRes);
                             const allRes = getValues(`sections.${sectionIndex}.lessons.${lessonIndex}.resources`) || [];
                             if (lessonId) {
                                await updateLesson({ id: lessonId, data: { resources: [...allRes, newRes] } });
                             }
                        }}
                    >
                        <Upload className="w-3 h-3 mr-2" /> Upload File
                    </Button>
                </div>
            </div>
        </TabsContent>

        <TabsContent value="preview" className="space-y-6">
            <div className="bg-card rounded-xl border border-border p-6 mt-4">
                <h3 className="text-lg font-semibold mb-4 border-b pb-2">Lesson Preview</h3>
                
                <div className="space-y-6">
                    {/* Video Appears Here Conceptually */}
                    {watch(`sections.${sectionIndex}.lessons.${lessonIndex}.content`) && (
                        <div className="bg-muted/30 aspect-video rounded-md flex items-center justify-center border border-border/50">
                            <div className="text-center text-muted-foreground">
                                <Video className="w-8 h-8 opacity-20 mx-auto mb-2" />
                                <p className="text-sm">Video content ready</p>
                            </div>
                        </div>
                    )}
                    
                    {/* Article Formatted Conceptually */}
                    {articleContent && (
                        <div className="prose prose-sm dark:prose-invert max-w-none">
                            <hr />
                            <div dangerouslySetInnerHTML={{ __html: articleContent }} />
                            <hr />
                        </div>
                    )}

                    {/* Resources explicitly shown */}
                    <div>
                        <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                            <LinkIcon className="w-4 h-4 text-primary" />
                            Attached Resources
                        </h4>
                        
                        {!watch(`sections.${sectionIndex}.lessons.${lessonIndex}.resources`) || watch(`sections.${sectionIndex}.lessons.${lessonIndex}.resources`).length === 0 ? (
                            <p className="text-sm text-muted-foreground italic">No resources attached to this lesson yet.</p>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {watch(`sections.${sectionIndex}.lessons.${lessonIndex}.resources`).map((res: any, idx: number) => {
                                    const rUrl = res.url || res.fileUrl || '';
                                    if (!res.title || !rUrl) return null;
                                    const rType = (res.type || res.fileType || '').toUpperCase();
                                    const isFile = rType === 'FILE' || rType === 'PDF' || rType === 'DOCUMENT' || rUrl.startsWith('/');
                                    
                                    return (
                                        <a 
                                            key={idx}
                                            href={rUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-start gap-3 p-3 rounded-lg border border-border hover:border-primary hover:bg-primary/5 transition-colors group"
                                        >
                                            <div className="bg-muted p-2 rounded-md group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                                                {isFile ? <FileText className="w-4 h-4" /> : <LinkIcon className="w-4 h-4" />}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium truncate group-hover:text-primary transition-colors">
                                                    {res.title}
                                                </p>
                                                <p className="text-xs text-muted-foreground truncate">
                                                    {isFile ? "Download File" : "External Link"}
                                                </p>
                                            </div>
                                        </a>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </TabsContent>

      </Tabs>
    </div>
  );
}
