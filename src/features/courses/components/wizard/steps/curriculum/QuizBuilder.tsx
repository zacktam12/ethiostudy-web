"use client";

import { useState, useEffect } from "react";
import {
  useFormContext,
  useFieldArray,
  useForm,
  FormProvider,
} from "react-hook-form";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import {
  Plus,
  HelpCircle,
  Trash2,
  Sparkles,
  FileText,
  UploadCloud,
  Loader2,
  Video,
  CheckCircle2,
  X,
} from "lucide-react";
import { QuestionEditor } from "./QuestionEditor";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { FileUpload } from "@/components/ui/file-upload";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CourseService } from "@/services/courseService";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

import { useUpdateQuiz } from "@/features/courses/hooks/quizzes/useUpdateQuiz";
import { useCreateQuiz } from "@/features/courses/hooks/quizzes/useCreateQuiz";
import { useBulkImportQuiz } from "@/features/courses/hooks/quizzes/useBulkImportQuiz";
import { usePublishQuiz } from "@/features/courses/hooks/quizzes/usePublishQuiz";
import { useGetQuiz } from "@/features/courses/hooks/quizzes/useGetQuiz";
import { useAddQuestionsToQuiz } from "@/features/courses/hooks/quizzes/useAddQuestionsToQuiz";
import { useGenerateQuiz } from "@/features/courses/hooks/quizzes/useGenerateQuiz";
import { QuizType } from "@/services/quizService";

interface QuizBuilderProps {
  sectionId: string;
  sectionIndex: number;
  isOpen: boolean;
  onClose: () => void;
  forcedQuizType?: QuizType;
}

