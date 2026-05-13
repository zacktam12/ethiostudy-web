import React from "react";
import {
  CheckCircle2,
  XCircle,
  Trophy,
  BookOpen,
  RotateCcw,
  ChevronRight,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  LearningQuiz,
  LearningQuizQuestion,
  LearningQuizChoice,
  QuizAttemptDetail,
} from "@/features/learning/types";

interface QuizReviewProps {
  quiz: LearningQuiz;
  passed: boolean;
  score: number;
  stats: { correct: number; incorrect: number; timeTaken: string };
  questionsToUse: LearningQuizQuestion[];
  attemptDetail?: QuizAttemptDetail | null;
  selectedAnswers: Record<string, number>;
  isStarting: boolean;
  isResultsLoading: boolean;
  onRestart: () => void;
  onContinue?: () => void;
  onCertificateClick?: () => void;
  onReviewAnswers?: () => void;
  overallProgress?: number;
}

export default function QuizReview({
  quiz,
  passed,
  score,
  stats,
  questionsToUse,
  attemptDetail,
  selectedAnswers,
  isStarting,
  isResultsLoading,
  onRestart,
  onContinue,
  onCertificateClick,
  onReviewAnswers,
  overallProgress = 0,
}: QuizReviewProps) {
  const isFinalExam = quiz.type === "FINAL_EXAM";
  const showCertificateActions = isFinalExam && passed && overallProgress >= 100;
  const showRetakeOnly = isFinalExam && !passed;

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
            <span className="text-muted-foreground block text-xs mb-1">
              Correct
            </span>
            <p className="font-bold text-green-600 dark:text-green-400 text-lg leading-tight">
              {stats.correct}/{questionsToUse.length}
            </p>
          </div>
          <div className="px-4 py-2 bg-muted rounded-lg border border-border/50">
            <span className="text-muted-foreground block text-xs mb-1">
              Time
            </span>
            <p className="font-bold text-foreground text-lg leading-tight">
              {stats.timeTaken}
            </p>
          </div>
        </div>
      </div>

      {/* Question Review */}
      <div id="quiz-review-questions" className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-medium text-lg">Review Answers</h3>
          {isResultsLoading && (
            <Loader2 className="h-4 w-4 animate-spin text-primary" />
          )}
        </div>

        {attemptDetail?.questions
          ? attemptDetail.questions.map((resultQ, idx) => {
              const choices = resultQ.choices || [];

              return (
                <div key={idx} className="bg-card border rounded-lg p-6">
                  <div className="flex items-start gap-4">
                    <div className="mt-1">
                      {resultQ.userAnswer?.isCorrect ? (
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
                        <span className="text-muted-foreground mr-2">
                          {idx + 1}.
                        </span>
                        {resultQ.question}
                      </p>

                      <div className="space-y-2">
                        {choices.map(
                          (
                            opt: QuizAttemptDetail["questions"][number]["choices"][number],
                            optIdx: number,
                          ) => {
                            const isUserPick =
                              opt.id === resultQ.userAnswer?.selectedChoiceId;
                            const isCorrect = opt.isCorrect;

                            return (
                              <div
                                key={optIdx}
                                className={cn(
                                  "text-sm p-3 rounded-lg border flex items-center gap-3",
                                  isCorrect &&
                                    "bg-green-500/10 border-green-500/20",
                                  isUserPick &&
                                    !isCorrect &&
                                    "bg-destructive/10 border-destructive/20",
                                )}
                              >
                                <span
                                  className={cn(
                                    "w-5 h-5 rounded-full flex items-center justify-center text-xs",
                                    isCorrect && "bg-green-500 text-white",
                                    isUserPick &&
                                      !isCorrect &&
                                      "bg-destructive text-white",
                                    !isCorrect && !isUserPick && "bg-muted",
                                  )}
                                >
                                  {String.fromCharCode(65 + optIdx)}
                                </span>
                                <span
                                  className={cn(
                                    isCorrect &&
                                      "text-green-600 dark:text-green-400 font-medium",
                                    isUserPick &&
                                      !isCorrect &&
                                      "text-destructive font-medium",
                                  )}
                                >
                                  {opt.text}
                                </span>
                                {isUserPick && (
                                  <span className="ml-auto text-[10px] uppercase font-bold text-muted-foreground">
                                    Your Answer
                                  </span>
                                )}
                                {isCorrect && !isUserPick && (
                                  <span className="ml-auto text-[10px] uppercase font-bold text-green-600/50">
                                    Correct Answer
                                  </span>
                                )}
                              </div>
                            );
                          },
                        )}
                      </div>

                      {resultQ.explanation && (
                        <div className="p-3 bg-muted/30 rounded-lg text-sm text-muted-foreground italic border-l-2 border-primary/30">
                          <span className="font-medium text-foreground text-xs uppercase tracking-wider block mb-1 not-italic">
                            Explanation
                          </span>
                          {resultQ.explanation}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          : questionsToUse.map((q, idx) => {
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
                        {(q.choices || q.options || []).map(
                          (
                            opt: string | LearningQuizChoice,
                            optIdx: number,
                          ) => {
                            const isUserPick = userPick === optIdx;
                            const isCorrectOpt =
                              q.correctAnswer === optIdx ||
                              q.choices?.[optIdx]?.isCorrect;
                            const optText =
                              typeof opt === "string" ? opt : opt.text;

                            return (
                              <div
                                key={optIdx}
                                className={cn(
                                  "text-sm p-3 rounded-lg border",
                                  isCorrectOpt &&
                                    "bg-green-500/10 border-green-500/20",
                                  isUserPick &&
                                    !isCorrectOpt &&
                                    "bg-destructive/10 border-destructive/20",
                                )}
                              >
                                <div className="flex items-center gap-2">
                                  <span
                                    className={cn(
                                      "w-5 h-5 rounded-full flex items-center justify-center text-xs",
                                      isCorrectOpt && "bg-green-500 text-white",
                                      isUserPick &&
                                        !isCorrectOpt &&
                                        "bg-destructive text-white",
                                      !isCorrectOpt &&
                                        !isUserPick &&
                                        "bg-muted",
                                    )}
                                  >
                                    {String.fromCharCode(65 + optIdx)}
                                  </span>
                                  <span
                                    className={cn(
                                      isCorrectOpt &&
                                        "text-green-600 dark:text-green-400 font-medium",
                                      isUserPick &&
                                        !isCorrectOpt &&
                                        "text-destructive font-medium",
                                    )}
                                  >
                                    {optText}
                                  </span>
                                </div>
                              </div>
                            );
                          },
                        )}
                      </div>

                      {q.explanation && (
                        <div className="mt-3 text-sm text-muted-foreground bg-muted/50 p-3 rounded-lg">
                          <span className="font-medium text-foreground text-xs uppercase tracking-wider block mb-1">
                            Explanation
                          </span>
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
        {!showCertificateActions && (
          <Button
            variant="outline"
            onClick={onRestart}
            disabled={isStarting}
            className="flex-1 h-12"
          >
            {isStarting ? (
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
            ) : (
              <RotateCcw className="h-4 w-4 mr-2" />
            )}
            {showRetakeOnly ? "Try Again" : "Try Again"}
          </Button>
        )}

        {showCertificateActions ? (
          <>
            <Button
              variant="outline"
              onClick={onReviewAnswers}
              className="flex-1 h-12"
            >
              Review Answers
            </Button>
            <Button onClick={onCertificateClick} className="flex-1 h-12">
              View Certificate
            </Button>
          </>
        ) : (
          onContinue && (
            <Button onClick={onContinue} className="flex-1 h-12">
              Continue
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          )
        )}
      </div>
    </div>
  );
}
