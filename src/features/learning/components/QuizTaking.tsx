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
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import {
  LearningQuiz,
  LearningQuizQuestion,
  LearningQuizChoice,
  QuizAttemptDetail,
  QuizAttemptSummary,
} from "@/features/learning/types";
import { useStartQuizAttempt } from "@/features/learning/hooks/useStartQuizAttempt";
import { useSubmitQuizAttempt } from "@/features/learning/hooks/useSubmitQuizAttempt";
import { useQuizAttempts } from "@/features/learning/hooks/useQuizAttempts";
import { useQuizAttempt } from "@/features/learning/hooks/useQuizAttempt";
import { Loader2 } from "lucide-react";
import QuizReview from "./QuizReview";

interface QuizTakingProps {
  quiz: LearningQuiz;
  onComplete: (score: number, passed: boolean, newProgress?: number) => void;
  onContinue?: () => void;
  onCertificateClick?: () => void;
  overallProgress?: number;
}

export default function QuizTaking({
  quiz,
  onComplete,
  onContinue,
  onCertificateClick,
  overallProgress = 0,
}: QuizTakingProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<string, number>
  >({});
  const [timeLeft, setTimeLeft] = useState(
    quiz.timeLimit ? quiz.timeLimit * 60 : 0,
  );
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [passed, setPassed] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const [stats, setStats] = useState({
    correct: 0,
    incorrect: 0,
    timeTaken: "",
  });
  const [startTime, setStartTime] = useState<number | null>(null);
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [reviewAttemptId, setReviewAttemptId] = useState<string | null>(null);
  const [activeQuestions, setActiveQuestions] = useState<
    LearningQuizQuestion[]
  >([]);

  const { mutate: startAttempt, isPending: isStarting } = useStartQuizAttempt(
    quiz.id || "",
  );
  const { mutate: submitAttempt, isPending: isSubmitting } =
    useSubmitQuizAttempt();
  const { data: attemptsResponse, isLoading: isAttemptsLoading } =
    useQuizAttempts(quiz.id || "", !!quiz.id);
  const attempts: QuizAttemptSummary[] = attemptsResponse?.data || [];
  const latestAttempt = attempts[0] || null;
  const reviewTargetAttemptId = isFinished ? attemptId : reviewAttemptId;
  const { data: attemptDetailResponse, isLoading: isAttemptDetailLoading } =
    useQuizAttempt(reviewTargetAttemptId || null, !!reviewTargetAttemptId);
  const attemptDetail: QuizAttemptDetail | null =
    attemptDetailResponse?.data || null;
  const scrollToReview = () => {
    document.getElementById("quiz-review-questions")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const questionsToUse =
    activeQuestions.length > 0 ? activeQuestions : quiz.questions;
  const currentQuestion = questionsToUse[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questionsToUse.length - 1;

  const calculateResult = useCallback(() => {
    if (!attemptId) return;

    const answers = Object.entries(selectedAnswers).map(
      ([questionId, optionIndex]) => {
        const question = questionsToUse.find((q) => q.id === questionId);
        // Backend expects selectedChoiceId. If choices with IDs exist, use them.
        // Otherwise, fallback to option text or index as a string.
        const choiceId =
          question?.choices?.[optionIndex]?.id ||
          question?.options?.[optionIndex] ||
          optionIndex.toString();

        return {
          questionId,
          selectedChoiceId: choiceId,
        };
      },
    );

    submitAttempt(
      {
        attemptId,
        payload: { answers },
      },
      {
        onSuccess: (data) => {
          const result = data.data || data; // Handle potential wrapper

          setScore(result.score);
          setPassed(result.passed);

          const endTime = Date.now();
          const durationSeconds = Math.floor(
            (endTime - (startTime || endTime)) / 1000,
          );
          const mins = Math.floor(durationSeconds / 60);
          const secs = durationSeconds % 60;
          const timeString = `${mins}m ${secs}s`;

          setStats({
            correct: result.correctAnswers || result.stats?.correct || 0,
            incorrect:
              (result.totalQuestions || questionsToUse.length) -
              (result.correctAnswers || result.stats?.correct || 0),
            timeTaken: result.stats?.timeTaken || timeString,
          });

          setIsFinished(true);
          onComplete(result.score, result.passed, result.newProgress);
        },
      },
    );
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
    setReviewAttemptId(null);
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
      },
    });
  };
  if (isFinished) {
    return (
      <QuizReview
        quiz={quiz}
        passed={passed}
        score={score}
        stats={stats}
        questionsToUse={questionsToUse}
        attemptDetail={attemptDetail}
        selectedAnswers={selectedAnswers}
        isStarting={isStarting}
        isResultsLoading={isAttemptDetailLoading}
        onRestart={handleRestart}
        onContinue={onContinue}
        onCertificateClick={onCertificateClick}
        onReviewAnswers={scrollToReview}
        overallProgress={overallProgress}
      />
    );
  }

  if (!isStarted) {
    const hasAttempts = attempts.length > 0;
    const scoreFromLatest =
      latestAttempt?.percentage ?? latestAttempt?.score ?? 0;
    const selectedAttempt =
      attempts.find((attempt) => attempt.id === reviewAttemptId) ||
      latestAttempt;

    return (
      <div className="w-full space-y-6">
        <div className="bg-card rounded-xl border p-8 max-w-4xl mx-auto shadow-sm space-y-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="space-y-2">
              <div className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold">
                {quiz.type === "FINAL_EXAM"
                  ? "Final Exam"
                  : quiz.type === "PRACTICE"
                    ? "Practice Quiz"
                    : "Section Quiz"}
              </div>
              <h2 className="text-2xl font-bold text-foreground">
                {hasAttempts
                  ? "Quiz history and retake"
                  : "Ready to start the quiz?"}
              </h2>
              <p className="text-muted-foreground max-w-2xl">
                {hasAttempts
                  ? "You already have attempt history for this quiz. Review the latest result or take it again when you're ready."
                  : "This quiz covers the material presented in this section. Make sure you're ready before you begin."}
              </p>
            </div>

            <Button
              onClick={() => {
                setReviewAttemptId(null);
                startAttempt(undefined, {
                  onSuccess: (response) => {
                    const data = response.data || response;
                    setAttemptId(data.attemptId);
                    if (data.questions && data.questions.length > 0) {
                      setActiveQuestions(data.questions);
                    }
                    setIsStarted(true);
                    setStartTime(Date.now());
                  },
                });
              }}
              disabled={isStarting}
              className="h-11 px-5 shadow-lg shadow-primary/20"
            >
              {isStarting ? (
                <Loader2 className="h-5 w-5 animate-spin mr-2" />
              ) : hasAttempts ? (
                <>
                  Retake Quiz
                  <RotateCcw className="h-4 w-4 ml-2" />
                </>
              ) : (
                <>
                  Start Quiz
                  <ChevronRight className="h-4 w-4 ml-2" />
                </>
              )}
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-lg border bg-muted/40 p-4">
              <div className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest text-muted-foreground mb-1.5">
                <BookOpen className="h-3 w-3" />
                Questions
              </div>
              <p className="font-semibold text-foreground">
                {questionsToUse.length} Items
              </p>
            </div>
            {(quiz.timeLimit ?? 0) > 0 && (
              <div className="rounded-lg border bg-muted/40 p-4">
                <div className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest text-muted-foreground mb-1.5">
                  <Timer className="h-3 w-3" />
                  Time Limit
                </div>
                <p className="font-semibold text-foreground">
                  {quiz.timeLimit} Minutes
                </p>
              </div>
            )}
            <div className="rounded-lg border bg-muted/40 p-4">
              <div className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest text-muted-foreground mb-1.5">
                <Trophy className="h-3 w-3" />
                Latest Result
              </div>
              <p className="font-semibold text-foreground">
                {hasAttempts
                  ? `${scoreFromLatest}% ${latestAttempt?.passed ? "passed" : "not passed"}`
                  : `${quiz.passScore}% pass score`}
              </p>
            </div>
          </div>

          {hasAttempts && latestAttempt && (
            <div className="rounded-xl border bg-background p-4 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Recent attempt
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {latestAttempt.completedAt
                      ? `Completed ${new Date(latestAttempt.completedAt).toLocaleString()}`
                      : `Started ${new Date(latestAttempt.createdAt).toLocaleString()}`}
                  </p>
                </div>
                <span
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-semibold",
                    latestAttempt.passed
                      ? "bg-green-500/10 text-green-700 dark:text-green-400"
                      : "bg-amber-500/10 text-amber-700 dark:text-amber-400",
                  )}
                >
                  {latestAttempt.passed ? "Passed" : "Needs review"}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-lg bg-muted/40 p-3">
                  <span className="block text-xs text-muted-foreground">
                    Score
                  </span>
                  <p className="font-semibold">{latestAttempt.score}%</p>
                </div>
                <div className="rounded-lg bg-muted/40 p-3">
                  <span className="block text-xs text-muted-foreground">
                    Correct
                  </span>
                  <p className="font-semibold">
                    {latestAttempt.correctAnswers}/
                    {latestAttempt.totalQuestions}
                  </p>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={() => setReviewAttemptId(latestAttempt.id)}
              >
                Review Latest Attempt
              </Button>
            </div>
          )}

          {hasAttempts && attempts.length > 1 && (
            <div className="rounded-xl border bg-background p-4 space-y-3">
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Attempt history
                </p>
                <p className="text-xs text-muted-foreground">
                  Review any previous submission from this quiz.
                </p>
              </div>

              <div className="space-y-2">
                {attempts.map((attempt) => (
                  <button
                    key={attempt.id}
                    type="button"
                    onClick={() => setReviewAttemptId(attempt.id)}
                    className={cn(
                      "w-full rounded-lg border px-4 py-3 text-left transition-colors hover:bg-muted/40",
                      reviewAttemptId === attempt.id &&
                        "border-primary bg-primary/5",
                    )}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          Attempt {attempts.indexOf(attempt) + 1}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {attempt.completedAt
                            ? new Date(attempt.completedAt).toLocaleString()
                            : new Date(attempt.createdAt).toLocaleString()}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-sm font-semibold text-foreground">
                          {attempt.percentage}%
                        </p>
                        <p
                          className={cn(
                            "text-xs font-medium",
                            attempt.passed
                              ? "text-green-600 dark:text-green-400"
                              : "text-amber-600 dark:text-amber-400",
                          )}
                        >
                          {attempt.passed ? "Passed" : "Not passed"}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {hasAttempts && reviewAttemptId && (
            <div className="rounded-xl border bg-background p-4 md:p-6">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Attempt review
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Review the exact choices you submitted.
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setReviewAttemptId(null)}
                >
                  Close
                </Button>
              </div>

              <QuizReview
                quiz={quiz}
                passed={!!selectedAttempt?.passed}
                score={selectedAttempt?.score ?? 0}
                stats={{
                  correct: selectedAttempt?.correctAnswers ?? 0,
                  incorrect:
                    (selectedAttempt?.totalQuestions ?? questionsToUse.length) -
                    (selectedAttempt?.correctAnswers ?? 0),
                  timeTaken: attemptDetail
                    ? `${Math.floor((attemptDetail.timeSpent || 0) / 60)}m ${Math.floor((attemptDetail.timeSpent || 0) % 60)}s`
                    : "--",
                }}
                questionsToUse={questionsToUse}
                attemptDetail={attemptDetail}
                selectedAnswers={selectedAnswers}
                isStarting={isStarting}
                isResultsLoading={isAttemptsLoading || isAttemptDetailLoading}
                onRestart={() => {
                  setReviewAttemptId(null);
                  handleRestart();
                }}
                onContinue={onContinue}
                onCertificateClick={onContinue}
                onReviewAnswers={scrollToReview}
                overallProgress={overallProgress}
              />
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full space-y-6" role="form" aria-label="Quiz Taking Area">
      {/* Header */}
      <div className="bg-card border rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div
              className="flex items-center gap-2 text-sm text-muted-foreground"
              aria-live="polite"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>
                Question {currentQuestionIndex + 1} of {questionsToUse.length}
              </span>
            </div>
            {(quiz.timeLimit ?? 0) > 0 && (
              <div
                className="flex items-center gap-2 text-sm text-foreground"
                role="timer"
                aria-label={`Time remaining: ${formatTime(timeLeft)}`}
              >
                <Timer
                  className={cn(
                    "h-4 w-4",
                    timeLeft < 60
                      ? "text-destructive"
                      : "text-muted-foreground",
                  )}
                  aria-hidden="true"
                />
                <span
                  className={cn(
                    "font-mono",
                    timeLeft < 60 && "text-destructive font-bold",
                  )}
                >
                  {formatTime(timeLeft)}
                </span>
              </div>
            )}
          </div>
          <Progress
            value={((currentQuestionIndex + 1) / questionsToUse.length) * 100}
            className="w-32 h-2"
            aria-label="Quiz progress"
          />
        </div>
      </div>

      {/* Question */}
      <div
        className="bg-card border rounded-lg p-6"
        role="group"
        aria-labelledby="question-text"
      >
        <h3
          id="question-text"
          className="text-lg font-medium mb-6 text-foreground"
        >
          {currentQuestion.question}
        </h3>

        <div
          className="space-y-3"
          role="radiogroup"
          aria-label="Answer options"
        >
          {(currentQuestion.choices || currentQuestion.options || []).map(
            (opt: string | LearningQuizChoice, idx: number) => {
              const isSelected = selectedAnswers[currentQuestion.id] === idx;
              const optText = typeof opt === "string" ? opt : opt.text;

              return (
                <button
                  key={idx}
                  onClick={() => handleOptionSelect(idx)}
                  role="radio"
                  aria-checked={isSelected}
                  className={cn(
                    "w-full text-left p-4 rounded-lg border transition-all",
                    isSelected
                      ? "border-primary bg-primary/5 ring-1 ring-primary/20"
                      : "border-border hover:border-primary/50 hover:bg-muted/50",
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold",
                        isSelected
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground",
                      )}
                      aria-hidden="true"
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span
                      className={cn(
                        "text-sm",
                        isSelected
                          ? "text-primary font-medium"
                          : "text-foreground/90",
                      )}
                    >
                      {optText}
                    </span>
                  </div>
                </button>
              );
            },
          )}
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
          disabled={
            selectedAnswers[currentQuestion.id] === undefined || isSubmitting
          }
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