export function QuizBuilder({
  sectionId,
  sectionIndex,
  isOpen,
  onClose,
  forcedQuizType,
}: QuizBuilderProps) {
  const parentContext = useFormContext();
  const queryClient = useQueryClient();
  const draftKey = ["quizDraft", sectionId];

  const { data: draftData } = useQuery({
    queryKey: draftKey,
    initialData: parentContext.getValues(`sections.${sectionIndex}.quiz`) || {
      title: "",
      description: "",
      type: forcedQuizType || "SECTION_QUIZ",
      timeLimit: undefined,
      passScore: 70,
      questions: [],
    },
    staleTime: Infinity,
    queryFn: () => null, // Required by Tanstack Query even for pure local state
  });

  const quizForm = useForm({
    defaultValues: draftData as any,
  });

  const { control, getValues, setValue, watch: watchForm } = quizForm;
  const { mutateAsync: updateQuiz, isPending: isUpdating } = useUpdateQuiz();
  const { mutateAsync: createQuiz, isPending: isCreating } = useCreateQuiz();
  const { mutateAsync: bulkImportPreview, isPending: isImporting } =
    useBulkImportQuiz();
  const { mutateAsync: publishQuiz, isPending: isPublishing } =
    usePublishQuiz();
  const { mutateAsync: addQuestionsToQuiz, isPending: isAddingQuestions } =
    useAddQuestionsToQuiz();

  const quizId = getValues("id");
  const { data: serverQuizData, isLoading: isFetchingQuiz } =
    useGetQuiz(quizId);

  useEffect(() => {
    const subscription = watchForm((value) => {
      queryClient.setQueryData(draftKey, value);
    });
    return () => subscription.unsubscribe();
  }, [watchForm, queryClient, sectionId]);

  useEffect(() => {
    if (forcedQuizType) {
      setValue("type", forcedQuizType);
    }
  }, [forcedQuizType, setValue]);

  useEffect(() => {
    if (serverQuizData && serverQuizData.questions) {
      const currentQuestions = getValues("questions") || [];
      const needsSync =
        currentQuestions.length === 0 ||
        serverQuizData.questions.length !== currentQuestions.length ||
        (currentQuestions.length > 0 &&
          (!currentQuestions[0].choices ||
            currentQuestions[0].choices.length === 0));

      if (needsSync) {
        const formattedServerQuestions = serverQuizData.questions.map(
          (q: any) => ({
            question: q.question,
            type: q.type,
            explanation: q.explanation,
            choices: q.choices.map((c: any) => ({
              text: c.text,
              isCorrect: c.isCorrect,
            })),
          }),
        );
        const currentValues = getValues();
        quizForm.reset({
          ...currentValues,
          questions: formattedServerQuestions,
        });
      }
    }
  }, [serverQuizData, getValues, quizForm]);

  const [activeTab, setActiveTab] = useState("manual");

  // AI Generator State
  const { mutateAsync: generateQuiz, isPending: isGenerating } =
    useGenerateQuiz();
  const [generatedQuestions, setGeneratedQuestions] = useState<any[]>([]);
  const [numQuestions, setNumQuestions] = useState([5]);
  const [difficulty, setDifficulty] = useState<"easy" | "medium" | "hard">(
    "medium",
  );
  const [questionType, setQuestionType] = useState<
    "MULTIPLE_CHOICE" | "TRUE_FALSE"
  >("MULTIPLE_CHOICE");
  const [aiProgressStage, setAiProgressStage] = useState<number>(0);

  const [importQuestions, setImportQuestions] = useState<any[]>([]);
  const [importFile, setImportFile] = useState<File | null>(null);
  const [sourceFile, setSourceFile] = useState<File | null>(null);

  const {
    fields: questionFields,
    append: appendQuestion,
    remove: removeQuestion,
    replace: replaceQuestions,
  } = useFieldArray({
    control,
    name: `questions`,
  });

  const handleAiGenerate = async () => {
    if (!sectionId) {
      toast.error("Section must be saved before generating a quiz.");
      return;
    }
    try {
      setAiProgressStage(0);
      const stageInterval = setInterval(() => {
        setAiProgressStage((prev) => {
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
        type: getValues("type") || "SECTION_QUIZ",
        file: sourceFile,
      });

      clearInterval(stageInterval);

      if (response?.data?.questions) {
        if (response.data.quizId) {
          setValue("id", response.data.quizId);
        }
        setGeneratedQuestions(response.data.questions);

        setValue("timeLimit", numQuestions[0] * 2);
        setValue("passScore", 70);
        if (!getValues("title")) {
          setValue("title", "AI Generated Quiz");
        }
      }
    } catch (error) {
    } finally {
      setAiProgressStage(0);
    }
  };

  const handleBulkImport = async () => {
    if (!importFile) return;

    try {
      const formData = getValues();
      const response = await bulkImportPreview({
        sectionId: sectionId,
        title: formData.title || "Bulk Imported Quiz",
        type: formData.type || "SECTION_QUIZ",
        file: importFile,
      });

      if (response?.data?.questions) {
        setImportQuestions(response.data.questions);
        if (response.data.id) {
          setValue("id", response.data.id);
        }
        toast.success("Questions imported! Review them below.");
      } else if (response?.questions) {
        setImportQuestions(response.questions);
        toast.success("Questions imported! Review them below.");
      } else if (response?.data && Array.isArray(response.data)) {
        // Handle case where backend returns questions directly in data array
        setImportQuestions(response.data);
        toast.success("Questions imported! Review them below.");
      } else if (Array.isArray(response)) {
        setImportQuestions(response);
        toast.success("Questions imported! Review them below.");
      } else {
        toast.error("Format not recognized. Please check your document.");
      }
    } catch (error) {}
  };

  const handleAddGeneratedToQuiz = () => {
    setValue(`questions`, [...generatedQuestions]);
    setGeneratedQuestions([]);
    setSourceFile(null);
    setActiveTab("manual");
    toast.info("Moved to Manual Editor. Please review and save your changes.");
  };

  const handleAddImportedToQuiz = () => {
    const currentQuestions = getValues(`questions`) || [];
    setValue(`questions`, [...currentQuestions, ...importQuestions]);
    setImportQuestions([]);
    setImportFile(null);
    setActiveTab("manual");
    toast.info("Moved to Manual Editor. Please review and save your changes.");
  };

  const handleSaveQuiz = async (shouldPublish: boolean = false) => {
    const formData = getValues();
    let targetQuizId = formData.id;

    try {
      const questionsFormatted = (formData.questions || []).map((q: any) => ({
        question: q.question,
        type: q.type || "MULTIPLE_CHOICE",
        questionType: q.type ? q.type.toLowerCase() : "multiple_choice",
        choices: q.choices,
        explanation: q.explanation,
      }));

      const numericTimeLimit = formData.timeLimit
        ? Number(formData.timeLimit)
        : undefined;
      const numericPassScore = formData.passScore
        ? Number(formData.passScore)
        : undefined;
      const quizType = formData.type || "SECTION_QUIZ";

      if (targetQuizId) {
        await updateQuiz({
          id: targetQuizId,
          title: formData.title || "Untitled Quiz",
          description: formData.description,
          type: quizType,
          timeLimit: numericTimeLimit,
          passScore: numericPassScore,
          questions: questionsFormatted,
        });
        toast.success("Quiz updated!");
      } else {
        // Otherwise, it's a net new manual quiz that needs to be created on the backend
        const response = await createQuiz({
          sectionId: sectionId,
          title: formData.title || "Untitled Quiz",
          difficulty: "medium", // Default or extract if in form
          type: quizType,
          passingScore: numericPassScore,
          timeLimit: numericTimeLimit,
          questions: questionsFormatted,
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
      <DialogContent className="w-full sm:max-w-6xl h-full sm:h-[90vh] flex flex-col p-0 gap-0 overflow-hidden rounded-none sm:rounded-xl">
        <DialogTitle className="sr-only">Quiz Manager</DialogTitle>
        <FormProvider {...quizForm}>
          <div className="flex flex-1 overflow-hidden">
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="flex-1 flex flex-col h-full overflow-hidden"
            >
              <div className="border-b bg-muted/5 flex flex-col">
                <div className="px-4 sm:px-6 py-2 flex items-center justify-between">
                   <h2 className="font-bold text-sm sm:text-base truncate">Quiz Builder</h2>
                   <Button variant="ghost" onClick={onClose} size="sm" className="h-8 w-8 p-0 sm:w-auto sm:px-3">
                    <X className="h-4 w-4 sm:hidden" />
                    <span className="hidden sm:inline">Close</span>
                  </Button>
                </div>
                <div className="px-2 sm:px-6 pb-2 overflow-x-auto no-scrollbar">
                  <TabsList className="w-full justify-start sm:w-auto inline-flex h-9 bg-transparent p-0 gap-1">
                    <TabsTrigger value="manual" className="data-[state=active]:bg-background px-3 text-xs sm:text-sm">
                      <FileText className="w-3.5 h-3.5 mr-2" /> Manual
                    </TabsTrigger>
                    <TabsTrigger value="import" className="data-[state=active]:bg-background px-3 text-xs sm:text-sm">
                      <UploadCloud className="w-3.5 h-3.5 mr-2 text-blue-600" /> Import
                    </TabsTrigger>
                    <TabsTrigger value="ai" className="data-[state=active]:bg-background px-3 text-xs sm:text-sm">
                      <Sparkles className="w-3.5 h-3.5 mr-2 text-purple-600" /> AI
                    </TabsTrigger>
                  </TabsList>
                </div>
              </div>

              <div className="flex-1 overflow-hidden bg-background">
                <TabsContent
                  value="manual"
                  className="h-full overflow-y-auto bg-muted/5 p-6 m-0 space-y-6 pt-0"
                >
                  <div className="max-w-4xl mx-auto space-y-8 pt-0">
                    {/* Quiz Settings Card */}
                    <div className="bg-muted/5 rounded-xl border p-6 shadow-sm space-y-6">
                      <div className="flex items-center gap-3 border-b pb-4">
                        <div className="h-10 w-10 bg-blue-100/50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg flex items-center justify-center">
                          <FileText className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">
                            Quiz Configuration
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            Set the basic rules and details for this quiz
                          </p>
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
                                  <Input
                                    placeholder="e.g., Chapter 1 Review"
                                    {...field}
                                    value={field.value || ""}
                                    className="bg-muted/5"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <div className="grid grid-cols-2 gap-4">
                            <FormField
                              control={control}
                              name={`type`}
                              render={({ field }) => (
                                <FormItem className="col-span-2">
                                  <FormLabel>Quiz Type</FormLabel>
                                  {forcedQuizType ? (
                                    <div className="h-10 flex items-center rounded-md border bg-muted/30 px-3 text-sm font-medium">
                                      Final Exam (required for certificate)
                                    </div>
                                  ) : (
                                    <Select
                                      value={field.value || "SECTION_QUIZ"}
                                      onValueChange={field.onChange}
                                    >
                                      <FormControl>
                                        <SelectTrigger className="bg-muted/5">
                                          <SelectValue placeholder="Select quiz type" />
                                        </SelectTrigger>
                                      </FormControl>
                                      <SelectContent>
                                        <SelectItem value="PRACTICE">
                                          Practice Quiz (does not affect
                                          progress)
                                        </SelectItem>
                                        <SelectItem value="SECTION_QUIZ">
                                          Section Quiz (included in progress)
                                        </SelectItem>
                                      </SelectContent>
                                    </Select>
                                  )}
                                  <p className="text-xs text-muted-foreground">
                                    {forcedQuizType
                                      ? "This quiz is managed as a Final Exam and is required for certificate eligibility."
                                      : "Practice quizzes are for practice only; section quizzes contribute to course progress."}
                                  </p>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={control}
                              name={`timeLimit`}
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Time Limit (min)</FormLabel>
                                  <FormControl>
                                    <Input
                                      type="number"
                                      placeholder="No limit"
                                      {...field}
                                      value={field.value || ""}
                                      min={0}
                                      className="bg-muted/5"
                                    />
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
                                    <Input
                                      type="number"
                                      placeholder="70"
                                      {...field}
                                      value={field.value || ""}
                                      min={0}
                                      max={100}
                                      className="bg-muted/5"
                                    />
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
                                  value={field.value || ""}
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
                          <h3 className="font-semibold text-xl flex items-center gap-2">
                            Questions
                            {isFetchingQuiz && (
                              <Loader2 className="w-4 h-4 text-muted-foreground animate-spin" />
                            )}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {questionFields.length} questions added
                          </p>
                        </div>
                        <Button
                          type="button"
                          onClick={() =>
                            appendQuestion({
                              question: "",
                              type: "MULTIPLE_CHOICE",
                              choices: [
                                { text: "", isCorrect: false },
                                { text: "", isCorrect: false },
                              ],
                            })
                          }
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
                          <div className="text-center py-16 border-2 border-dashed border-muted rounded-xl bg-card">
                            <div className="w-16 h-16 bg-muted/20 rounded-full flex items-center justify-center mx-auto mb-4">
                              <HelpCircle className="w-8 h-8 text-muted-foreground/50" />
                            </div>
                            <h4 className="font-medium text-lg mb-2">
                              No questions yet
                            </h4>
                            <p className="text-muted-foreground max-w-sm mx-auto mb-6">
                              Start building your quiz by adding questions
                              manually, importing from a file, or generating
                              with AI.
                            </p>
                            <div className="flex justify-center gap-3">
                              <Button
                                variant="outline"
                                onClick={() => setActiveTab("import")}
                              >
                                <UploadCloud className="w-4 h-4 mr-2" /> Bulk
                                Import
                              </Button>
                              <Button
                                variant="outline"
                                onClick={() => setActiveTab("ai")}
                              >
                                <Sparkles className="w-4 h-4 mr-2" /> AI
                                Generator
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent
                  value="import"
                  className="h-full m-0 flex overflow-hidden"
                >
                  {isImporting ? (
                    <div className="flex-1 flex flex-col items-center justify-center p-12 bg-muted/5 z-50">
                      <div className="w-24 h-24 relative flex flex-col items-center justify-center mb-8">
                        <Loader2 className="w-16 h-16 text-blue-600 animate-spin absolute" />
                        <UploadCloud className="w-6 h-6 text-blue-500 animate-pulse" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">
                        Extracting Questions
                      </h3>
                      <p className="text-muted-foreground">
                        Parsing document structure and identifying questions...
                      </p>
                    </div>
                  ) : importQuestions.length > 0 ? (
                    <div className="flex-1 bg-muted/5 flex flex-col overflow-hidden">
                      <div className="p-6 overflow-y-auto flex-1 max-w-4xl mx-auto w-full">
                        <div className="space-y-4">
                          <div className="flex items-center justify-between bg-blue-50 dark:bg-blue-900/20 p-4 border border-blue-100 dark:border-blue-800/30 rounded-xl mb-6">
                            <div>
                              <h3 className="font-semibold text-blue-900 dark:text-blue-300">
                                Draft Imported ({importQuestions.length}{" "}
                                Questions)
                              </h3>
                              <p className="text-sm text-blue-700 dark:text-blue-400">
                                Your questions have been successfully parsed
                                into a draft. Please review and edit before
                                publishing to students.
                              </p>
                            </div>
                            <div className="flex gap-2">
                              <Button
                                onClick={handleAddImportedToQuiz}
                                size="sm"
                                className="bg-blue-600 text-white hover:bg-blue-700"
                              >
                                Review & Edit Quiz
                              </Button>
                            </div>
                          </div>
                          {importQuestions.map((q, idx) => (
                            <div
                              key={idx}
                              className="bg-card border rounded-lg p-4 shadow-sm hover:shadow-md transition-all"
                            >
                              <p className="font-medium mb-3 flex gap-2">
                                <span className="text-muted-foreground w-6 h-6 flex-shrink-0 bg-muted rounded flex items-center justify-center text-sm">
                                  {idx + 1}
                                </span>
                                {q.question}
                              </p>
                              <div className="space-y-2 pl-8">
                                {q.choices.map((opt: any, i: number) => (
                                  <div
                                    key={i}
                                    className={cn(
                                      "text-sm p-2 rounded border",
                                      opt.isCorrect
                                        ? "border-green-200 bg-green-50 text-green-900 font-medium"
                                        : "border-transparent text-muted-foreground",
                                    )}
                                  >
                                    {opt.isCorrect && (
                                      <CheckCircle2 className="inline w-4 h-4 mr-1 text-green-600" />
                                    )}{" "}
                                    {opt.text}
                                  </div>
                                ))}
                              </div>
                              {q.explanation && (
                                <div className="mt-3 ml-8 bg-muted/30 p-3 rounded-lg text-sm border border-l-4 border-l-blue-400">
                                  <strong className="block mb-1 text-blue-700/70 dark:text-blue-400/80 text-xs uppercase tracking-wider">
                                    Explanation
                                  </strong>
                                  <span className="text-muted-foreground">
                                    {q.explanation}
                                  </span>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <>
                      {/* Import Config Panel */}
                      <div className="w-full max-w-2xl mx-auto bg-card p-8 overflow-y-auto shadow-sm my-6 rounded-xl border flex-shrink-0">
                        <div className="space-y-6">
                          <div>
                            <h3 className="font-semibold mb-4 flex items-center gap-2 text-lg">
                              <UploadCloud className="w-5 h-5 text-blue-600" />{" "}
                              Upload Quiz File
                            </h3>
                            <div
                              className={cn(
                                "bg-background rounded-xl border p-2 transition-all hover:bg-muted/10",
                                importFile &&
                                  "border-blue-500 ring-4 ring-blue-100",
                              )}
                            >
                              <FileUpload
                                onUpload={(url, file) => {
                                  if (file) {
                                    setImportFile(file);
                                    toast.success(
                                      "File uploaded! Click Import to continue.",
                                    );
                                  }
                                }}
                                value={importFile ? "file-uploaded" : null}
                                type="file"
                                accept={{
                                  "application/msword": [".doc"],
                                  "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
                                    [".docx"],
                                }}
                                label={
                                  importFile
                                    ? importFile.name
                                    : "Upload Document"
                                }
                                description="Upload a DOC/DOCX file containing questions"
                                variant="default"
                                disabled={isImporting}
                              />
                            </div>
                            <div className="mt-4 bg-blue-50/50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300 p-4 rounded-lg text-sm flex items-start justify-between">
                              <div>
                                <p className="font-semibold mb-1 flex items-center gap-2">
                                  <FileText className="w-4 h-4" /> Formatting
                                  Guide
                                </p>
                                <p className="text-blue-600/80 dark:text-blue-300/80 leading-relaxed mb-3">
                                  Ensure your document follows our standard
                                  question format (e.g., numbered questions with
                                  labeled choices and correct answers marked).
                                </p>
                                <a
                                  href="/format.docx"
                                  download="format.docx"
                                  target="_blank"
                                  className="inline-flex items-center font-medium bg-blue-100 dark:bg-blue-800/50 px-3 py-1.5 rounded-md hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
                                >
                                  Download Example Template{" "}
                                  <UploadCloud className="w-4 h-4 ml-2" />
                                </a>
                              </div>
                            </div>

                            {getValues().id && (
                              <div className="mt-4 bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-4 rounded-r-lg">
                                <h4 className="font-semibold text-amber-900 dark:text-amber-500 mb-1">
                                  Warning
                                </h4>
                                <p className="text-sm text-amber-800 dark:text-amber-400">
                                  This section already has a quiz. Running an
                                  upload will clear and overwrite the existing
                                  DB quiz if you proceed past the preview to
                                  attach it.
                                </p>
                              </div>
                            )}

                            <Button
                              onClick={handleBulkImport}
                              disabled={!importFile || isImporting}
                              className="w-full mt-6 bg-primary hover:bg-primary/80 text-white shadow-md transition-all h-14 text-lg"
                            >
                              <UploadCloud className="w-5 h-5 mr-3" /> Parse
                              Document Now
                            </Button>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </TabsContent>

                <TabsContent
                  value="ai"
                  className="h-full m-0 flex overflow-hidden"
                >
                  {isGenerating ? (
                    <div className="flex-1 flex flex-col items-center justify-center p-12 bg-muted/5 z-50">
                      <div className="w-24 h-24 relative flex flex-col items-center justify-center mb-8">
                        <Loader2 className="w-16 h-16 text-purple-600 animate-spin absolute" />
                        <Sparkles className="w-6 h-6 text-purple-500 animate-pulse" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">
                        Generating Your Masterpiece
                      </h3>
                      <p className="text-muted-foreground transition-all duration-300">
                        {aiProgressStage === 0 &&
                          "Submitting options to AI core..."}
                        {aiProgressStage === 1 &&
                          "Parsing document structure..."}
                        {aiProgressStage === 2 &&
                          "Drafting challenging questions..."}
                        {aiProgressStage >= 3 &&
                          "Finalizing formatting and aligning..."}
                      </p>
                    </div>
                  ) : generatedQuestions.length > 0 ? (
                    <div className="flex-1 bg-muted/5 flex flex-col overflow-hidden">
                      <div className="p-6 overflow-y-auto flex-1 max-w-4xl mx-auto w-full">
                        <div className="space-y-4">
                          <div className="flex items-center justify-between bg-purple-50 dark:bg-purple-900/20 p-4 border border-purple-100 dark:border-purple-800/30 rounded-xl mb-6">
                            <div>
                              <h3 className="font-semibold text-purple-900 dark:text-purple-300">
                                AI Draft Created ({generatedQuestions.length}{" "}
                                Questions)
                              </h3>
                              <p className="text-sm text-purple-700 dark:text-purple-400">
                                An AI draft has been created on the server.
                                Please review and edit before publishing to
                                students.
                              </p>
                            </div>
                            <div className="flex gap-2">
                              {getValues().id && (
                                <Button
                                  onClick={async () => {
                                    try {
                                      const formattedForAppend =
                                        generatedQuestions.map((q: any) => ({
                                          question: q.question,
                                          type: q.type || "MULTIPLE_CHOICE",
                                          explanation: q.explanation,
                                          choices: q.choices.map((c: any) => ({
                                            text: c.text,
                                            isCorrect: c.isCorrect,
                                          })),
                                        }));
                                      await addQuestionsToQuiz({
                                        quizId: getValues().id,
                                        questions: formattedForAppend,
                                      });
                                      setGeneratedQuestions([]);
                                      setActiveTab("manual");
                                    } catch (error) {}
                                  }}
                                  size="sm"
                                  disabled={isAddingQuestions}
                                  className="bg-indigo-600 text-white hover:bg-indigo-700"
                                >
                                  {isAddingQuestions ? (
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                  ) : null}
                                  Append & Review in Editor
                                </Button>
                              )}
                              <Button
                                onClick={handleAddGeneratedToQuiz}
                                size="sm"
                                className="bg-purple-600 text-white hover:bg-purple-700"
                              >
                                {getValues().id
                                  ? "Overwrite & Review in Editor"
                                  : "Review & Edit Quiz"}
                              </Button>
                            </div>
                          </div>
                          {generatedQuestions.map((q, idx) => (
                            <div
                              key={idx}
                              className="bg-card border rounded-lg p-4 shadow-sm hover:shadow-md transition-all"
                            >
                              <p className="font-medium mb-3 flex gap-2">
                                <span className="text-muted-foreground w-6 h-6 flex-shrink-0 bg-muted rounded flex items-center justify-center text-sm">
                                  {idx + 1}
                                </span>
                                {q.question}
                              </p>
                              <div className="space-y-2 pl-8">
                                {q.choices.map((opt: any, i: number) => (
                                  <div
                                    key={i}
                                    className={cn(
                                      "text-sm p-2 rounded border",
                                      opt.isCorrect
                                        ? "border-green-200 bg-green-50 text-green-900 font-medium"
                                        : "border-transparent text-muted-foreground",
                                    )}
                                  >
                                    {opt.isCorrect && (
                                      <CheckCircle2 className="inline w-4 h-4 mr-1 text-green-600" />
                                    )}{" "}
                                    {opt.text}
                                  </div>
                                ))}
                              </div>
                              {q.explanation && (
                                <div className="mt-3 ml-8 bg-muted/30 p-3 rounded-lg text-sm border border-l-4 border-l-purple-400">
                                  <strong className="block mb-1 text-purple-700/70 dark:text-purple-400/80 text-xs uppercase tracking-wider">
                                    Explanation
                                  </strong>
                                  <span className="text-muted-foreground">
                                    {q.explanation}
                                  </span>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <>
                      {/* AI Config Panel */}
                      <div className="w-full max-w-2xl mx-auto bg-card p-8 overflow-y-auto shadow-sm my-6 rounded-xl border">
                        <div className="space-y-8">
                          {getValues().id && (
                            <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-4 rounded-r-lg">
                              <h4 className="font-semibold text-amber-900 dark:text-amber-500 mb-1">
                                Warning
                              </h4>
                              <p className="text-sm text-amber-800 dark:text-amber-400">
                                Generating a new quiz with AI will completly
                                override your existing questions. Any manual
                                tweaks made so far will be lost once you accept
                                the generated preview.
                              </p>
                            </div>
                          )}

                          <div>
                            <h3 className="font-semibold mb-4 flex items-center gap-2 text-lg">
                              <Sparkles className="w-5 h-5 text-purple-600" />{" "}
                              AI Generation Source
                            </h3>
                            <div
                              className={cn(
                                "bg-background rounded-xl border p-2 transition-all hover:bg-muted/10",
                                sourceFile &&
                                  "border-purple-500 ring-4 ring-purple-100",
                              )}
                            >
                              <FileUpload
                                onUpload={(url, file) => {
                                  if (file) {
                                    setSourceFile(file);
                                    toast.success(
                                      "File uploaded! Configure settings below.",
                                    );
                                  }
                                }}
                                value={sourceFile ? "file-uploaded" : null}
                                type="file"
                                accept={{
                                  "application/msword": [".doc"],
                                  "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
                                    [".docx"],
                                  "application/pdf": [".pdf"],
                                  "text/plain": [".txt"],
                                }}
                                label={
                                  sourceFile
                                    ? sourceFile.name
                                    : "Upload Source Material"
                                }
                                description={
                                  sourceFile
                                    ? "File ready for analysis"
                                    : "Upload document (PDF, DOC, DOCX, TXT)"
                                }
                                variant="default"
                                disabled={isGenerating}
                              />
                            </div>
                          </div>

                          <div className="space-y-6 pt-6 border-t">
                            <h3 className="font-semibold text-lg">
                              Generation Settings
                            </h3>

                            <div className="space-y-4">
                              <div className="flex justify-between items-center">
                                <Label className="text-base text-muted-foreground">
                                  Number of Questions
                                </Label>
                                <div className="font-semibold text-lg bg-muted px-4 py-1 rounded-full">
                                  {numQuestions[0]}
                                </div>
                              </div>
                              <Slider
                                value={numQuestions}
                                onValueChange={setNumQuestions}
                                max={30}
                                min={1}
                                step={1}
                                className="py-2"
                              />
                            </div>

                            <div className="grid grid-cols-2 gap-8">
                              <div className="space-y-3">
                                <Label className="text-muted-foreground">
                                  Difficulty Level
                                </Label>
                                <div className="grid grid-cols-1 gap-2">
                                  {[
                                    { label: "Basic", value: "easy" },
                                    { label: "Medium", value: "medium" },
                                    { label: "Advanced", value: "hard" },
                                  ].map((level) => (
                                    <Button
                                      key={level.value}
                                      variant={
                                        difficulty === level.value
                                          ? "default"
                                          : "outline"
                                      }
                                      onClick={() =>
                                        setDifficulty(level.value as any)
                                      }
                                      className={cn(
                                        "h-10 justify-start",
                                        difficulty === level.value &&
                                          "bg-primary",
                                      )}
                                    >
                                      {level.label}
                                    </Button>
                                  ))}
                                </div>
                              </div>

                              <div className="space-y-3">
                                <Label className="text-muted-foreground">
                                  Question Format
                                </Label>
                                <div className="grid grid-cols-1 gap-2">
                                  {[
                                    {
                                      label: "Multiple Choice",
                                      value: "MULTIPLE_CHOICE",
                                    },
                                    {
                                      label: "True / False",
                                      value: "TRUE_FALSE",
                                    },
                                  ].map((type) => (
                                    <Button
                                      key={type.value}
                                      variant={
                                        questionType === type.value
                                          ? "default"
                                          : "outline"
                                      }
                                      onClick={() =>
                                        setQuestionType(type.value as any)
                                      }
                                      className={cn(
                                        "h-10 justify-start",
                                        questionType === type.value &&
                                          "bg-primary",
                                      )}
                                    >
                                      {type.label}
                                    </Button>
                                  ))}
                                </div>
                              </div>
                            </div>

                            <Button
                              onClick={handleAiGenerate}
                              variant="outline"
                              disabled={isGenerating}
                              className="w-full mt-6 text-primary shadow-lg transition-all h-14 text-lg"
                            >
                              <Sparkles className="w-5 h-5 mr-3" /> Generate
                              Quiz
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
          <div className="border-t bg-muted/5 px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-start">
              <div className="flex flex-col">
                <Label className="text-xs sm:text-sm font-semibold mb-1">
                  Visibility Status
                </Label>
                <div className="flex items-center gap-2">
                  <Switch
                    checked={watchForm("isPublished") || false}
                    onCheckedChange={(val) => setValue("isPublished", val)}
                    className="scale-90 sm:scale-100"
                  />
                  <span className="text-xs sm:text-sm text-muted-foreground">
                    {watchForm("isPublished")
                      ? "Published"
                      : "Draft"}
                  </span>
                </div>
              </div>

              <div className="flex sm:hidden items-center gap-2">
                 <Button
                  variant="outline"
                  size="sm"
                  onClick={handleDiscard}
                  disabled={isUpdating || isCreating || isPublishing}
                  className="h-9 px-3 text-xs"
                >
                  Discard
                </Button>
                <Button
                  size="sm"
                  onClick={() => handleSaveQuiz(watchForm("isPublished"))}
                  disabled={isUpdating || isCreating || isPublishing}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground h-9 px-3 text-xs"
                >
                  {isUpdating || isCreating || isPublishing ? (
                    <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                  ) : null}
                  Save
                </Button>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-3">
              <Button
                variant="outline"
                onClick={handleDiscard}
                disabled={isUpdating || isCreating || isPublishing}
              >
                Discard
              </Button>
              <Button
                onClick={() => handleSaveQuiz(watchForm("isPublished"))}
                disabled={isUpdating || isCreating || isPublishing}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {isUpdating || isCreating || isPublishing ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : null}
                Save Quiz
              </Button>
            </div>
          </div>
        </FormProvider>
      </DialogContent>
    </Dialog>
  );
}
