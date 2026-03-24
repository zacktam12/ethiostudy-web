"use client";

import React, { useState, useEffect, useCallback } from "react";
import { 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  ChevronLeft, 
  Timer, 
  RotateCcw,
  Trophy,
  AlertCircle,
  BookOpen
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { LearningQuiz, LearningQuizQuestion, LearningQuizChoice } from "@/features/learning/types";
import { useStartQuizAttempt } from "@/features/learning/hooks/useStartQuizAttempt";
import { useSubmitQuizAttempt } from "@/features/learning/hooks/useSubmitQuizAttempt";
import { useQuizResults } from "@/features/learning/hooks/useQuizResults";
import { Loader2 } from "lucide-react";

interface QuizTakingProps {
  quiz: LearningQuiz;
  onComplete: (score: number, passed: boolean) => void;
  onContinue?: () => void;
}

export default function QuizTaking({ quiz, onComplete, onContinue }: QuizTakingProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [timeLeft, setTimeLeft] = useState(quiz.timeLimit ? quiz.timeLimit * 60 : 0);
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [passed, setPassed] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const [stats, setStats] = useState({ correct: 0, incorrect: 0, timeTaken: "" });
  const [startTime, setStartTime] = useState<number | null>(null);
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [activeQuestions, setActiveQuestions] = useState<LearningQuizQuestion[]>([]);

  const { mutate: startAttempt, isPending: isStarting } = useStartQuizAttempt(quiz.id || "");
  const { mutate: submitAttempt, isPending: isSubmitting } = useSubmitQuizAttempt();
  const { data: resultsResponse, isLoading: isResultsLoading } = useQuizResults(attemptId || "", isFinished);
  const quizResults = resultsResponse?.data;

  const questionsToUse = activeQuestions.length > 0 ? activeQuestions : quiz.questions;
  const currentQuestion = questionsToUse[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questionsToUse.length - 1;

  const calculateResult = useCallback(() => {
    if (!attemptId) return;

    const answers = Object.entries(selectedAnswers).map(([questionId, optionIndex]) => {
      const question = questionsToUse.find((q) => q.id === questionId);
      // Backend expects selectedChoiceId. If choices with IDs exist, use them.
      // Otherwise, fallback to option text or index as a string.
      const choiceId = question?.choices?.[optionIndex]?.id || question?.options?.[optionIndex] || optionIndex.toString();
      
      return { 
        questionId, 
        selectedChoiceId: choiceId 
      };
    });

    submitAttempt({
      attemptId,
      payload: { answers }
    }, {
      onSuccess: (data) => {
        const result = data.data || data; // Handle potential wrapper
        
        setScore(result.score);
        setPassed(result.passed);
        
        const endTime = Date.now();
        const durationSeconds = Math.floor((endTime - (startTime || endTime)) / 1000);
        const mins = Math.floor(durationSeconds / 60);
        const secs = durationSeconds % 60;
        const timeString = `${mins}m ${secs}s`;

        setStats({
          correct: result.correctAnswers || result.stats?.correct || 0,
          incorrect: (result.totalQuestions || questionsToUse.length) - (result.correctAnswers || result.stats?.correct || 0),
          timeTaken: result.stats?.timeTaken || timeString
        });
        
        setIsFinished(true);
        onComplete(result.score, result.passed);
      }
    });
  }, [quiz, selectedAnswers, onComplete, startTime, attemptId, submitAttempt]);

  useEffect(() => {
    if (!quiz.timeLimit || isFinished || !isStarted) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          calculateResult();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [quiz.timeLimit, isFinished, calculateResult, isStarted]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleOptionSelect = (optionIndex: number) => {
    if (isFinished) return;
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion.id]: optionIndex,
    });
  };

  const handleNext = () => {
    if (isLastQuestion) {
      calculateResult();
    } else {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const handleRestart = () => {
    // Reset all local state
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setTimeLeft(quiz.timeLimit ? quiz.timeLimit * 60 : 0);
    setIsFinished(false);
    setScore(0);
    setPassed(false);
    setIsStarted(false);
    setAttemptId(null);
    setActiveQuestions([]);
    
    // Start a new attempt
    startAttempt(undefined, {
      onSuccess: (response) => {
        const data = response.data || response;
        setAttemptId(data.attemptId);
        if (data.questions && data.questions.length > 0) {
          setActiveQuestions(data.questions);
        }
        setIsStarted(true);
        setStartTime(Date.now());
      }
    });
  };

  if (isFinished) {
    return (
      <div className="w-full space-y-8 pb-16">
        {/* Result Header */}
        <div className="bg-card rounded-xl border p-8 text-center">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            {passed ? (
              <Trophy className="h-10 w-10 text-primary" />
            ) : (
              <BookOpen className="h-10 w-10 text-primary" />
            )}
          </div>
          
          <h2 className="text-2xl font-semibold mb-2 text-foreground">
            {passed ? "Quiz Completed!" : "Keep Learning"}
          </h2>
          <p className="text-muted-foreground text-sm mb-6">
            {passed 
              ? `You scored ${score}% - You passed the quiz!` 
              : `You scored ${score}% - Required: ${quiz.passScore}%`}
          </p>

          <div className="flex items-center justify-center gap-4 text-sm">
            <div className="px-4 py-2 bg-muted rounded-lg border border-border/50">
              <span className="text-muted-foreground block text-xs mb-1">Correct</span>
              <p className="font-bold text-green-600 dark:text-green-400 text-lg leading-tight">{stats.correct}/{questionsToUse.length}</p>
            </div>
            <div className="px-4 py-2 bg-muted rounded-lg border border-border/50">
              <span className="text-muted-foreground block text-xs mb-1">Time</span>
              <p className="font-bold text-foreground text-lg leading-tight">{stats.timeTaken}</p>
            </div>
          </div>
        </div>

        {/* Question Review */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-lg">Review Answers</h3>
            {isResultsLoading && <Loader2 className="h-4 w-4 animate-spin text-primary" />}
          </div>
          
          {quizResults?.questions ? (
            quizResults.questions.map((resultQ: any, idx: number) => {
              // Find matching question in activeQuestions/quiz.questions
              const originalQ = questionsToUse.find(q => q.question === resultQ.question);
              const choices = originalQ?.choices || originalQ?.options || [];
              
              return (
                <div key={idx} className="bg-card border rounded-lg p-6">
                  <div className="flex items-start gap-4">
                    <div className="mt-1">
                      {resultQ.isCorrect ? (
                        <div className="bg-green-100 dark:bg-green-950/50 p-1 rounded-full">
                          <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
                        </div>
                      ) : (
                        <div className="bg-red-100 dark:bg-red-950/50 p-1 rounded-full">
                          <XCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 space-y-4">
                      <p className="font-medium text-foreground leading-snug">
                         <span className="text-muted-foreground mr-2">{idx + 1}.</span>
                         {resultQ.question}
                      </p>
                      
                      <div className="space-y-2">
                        {choices.map((opt: string | LearningQuizChoice, optIdx: number) => {
                          const optText = typeof opt === 'string' ? opt : opt.text;
                          const isUserPick = optText === resultQ.userAnswer;
                          const isCorrect = optText === resultQ.correctAnswer;
                          
                          return (
                            <div
                              key={optIdx}
                              className={cn(
                                "text-sm p-3 rounded-lg border flex items-center gap-3",
                                isCorrect && "bg-green-500/10 border-green-500/20",
                                isUserPick && !isCorrect && "bg-destructive/10 border-destructive/20"
                              )}
                            >
                              <span className={cn(
                                "w-5 h-5 rounded-full flex items-center justify-center text-xs",
                                isCorrect && "bg-green-500 text-white",
                                isUserPick && !isCorrect && "bg-destructive text-white",
                                !isCorrect && !isUserPick && "bg-muted"
                              )}>
                                {String.fromCharCode(65 + optIdx)}
                              </span>
                              <span className={cn(
                                isCorrect && "text-green-600 dark:text-green-400 font-medium",
                                isUserPick && !isCorrect && "text-destructive font-medium"
                              )}>
                                {optText}
                              </span>
                              {isUserPick && (
                                <span className="ml-auto text-[10px] uppercase font-bold text-muted-foreground">Your Answer</span>
                              )}
                              {isCorrect && !isUserPick && (
                                <span className="ml-auto text-[10px] uppercase font-bold text-green-600/50">Correct Answer</span>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {resultQ.explanation && (
                        <div className="p-3 bg-muted/30 rounded-lg text-sm text-muted-foreground italic border-l-2 border-primary/30">
                          <span className="font-medium text-foreground text-xs uppercase tracking-wider block mb-1 not-italic">Explanation</span>
                          {resultQ.explanation}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            questionsToUse.map((q, idx) => {
              const userPick = selectedAnswers[q.id];
              const isCorrect = userPick === q.correctAnswer;
              
              return (
                <div key={q.id} className="bg-card border rounded-lg p-6">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5">
                      {isCorrect ? (
                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-500" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm mb-3">
                        {idx + 1}. {q.question}
                      </p>
                      
                      <div className="space-y-2">
                        {(q.choices || q.options || []).map((opt: string | LearningQuizChoice, optIdx: number) => {
                          const isUserPick = userPick === optIdx;
                          const isCorrectOpt = q.correctAnswer === optIdx || (q.choices?.[optIdx]?.isCorrect);
                          const optText = typeof opt === 'string' ? opt : opt.text;
                          
                          return (
                            <div
                              key={optIdx}
                              className={cn(
                                "text-sm p-3 rounded-lg border",
                                isCorrectOpt && "bg-green-500/10 border-green-500/20",
                                isUserPick && !isCorrectOpt && "bg-destructive/10 border-destructive/20"
                              )}
                            >
                              <div className="flex items-center gap-2">
                                <span className={cn(
                                  "w-5 h-5 rounded-full flex items-center justify-center text-xs",
                                  isCorrectOpt && "bg-green-500 text-white",
                                  isUserPick && !isCorrectOpt && "bg-destructive text-white",
                                  !isCorrectOpt && !isUserPick && "bg-muted"
                                )}>
                                  {String.fromCharCode(65 + optIdx)}
                                </span>
                                <span className={cn(
                                 isCorrectOpt && "text-green-600 dark:text-green-400 font-medium",
                                  isUserPick && !isCorrectOpt && "text-destructive font-medium"
                                )}>
                                  {optText}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {q.explanation && (
                        <div className="mt-3 text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg">
                          <span className="font-medium text-foreground text-xs uppercase tracking-wider block mb-1">Explanation</span>
                          {q.explanation}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-4">
          <Button 
            variant="outline" 
            onClick={handleRestart} 
            disabled={isStarting}
            className="flex-1 h-12"
          >
            {isStarting ? (
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
            ) : (
              <RotateCcw className="h-4 w-4 mr-2" />
            )}
            Try Again
          </Button>
          <Button 
            onClick={onContinue} 
            className="flex-1 h-12"
          >
            Continue
            <ChevronRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    );
  }

  if (!isStarted) {
    return (
      <div className="w-full space-y-6">
        <div className="bg-card rounded-xl border p-12 text-center max-w-4xl mx-auto shadow-sm">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <Timer className="h-10 w-10 text-primary" />
          </div>
          
          <h2 className="text-2xl font-bold mb-4 text-foreground">Ready to start the quiz?</h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            This quiz covers the material presented in this section. Make sure you're ready before you begin.
          </p>

          <div className="grid grid-cols-3 gap-4 mb-8 text-left max-w-md mx-auto">
            <div className="p-4 bg-muted/50 rounded-lg border border-border">
              <div className="flex items-center gap-2 text-muted-foreground text-[10px] uppercase font-bold tracking-widest mb-1.5">
                <BookOpen className="h-3 w-3" />
                <span>Questions</span>
              </div>
              <p className="font-bold text-foreground">{questionsToUse.length} Items</p>
            </div>
            {(quiz.timeLimit ?? 0) > 0 && (
              <div className="p-4 bg-muted/50 rounded-lg border border-border">
                <div className="flex items-center gap-2 text-muted-foreground text-[10px] uppercase font-bold tracking-widest mb-1.5">
                  <Timer className="h-3 w-3" />
                  <span>Time Limit</span>
                </div>
                <p className="font-bold text-foreground">{quiz.timeLimit} Minutes</p>
              </div>
            )}
            <div className="p-4 bg-muted/50 rounded-lg border border-border">
              <div className="flex items-center gap-2 text-muted-foreground text-[10px] uppercase font-bold tracking-widest mb-1.5">
                <Trophy className="h-3 w-3" />
                <span>Pass Score</span>
              </div>
              <p className="font-bold text-foreground">{quiz.passScore}%</p>
            </div>
          </div>

          <Button 
            onClick={() => {
              startAttempt(undefined, {
                onSuccess: (response) => {
                  const data = response.data || response;
                  setAttemptId(data.attemptId);
                  if (data.questions && data.questions.length > 0) {
                    setActiveQuestions(data.questions);
                  }
                  setIsStarted(true);
                  setStartTime(Date.now());
                }
              });
            }} 
            disabled={isStarting}
            className="w-full max-w-sm h-12 text-lg shadow-lg shadow-primary/20 my-10"
          >
            {isStarting ? (
              <Loader2 className="h-5 w-5 animate-spin mr-2" />
            ) : (
              <>
                Start Quiz
                <ChevronRight className="h-5 w-5 ml-2" />
              </>
            )}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full space-y-6">
      {/* Header */}
      <div className="bg-card border rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <BookOpen className="h-4 w-4" />
              <span>Question {currentQuestionIndex + 1} of {questionsToUse.length}</span>
            </div>
            {(quiz.timeLimit ?? 0) > 0 && (
              <div className="flex items-center gap-2 text-sm text-foreground">
                <Timer className={cn("h-4 w-4", timeLeft < 60 ? "text-destructive" : "text-muted-foreground")} />
                <span className={cn("font-mono", timeLeft < 60 && "text-destructive font-bold")}>
                  {formatTime(timeLeft)}
                </span>
              </div>
            )}
          </div>
          <Progress value={((currentQuestionIndex + 1) / questionsToUse.length) * 100} className="w-32 h-2" />
        </div>
      </div>

      {/* Question */}
      <div className="bg-card border rounded-lg p-6">
        <h3 className="text-lg font-medium mb-6 text-foreground">{currentQuestion.question}</h3>
        
        <div className="space-y-3">
          {(currentQuestion.choices || currentQuestion.options || []).map((opt: string | LearningQuizChoice, idx: number) => {
            const isSelected = selectedAnswers[currentQuestion.id] === idx;
            const optText = typeof opt === 'string' ? opt : opt.text;
            
            return (
              <button
                key={idx}
                onClick={() => handleOptionSelect(idx)}
                className={cn(
                  "w-full text-left p-4 rounded-lg border transition-all",
                  isSelected 
                    ? "border-primary bg-primary/5 ring-1 ring-primary/20" 
                    : "border-border hover:border-primary/50 hover:bg-muted/50"
                )}
              >
                <div className="flex items-center gap-3">
                  <span className={cn(
                    "w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold",
                    isSelected ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  )}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className={cn("text-sm", isSelected ? "text-primary font-medium" : "text-foreground/90")}>{optText}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0}
          className="h-11"
        >
          <ChevronLeft className="h-4 w-4 mr-2" />
          Previous
        </Button>
        <Button
          onClick={handleNext}
          disabled={selectedAnswers[currentQuestion.id] === undefined || isSubmitting}
          className="h-11"
        >
          {isSubmitting ? (
            <Loader2 className="h-4 w-4 animate-spin mr-2" />
          ) : (
            <>
              {isLastQuestion ? "Submit Quiz" : "Next"}
              <ChevronRight className="h-4 w-4 ml-2" />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}