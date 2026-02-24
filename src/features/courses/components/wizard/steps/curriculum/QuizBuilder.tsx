"use client";

import { useState, useEffect } from "react";
import { useFormContext, useFieldArray, useForm, FormProvider } from "react-hook-form";
import { useQuery, useQueryClient } from "@tanstack/react-query";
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
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { CourseService } from "@/services/courseService";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

import { useGenerateQuiz } from "@/features/courses/hooks/quizzes/useGenerateQuiz";
import { useUpdateQuiz } from "@/features/courses/hooks/quizzes/useUpdateQuiz";
import { useCreateQuiz } from "@/features/courses/hooks/quizzes/useCreateQuiz";
import { useBulkImportQuiz } from "@/features/courses/hooks/quizzes/useBulkImportQuiz";
import { usePublishQuiz } from "@/features/courses/hooks/quizzes/usePublishQuiz";

interface QuizBuilderProps {
    sectionId: string;
    sectionIndex: number;
    isOpen: boolean;
    onClose: () => void;
}

export function QuizBuilder({ sectionId, sectionIndex, isOpen, onClose }: QuizBuilderProps) {
    const parentContext = useFormContext();
    const queryClient = useQueryClient();
    const draftKey = ['quizDraft', sectionId];

    const { data: draftData } = useQuery({
        queryKey: draftKey,
        initialData: parentContext.getValues(`sections.${sectionIndex}.quiz`) || {
            title: "",
            description: "",
            timeLimit: undefined,
            passScore: 70,
            questions: []
        },
        staleTime: Infinity,
        queryFn: () => null, // Required by Tanstack Query even for pure local state
    });

    const quizForm = useForm({
        defaultValues: draftData as any
    });
    
    const { control, getValues, setValue, watch: watchForm } = quizForm;
    const { mutateAsync: updateQuiz, isPending: isUpdating } = useUpdateQuiz();
    const { mutateAsync: createQuiz, isPending: isCreating } = useCreateQuiz();
    const { mutateAsync: bulkImportPreview, isPending: isImporting } = useBulkImportQuiz();
    const { mutateAsync: publishQuiz, isPending: isPublishing } = usePublishQuiz();

    // Sync form changes to query client strictly for draft management
    useEffect(() => {
        const subscription = watchForm((value) => {
            queryClient.setQueryData(draftKey, value);
        });
        return () => subscription.unsubscribe();
    }, [watchForm, queryClient, sectionId]);

    const [activeTab, setActiveTab] = useState("manual");
    
    // AI Generator State
    const { mutateAsync: generateQuiz, isPending: isGenerating } = useGenerateQuiz();
    const [generatedQuestions, setGeneratedQuestions] = useState<any[]>([]);
    const [numQuestions, setNumQuestions] = useState([5]);
    const [difficulty, setDifficulty] = useState<"easy" | "medium" | "hard">("medium");
    const [questionType, setQuestionType] = useState<"MULTIPLE_CHOICE" | "TRUE_FALSE">("MULTIPLE_CHOICE");
    const [aiProgressStage, setAiProgressStage] = useState<number>(0);

    const [importQuestions, setImportQuestions] = useState<any[]>([]);
    const [importFile, setImportFile] = useState<File | null>(null);
    const [sourceFile, setSourceFile] = useState<File | null>(null);

    const { fields: questionFields, append: appendQuestion, remove: removeQuestion } = useFieldArray({
        control,
        name: `questions`
    });

    // Handler for AI Generation (Source Material -> Questions)
    const handleAiGenerate = async () => {
        if (!sectionId) {
            toast.error("Section must be saved before generating a quiz.");
            return;
        }
        try {
            // Fake progressive loader
            setAiProgressStage(0); 
            const stageInterval = setInterval(() => {
                setAiProgressStage(prev => {
                    if (prev >= 3) {
                        clearInterval(stageInterval);
                        return prev;
                    }
                    return prev + 1;
                });
            }, 1500);

            const response = await generateQuiz({
                sectionId,
                numQuestions: numQuestions[0],
                difficulty,
                questionType,
                file: sourceFile,
            });

            clearInterval(stageInterval);
            
            if (response?.data?.questions) {
                // If the generation returns a quizId, set it on our form so it can be updated later
                if (response.data.quizId) {
                    setValue("id", response.data.quizId);
                }
                setGeneratedQuestions(response.data.questions);
                // toast is handled by hook
            }
        } catch (error) {
             // error toast is handled by hook
        } finally {
            setAiProgressStage(0);
        }
    }

    // Handler for Bulk Import (Quiz File -> Questions)
    const handleBulkImport = async () => {
        if (!importFile) return;
        
        try {
            const formData = getValues();
            const response = await bulkImportPreview({
                sectionId: sectionId,
                title: formData.title || "Bulk Imported Quiz",
                file: importFile
            });
            
            if (response?.data?.questions) {
                setImportQuestions(response.data.questions);
                // Also capture quizId if the backend generated a persistent one during preview.
                // Note: since isPreview is true, it shouldn't, but this is a safeguard
                if (response.data.id) {
                    setValue("id", response.data.id);
                }
                toast.success("Questions imported! Review them below.");
            } else if (response?.data && Array.isArray(response.data)) {
                // Handle case where backend returns questions directly in data array
                setImportQuestions(response.data);
                toast.success("Questions imported! Review them below.");
            }
        } catch (error) {
             // Toast handled by hook
        }
    }

    const handleAddGeneratedToQuiz = () => {
        // AI override logic
        setValue(`questions`, [...generatedQuestions]);
        setGeneratedQuestions([]);
        setSourceFile(null);
        setActiveTab("manual");
        toast.success("AI questions replaced existing quiz!");
    };

    const handleAddImportedToQuiz = () => {
        const currentQuestions = getValues(`questions`) || [];
        setValue(`questions`, [...currentQuestions, ...importQuestions]);
        setImportQuestions([]);
        setImportFile(null);
        setActiveTab("manual");
        toast.success("Imported questions added!");
    };

    const handleSaveQuiz = async (shouldPublish: boolean = false) => {
        const formData = getValues();
        let targetQuizId = formData.id;
        
        try {
            // Map our form structure to the backend expected structure
            // Provide both type and questionType to satisfy varying backend DTOs (PUT vs POST)
            const questionsFormatted = (formData.questions || []).map((q: any) => ({
                question: q.question,
                type: q.type || "MULTIPLE_CHOICE", // Used by PUT /quizzes/:id
                questionType: q.type ? q.type.toLowerCase() : "multiple_choice", // Used by POST /quizzes
                choices: q.choices,
                explanation: q.explanation
            }));

            const numericTimeLimit = formData.timeLimit ? Number(formData.timeLimit) : undefined;
            const numericPassScore = formData.passScore ? Number(formData.passScore) : undefined;

            // If the quiz already has an ID, update it via PUT
            if (targetQuizId) {
                 await updateQuiz({
                     id: targetQuizId,
                     title: formData.title || "Untitled Quiz",
                     description: formData.description,
                     timeLimit: numericTimeLimit,
                     passScore: numericPassScore,
                     questions: questionsFormatted
                 });
                 toast.success("Quiz updated!");
            } else {
                 // Otherwise, it's a net new manual quiz that needs to be created on the backend
                 const response = await createQuiz({
                     sectionId: sectionId,
                     title: formData.title || "Untitled Quiz",
                     difficulty: "medium", // Default or extract if in form
                     passingScore: numericPassScore,
                     timeLimit: numericTimeLimit,
                     questions: questionsFormatted
                 });
                 
                 if (response && response.data && response.data.id) {
                     targetQuizId = response.data.id;
                     formData.id = targetQuizId;
                 }
                 toast.success("Quiz created!");
            }

            if (shouldPublish && targetQuizId) {
                await publishQuiz(targetQuizId);
                formData.isPublished = true;
                // Toast handled by publish hook
            }
            
            // Push local form state to parent form
            parentContext.setValue(`sections.${sectionIndex}.quiz`, formData);
            queryClient.removeQueries({ queryKey: draftKey });
            onClose();
            
        } catch (error) {
            // Error toasts are handled by the hooks
            console.error(error);
        }
    };

    const handleDiscard = () => {
        queryClient.removeQueries({ queryKey: draftKey });
        onClose();
    };

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="sm:max-w-6xl h-[90vh] flex flex-col p-0 gap-0 overflow-hidden">
                <DialogTitle className="sr-only">Quiz Manager</DialogTitle>
                <FormProvider {...quizForm}>
                <div className="flex flex-1 overflow-hidden">
                    <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
                        <div className="border-b px-6 py-3 flex items-center justify-between bg-muted/5">
                            <TabsList>
                                <TabsTrigger value="manual" className="gap-2">
                                    <FileText className="w-4 h-4" /> Manual Editor
                                </TabsTrigger>
                                {!getValues().id && (
                                    <TabsTrigger value="import" className="gap-2">
                                        <UploadCloud className="w-4 h-4 text-blue-600" /> Bulk Import
                                    </TabsTrigger>
                                )}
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
                                                    name={`title`}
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
                                                        name={`timeLimit`}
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
                                                        name={`passScore`}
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
                                                name={`description`}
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
                                {isGenerating ? (
                                    <div className="flex-1 flex flex-col items-center justify-center p-12 bg-muted/5 z-50">
                                        <div className="w-24 h-24 relative flex flex-col items-center justify-center mb-8">
                                            <Loader2 className="w-16 h-16 text-purple-600 animate-spin absolute" />
                                            <Sparkles className="w-6 h-6 text-purple-500 animate-pulse" />
                                        </div>
                                        <h3 className="text-xl font-semibold mb-2">Generating Your Masterpiece</h3>
                                        <p className="text-muted-foreground transition-all duration-300">
                                            {aiProgressStage === 0 && "Submitting options to AI core..."}
                                            {aiProgressStage === 1 && "Parsing document structure..."}
                                            {aiProgressStage === 2 && "Drafting challenging questions..."}
                                            {aiProgressStage >= 3 && "Finalizing formatting and aligning..."}
                                        </p>
                                    </div>
                                ) : generatedQuestions.length > 0 ? (
                                     <div className="flex-1 bg-muted/5 flex flex-col overflow-hidden">
                                        <div className="p-6 overflow-y-auto flex-1 max-w-4xl mx-auto w-full">
                                            <div className="space-y-4">
                                                <div className="flex items-center justify-between bg-purple-50 p-4 border border-purple-100 rounded-xl mb-6">
                                                    <div>
                                                        <h3 className="font-semibold text-purple-900">Generated Preview ({generatedQuestions.length} Questions)</h3>
                                                        <p className="text-sm text-purple-700">Review these questions before adding them to your quiz.</p>
                                                    </div>
                                                    <div className="flex gap-2">
                                                        <Button onClick={() => setGeneratedQuestions([])} variant="outline" size="sm">
                                                            Discard
                                                        </Button>
                                                        <Button onClick={handleAddGeneratedToQuiz} size="sm" className="bg-purple-600 text-white hover:bg-purple-700">
                                                            Replace Existing Quiz
                                                        </Button>
                                                    </div>
                                                </div>
                                                {generatedQuestions.map((q, idx) => (
                                                    <div key={idx} className="bg-white border rounded-lg p-4 shadow-sm hover:shadow-md transition-all">
                                                        <p className="font-medium mb-3 flex gap-2">
                                                            <span className="text-muted-foreground w-6 h-6 flex-shrink-0 bg-muted rounded flex items-center justify-center text-sm">{idx + 1}</span> 
                                                            {q.question}
                                                        </p>
                                                        <div className="space-y-2 pl-8">
                                                            {q.choices.map((opt: any, i: number) => (
                                                                <div key={i} className={cn("text-sm p-2 rounded border", opt.isCorrect ? "border-green-200 bg-green-50 text-green-900 font-medium" : "border-transparent text-muted-foreground")}>
                                                                    {opt.isCorrect && <CheckCircle2 className="inline w-4 h-4 mr-1 text-green-600" />} {opt.text}
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        {/* AI Config Panel */}
                                        <div className="w-full max-w-2xl mx-auto bg-white p-8 overflow-y-auto shadow-sm my-6 rounded-xl border">
                                            <div className="space-y-8">
                                                
                                                {getValues().id && (
                                                    <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg">
                                                        <h4 className="font-semibold text-amber-900 mb-1">Warning</h4>
                                                        <p className="text-sm text-amber-800">
                                                            Generating a new quiz with AI will completly override your existing questions. 
                                                            Any manual tweaks made so far will be lost once you accept the generated preview.
                                                        </p>
                                                    </div>
                                                )}

                                                <div>
                                                    <h3 className="font-semibold mb-4 flex items-center gap-2 text-lg">
                                                        <Sparkles className="w-5 h-5 text-purple-600" /> AI Generation Source
                                                    </h3>
                                                    <div className={cn("bg-background rounded-xl border p-2 transition-all hover:bg-muted/10", sourceFile && "border-purple-500 ring-4 ring-purple-100")}>
                                                        <FileUpload 
                                                            onUpload={(url, file) => {
                                                                if (file) {
                                                                    setSourceFile(file);
                                                                    toast.success("File uploaded! Configure settings below.");
                                                                }
                                                            }}
                                                            value={sourceFile ? "file-uploaded" : null}
                                                            type="file"
                                                            accept={{ 
                                                                "application/msword": [".doc"], 
                                                                "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
                                                                "application/pdf": [".pdf"],
                                                                "text/plain": [".txt"]
                                                            }}
                                                            label={sourceFile ? sourceFile.name : "Upload Source Material"}
                                                            description={sourceFile ? "File ready for analysis" : "Upload document (PDF, DOC, DOCX, TXT)"}
                                                            variant="default"
                                                            disabled={isGenerating}
                                                        />
                                                    </div>
                                                </div>

                                                <div className="space-y-6 pt-6 border-t">
                                                    <h3 className="font-semibold text-lg">Generation Settings</h3>
                                                    
                                                    <div className="space-y-4">
                                                        <div className="flex justify-between items-center">
                                                            <Label className="text-base text-muted-foreground">Number of Questions</Label>
                                                            <div className="font-semibold text-lg bg-muted px-4 py-1 rounded-full">{numQuestions[0]}</div>
                                                        </div>
                                                        <Slider value={numQuestions} onValueChange={setNumQuestions} max={30} min={1} step={1} className="py-2" />
                                                    </div>

                                                    <div className="grid grid-cols-2 gap-8">
                                                        <div className="space-y-3">
                                                            <Label className="text-muted-foreground">Difficulty Level</Label>
                                                            <div className="grid grid-cols-1 gap-2">
                                                                {[
                                                                    { label: "Basic", value: "easy" }, 
                                                                    { label: "Medium", value: "medium" }, 
                                                                    { label: "Advanced", value: "hard" }
                                                                ].map((level) => (
                                                                    <Button
                                                                        key={level.value}
                                                                        variant={difficulty === level.value ? "default" : "outline"}
                                                                        onClick={() => setDifficulty(level.value as any)}
                                                                        className={cn("h-10 justify-start", difficulty === level.value && "bg-purple-600")}
                                                                    >
                                                                        {level.label}
                                                                    </Button>
                                                                ))}
                                                            </div>
                                                        </div>

                                                        <div className="space-y-3">
                                                            <Label className="text-muted-foreground">Question Format</Label>
                                                            <div className="grid grid-cols-1 gap-2">
                                                                {[
                                                                    { label: "Multiple Choice", value: "MULTIPLE_CHOICE" },
                                                                    { label: "True / False", value: "TRUE_FALSE" }
                                                                ].map((type) => (
                                                                    <Button
                                                                        key={type.value}
                                                                        variant={questionType === type.value ? "default" : "outline"}
                                                                        onClick={() => setQuestionType(type.value as any)}
                                                                        className={cn("h-10 justify-start", questionType === type.value && "bg-purple-600")}
                                                                    >
                                                                        {type.label}
                                                                    </Button>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    
                                                    <Button 
                                                        onClick={handleAiGenerate}
                                                        disabled={isGenerating}
                                                        className="w-full mt-6 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white shadow-lg transition-all h-14 text-lg"
                                                    >
                                                        <Sparkles className="w-5 h-5 mr-3" /> Generate Masterpiece Quiz
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    </>
                                )}
                            </TabsContent>
                        </div>
                    </Tabs>
                </div>
                
                {/* Global Footer Actions */}
                <div className="border-t bg-muted/5 px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="flex flex-col">
                            <Label className="text-sm font-semibold mb-1">Visibility Status</Label>
                            <div className="flex items-center gap-2">
                                <Switch 
                                    checked={watchForm('isPublished') || false} 
                                    onCheckedChange={(val) => setValue('isPublished', val)} 
                                />
                                <span className="text-sm text-muted-foreground">
                                    {watchForm('isPublished') ? "Published to Students" : "Hidden (Draft)"}
                                </span>
                            </div>
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                        <Button 
                            variant="outline" 
                            onClick={handleDiscard} 
                            disabled={isUpdating || isCreating || isPublishing}
                        >
                            Discard
                        </Button>
                        <Button 
                            onClick={() => handleSaveQuiz(watchForm('isPublished'))} 
                            disabled={isUpdating || isCreating || isPublishing} 
                            className="bg-primary hover:bg-primary/90 text-primary-foreground"
                        >
                            {isUpdating || isCreating || isPublishing ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                            Save Quiz
                        </Button>
                    </div>
                </div>
                </FormProvider>
            </DialogContent>
        </Dialog>
    );
}
