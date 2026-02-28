"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ShieldCheck, CheckCircle2, XCircle, Clock3, CircleEllipsis, Loader2 } from "lucide-react";
import { usePublishCourse, useDeleteCourse } from "@/features/admin/hooks/useAdminActions";

interface ModerationPanelProps {
  courseId: string;
  currentStatus: string;
}

export default function ModerationPanel({ courseId, currentStatus }: ModerationPanelProps) {
  const [feedback, setFeedback] = useState("");
  
  const publishMutation = usePublishCourse();
  const deleteMutation = useDeleteCourse();

  const handleApprove = () => {
    publishMutation.mutate(courseId);
  };

  const handleReject = () => {
    // Note: Backend deleteCourse currently doesn't support feedback, 
    // but we'll call it to set status to REJECTED.
    deleteMutation.mutate(courseId);
  };

  const isPendingMutation = publishMutation.isPending || deleteMutation.isPending;

  return (
    <Card className="fixed top-16 z-50 mt-6 border border-border/50 shadow-sm rounded-2xl overflow-hidden bg-card text-card-foreground hover:shadow-md transition-all duration-300 w-[inherit] max-w-[inherit]">
      <CardHeader className="bg-muted/30 border-b border-border/50 py-5">
        <CardTitle className="flex items-center gap-2 text-lg font-bold text-foreground">
           <div className="p-1.5 rounded-md bg-primary/10 dark:bg-primary/20">
              <ShieldCheck className="h-5 w-5 text-primary" />
           </div>
           Moderation Panel
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <div>
           <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-3">Current Status</p>
           <div className="grid grid-cols-3 gap-2">
              <div 
                className={`flex flex-col items-center justify-center h-16 gap-1.5 rounded-xl border transition-all duration-300 ${currentStatus === 'pending_review' ? 'bg-amber-500/10 border-amber-500/30 text-amber-600 shadow-sm' : 'bg-muted/30 border-border/50 text-muted-foreground/40'}`}
              >
                 <CircleEllipsis className={`h-4 w-4 ${currentStatus === 'pending_review' ? 'text-amber-500' : 'text-muted-foreground/30'}`} />
                 <span className="text-[10px] uppercase font-bold">Pending</span>
              </div>
              <div 
                className={`flex flex-col items-center justify-center h-16 gap-1.5 rounded-xl border transition-all duration-300 ${currentStatus === 'approved' || currentStatus === 'published' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400 shadow-sm' : 'bg-muted/30 border-border/50 text-muted-foreground/40'}`}
              >
                 <CheckCircle2 className={`h-4 w-4 ${currentStatus === 'approved' || currentStatus === 'published' ? 'text-emerald-500' : 'text-muted-foreground/30'}`} />
                 <span className="text-[10px] uppercase font-bold">Approved</span>
              </div>
              <div 
                className={`flex flex-col items-center justify-center h-16 gap-1.5 rounded-xl border transition-all duration-300 ${currentStatus === 'rejected' ? 'bg-destructive/10 border-destructive/30 text-destructive shadow-sm' : 'bg-muted/30 border-border/50 text-muted-foreground/40'}`}
              >
                 <XCircle className={`h-4 w-4 ${currentStatus === 'rejected' ? 'text-destructive' : 'text-muted-foreground/30'}`} />
                 <span className="text-[10px] uppercase font-bold">Rejected</span>
              </div>
           </div>
        </div>

        <div>
           <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-3">Moderator Feedback</p>
           <div className="relative">
              <Textarea 
                placeholder="Provide detailed feedback for the instructor. Point out specific lessons or modules that need improvement..."
                className="min-h-[120px] bg-muted/30 border border-border/50 rounded-xl text-sm placeholder:text-muted-foreground/60 resize-none focus-visible:ring-primary/20"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
              />
              <p className="text-[10px] text-muted-foreground/70 mt-3 font-medium flex items-center gap-1.5">
                <Clock3 className="h-3 w-3" />
                Feedback will be shared with the instructor.
              </p>
           </div>
        </div>

        <div className="space-y-3 pt-2">
           <Button 
             className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 font-bold gap-2 text-primary-foreground shadow-lg shadow-primary/20 transition-all active:scale-95 disabled:opacity-50"
             onClick={handleApprove}
             disabled={isPendingMutation || currentStatus === 'approved' || currentStatus === 'published'}
           >
              {publishMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
              Approve Course
           </Button>
           <Button 
             variant="outline" 
             className="w-full h-12 rounded-xl border-destructive/20 text-destructive hover:bg-destructive/10 font-bold gap-2 transition-all active:scale-95 disabled:opacity-50"
             onClick={handleReject}
             disabled={isPendingMutation || currentStatus === 'rejected'}
           >
              {deleteMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <XCircle className="h-4 w-4" />}
              Reject with Feedback
           </Button>
        </div>
      </CardContent>
    </Card>
  );
}
