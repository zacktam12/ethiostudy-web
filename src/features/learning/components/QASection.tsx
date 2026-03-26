"use client";

import React, { useState } from "react";
import { useQuestions } from "@/features/learning/hooks/qa/useQuestions";
import { useCreateQuestion } from "@/features/learning/hooks/qa/useCreateQuestion";
import { useCreateAnswer } from "@/features/learning/hooks/qa/useCreateAnswer";
import { useUpvoteQuestion } from "@/features/learning/hooks/qa/useUpvoteQuestion";
import { useUpvoteAnswer } from "@/features/learning/hooks/qa/useUpvoteAnswer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { 
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";
import { 
  Search, 
  MessageSquare, 
  ThumbsUp, 
  MoreVertical, 
  Send,
  X,
  MessageCircle,
  HelpCircle,
  Clock,
  User,
  CheckCircle2,
  ShieldCheck,
  GraduationCap,
  Award,
  BookOpen,
  Layers,
  Filter,
  ChevronDown,
  ChevronUp,
  Plus,
  Eye,
  Flag
} from "lucide-react";
import { cn, getAvatarUrl } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";

type FilterScope = 'lesson' | 'section' | 'course';

interface QASectionProps {
  lessonId: string;
  sectionId?: string;
  courseId?: string;
}

