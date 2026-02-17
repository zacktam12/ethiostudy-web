"use client";

import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { 
  Bold,
  Italic,
  List,
  ListOrdered,
  Link2,
  Quote,
  Heading1,
  FileText,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRef } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  minHeight?: string;
}

export function RichTextEditor({ 
  value, 
  onChange, 
  placeholder = "Write your content here...", 
  className,
  minHeight = "min-h-[300px]"
}: RichTextEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const insertMarkdown = (prefix: string, suffix: string = "") => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = value || "";
    const before = text.substring(0, start);
    const selection = text.substring(start, end);
    const after = text.substring(end);

    const newText = `${before}${prefix}${selection}${suffix}${after}`;
    
    onChange(newText);
    
    setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(
            start + prefix.length,
            end + prefix.length
        );
    }, 0);
  };

  return (
    <div className={cn("border border-input border-gray-300 dark:border-gray-600 rounded-md overflow-hidden focus-within:ring-1 focus-within:ring-primary focus-within:border-primary transition-all bg-background", className)}>
        <Tabs defaultValue="write" className="w-full">
            {/* Toolbar */}
            <div className="flex justify-between bg-muted/30 border-b border-border sticky top-0 z-10">
                <TabsList className="bg-transparent h-10">
                    <TabsTrigger value="write" className="data-[state=active]:bg-background/80">Write</TabsTrigger>
                    <TabsTrigger value="preview" className="data-[state=active]:bg-background/80">Preview</TabsTrigger>
                </TabsList>
                <div className="flex items-center gap-1 pr-2">
                    <Button
                        type="button"
                        variant="ghost" 
                        size="icon"
                        className="h-8 w-8 hover:bg-background text-muted-foreground hover:text-foreground"
                        onClick={() => insertMarkdown("**", "**")}
                        title="Bold"
                    >
                        <Bold className="h-4 w-4" />
                    </Button>
                    <Button
                        type="button"
                        variant="ghost" 
                        size="icon"
                        className="h-8 w-8 hover:bg-background text-muted-foreground hover:text-foreground"
                        onClick={() => insertMarkdown("*", "*")}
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
                        onClick={() => insertMarkdown("- ")}
                        title="Bullet List"
                    >
                        <List className="h-4 w-4" />
                    </Button>
                    <Button
                        type="button"
                        variant="ghost" 
                        size="icon"
                        className="h-8 w-8 hover:bg-background text-muted-foreground hover:text-foreground"
                        onClick={() => insertMarkdown("1. ")}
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
                        onClick={() => insertMarkdown("# ")}
                        title="Heading"
                    >
                        <Heading1 className="h-4 w-4" />
                    </Button>
                    <Button
                        type="button"
                        variant="ghost" 
                        size="icon"
                        className="h-8 w-8 hover:bg-background text-muted-foreground hover:text-foreground"
                        onClick={() => insertMarkdown("> ")}
                        title="Quote"
                    >
                        <Quote className="h-4 w-4" />
                    </Button>
                    <Button
                        type="button"
                        variant="ghost" 
                        size="icon"
                        className="h-8 w-8 hover:bg-background text-muted-foreground hover:text-foreground"
                        onClick={() => insertMarkdown("[", "](url)")}
                        title="Link"
                    >
                        <Link2 className="h-4 w-4" />
                    </Button>
                </div>
            </div>

            <TabsContent value="write" className="mt-0">
                <div className="relative">
                    <Textarea 
                        ref={textareaRef}
                        value={value}
                        onChange={(e) => onChange(e.target.value)}
                        placeholder={placeholder}
                        className={cn(
                            "border-0 rounded-none focus-visible:ring-0 resize-none p-6 text-base leading-relaxed bg-transparent font-mono",
                            minHeight
                        )}
                    />
                </div>
            </TabsContent>

            <TabsContent value="preview" className="mt-0">
                <div className={cn(
                    "w-full bg-background px-6 py-6 text-base leading-relaxed overflow-y-auto prose dark:prose-invert max-w-none",
                    minHeight
                )}>
                    {value ? (
                        <div dangerouslySetInnerHTML={{ __html: 
                            value
                                .replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold mb-4 mt-2">$1</h1>')
                                .replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold mb-3 mt-2">$1</h2>')
                                .replace(/^### (.*$)/gim, '<h3 class="text-lg font-bold mb-2 mt-2">$1</h3>')
                                .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
                                .replace(/\*(.*)\*/gim, '<em>$1</em>')
                                .replace(/^\> (.*$)/gim, '<blockquote class="border-l-4 border-primary pl-4 italic my-4 text-muted-foreground">$1</blockquote>')
                                .replace(/\[(.*?)\]\((.*?)\)/gim, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline font-medium">$1</a>')
                                .replace(/\n$/gim, '<br />')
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
    </div>
  );
}
