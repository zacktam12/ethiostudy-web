"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ShieldCheck, CheckCircle2, XCircle, Clock3, CircleEllipsis, Loader2 } from "lucide-react";
import { useApproveCourse, useRejectCourse, useUnpublishCourse, useDeleteCourse } from "@/features/admin/hooks/useAdminActions";

interface ModerationPanelProps {
  courseId: string;
  currentStatus: string;
}

export default function ModerationPanel({ courseId, currentStatus }: ModerationPanelProps) {
  const [feedback, setFeedback] = useState("");
  
  const approveMutation = useApproveCourse();
  const rejectMutation = useRejectCourse();
  const unpublishMutation = useUnpublishCourse();
  const deleteCourseMutation = useDeleteCourse();

  const handleApprove = () => {
    approveMutation.mutate({ id: courseId, notes: feedback });
  };

  const handleReject = () => {
    rejectMutation.mutate({ id: courseId, notes: feedback });
  };

  const handleUnpublish = () => {
    unpublishMutation.mutate(courseId);
  };

  const handleDelete = () => {
    deleteCourseMutation.mutate(courseId);
  };

  const isPendingMutation = 
    approveMutation.isPending || 
    rejectMutation.isPending || 
    unpublishMutation.isPending || 
    deleteCourseMutation.isPending;

  return (
    <Card className="lg:fixed lg:top-16 lg:z-50 mt-6 border border-border/50 shadow-sm rounded-2xl overflow-hidden bg-card text-card-foreground hover:shadow-md transition-all duration-300 lg:w-[inherit] max-w-full">
      <CardHeader className="bg-muted/30 border-b border-border/50 py-4 md:py-5">
        <CardTitle className="flex items-center gap-2 text-base md:text-lg font-bold text-foreground">
           <div className="p-1.5 rounded-md bg-primary/10 dark:bg-primary/20">
              <ShieldCheck className="h-4 w-4 md:h-5 md:w-5 text-primary" />
           </div>
           Moderation Panel
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 md:p-6 space-y-6">
        <div>
           <p className="text-[9px] md:text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-3">Current Status</p>
           <div className="grid grid-cols-3 gap-2">
              <div 
                className={`flex flex-col items-center justify-center h-14 md:h-16 gap-1.5 rounded-xl border transition-all duration-300 ${currentStatus === 'pending_review' ? 'bg-amber-500/10 border-amber-500/30 text-amber-600 shadow-sm' : 'bg-muted/30 border-border/50 text-muted-foreground/40'}`}
              >
                 <CircleEllipsis className={`h-3.5 w-3.5 md:h-4 md:w-4 ${currentStatus === 'pending_review' ? 'text-amber-500' : 'text-muted-foreground/30'}`} />
                 <span className="text-[8px] md:text-[10px] uppercase font-bold">Pending</span>
              </div>
              <div 
                className={`flex flex-col items-center justify-center h-14 md:h-16 gap-1.5 rounded-xl border transition-all duration-300 ${currentStatus === 'approved' || currentStatus === 'published' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400 shadow-sm' : 'bg-muted/30 border-border/50 text-muted-foreground/40'}`}
              >
                 <CheckCircle2 className={`h-3.5 w-3.5 md:h-4 md:w-4 ${currentStatus === 'approved' || currentStatus === 'published' ? 'text-emerald-500' : 'text-muted-foreground/30'}`} />
                 <span className="text-[8px] md:text-[10px] uppercase font-bold">Approved</span>
              </div>
              <div 
                className={`flex flex-col items-center justify-center h-14 md:h-16 gap-1.5 rounded-xl border transition-all duration-300 ${currentStatus === 'rejected' ? 'bg-destructive/10 border-destructive/30 text-destructive shadow-sm' : 'bg-muted/30 border-border/50 text-muted-foreground/40'}`}
              >
                 <XCircle className={`h-3.5 w-3.5 md:h-4 md:w-4 ${currentStatus === 'rejected' ? 'text-destructive' : 'text-muted-foreground/30'}`} />
                 <span className="text-[8px] md:text-[10px] uppercase font-bold">Rejected</span>
              </div>
           </div>
        </div>

        <div>
           <p className="text-[9px] md:text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-3 flex items-center justify-between">
              <span>Moderator Feedback</span>
              <span className="text-[8px] opacity-70 font-medium italic">Optional for approval</span>
           </p>
           <div className="relative">
              <Textarea 
                placeholder="Provide detailed feedback for the instructor..."
                className="min-h-[100px] md:min-h-[120px] bg-muted/30 border border-border/50 rounded-xl text-xs md:text-sm placeholder:text-muted-foreground/60 resize-none focus-visible:ring-primary/20"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
              />
              <p className="text-[9px] md:text-[10px] text-muted-foreground/70 mt-3 font-medium flex items-center gap-1.5">
                <Clock3 className="h-3 w-3" />
                Feedback shared with instructor.
              </p>
           </div>
        </div>

        <div className="space-y-3 pt-2">
           {currentStatus === 'approved' || currentStatus === 'published' ? (
              <>
                 <Button 
                   className="w-full h-11 md:h-12 rounded-xl bg-amber-500 hover:bg-amber-600 font-bold gap-2 text-white shadow-lg shadow-amber-500/20 transition-all active:scale-95 disabled:opacity-50 text-xs md:text-sm"
                   onClick={handleUnpublish}
                   disabled={isPendingMutation}
                 >
                    {unpublishMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Clock3 className="h-4 w-4" />}
                    Unpublish Course
                 </Button>
                 <Button 
                   variant="outline" 
                   className="w-full h-11 md:h-12 rounded-xl border-destructive/20 text-destructive hover:bg-destructive/10 font-bold gap-2 transition-all active:scale-95 disabled:opacity-50 text-xs md:text-sm"
                   onClick={handleDelete}
                   disabled={isPendingMutation}
                 >
                    {deleteCourseMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <XCircle className="h-4 w-4" />}
                    Delete Course
                 </Button>
              </>
           ) : currentStatus === 'pending_review' ? (
              <>
                 <Button 
                   className="w-full h-11 md:h-12 rounded-xl bg-primary hover:bg-primary/90 font-bold gap-2 text-primary-foreground shadow-lg shadow-primary/20 transition-all active:scale-95 disabled:opacity-50 text-xs md:text-sm"
                   onClick={handleApprove}
                   disabled={isPendingMutation}
                 >
                    {approveMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
                    Approve Course
                 </Button>
                 <Button 
                   variant="outline" 
                   className="w-full h-11 md:h-12 rounded-xl border-destructive/20 text-destructive hover:bg-destructive/10 font-bold gap-2 transition-all active:scale-95 disabled:opacity-50 text-xs md:text-sm"
                   onClick={handleReject}
                   disabled={isPendingMutation || !feedback.trim()}
                 >
                    {rejectMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <XCircle className="h-4 w-4" />}
                    Reject with Feedback
                 </Button>
              </>
           ) : (
              <div className="text-center py-4">
                 <p className="text-[10px] md:text-xs text-muted-foreground italic bg-muted/20 rounded-lg p-3 border border-border/30">
                    No moderation actions available for this status.
                 </p>
              </div>
           )}
        </div>
      </CardContent>
    </Card>
  );
}