export default function QASection({ lessonId, sectionId, courseId }: QASectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isAsking, setIsAsking] = useState(false);
  const [newQuestion, setNewQuestion] = useState({ title: "", content: "" });
  const [expandedQuestionId, setExpandedQuestionId] = useState<string | null>(null);
  const [scope, setScope] = useState<FilterScope>('lesson');
  const [sortBy, setSortBy] = useState<'recent' | 'popular' | 'unanswered'>('recent');
  const [showFilters, setShowFilters] = useState(false);
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState("");
  const [newAnswerContent, setNewAnswerContent] = useState("");
  const [page, setPage] = useState(1);
  const [expandedReplyAnswerIds, setExpandedReplyAnswerIds] = useState<string[]>([]); // To track which nested answers are shown

  // React Query Hooks
  const { data: questionsData, isLoading } = useQuestions({
    lessonId,
    sectionId,
    courseId,
    scope,
    sortBy,
    page,
    limit: 20
  });

  const { mutate: createQuestion, isPending: isCreatingQuest } = useCreateQuestion();
  const { mutate: createAnswer, isPending: isCreatingAns } = useCreateAnswer(lessonId);
  const { mutate: upvoteQuestion } = useUpvoteQuestion(lessonId);
  const { mutate: upvoteAnswer } = useUpvoteAnswer(lessonId);

  const questions = questionsData?.questions || [];
  const totalQuestions = questionsData?.total || 0;

  // Local text search
  const filteredQuestions = questions.filter(q => 
    q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    q.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const scopeLabels: Record<string, string> = {
    lesson: 'this lesson',
    section: 'this section',
    course: 'entire course'
  };

  const handlePostQuestion = () => {
    if (!newQuestion.title || !newQuestion.content) return;
    createQuestion({
      lessonId,
      sectionId,
      courseId,
      title: newQuestion.title,
      content: newQuestion.content
    }, {
      onSuccess: () => {
        setIsAsking(false);
        setNewQuestion({ title: "", content: "" });
      }
    });
  };

  const handlePostReply = (questionId: string, parentAnswerId: string | null = null, content: string, cleanup: () => void) => {
    if (!content.trim()) return;
    createAnswer({
      questionId,
      content,
      parentAnswerId
    }, {
      onSuccess: () => {
        if (parentAnswerId && !expandedReplyAnswerIds.includes(parentAnswerId)) {
          toggleReplies(parentAnswerId);
        }
        cleanup();
      }
    });
  };

  const toggleReplies = (answerId: string) => {
    setExpandedReplyAnswerIds(prev => 
      prev.includes(answerId) ? prev.filter(id => id !== answerId) : [...prev, answerId]
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Questions & Answers</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Get help from instructors and fellow students
          </p>
        </div>
        <div className="flex items-center gap-2">
          {isLoading && <span className="text-sm text-muted-foreground animate-pulse">Loading...</span>}
          <Badge variant="outline" className="px-3 py-1">
            {totalQuestions} {totalQuestions === 1 ? 'Question' : 'Questions'}
          </Badge>
        </div>
      </div>

      {/* Search and Actions Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div className="relative w-full sm:flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input 
            placeholder={`Search questions in ${scopeLabels[scope]}...`}
            className="pl-12 h-12 rounded-full bg-background border-border hover:border-border/80 focus:border-primary focus:ring-1 focus:ring-primary shadow-sm text-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex items-center gap-2 w-full sm:w-auto">
          {/* TikTok-style Dropdown Filter */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="h-12 w-12 rounded-full border-border bg-background hover:bg-muted shadow-sm shrink-0"
              >
                <MoreVertical className="h-5 w-5 text-foreground" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 mt-2 rounded-xl p-2 shadow-xl border-border bg-popover/95 backdrop-blur-md">
              <DropdownMenuLabel className="text-[11px] text-muted-foreground font-bold uppercase tracking-wider py-1.5">View Scope</DropdownMenuLabel>
              <DropdownMenuSeparator className="my-1 bg-border/50" />
              <DropdownMenuRadioGroup value={scope} onValueChange={(v) => { setScope(v as FilterScope); setExpandedQuestionId(null); setPage(1); }}>
                <DropdownMenuRadioItem value="lesson" className="rounded-md cursor-pointer my-0.5">This Lesson</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="section" className="rounded-md cursor-pointer my-0.5">This Section</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="course" className="rounded-md cursor-pointer my-0.5">Entire Course</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>

              <DropdownMenuSeparator className="my-2 bg-border/50" />
              
              <DropdownMenuLabel className="text-[11px] text-muted-foreground font-bold uppercase tracking-wider py-1.5">Sort By</DropdownMenuLabel>
              <DropdownMenuSeparator className="my-1 bg-border/50" />
              <DropdownMenuRadioGroup value={sortBy} onValueChange={(v) => { setSortBy(v as any); setPage(1); }}>
                <DropdownMenuRadioItem value="recent" className="rounded-md cursor-pointer my-0.5">Most Recent</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="popular" className="rounded-md cursor-pointer my-0.5">Most Popular</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
          
          <Button 
            onClick={() => setIsAsking(true)} 
            className="h-12 px-6 rounded-full bg-primary hover:bg-primary/90 shadow-md shadow-primary/20 flex-1 sm:flex-none text-primary-foreground font-medium transition-all"
          >
            <Plus className="h-5 w-5 mr-1" />
            Ask Question
          </Button>
        </div>
      </div>

      {/* Ask Question Form */}
      {isAsking && (
        <Card className="border-primary/20 bg-primary/5 shadow-lg">
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-primary/10">
                  <HelpCircle className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Ask a Question</h4>
                  <p className="text-xs text-muted-foreground">Be specific and detailed for better answers</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setIsAsking(false)} className="h-8 w-8">
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Question Title</label>
                <Input 
                  placeholder="e.g. How do I implement authentication in Next.js?" 
                  value={newQuestion.title}
                  onChange={(e) => setNewQuestion({ ...newQuestion, title: e.target.value })}
                  className="bg-background border-border"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Question Details</label>
                <Textarea 
                  placeholder="Provide more context about your question..." 
                  className="min-h-[120px] bg-background border-border resize-none"
                  value={newQuestion.content}
                  onChange={(e) => setNewQuestion({ ...newQuestion, content: e.target.value })}
                />
              </div>
              
              <div className="flex justify-end gap-3 pt-2">
                <Button variant="outline" onClick={() => setIsAsking(false)}>Cancel</Button>
                <Button 
                  disabled={!newQuestion.title || !newQuestion.content} 
                  onClick={handlePostQuestion}
                  className="bg-primary hover:bg-primary/90"
                >
                  <Send className={cn("h-4 w-4 mr-2", isCreatingQuest && "animate-spin")} />
                  {isCreatingQuest ? "Posting..." : "Post Question"}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Questions List */}
      <div className="space-y-4">
        {filteredQuestions.length === 0 ? (
          <div className="text-center py-16 bg-muted/30 rounded-xl border-2 border-dashed border-border">
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">No questions found</h3>
            <p className="text-sm text-muted-foreground max-w-sm mx-auto mt-2">
              {searchQuery 
                ? "No results match your search. Try different keywords."
                : "Be the first to ask a question and get help from the community!"}
            </p>
            {!searchQuery && (
              <Button 
                onClick={() => setIsAsking(true)} 
                variant="outline" 
                className="mt-6"
              >
                <Plus className="h-4 w-4 mr-2" />
                Ask the First Question
              </Button>
            )}
          </div>
        ) : (
          filteredQuestions.map((q) => (
            <div key={q.id}>
              <Card 
                className={cn(
                  "overflow-hidden transition-all bg-card border-border hover:border-border/80",
                  expandedQuestionId === q.id && "border-primary ring-1 ring-primary/20"
                )}
              >
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    {/* Main Content */}
                    <div className="flex-1 min-w-0">
                      {/* Author Row */}
                      <div className="flex items-center gap-3 mb-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={getAvatarUrl(q.author?.avatarUrl)} />
                          <AvatarFallback className="bg-muted">
                            <User className="h-4 w-4 text-gray-500" />
                          </AvatarFallback>
                        </Avatar>
                        
                        <div className="flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm font-semibold text-foreground">{q.author?.firstName} {q.author?.lastName}</span>
                            {q.author?.role === 'INSTRUCTOR' || q.author?.role === 'TEACHER' ? (
                              <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-0">
                                <ShieldCheck className="h-3 w-3 mr-1" />
                                Instructor
                              </Badge>
                            ) : (
                              <Badge variant="outline" className="bg-muted text-muted-foreground border-0">
                                <GraduationCap className="h-3 w-3 mr-1" />
                                Student
                              </Badge>
                            )}
                            <span className="text-xs text-muted-foreground">•</span>
                            <span className="text-xs text-muted-foreground pt-0.5">
                              {formatDistanceToNow(new Date(q.createdAt), { addSuffix: true })}
                            </span>
                          </div>
                        </div>

                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>

                      <h4 className="text-lg font-semibold text-foreground mb-2">{q.title}</h4>
                      <p className="text-sm text-muted-foreground mb-4">{q.content}</p>

                      {/* Question Stats */}
                      <div className="flex flex-wrap items-center gap-2 sm:gap-4 mt-2">
                        <Button 
                          variant="secondary" 
                          size="sm" 
                          onClick={() => upvoteQuestion(q.id)}
                          className={cn(
                            "flex items-center gap-2 h-8 px-3 text-xs",
                            "bg-muted/50 hover:bg-primary/10 hover:text-primary text-muted-foreground transition-colors"
                          )}
                        >
                          <ThumbsUp className="h-4 w-4" />
                          Helpful ({q.upvotes})
                        </Button>
                        <button 
                          onClick={() => setExpandedQuestionId(expandedQuestionId === q.id ? null : q.id)}
                          className="flex items-center gap-2 h-8 px-3 rounded-md text-xs font-medium text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-colors"
                        >
                          <MessageCircle className="h-4 w-4" />
                          {q.answers.length} {q.answers.length === 1 ? 'Answer' : 'Answers'}
                        </button>



                        {q.answers.some(a => a.author?.role === 'INSTRUCTOR' || a.author?.role === 'TEACHER') && (
                          <Badge className="bg-green-500/10 text-green-600 hover:bg-green-500/20 border-0 h-6">
                            <CheckCircle2 className="h-3 w-3 mr-1" />
                            Instructor Replied
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>

                {/* Answers Section */}
                {expandedQuestionId === q.id && (
                  <div className="border-t border-border bg-muted/50">
                    <div className="p-6 space-y-4">
                      {/* Existing Answers */}
                      {q.answers.length > 0 && (
                        <div className="space-y-4">
                          <h5 className="text-sm font-semibold text-foreground">
            {q.answers.length} {q.answers.length === 1 ? 'Answer' : 'Answers'}
                          </h5>
                          
                          {q.answers.map((ans) => (
                            <div 
                              key={ans.id} 
                              className={cn(
                                "flex gap-4 p-4 rounded-lg border",
                                ans.author?.role === 'INSTRUCTOR' || ans.author?.role === 'TEACHER'
                                  ? "bg-primary/5 border-primary/20" 
                                  : "bg-card border-border"
                              )}
                            >
                              <Avatar className="h-8 w-8">
                                <AvatarImage src={getAvatarUrl(ans.author?.avatarUrl)} />
                                <AvatarFallback className="bg-muted">
                                  <User className="h-4 w-4 text-muted-foreground" />
                                </AvatarFallback>
                              </Avatar>
                              
                              <div className="flex-1">
                                <div className="flex items-center justify-between mb-2">
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm font-semibold text-foreground">{ans.author?.firstName} {ans.author?.lastName}</span>
                                    {(ans.author?.role === 'INSTRUCTOR' || ans.author?.role === 'TEACHER') && (
                                      <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-0">
                                        <ShieldCheck className="h-3 w-3 mr-1" />
                                        Instructor
                                      </Badge>
                                    )}
                                    {ans.upvotes > 20 && (
                                      <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-200 border-0">
                                        <Award className="h-3 w-3 mr-1" />
                                        Top Answer
                                      </Badge>
                                    )}
                                  </div>
                                  <span className="text-xs text-muted-foreground">
                                    {formatDistanceToNow(new Date(ans.createdAt), { addSuffix: true })}
                                  </span>
                                </div>
                                
                                <p className="text-sm text-foreground mb-3">{ans.content}</p>
                                
                                <div className="flex items-center gap-3">
                                  <Button 
                                    variant="ghost" 
                                    size="sm" 
                                    onClick={() => upvoteAnswer(ans.id)}
                                    className="h-8 px-3 text-xs gap-2 text-muted-foreground hover:text-primary hover:bg-primary/10"
                                  >
                                    <ThumbsUp className="h-3 w-3" />
                                    Helpful ({ans.upvotes})
                                  </Button>
                                  <Button 
                                    variant="ghost" 
                                    size="sm" 
                                    className="h-8 px-3 text-xs text-muted-foreground hover:text-foreground"
                                    onClick={() => setReplyingTo(replyingTo === ans.id ? null : ans.id)}
                                  >
                                    Reply
                                  </Button>
                                </div>

                                {/* Reply Form */}
                                {replyingTo === ans.id && (
                                  <div className="mt-4">
                                    <Textarea 
                                      placeholder="Write your reply..."
                                      className="min-h-[80px] text-sm mb-2 bg-background border-border"
                                      value={replyContent}
                                      onChange={(e) => setReplyContent(e.target.value)}
                                    />
                                    <div className="flex justify-end gap-2">
                                      <Button variant="outline" size="sm" onClick={() => { setReplyingTo(null); setReplyContent(''); }}>
                                        Cancel
                                      </Button>
                                      <Button size="sm" disabled={!replyContent.trim() || isCreatingAns} onClick={() => handlePostReply(q.id, ans.id, replyContent, () => { setReplyingTo(null); setReplyContent(''); })}>
                                        <Send className={cn("h-3 w-3 mr-2", isCreatingAns && "animate-spin")} />
                                        Post Reply
                                      </Button>
                                    </div>
                                  </div>
                                )}

                                {/* Nested Replies Rendering */}
                                {ans.replies && ans.replies.length > 0 && (
                                  <div className="mt-3">
                                    <Button 
                                      variant="ghost" 
                                      size="sm" 
                                      className="text-primary h-6 px-0 text-xs hover:bg-transparent hover:underline"
                                      onClick={() => toggleReplies(ans.id)}
                                    >
                                      {expandedReplyAnswerIds.includes(ans.id) ? (
                                        <><ChevronUp className="h-3 w-3 mr-1" /> Hide {ans.replies.length} {ans.replies.length === 1 ? 'Reply' : 'Replies'}</>
                                      ) : (
                                        <><ChevronDown className="h-3 w-3 mr-1" /> View {ans.replies.length} {ans.replies.length === 1 ? 'Reply' : 'Replies'}</>
                                      )}
                                    </Button>
                                    
                                    {expandedReplyAnswerIds.includes(ans.id) && (
                                      <div className="mt-3 pt-3 border-t border-border space-y-4">
                                        {ans.replies.map((reply) => (
                                          <div key={reply.id} className="flex gap-3 pl-4 border-l-2 border-primary/20 bg-muted/50 p-3 rounded-lg">
                                            <Avatar className="h-6 w-6">
                                              <AvatarImage src={getAvatarUrl(reply.author?.avatarUrl)} />
                                              <AvatarFallback className="bg-muted">
                                                <User className="h-3 w-3 text-muted-foreground" />
                                              </AvatarFallback>
                                            </Avatar>
                                            
                                            <div className="flex-1">
                                              <div className="flex items-center gap-2 mb-1">
                                                <span className="text-xs font-semibold text-foreground">{reply.author?.firstName} {reply.author?.lastName}</span>
                                                {(reply.author?.role === 'INSTRUCTOR' || reply.author?.role === 'TEACHER') && (
                                                  <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-0 text-[9px] px-1 py-0 h-4 min-h-0">
                                                    <ShieldCheck className="h-2 w-2 mr-0.5" />
                                                    Instructor
                                                  </Badge>
                                                )}
                                                <span className="text-[10px] text-muted-foreground">
                                                  {formatDistanceToNow(new Date(reply.createdAt), { addSuffix: true })}
                                                </span>
                                              </div>
                                              
                                              <p className="text-[13px] text-foreground mb-2">{reply.content}</p>
                                              
                                              <div className="flex items-center gap-3">
                                                <Button 
                                                  variant="ghost" 
                                                  size="sm" 
                                                  onClick={() => upvoteAnswer(reply.id)}
                                                  className="h-6 px-2 text-[10px] gap-1 hover:bg-primary/10 hover:text-primary text-muted-foreground"
                                                >
                                                  <ThumbsUp className="h-3 w-3" />
                                                  Helpful ({reply.upvotes})
                                                </Button>
                                              </div>
                                            </div>
                                          </div>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Add Answer Form */}
                      <div className="pt-4 border-t border-border mt-4">
                        <h6 className="text-sm font-medium text-foreground mb-3">Your Answer</h6>
                        <Textarea 
                          value={newAnswerContent}
                          onChange={(e) => setNewAnswerContent(e.target.value)}
                          placeholder="Write your answer to help others..."
                          className="min-h-[100px] text-sm mb-3 bg-background border-border"
                        />
                        <div className="flex justify-end">
                          <Button 
                            disabled={!newAnswerContent.trim() || isCreatingAns}
                            onClick={() => handlePostReply(q.id, null, newAnswerContent, () => setNewAnswerContent(''))}
                            className="bg-primary hover:bg-primary/90"
                          >
                            <Send className={cn("h-4 w-4 mr-2", isCreatingAns && "animate-spin")} />
                            {isCreatingAns ? "Posting..." : "Post Answer"}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </Card>
            </div>
          ))
        )}

        {/* Pagination Controls */}
        {totalQuestions > 20 && (
          <div className="flex justify-center items-center gap-4 pt-6 pb-2">
            <Button 
              variant="outline" 
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              Previous
            </Button>
            <span className="text-sm font-medium text-muted-foreground">Page {page}</span>
            <Button 
              variant="outline" 
              onClick={() => setPage(p => p + 1)}
              disabled={questions.length < 20}
            >
              Next
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}