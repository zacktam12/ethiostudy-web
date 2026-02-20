"use client";

import { useState } from "react";
import { useFormContext, useFieldArray } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Plus, HelpCircle, Trash2, Sparkles, FileText, UploadCloud, Loader2, Video, CheckCircle2 } from "lucide-react";
import { QuestionEditor } from "./QuestionEditor";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { FileUpload } from "@/components/ui/file-upload";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { CourseService } from "@/services/courseService";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface QuizBuilderProps {
    sectionIndex: number;
    isOpen: boolean;
    onClose: () => void;
}

export function QuizBuilder({ sectionIndex, isOpen, onClose }: QuizBuilderProps) {
    const { control, getValues, setValue } = useFormContext();
    const [activeTab, setActiveTab] = useState("manual");
    
    // AI Generator State
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedQuestions, setGeneratedQuestions] = useState<any[]>([]);
    const [numQuestions, setNumQuestions] = useState([10]);
    const [difficulty, setDifficulty] = useState("Medium");
    const [language, setLanguage] = useState("English");

    const [importQuestions, setImportQuestions] = useState<any[]>([]);
    const [isImporting, setIsImporting] = useState(false);
    const [importFile, setImportFile] = useState<File | null>(null);
    const [sourceFile, setSourceFile] = useState<File | null>(null);

    const { fields: questionFields, append: appendQuestion, remove: removeQuestion } = useFieldArray({
        control,
        name: `sections.${sectionIndex}.quiz.questions`
    });

    // Handler for AI Generation (Source Material -> Questions)
    const handleAiGenerate = async () => {
        if (!sourceFile) return;
        setIsGenerating(true);
        try {
            const questions = await CourseService.generateQuizFromDocument(sourceFile, {
                count: numQuestions[0],
                difficulty,
                language
            });
            setGeneratedQuestions(questions);
            toast.success("Questions generated! Review them below.");
        } catch (error) {
             toast.error("Failed to generate questions");
        } finally {
            setIsGenerating(false);
        }
    }

    // Handler for Bulk Import (Quiz File -> Questions)
    const handleBulkImport = async () => {
        if (!importFile) return;
        setIsImporting(true);
        try {
            const questions = await CourseService.importQuizFromDocument(importFile);
            setImportQuestions(questions);
            toast.success("Questions imported! Review them below.");
        } catch (error) {
             toast.error("Failed to import quiz");
        } finally {
            setIsImporting(false);
        }
    }

    const handleAddGeneratedToQuiz = () => {
        const currentQuestions = getValues(`sections.${sectionIndex}.quiz.questions`) || [];
        setValue(`sections.${sectionIndex}.quiz.questions`, [...currentQuestions, ...generatedQuestions]);
        setGeneratedQuestions([]);
        setSourceFile(null);
        setActiveTab("manual");
        toast.success("Generated questions added!");
    };

    const handleAddImportedToQuiz = () => {
        const currentQuestions = getValues(`sections.${sectionIndex}.quiz.questions`) || [];
        setValue(`sections.${sectionIndex}.quiz.questions`, [...currentQuestions, ...importQuestions]);
        setImportQuestions([]);
        setImportFile(null);
        setActiveTab("manual");
        toast.success("Imported questions added!");
    };

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="sm:max-w-6xl h-[90vh] flex flex-col p-0 gap-0 overflow-hidden">
                <DialogTitle className="sr-only">Quiz Manager</DialogTitle>
                <div className="flex flex-1 overflow-hidden">
                    <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
                        <div className="border-b px-6 py-3 flex items-center justify-between bg-muted/5">
                            <TabsList>
                                <TabsTrigger value="manual" className="gap-2">
                                    <FileText className="w-4 h-4" /> Manual Editor
                                </TabsTrigger>
                                <TabsTrigger value="import" className="gap-2">
                                    <UploadCloud className="w-4 h-4 text-blue-600" /> Bulk Import
                                </TabsTrigger>
                                <TabsTrigger value="ai" className="gap-2">
                                    <Sparkles className="w-4 h-4 text-purple-600" /> AI Generator
                                </TabsTrigger>
                            </TabsList>
                            <Button variant="ghost" onClick={onClose} size="sm">Close</Button>
                        </div>

                        <div className="flex-1 overflow-hidden bg-background">
                            <TabsContent value="manual" className="h-full overflow-y-auto bg-muted/5 p-6 m-0 space-y-6">
                                <div className="max-w-4xl mx-auto space-y-8">
                                    {/* Quiz Settings Card */}
                                    <div className="bg-white rounded-xl border p-6 shadow-sm space-y-6">
                                        <div className="flex items-center gap-3 border-b pb-4">
                                            <div className="h-10 w-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                                                <FileText className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-lg">Quiz Configuration</h3>
                                                <p className="text-sm text-muted-foreground">Set the basic rules and details for this quiz</p>
                                            </div>
                                        </div>
                                        
                                        <div className="space-y-6">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                 <FormField
                                                    control={control}
                                                    name={`sections.${sectionIndex}.quiz.title`}
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormLabel>Quiz Title</FormLabel>
                                                            <FormControl>
                                                                <Input placeholder="e.g., Chapter 1 Review" {...field} className="bg-muted/5" />
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                                <div className="grid grid-cols-2 gap-4">
                                                    <FormField
                                                        control={control}
                                                        name={`sections.${sectionIndex}.quiz.timeLimit`}
                                                        render={({ field }) => (
                                                            <FormItem>
                                                                <FormLabel>Time Limit (min)</FormLabel>
                                                                <FormControl>
                                                                    <Input type="number" placeholder="No limit" {...field} min={0} className="bg-muted/5" />
                                                                </FormControl>
                                                                <FormMessage />
                                                            </FormItem>
                                                        )}
                                                    />
                                                    <FormField
                                                        control={control}
                                                        name={`sections.${sectionIndex}.quiz.passScore`}
                                                        render={({ field }) => (
                                                            <FormItem>
                                                                <FormLabel>Pass Score (%)</FormLabel>
                                                                <FormControl>
                                                                    <Input type="number" placeholder="70" {...field} min={0} max={100} className="bg-muted/5" />
                                                                </FormControl>
                                                                <FormMessage />
                                                            </FormItem>
                                                        )}
                                                    />
                                                </div>
                                            </div>
                                            <FormField
                                                control={control}
                                                name={`sections.${sectionIndex}.quiz.description`}
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Instructions</FormLabel>
                                                        <FormControl>
                                                            <Textarea 
                                                                placeholder="Provide clear instructions for students..." 
                                                                className="h-24 resize-none bg-muted/5" 
                                                                {...field} 
                                                            />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>
                                    </div>

                                    {/* Questions Section */}
                                    <div className="space-y-6">
                                        <div className="flex items-center justify-between sticky top-0 bg-muted/5 py-4 z-10 backdrop-blur-sm">
                                            <div>
                                                <h3 className="font-semibold text-xl">Questions</h3>
                                                <p className="text-sm text-muted-foreground">{questionFields.length} questions added</p>
                                            </div>
                                            <Button
                                                type="button"
                                                onClick={() => appendQuestion({
                                                    question: "",
                                                    type: "MULTIPLE_CHOICE",
                                                    choices: [
                                                        { text: "", isCorrect: false },
                                                        { text: "", isCorrect: false }
                                                    ]
                                                })}
                                                className="shadow-sm"
                                            >
                                                <Plus className="mr-2 h-4 w-4" /> Add Question
                                            </Button>
                                        </div>

                                        <div className="space-y-4">
                                            {questionFields.map((field, index) => (
                                                <QuestionEditor 
                                                    key={field.id} 
                                                    sectionIndex={sectionIndex} 
                                                    questionIndex={index} 
                                                    onDelete={() => removeQuestion(index)}
                                                />
                                            ))}

                                            {questionFields.length === 0 && (
                                                <div className="text-center py-16 border-2 border-dashed border-muted rounded-xl bg-white/50">
                                                    <div className="w-16 h-16 bg-muted/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                                        <HelpCircle className="w-8 h-8 text-muted-foreground/50" />
                                                    </div>
                                                    <h4 className="font-medium text-lg mb-2">No questions yet</h4>
                                                    <p className="text-muted-foreground max-w-sm mx-auto mb-6">
                                                        Start building your quiz by adding questions manually, importing from a file, or generating with AI.
                                                    </p>
                                                    <div className="flex justify-center gap-3">
                                                        <Button variant="outline" onClick={() => setActiveTab("import")}>
                                                            <UploadCloud className="w-4 h-4 mr-2" /> Bulk Import
                                                        </Button>
                                                        <Button variant="outline" onClick={() => setActiveTab("ai")}>
                                                            <Sparkles className="w-4 h-4 mr-2" /> AI Generator
                                                        </Button>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </TabsContent>

                            <TabsContent value="import" className="h-full m-0 flex overflow-hidden">
                                {/* Import Config Panel */}
                                <div className="w-[400px] border-r bg-muted/10 p-6 overflow-y-auto">
                                    <div className="space-y-6">
                                        <div>
                                            <h3 className="font-semibold mb-4 flex items-center gap-2">
                                                <UploadCloud className="w-4 h-4" /> Upload Quiz File
                                            </h3>
                                            <div className={cn("bg-background rounded-xl border p-1 transition-all", importFile && "border-blue-500 ring-2 ring-blue-100")}>
                                                <FileUpload 
                                                    onUpload={(url, file) => {
                                                         if(file) {
                                                            setImportFile(file);
                                                            toast.success("File uploaded! Click Import to continue.");
                                                         }
                                                    }}
                                                    value={importFile ? "file-uploaded" : null}
                                                    type="file"
                                                    accept={{ 
                                                        "application/msword": [".doc"], 
                                                        "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"] 
                                                    }}
                                                    label={importFile ? importFile.name : "Upload Document"}
                                                    description="Upload a DOC/DOCX file containing questions"
                                                    variant="default"
                                                    disabled={isImporting}
                                                />
                                            </div>
                                            <div className="mt-4 bg-blue-50 text-blue-700 p-4 rounded-lg text-xs">
                                                <p className="font-medium mb-1">Format Guide:</p>
                                                <p>Ensure your document follows a standard question format (e.g., numbered questions with labeled choices).</p>
                                            </div>

                                            <Button 
                                                onClick={handleBulkImport}
                                                disabled={!importFile || isImporting}
                                                className="w-full mt-2 bg-blue-600 hover:bg-blue-700 text-white shadow-md transition-all"
                                                size="lg"
                                            >
                                                {isImporting ? (
                                                    <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Importing...</>
                                                ) : (
                                                    <><UploadCloud className="w-4 h-4 mr-2" /> Import Questions</>
                                                )}
                                            </Button>
                                        </div>

                                        {isImporting && (
                                            <div className="flex items-center gap-2 text-blue-600 animate-pulse">
                                                <Loader2 className="w-4 h-4 animate-spin" /> Parsing document...
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Import Preview Panel */}
                                <div className="flex-1 bg-muted/5 flex flex-col overflow-hidden">
                                    <div className="p-6 overflow-y-auto flex-1">
                                        {importQuestions.length === 0 ? (
                                            <div className="h-full flex flex-col items-center justify-center text-muted-foreground opacity-50">
                                                <UploadCloud className="w-12 h-12 mb-4" />
                                                <p>Upload a file to see parsed questions</p>
                                            </div>
                                        ) : (
                                            <div className="space-y-4">
                                                <div className="flex items-center justify-between">
                                                    <h3 className="font-semibold">Import Preview ({importQuestions.length})</h3>
                                                    <Button onClick={handleAddImportedToQuiz} size="sm" className="bg-blue-600 text-white hover:bg-blue-700">
                                                        Import Questions
                                                    </Button>
                                                </div>
                                                {importQuestions.map((q, idx) => (
                                                    <div key={idx} className="bg-white border rounded-lg p-4 shadow-sm">
                                                        <p className="font-medium mb-2">{q.question}</p>
                                                        <div className="space-y-1 pl-4 border-l-2 border-muted">
                                                            {q.choices.map((opt: any, i: number) => (
                                                                <div key={i} className={cn("text-sm", opt.isCorrect ? "text-green-600 font-medium" : "text-muted-foreground")}>
                                                                    {opt.isCorrect && "✓ "} {opt.text}
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </TabsContent>

                            <TabsContent value="ai" className="h-full m-0 flex overflow-hidden">
                                {/* AI Config Panel */}
                                <div className="w-[400px] border-r bg-muted/10 p-6 overflow-y-auto">
                                    <div className="space-y-6">
                                        <div>
                                            <h3 className="font-semibold mb-4 flex items-center gap-2">
                                                <Sparkles className="w-4 h-4 text-purple-600" /> AI Generation Source
                                            </h3>
                                            <div className={cn("bg-background rounded-xl border p-1 transition-all", sourceFile && "border-purple-500 ring-2 ring-purple-100")}>
                                                <FileUpload 
                                                    onUpload={(url, file) => {
                                                         if (file) {
                                                            setSourceFile(file);
                                                            toast.success("File uploaded! Click Generate to continue.");
                                                         }
                                                    }}
                                                    value={sourceFile ? "file-uploaded" : null}
                                                    type="file"
                                                    accept={{ 
                                                        "application/msword": [".doc"], 
                                                        "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"] 
                                                    }}
                                                    label={sourceFile ? sourceFile.name : "Upload Source Material"}
                                                    description={sourceFile ? "File ready for analysis" : "Upload updated course content (DOC/DOCX)"}
                                                    variant="default"
                                                    disabled={isGenerating}
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-4 pt-4 border-t">
                                            <h3 className="font-semibold mb-2">Generation Settings</h3>
                                            
                                            <div className="space-y-3">
                                                <div className="flex justify-between">
                                                    <Label>Count: {numQuestions[0]}</Label>
                                                </div>
                                                <Slider value={numQuestions} onValueChange={setNumQuestions} max={30} min={1} step={1} />
                                            </div>

                                            <div className="space-y-3">
                                                <Label>Difficulty</Label>
                                                <div className="grid grid-cols-3 gap-2">
                                                    {["Basic", "Medium", "Advanced"].map((level) => (
                                                        <Button
                                                            key={level}
                                                            variant={difficulty === level ? "default" : "outline"}
                                                            onClick={() => setDifficulty(level)}
                                                            className={cn("h-8 text-xs", difficulty === level && "bg-purple-600")}
                                                        >
                                                            {level}
                                                        </Button>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="space-y-3">
                                                <Label>Language</Label>
                                                <Select value={language} onValueChange={setLanguage}>
                                                    <SelectTrigger><SelectValue /></SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="English">English</SelectItem>
                                                        <SelectItem value="Amharic">Amharic</SelectItem>
                                                        <SelectItem value="Oromiffa">Oromiffa</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                            
                                            <Button 
                                                onClick={handleAiGenerate}
                                                disabled={!sourceFile || isGenerating}
                                                className="w-full mt-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white shadow-md transition-all"
                                                size="lg"
                                            >
                                                {isGenerating ? (
                                                    <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Generating...</>
                                                ) : (
                                                    <><Sparkles className="w-4 h-4 mr-2" /> Generate Questions</>
                                                )}
                                            </Button>
                                        </div>

                                        {isGenerating && (
                                            <div className="flex items-center gap-2 text-purple-600 animate-pulse">
                                                <Loader2 className="w-4 h-4 animate-spin" /> Generating...
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* AI Preview Panel */}
                                <div className="flex-1 bg-muted/5 flex flex-col overflow-hidden">
                                    <div className="p-6 overflow-y-auto flex-1">
                                        {generatedQuestions.length === 0 ? (
                                            <div className="h-full flex flex-col items-center justify-center text-muted-foreground opacity-50">
                                                <Sparkles className="w-12 h-12 mb-4" />
                                                <p>Upload source material to generate questions</p>
                                            </div>
                                        ) : (
                                            <div className="space-y-4">
                                                <div className="flex items-center justify-between">
                                                    <h3 className="font-semibold">Generated Preview ({generatedQuestions.length})</h3>
                                                    <Button onClick={handleAddGeneratedToQuiz} size="sm" className="bg-purple-600 text-white hover:bg-purple-700">
                                                        Add to Quiz
                                                    </Button>
                                                </div>
                                                {generatedQuestions.map((q, idx) => (
                                                    <div key={idx} className="bg-white border rounded-lg p-4 shadow-sm">
                                                        <p className="font-medium mb-2">{q.question}</p>
                                                        <div className="space-y-1 pl-4 border-l-2 border-muted">
                                                            {q.choices.map((opt: any, i: number) => (
                                                                <div key={i} className={cn("text-sm", opt.isCorrect ? "text-green-600 font-medium" : "text-muted-foreground")}>
                                                                    {opt.isCorrect && "✓ "} {opt.text}
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </TabsContent>
                        </div>
                    </Tabs>
                </div>
            </DialogContent>
        </Dialog>
    );
}
