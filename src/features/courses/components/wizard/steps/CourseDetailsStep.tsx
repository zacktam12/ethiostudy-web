"use client";

import { useFormContext } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { 
  FileText, 
  Image, 
  Video, 
  Upload, 
  Play, 
  Sparkles,
  AlertCircle,
  CheckCircle2,
  Bold,
  Italic,
  List,
  ListOrdered,
  Link2,
  Quote,
  Heading1
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRef, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function CourseDetailsStep() {
  const { control } = useFormContext();
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const insertMarkdown = (onChange: (value: string) => void, value: string, prefix: string, suffix: string = "") => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = value || ""; // Use passed value or fallback
    const before = text.substring(0, start);
    const selection = text.substring(start, end);
    const after = text.substring(end);

    const newText = `${before}${prefix}${selection}${suffix}${after}`;
    
    // Update form value
    onChange(newText);
    
    // Restore focus and selection
    setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(
            start + prefix.length,
            end + prefix.length
        );
    }, 0);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      
      {/* Course Description Card */}
      <div className="bg-card rounded-xl border border-border p-6 space-y-6">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <FileText className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-foreground">Course Description</h3>
            <p className="text-sm text-muted-foreground">
              Help students understand what they'll learn and why they should enroll
            </p>
          </div>
        </div>

        <Separator />

        <FormField
          control={control}
          name="description"
          render={({ field }) => {
            return (
            <FormItem>
              <div className="flex items-center justify-between mb-2">
                <FormLabel className="text-sm font-medium text-foreground">
                  Full Description
                </FormLabel>
                <span className="text-xs text-muted-foreground">
                  {field.value?.length || 0}/2000
                </span>
              </div>
              
              <Tabs defaultValue="write" className="w-full">
                <div className="border border-input border-gray-300 dark:border-gray-600 rounded-md overflow-hidden focus-within:ring-1 focus-within:ring-primary focus-within:border-primary transition-all bg-background"></div>
                  

                  {/* Toolbar */}
                          <div className="flex justify-between bg-muted/30 border-b border-border sticky top-0 z-10">
                              <TabsList className="bg-transparent">
                      <TabsTrigger value="write">Write</TabsTrigger>
                      <TabsTrigger value="preview">Preview</TabsTrigger>
                  </TabsList>
                  <div className="flex items-center gap-1">
                  <Button
                                  type="button"
                                  variant="ghost" 
                                  size="icon"
                                  className="h-8 w-8 hover:bg-background text-muted-foreground hover:text-foreground"
                                  onClick={() => insertMarkdown(field.onChange, field.value, "**", "**")}
                                  title="Bold"
                              >
                                  <Bold className="h-4 w-4" />
                              </Button>
                              <Button
                                  type="button"
                                  variant="ghost" 
                                  size="icon"
                                  className="h-8 w-8 hover:bg-background text-muted-foreground hover:text-foreground"
                                  onClick={() => insertMarkdown(field.onChange, field.value, "*", "*")}
                                  title="Italic"
                              >
                                  <Italic className="h-4 w-4" />
                              </Button>
                              <Separator orientation="vertical" className="h-4 mx-1" />
                              <Button
                                  type="button"
                                  variant="ghost" 
                                  size="icon"
                                  className="h-8 w-8 hover:bg-background text-muted-foreground hover:text-foreground"
                                  onClick={() => insertMarkdown(field.onChange, field.value, "- ")}
                                  title="Bullet List"
                              >
                                  <List className="h-4 w-4" />
                              </Button>
                              <Button
                                  type="button"
                                  variant="ghost" 
                                  size="icon"
                                  className="h-8 w-8 hover:bg-background text-muted-foreground hover:text-foreground"
                                  onClick={() => insertMarkdown(field.onChange, field.value, "1. ")}
                                  title="Numbered List"
                              >
                                  <ListOrdered className="h-4 w-4" />
                              </Button>
                              <Separator orientation="vertical" className="h-4 mx-1" />
                              <Button
                                  type="button"
                                  variant="ghost" 
                                  size="icon"
                                  className="h-8 w-8 hover:bg-background text-muted-foreground hover:text-foreground"
                                  onClick={() => insertMarkdown(field.onChange, field.value, "# ")}
                                  title="Heading"
                              >
                                  <Heading1 className="h-4 w-4" />
                              </Button>
                              <Button
                                  type="button"
                                  variant="ghost" 
                                  size="icon"
                                  className="h-8 w-8 hover:bg-background text-muted-foreground hover:text-foreground"
                                  onClick={() => insertMarkdown(field.onChange, field.value, "> ")}
                                  title="Quote"
                              >
                                  <Quote className="h-4 w-4" />
                              </Button>
                              <Button
                                  type="button"
                                  variant="ghost" 
                                  size="icon"
                                  className="h-8 w-8 hover:bg-background text-muted-foreground hover:text-foreground"
                                  onClick={() => insertMarkdown(field.onChange, field.value, "[", "](url)")}
                                  title="Link"
                              >
                                  <Link2 className="h-4 w-4" />
                              </Button>
                          </div>
                          </div>

                  <TabsContent value="write" className="mt-0">
                      
                      

                          <FormControl>
                            <div className="relative">
                              <Textarea 
                                placeholder="Write a comprehensive description that covers:"
                                className="min-h-[400px] border-0 rounded-none focus-visible:ring-0 resize-none p-6 text-base leading-relaxed bg-transparent font-mono"
                                {...field}
                                ref={(e) => {
                                    field.ref(e);
                                    textareaRef.current = e;
                                }} 
                              />

                              <div className="absolute bottom-3 right-3 flex gap-1 pointer-events-none opacity-50">
                                {field.value?.length > 100 ? (
                                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                                ) : (
                                  <AlertCircle className="w-4 h-4 text-amber-500" />
                                )}
                              </div>
                            </div>
                          </FormControl>
                      
                  </TabsContent>

                  <TabsContent value="preview" className="mt-0">
                    <div className="min-h-[445px] w-full rounded-md border border-input border-gray-300 dark:border-gray-600 bg-background px-6 py-6 text-base leading-relaxed overflow-y-auto prose dark:prose-invert max-w-none">
                        {field.value ? (
                            <div dangerouslySetInnerHTML={{ __html: 
                                field.value
                                    .replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold mb-4 mt-2">$1</h1>')
                                    .replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold mb-3 mt-2">$1</h2>')
                                    .replace(/^### (.*$)/gim, '<h3 class="text-lg font-bold mb-2 mt-2">$1</h3>')
                                    .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
                                    .replace(/\*(.*)\*/gim, '<em>$1</em>')
                                    .replace(/^\> (.*$)/gim, '<blockquote class="border-l-4 border-primary pl-4 italic my-4 text-muted-foreground">$1</blockquote>')
                                    .replace(/\[(.*?)\]\((.*?)\)/gim, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline font-medium">$1</a>')
                                    .replace(/\n$/gim, '<br />')
                                    // Simple list handling (not perfect but works for preview)
                                    .replace(/^- (.*$)/gim, '<li class="list-disc ml-5 mb-1">$1</li>')
                                    .replace(/^1\. (.*$)/gim, '<li class="list-decimal ml-5 mb-1">$1</li>')
                                    .split('\n').map((line: string) => {
                                        if (!line.trim()) return '<br/>';
                                        return line;
                                    }).join('')
                             }} />
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full text-muted-foreground opacity-50 py-20">
                                <FileText className="w-12 h-12 mb-2" />
                                <p className="italic">Preview will appear here</p>
                            </div>
                        )}
                    </div>
                  </TabsContent>
              </Tabs>

              <div className="text-xs text-muted-foreground space-y-2 mt-2">
                <span className="font-medium text-foreground block">Recommended structure:</span>
                <ul className="list-disc pl-4 space-y-1">
                  <li>What students will learn (key skills & knowledge)</li>
                  <li>Why this course is valuable (career, personal growth)</li>
                  <li>Who this course is for (target audience)</li>
                  <li>What makes your teaching approach unique</li>
                </ul>
              </div>
              <FormMessage />
            </FormItem>
          )}}
        />
      </div>

      {/* Course Media Card */}
      <div className="bg-card rounded-xl border border-border p-6 space-y-6">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-course-skill/10 flex items-center justify-center flex-shrink-0">
            <Video className="w-5 h-5 text-course-skill" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-foreground">Course Media</h3>
            <p className="text-sm text-muted-foreground">
              Add visual elements that showcase your course quality
            </p>
          </div>
        </div>

        <Separator />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Thumbnail Upload */}
          <FormField
            control={control}
            name="thumbnail"
            render={({ field }) => (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <FormLabel className="text-sm font-medium text-foreground">
                    Course Thumbnail
                  </FormLabel>
                  <span className="text-xs bg-destructive/10 text-destructive px-2 py-0.5 rounded-full font-medium">
                    Required
                  </span>
                </div>
                
                <div className="group relative">
                  {field.value ? (
                    <div className="border border-border rounded-xl overflow-hidden relative aspect-video group-hover:border-primary transition-colors">
                      <img 
                        src={typeof field.value === 'string' ? field.value : URL.createObjectURL(field.value)} 
                        alt="Course thumbnail" 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button 
                          type="button"
                          variant="secondary"
                          onClick={() => {
                            const input = document.getElementById('thumbnail-upload');
                            if (input) input.click();
                          }}
                        >
                          Change Thumbnail
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div 
                        onClick={() => {
                            const input = document.getElementById('thumbnail-upload');
                            if (input) input.click();
                        }}
                        className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl bg-muted/20 hover:bg-muted/40 transition-colors cursor-pointer"
                    >
                      <div className="p-8 flex flex-col items-center">
                        <div className="w-16 h-16 rounded-full bg-background shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                          <Upload className="w-6 h-6 text-muted-foreground" />
                        </div>
                        <p className="text-sm font-medium text-foreground mb-1">
                          Click to upload
                        </p>
                        <p className="text-xs text-muted-foreground text-center">
                          Drag and drop or browse files
                        </p>
                        <div className="mt-4 pt-4 border-t border-border w-full text-center">
                          <p className="text-[10px] text-muted-foreground">
                            1280×720px • JPG, PNG • Max 3MB
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                  <FormControl>
                    <Input 
                        id="thumbnail-upload"
                        type="file" 
                        accept="image/*" 
                        className="hidden" 
                        onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                                field.onChange(file);
                            }
                        }}
                    />
                  </FormControl>
                  <p className="text-xs text-muted-foreground mt-3 flex items-center gap-1.5">
                    High-quality thumbnails increase click-through rates by 35%
                  </p>
                </div>
                <FormMessage />
              </div>
            )}
          />

          {/* Promo Video */}
          <FormField
            control={control}
            name="promoVideo"
            render={({ field }) => (
                <div className="space-y-4">
                    <div className="flex items-center gap-2">
                    <FormLabel className="text-sm font-medium text-foreground">
                        Promo Video
                    </FormLabel>
                    <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full font-medium">
                        Recommended
                    </span>
                    </div>
                    
                    <div className="space-y-3">
                        {field.value ? (
                             <div className="relative rounded-xl bg-black aspect-video flex items-center justify-center group overflow-hidden border border-border">
                                <video 
                                    src={typeof field.value === 'string' ? field.value : URL.createObjectURL(field.value)}
                                    controls
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                                    <Button 
                                        type="button" 
                                        size="sm" 
                                        variant="secondary"
                                        onClick={() => {
                                            const input = document.getElementById('video-upload');
                                            if (input) input.click();
                                        }}
                                    >
                                        Change Video
                                    </Button>
                                </div>
                             </div>
                        ) : (
                            <div 
                                onClick={() => {
                                    const input = document.getElementById('video-upload');
                                    if (input) input.click();
                                }}
                                className="relative rounded-xl bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 aspect-video flex items-center justify-center group cursor-pointer overflow-hidden"
                            >
                                {/* Animated gradient overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
                                
                                {/* Play button */}
                                <div className="relative z-10 w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 group-hover:bg-white/20 transition-all duration-300">
                                <Play className="w-7 h-7 text-white ml-1" />
                                </div>
                                
                                {/* Bottom gradient text */}
                                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                                <p className="text-xs text-white/90 text-center font-medium">
                                    Upload a 30-60 second preview
                                </p>
                                </div>
                            </div>
                        )}
                    
                    <FormControl>
                        <Input 
                            id="video-upload"
                            type="file" 
                            accept="video/*" 
                            className="hidden" 
                            onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                    field.onChange(file);
                                }
                            }}
                        />
                    </FormControl>

                    <FormMessage />

                    <div className="flex items-start gap-2 p-3 bg-primary/5 rounded-lg">
                        <div className="space-y-1">
                        <p className="text-xs font-medium text-primary">
                            Why add a promo video?
                        </p>
                        <p className="text-[10px] text-primary/80 leading-relaxed">
                            Courses with promo videos receive 5x more enrollments and 
                            help students make confident decisions.
                        </p>
                        </div>
                    </div>
                    </div>
                </div>
            )}
          />
        </div>
      </div>
    </div>
  );
}