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
import { CurriculumItem } from "@/lib/mock-courses";

interface QuizTakingProps {
  quiz: NonNullable<CurriculumItem["quiz"]>;
  onComplete: (score: number, passed: boolean) => void;
}

export default function QuizTaking({ quiz, onComplete }: QuizTakingProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [timeLeft, setTimeLeft] = useState(quiz.timeLimit ? quiz.timeLimit * 60 : 0);
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [passed, setPassed] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const [stats, setStats] = useState({ correct: 0, incorrect: 0, timeTaken: "" });
  const [startTime, setStartTime] = useState<number | null>(null);

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === quiz.questions.length - 1;

  const calculateResult = useCallback(() => {
    let correctCount = 0;
    quiz.questions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });

    const finalScore = Math.round((correctCount / quiz.questions.length) * 100);
    const finalPassed = finalScore >= quiz.passScore;
    
    const endTime = Date.now();
    const durationSeconds = Math.floor((endTime - (startTime || endTime)) / 1000);
    const mins = Math.floor(durationSeconds / 60);
    const secs = durationSeconds % 60;
    const timeString = `${mins}m ${secs}s`;

    setStats({
      correct: correctCount,
      incorrect: quiz.questions.length - correctCount,
      timeTaken: timeString
    });
    setScore(finalScore);
    setPassed(finalPassed);
    setIsFinished(true);
    onComplete(finalScore, finalPassed);
  }, [quiz, selectedAnswers, onComplete, startTime]);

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
  }, [quiz.timeLimit, isFinished, calculateResult]);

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
    window.location.reload();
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
            <div className="px-4 py-2 bg-muted rounded-lg">
              <span className="text-muted-foreground">Correct</span>
              <p className="font-semibold text-green-600 dark:text-green-400">{stats.correct}/{quiz.questions.length}</p>
            </div>
            <div className="px-4 py-2 bg-muted rounded-lg">
              <span className="text-muted-foreground">Time</span>
              <p className="font-semibold text-foreground">{stats.timeTaken}</p>
            </div>
          </div>
        </div>

        {/* Question Review */}
        <div className="space-y-4">
          <h3 className="font-medium text-lg">Review Answers</h3>
          
          {quiz.questions.map((q, idx) => {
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
                      {q.options.map((opt, optIdx) => {
                        const isUserPick = userPick === optIdx;
                        const isCorrectOpt = q.correctAnswer === optIdx;
                        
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
                                {opt}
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
          })}
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-4">
          <Button variant="outline" onClick={handleRestart} className="flex-1 h-12">
            <RotateCcw className="h-4 w-4 mr-2" />
            Try Again
          </Button>
          <Button onClick={() => window.location.reload()} className="flex-1 h-12">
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
              <p className="font-bold text-foreground">{quiz.questions.length} Items</p>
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
              setIsStarted(true);
              setStartTime(Date.now());
            }} 
            className="w-full max-w-sm h-12 text-lg shadow-lg shadow-primary/20 my-10"
          >
            Start Quiz
            <ChevronRight className="h-5 w-5 ml-2" />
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
              <span>Question {currentQuestionIndex + 1} of {quiz.questions.length}</span>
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
          <Progress value={((currentQuestionIndex + 1) / quiz.questions.length) * 100} className="w-32 h-2" />
        </div>
      </div>

      {/* Question */}
      <div className="bg-card border rounded-lg p-6">
        <h3 className="text-lg font-medium mb-6 text-foreground">{currentQuestion.question}</h3>
        
        <div className="space-y-3">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = selectedAnswers[currentQuestion.id] === idx;
            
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
                  <span className={cn("text-sm", isSelected ? "text-primary font-medium" : "text-foreground/90")}>{option}</span>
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
          disabled={selectedAnswers[currentQuestion.id] === undefined}
          className="h-11"
        >
          {isLastQuestion ? "Submit Quiz" : "Next"}
          <ChevronRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}