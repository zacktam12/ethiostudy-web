"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Sparkles, Loader2, CheckCircle2, Circle, UploadCloud, FileText, Video } from "lucide-react";
import { FileUpload } from "@/components/ui/file-upload";
import { CourseService } from "@/services/courseService";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";

interface QuizGeneratorProps {
    sectionIndex: number;
    onGenerate: (questions: any[]) => void;
}

export function QuizGenerator({ sectionIndex, onGenerate }: QuizGeneratorProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedQuestions, setGeneratedQuestions] = useState<any[]>([]);
    
    // Configuration State
    const [numQuestions, setNumQuestions] = useState([10]);
    const [difficulty, setDifficulty] = useState("Medium");
    const [language, setLanguage] = useState("English");

    const handleFileGenerate = async (file: File) => {
        setIsGenerating(true);
        try {
            const questions = await CourseService.generateQuizFromDocument(file, {
                count: numQuestions[0],
                difficulty,
                language
            });
            setGeneratedQuestions(questions);
            toast.success("Questions generated! Please review.");
        } catch (error) {
             toast.error("Failed to process file");
        } finally {
            setIsGenerating(false);
        }
    }

    const handleConfirm = () => {
        onGenerate(generatedQuestions);
        setIsOpen(false);
        setGeneratedQuestions([]); // Reset
        toast.success("Quiz added to curriculum!");
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" className="gap-2">
                    <Sparkles className="w-4 h-4 text-purple-600" />
                    <span className="hidden sm:inline">AI Quiz Generator</span>
                    <span className="sm:hidden">AI Quiz</span>
                </Button>
            </DialogTrigger>
            <DialogContent className="w-full sm:max-w-6xl h-full sm:h-[80vh] flex flex-col p-0 gap-0 overflow-hidden rounded-none sm:rounded-xl">
                <DialogTitle className="sr-only">AI Quiz Generator Configuration</DialogTitle>
                <div className="flex flex-col sm:flex-row flex-1 overflow-hidden">
                    {/* Left Panel: Configuration */}
                    <div className="w-full sm:w-[350px] md:w-[400px] border-b sm:border-b-0 sm:border-r border-border bg-muted/10 flex flex-col p-4 sm:p-6 overflow-y-auto">
                        <div className="flex items-center gap-2 mb-4 sm:mb-6">
                            <div className="bg-purple-600 p-1.5 rounded-lg shrink-0">
                                <Sparkles className="w-4 h-4 text-white" />
                            </div>
                            <h2 className="font-bold text-base sm:text-lg">Configure Quiz</h2>
                        </div>
                        
                        <div className="space-y-6">
                            <Tabs defaultValue="doc" className="w-full">
                                <TabsList className="grid w-full grid-cols-2">
                                    <TabsTrigger value="doc" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700">
                                        <FileText className="w-4 h-4 mr-2" /> PDF / Doc
                                    </TabsTrigger>
                                    <TabsTrigger value="video" disabled className="opacity-50 cursor-not-allowed">
                                        <Video className="w-4 h-4 mr-2" /> Video
                                    </TabsTrigger>
                                </TabsList>
                                
                                <TabsContent value="doc" className="mt-4">
                                     <div className="border-2 border-dashed border-muted-foreground/25 rounded-xl p-8 text-center bg-background hover:bg-accent/5 transition-colors">
                                        <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <UploadCloud className="w-6 h-6" />
                                        </div>
                                        <h3 className="font-medium mb-1">Upload Source Material</h3>
                                        <p className="text-xs text-muted-foreground mb-4">
                                            Drag & drop DOCX or DOC files
                                        </p>
                                        <div className="w-full">
                                            <FileUpload 
                                                onUpload={(url, file) => {
                                                     if(file) handleFileGenerate(file);
                                                }}
                                                value={null}
                                                type="file"
                                                accept={{ 
                                                    "application/msword": [".doc"], 
                                                    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"] 
                                                }}
                                                label="Select File"
                                                description=""
                                                variant="default"
                                                disabled={isGenerating}
                                            />
                                        </div>
                                     </div>
                                </TabsContent>
                            </Tabs>

                            <div className="space-y-4">
                                <div className="space-y-3">
                                    <div className="flex justify-between">
                                        <Label>Number of Questions</Label>
                                        <span className="text-sm font-medium text-purple-600">{numQuestions[0]} Questions</span>
                                    </div>
                                    <Slider 
                                        value={numQuestions} 
                                        onValueChange={setNumQuestions} 
                                        max={30} 
                                        min={1} 
                                        step={1} 
                                        className="py-4"
                                    />
                                    <div className="flex justify-between text-xs text-muted-foreground px-1">
                                        <span>5</span>
                                        <span>30</span>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <Label>Difficulty Level</Label>
                                    <div className="grid grid-cols-3 gap-2">
                                        {["Basic", "Medium", "Advanced"].map((level) => (
                                            <Button
                                                key={level}
                                                variant={difficulty === level ? "default" : "outline"}
                                                onClick={() => setDifficulty(level)}
                                                className={cn(
                                                    "h-9 text-xs",
                                                    difficulty === level && "bg-purple-600 hover:bg-purple-700"
                                                )}
                                            >
                                                {level}
                                            </Button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <Label>Target Language</Label>
                                    <Select value={language} onValueChange={setLanguage}>
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="English">English (Default)</SelectItem>
                                            <SelectItem value="Amharic">Amharic</SelectItem>
                                            <SelectItem value="Oromiffa">Oromiffa</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            {isGenerating && (
                                <Button disabled className="w-full bg-purple-600" size="lg">
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    Generating...
                                </Button>
                            )}
                            
                             <div className="bg-blue-50 text-blue-700 p-4 rounded-lg text-xs mt-auto">
                                <p className="font-medium mb-1">Tip:</p>
                                <p>For best results, ensure the document contains clear text. Structured chapter headers help the AI.</p>
                             </div>
                        </div>
                    </div>

                    {/* Right Panel: Preview */}
                    <div className="flex-1 bg-muted/5 p-6 overflow-y-auto flex flex-col">
                         <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                                <h2 className="font-semibold text-lg">Generated Quiz Preview</h2>
                                {generatedQuestions.length > 0 && (
                                    <div className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full font-medium">
                                        Draft Ready
                                    </div>
                                )}
                            </div>
                         </div>

                         {generatedQuestions.length === 0 ? (
                            <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground border-2 border-dashed border-border rounded-xl">
                                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                                    <Sparkles className="w-8 h-8 opacity-20" />
                                </div>
                                <p className="font-medium">No questions generated yet</p>
                                <p className="text-sm">Upload a document to start generating</p>
                            </div>
                         ) : (
                             <div className="space-y-4 pb-20">
                                {generatedQuestions.map((q, idx) => (
                                    <div key={idx} className="bg-white border border-border p-6 rounded-xl space-y-4">
                                        <div className="flex gap-4">
                                            <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center font-bold text-sm shrink-0">
                                                {String(idx + 1).padStart(2, '0')}
                                            </div>
                                            <div className="space-y-4 flex-1">
                                                <h3 className="font-medium text-base">{q.question}</h3>
                                                <div className="space-y-2">
                                                    {q.choices.map((opt: any, oIdx: number) => (
                                                        <div 
                                                            key={oIdx} 
                                                            className={cn(
                                                                "flex items-center p-3 rounded-lg border text-sm transition-colors",
                                                                opt.isCorrect 
                                                                    ? "border-green-500 bg-green-50 text-green-700 font-medium" 
                                                                    : "border-border hover:bg-muted/50"
                                                            )}
                                                        >
                                                            <div className={cn(
                                                                "w-4 h-4 rounded-full border mr-3 flex items-center justify-center",
                                                                opt.isCorrect ? "border-green-600" : "border-muted-foreground/30"
                                                            )}>
                                                                {opt.isCorrect && <div className="w-2 h-2 rounded-full bg-green-600" />}
                                                            </div>
                                                            <span className="mr-2">{String.fromCharCode(65 + oIdx)})</span>
                                                            {opt.text}
                                                            {opt.isCorrect && <CheckCircle2 className="w-4 h-4 ml-auto text-green-600" />}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                             </div>
                         )}
                    </div>
                </div>

                {/* Footer Actions */}
                {generatedQuestions.length > 0 && (
                    <div className="border-t border-border p-4 bg-background flex flex-col sm:flex-row items-center justify-between gap-4">
                         <div className="text-xs sm:text-sm text-muted-foreground text-center sm:text-left">
                            Summary: <b>{generatedQuestions.length} Questions</b> • {difficulty} Difficulty
                         </div>
                         <div className="flex gap-3 w-full sm:w-auto">
                             <Button variant="outline" onClick={() => setGeneratedQuestions([])} className="flex-1 sm:flex-none">Discard</Button>
                             <Button onClick={handleConfirm} className="bg-blue-600 hover:bg-blue-700 flex-1 sm:flex-none text-xs sm:text-sm">Add to Curriculum</Button>
                         </div>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
}
