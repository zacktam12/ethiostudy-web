"use client";

import React, { useState } from "react";
import { QAQuestion } from "@/lib/mock-courses";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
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
  Plus,
  Eye,
  Flag
} from "lucide-react";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";

type FilterScope = 'lesson' | 'section' | 'course';

interface QASectionProps {
  lessonQuestions: QAQuestion[];
  sectionQuestions: QAQuestion[];
  courseQuestions: QAQuestion[];
}

export default function QASection({ lessonQuestions, sectionQuestions, courseQuestions }: QASectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isAsking, setIsAsking] = useState(false);
  const [newQuestion, setNewQuestion] = useState({ title: "", content: "" });
  const [expandedQuestionId, setExpandedQuestionId] = useState<string | null>(null);
  const [scope, setScope] = useState<FilterScope>('lesson');
  const [sortBy, setSortBy] = useState<'recent' | 'popular' | 'unanswered'>('recent');
  const [showFilters, setShowFilters] = useState(false);
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState("");

  const scopeQuestions = scope === 'lesson' ? lessonQuestions : scope === 'section' ? sectionQuestions : courseQuestions;

  // Apply filters and sorting
  const filteredQuestions = scopeQuestions
    .filter(q => 
      q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.content.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'popular') return b.upvotes - a.upvotes;
      if (sortBy === 'unanswered') return a.answers.length - b.answers.length;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  const scopeOptions: { value: FilterScope; label: string; icon: React.ReactNode; count: number }[] = [
    { value: 'lesson', label: 'This Lesson', icon: <BookOpen className="h-4 w-4" />, count: lessonQuestions.length },
    { value: 'section', label: 'This Section', icon: <Layers className="h-4 w-4" />, count: sectionQuestions.length },
    { value: 'course', label: 'Entire Course', icon: <MessageSquare className="h-4 w-4" />, count: courseQuestions.length },
  ];

  const handlePostQuestion = () => {
    if (!newQuestion.title || !newQuestion.content) return;
    // Add question logic here
    setIsAsking(false);
    setNewQuestion({ title: "", content: "" });
  };

  const handlePostReply = (questionId: string) => {
    if (!replyContent.trim()) return;
    // Add reply logic here
    setReplyingTo(null);
    setReplyContent("");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Questions & Answers</h2>
          <p className="text-sm text-gray-500 mt-1">
            Get help from instructors and fellow students
          </p>
        </div>
        <Badge variant="outline" className="px-3 py-1">
          {scopeQuestions.length} {scopeQuestions.length === 1 ? 'Question' : 'Questions'}
        </Badge>
      </div>

      {/* Scope Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {scopeOptions.map((opt) => (
          <button
            key={opt.value}
            onClick={() => { setScope(opt.value); setExpandedQuestionId(null); }}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all",
              scope === opt.value
                ? "bg-primary text-white shadow-md shadow-primary/20"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            )}
          >
            {opt.icon}
            {opt.label}
            <span className={cn(
              "text-xs px-2 py-0.5 rounded-full",
              scope === opt.value ? "bg-white/20 text-white" : "bg-white text-gray-600"
            )}>
              {opt.count}
            </span>
          </button>
        ))}
      </div>

      {/* Search and Actions Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input 
            placeholder={`Search questions in ${scopeOptions.find(s => s.value === scope)?.label.toLowerCase()}...`}
            className="pl-9 h-12 bg-white border-gray-200 focus:border-primary focus:ring-1 focus:ring-primary"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="h-12 px-4 border-gray-200"
          >
            <Filter className="h-4 w-4 mr-2" />
            Filter
            <ChevronDown className={cn("h-4 w-4 ml-2 transition-transform", showFilters && "rotate-180")} />
          </Button>
          
          <Button 
            onClick={() => setIsAsking(true)} 
            className="h-12 px-6 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20"
          >
            <Plus className="h-4 w-4 mr-2" />
            Ask Question
          </Button>
        </div>
      </div>

      {/* Filter Options */}
      {showFilters && (
        <Card className="border-gray-200 bg-gray-50/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-gray-700">Sort by:</span>
              <div className="flex gap-2">
                {(['recent', 'popular', 'unanswered'] as const).map((option) => (
                  <button
                    key={option}
                    onClick={() => setSortBy(option)}
                    className={cn(
                      "px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-all",
                      sortBy === option
                        ? "bg-primary text-white"
                        : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                    )}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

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
                  <h4 className="font-semibold text-gray-900">Ask a Question</h4>
                  <p className="text-xs text-gray-500">Be specific and detailed for better answers</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setIsAsking(false)} className="h-8 w-8">
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Question Title</label>
                <Input 
                  placeholder="e.g. How do I implement authentication in Next.js?" 
                  value={newQuestion.title}
                  onChange={(e) => setNewQuestion({ ...newQuestion, title: e.target.value })}
                  className="bg-white border-gray-200"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Question Details</label>
                <Textarea 
                  placeholder="Provide more context about your question..." 
                  className="min-h-[120px] bg-white border-gray-200 resize-none"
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
                  <Send className="h-4 w-4 mr-2" />
                  Post Question
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Questions List */}
      <div className="space-y-4">
        {filteredQuestions.length === 0 ? (
          <div className="text-center py-16 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
            <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="h-10 w-10 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">No questions found</h3>
            <p className="text-sm text-gray-500 max-w-sm mx-auto mt-2">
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
                  "overflow-hidden transition-all border border-gray-200 hover:border-gray-300",
                  expandedQuestionId === q.id && "border-primary ring-1 ring-primary/20"
                )}
              >
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    {/* Upvote Column */}
                    <div className="hidden sm:flex flex-col items-center gap-1">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-10 w-10 rounded-full hover:bg-primary/10 hover:text-primary"
                      >
                        <ThumbsUp className="h-5 w-5" />
                      </Button>
                      <span className="text-sm font-semibold text-gray-900">{q.upvotes}</span>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 min-w-0">
                      {/* Author Row */}
                      <div className="flex items-center gap-3 mb-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={q.authorAvatar} />
                          <AvatarFallback className="bg-gray-200">
                            <User className="h-4 w-4 text-gray-500" />
                          </AvatarFallback>
                        </Avatar>
                        
                        <div className="flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm font-semibold text-gray-900">{q.author}</span>
                            {q.role === 'instructor' ? (
                              <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-0">
                                <ShieldCheck className="h-3 w-3 mr-1" />
                                Instructor
                              </Badge>
                            ) : (
                              <Badge variant="outline" className="bg-gray-100 text-gray-600 border-0">
                                <GraduationCap className="h-3 w-3 mr-1" />
                                Student
                              </Badge>
                            )}
                            <span className="text-xs text-gray-400">•</span>
                            <span className="text-xs text-gray-500">
                              {formatDistanceToNow(new Date(q.createdAt), { addSuffix: true })}
                            </span>
                          </div>
                        </div>

                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="h-4 w-4 text-gray-400" />
                        </Button>
                      </div>

                      <h4 className="text-lg font-semibold text-gray-900 mb-2">{q.title}</h4>
                      <p className="text-sm text-gray-600 mb-4">{q.content}</p>

                      {/* Question Stats */}
                      <div className="flex flex-wrap items-center gap-4">
                        <button 
                          onClick={() => setExpandedQuestionId(expandedQuestionId === q.id ? null : q.id)}
                          className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-primary transition-colors"
                        >
                          <MessageCircle className="h-4 w-4" />
                          {q.answers.length} {q.answers.length === 1 ? 'Answer' : 'Answers'}
                        </button>



                        {q.answers.some(a => a.role === 'instructor') && (
                          <Badge className="bg-green-100 text-green-700 hover:bg-green-200 border-0">
                            <CheckCircle2 className="h-3 w-3 mr-1" />
                            Instructor Replied
                          </Badge>
                        )}

                        {/* Mobile Upvotes */}
                        <div className="sm:hidden flex items-center gap-1 ml-auto">
                          <ThumbsUp className="h-3 w-3 text-gray-400" />
                          <span className="text-xs font-medium text-gray-600">{q.upvotes}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>

                {/* Answers Section */}
                {expandedQuestionId === q.id && (
                  <div className="border-t border-gray-100 bg-gray-50/50">
                    <div className="p-6 space-y-4">
                      {/* Existing Answers */}
                      {q.answers.length > 0 && (
                        <div className="space-y-4">
                          <h5 className="text-sm font-semibold text-gray-900">
            {q.answers.length} {q.answers.length === 1 ? 'Answer' : 'Answers'}
                          </h5>
                          
                          {q.answers.map((ans) => (
                            <div 
                              key={ans.id} 
                              className={cn(
                                "flex gap-4 p-4 rounded-lg border",
                                ans.role === 'instructor' 
                                  ? "bg-primary/5 border-primary/20" 
                                  : "bg-white border-gray-200"
                              )}
                            >
                              <Avatar className="h-8 w-8">
                                <AvatarImage src={ans.authorAvatar} />
                                <AvatarFallback className="bg-gray-200">
                                  <User className="h-4 w-4 text-gray-500" />
                                </AvatarFallback>
                              </Avatar>
                              
                              <div className="flex-1">
                                <div className="flex items-center justify-between mb-2">
                                  <div className="flex items-center gap-2">
                                    <span className="text-sm font-semibold text-gray-900">{ans.author}</span>
                                    {ans.role === 'instructor' && (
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
                                  <span className="text-xs text-gray-400">
                                    {formatDistanceToNow(new Date(ans.createdAt), { addSuffix: true })}
                                  </span>
                                </div>
                                
                                <p className="text-sm text-gray-600 mb-3">{ans.content}</p>
                                
                                <div className="flex items-center gap-3">
                                  <Button variant="ghost" size="sm" className="h-8 px-3 text-xs gap-2">
                                    <ThumbsUp className="h-3 w-3" />
                                    Helpful ({ans.upvotes})
                                  </Button>
                                  <Button 
                                    variant="ghost" 
                                    size="sm" 
                                    className="h-8 px-3 text-xs"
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
                                      className="min-h-[80px] text-sm mb-2"
                                      value={replyContent}
                                      onChange={(e) => setReplyContent(e.target.value)}
                                    />
                                    <div className="flex justify-end gap-2">
                                      <Button variant="outline" size="sm" onClick={() => setReplyingTo(null)}>
                                        Cancel
                                      </Button>
                                      <Button size="sm" onClick={() => handlePostReply(q.id)}>
                                        <Send className="h-3 w-3 mr-2" />
                                        Post Reply
                                      </Button>
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Add Answer Form */}
                      <div className="pt-4 border-t border-gray-200">
                        <h6 className="text-sm font-medium text-gray-700 mb-3">Your Answer</h6>
                        <Textarea 
                          placeholder="Write your answer to help others..."
                          className="min-h-[100px] text-sm mb-3"
                        />
                        <div className="flex justify-end">
                          <Button className="bg-primary hover:bg-primary/90">
                            <Send className="h-4 w-4 mr-2" />
                            Post Answer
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
      </div>
    </div>
  );
}