"use client";

import { useVerification, useApproveVerification, useRejectVerification } from "@/features/admin/hooks/useVerification";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { 
  ShieldCheck, 
  CheckCircle2, 
  XCircle, 
  Loader2, 
  User, 
  Mail, 
  FileText, 
  ExternalLink,
  ChevronLeft,
  Clock3,
  Globe,
  Github,
  Twitter,
  Linkedin,
  Facebook,
  Youtube,
  Instagram
} from "lucide-react";
import Link from "next/link";
import { useState, use } from "react";
import { format } from "date-fns";
import { getFileUrl } from "@/lib/utils";

const getSocialIcon = (platform: string) => {
  const iconMap: Record<string, any> = {
    github: Github,
    twitter: Twitter,
    facebook: Facebook,
    linkedin: Linkedin,
    youtube: Youtube,
    instagram: Instagram,
    website: Globe,
    email: Mail
  };
  
  const Icon = iconMap[platform.toLowerCase()] || ExternalLink;
  return <Icon className="h-4 w-4" />;
};

export default function TeacherVerificationDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data: verification, isLoading, error } = useVerification(id);
  const [feedback, setFeedback] = useState("");
  
  const approveMutation = useApproveVerification();
  const rejectMutation = useRejectVerification();

  const handleApprove = () => {
    approveMutation.mutate({ id: id, notes: feedback });
  };

  const handleReject = () => {
    if (!feedback.trim()) return;
    rejectMutation.mutate({ id: id, notes: feedback });
  };

  const isPendingAction = approveMutation.isPending || rejectMutation.isPending;

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
        <p className="text-muted-foreground font-medium animate-pulse">Loading application details...</p>
      </div>
    );
  }

  if (error || !verification) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 text-center">
        <div className="p-4 bg-destructive/10 rounded-full">
          <XCircle className="h-10 w-10 text-destructive" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">Application Not Found</h2>
          <p className="text-muted-foreground mt-2 max-w-md">
            The verification request you are looking for might have been processed or doesn't exist.
          </p>
        </div>
        <Button asChild variant="outline">
          <Link href="/admin/teacher-verification">
            <ChevronLeft className="mr-2 h-4 w-4" /> Back to List
          </Link>
        </Button>
      </div>
    );
  }

  const isRejectDisabled = isPendingAction || verification.status !== 'PENDING' || !feedback.trim();

  return (
    <div className="container mx-auto max-w-7xl space-y-6 md:space-y-8 pb-10 md:pb-20  sm:px-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-4 md:pt-0">
        <div className="space-y-1 w-full md:w-auto">
          <Link 
            href="/admin/teacher-verification" 
            className="text-xs md:text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 mb-3 group w-fit"
          >
            <ChevronLeft className="h-4 w-4 transform group-hover:-translate-x-1 transition-transform" />
            Back to Applications
          </Link>
          <div className="flex items-center gap-4 w-full">
            <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-base md:text-xl font-bold text-primary shadow-sm overflow-hidden shrink-0">
              {verification.teacher.user?.avatarUrl ? (
                <img 
                  src={getFileUrl(verification.teacher.user.avatarUrl)} 
                  alt={verification.teacher.user.firstName} 
                  className="w-full h-full object-cover"
                />
              ) : (
                `${verification.teacher.user?.firstName?.[0] || 'U'}${verification.teacher.user?.lastName?.[0] || 'N'}`
              )}
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="text-xl md:text-3xl font-bold tracking-tight text-foreground truncate">
                {verification.teacher.user ? `${verification.teacher.user.firstName} ${verification.teacher.user.lastName}` : (verification.teacher as any).name || 'Unknown Instructor'}
              </h1>
              <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-3 mt-1 text-muted-foreground">
                <span className="flex items-center gap-1.5 text-xs md:text-sm">
                  <Mail className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate max-w-[200px] md:max-w-none">{verification.teacher.user?.email || (verification.teacher as any).email || 'No email provided'}</span>
                </span>
                <span className="hidden md:inline text-muted-foreground/30">•</span>
                <span className="text-[10px] md:text-sm font-medium">ID: {verification.id.substring(0, 8)}</span>
              </div>
            </div>
          </div>
        </div>
        
        <Badge 
          variant="secondary" 
          className={`self-start md:self-auto px-4 py-1.5 rounded-full border text-[10px] md:text-xs font-bold uppercase tracking-wider ${
            verification.status === 'PENDING' 
              ? 'bg-amber-500/10 border-amber-500/20 text-amber-600 animate-pulse' 
              : verification.status === 'APPROVED'
                ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600'
                : 'bg-destructive/10 border-destructive/20 text-destructive'
          }`}
        >
          {verification.status} Application
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Details & Documents */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-border/50 shadow-sm rounded-2xl overflow-hidden bg-card transition-all hover:shadow-md">
            <CardHeader className="bg-muted/30 border-b border-border/50 py-4 px-4 md:px-6">
              <CardTitle className="text-base md:text-lg font-bold flex items-center gap-2">
                <User className="h-4 w-4 md:h-5 md:w-5 text-primary" />
                Instructor Background
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 md:p-6 space-y-6 md:space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <div className="space-y-6">
                  <div>
                    <p className="text-[9px] md:text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                      <Globe className="h-3 w-3" />
                      Professional Headline
                    </p>
                    <p className="text-sm font-bold text-foreground leading-relaxed">
                      {verification.teacher.headline || 'No headline provided'}
                    </p>
                  </div>
                  
                  {verification.teacher.bio && (
                    <div>
                      <p className="text-[9px] md:text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1.5">Biography</p>
                      <p className="text-xs md:text-sm text-foreground/80 leading-relaxed line-clamp-4 hover:line-clamp-none transition-all cursor-default">
                        {verification.teacher.bio}
                      </p>
                    </div>
                  )}
... (trimmed for brevety) ...
                  <div className="flex flex-wrap items-center gap-2 md:gap-3 pt-2">
                    {verification.teacher.socialLinks && Object.entries(verification.teacher.socialLinks).map(([platform, url]) => (
                       <a 
                         key={platform}
                         href={url} 
                         target="_blank" 
                         rel="noopener noreferrer" 
                         className="p-2 rounded-lg bg-muted hover:bg-primary/10 hover:text-primary transition-all hover:scale-110 active:scale-95"
                         title={platform.charAt(0).toUpperCase() + platform.slice(1)}
                       >
                          {getSocialIcon(platform)}
                       </a>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <p className="text-[9px] md:text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2.5">Skills & Expertise</p>
                    <div className="flex flex-wrap gap-2">
                      {verification.teacher.expertise && verification.teacher.expertise.length > 0 ? (
                        verification.teacher.expertise.map((skill, index) => (
                          <Badge key={index} variant="secondary" className="bg-primary/5 text-primary border-primary/10 hover:bg-primary/10 transition-colors text-[10px]">
                            {skill}
                          </Badge>
                        ))
                      ) : (
                        <p className="text-[10px] md:text-xs text-muted-foreground italic">No expertise listed</p>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-[9px] md:text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1.5">Submission Date</p>
                    <p className="text-xs md:text-sm font-medium">
                      {format(new Date(verification.createdAt), "MMMM dd, yyyy 'at' hh:mm a")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-border/50">
                <p className="text-[9px] md:text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-4">Verification Documents</p>
                <div className="bg-muted/30 rounded-xl md:rounded-2xl border border-border/50 p-4 md:p-6 flex flex-col items-center justify-center text-center gap-4 group hover:bg-muted/50 transition-colors">
                  <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <FileText className="h-6 w-6 md:h-8 md:w-8 text-primary" />
                  </div>
                  <div className="max-w-md">
                    <h4 className="text-sm md:text-base font-bold text-foreground">{verification.documentType}</h4>
                    <p className="text-[10px] md:text-xs text-muted-foreground mt-1 px-4">
                      Official document provided by the instructor for identity and credential verification.
                    </p>
                  </div>
                  <Button asChild variant="secondary" className="w-full sm:w-auto bg-card hover:bg-primary hover:text-primary-foreground border-border shadow-sm text-xs font-bold h-10">
                    <a href={getFileUrl(verification.documentUrl)} target="_blank" rel="noopener noreferrer" className="gap-2">
                      <ExternalLink className="h-3.5 w-3.5" /> View Document
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Guidelines */}
          <Card className="border-amber-200/50 bg-amber-500/5 shadow-sm rounded-2xl overflow-hidden">
            <CardContent className="p-4 md:p-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="p-3 bg-amber-500/10 rounded-xl h-fit w-fit">
                  <ShieldCheck className="h-5 w-5 md:h-6 md:w-6 text-amber-600" />
                </div>
                <div>
                  <h4 className="text-amber-800 dark:text-amber-400 font-bold mb-1 text-sm md:text-base">Moderator Review Checklist</h4>
                  <ul className="text-xs md:text-sm text-amber-700/80 dark:text-amber-400/60 space-y-2 list-disc ml-4 mt-3">
                    <li>Is the document clear and legible?</li>
                    <li>Does the name on the document match the instructor's profile?</li>
                    <li>Is the document relevant to the chosen category?</li>
                    <li>Check for expiration dates or signs of tampering.</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Action Panel */}
        <div className="lg:col-span-1">
          <Card className="lg:sticky lg:top-24 border border-border/50 shadow-sm rounded-2xl overflow-hidden bg-card text-card-foreground hover:shadow-md transition-all duration-300">
            <CardHeader className="bg-muted/30 border-b border-border/50 py-4 md:py-5 px-4 md:px-6">
              <CardTitle className="flex items-center gap-2 text-base md:text-lg font-bold text-foreground">
                 <div className="p-1.5 rounded-md bg-primary/10 dark:bg-primary/20">
                    <ShieldCheck className="h-4 w-4 md:h-5 md:w-5 text-primary" />
                 </div>
                 Decision Panel
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 md:p-6 space-y-6">
              <div>
                 <p className="text-[9px] md:text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-3">Moderator Notes</p>
                 <div className="relative">
                    <Textarea 
                      placeholder="Feedback is required when rejecting to help the instructor improve..."
                      className="min-h-[120px] bg-muted/30 border border-border/50 rounded-xl text-xs md:text-sm placeholder:text-muted-foreground/60 resize-none focus-visible:ring-primary/20"
                      value={feedback}
                      onChange={(e) => setFeedback(e.target.value)}
                    />
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mt-3 px-1 gap-2">
                       <p className="text-[9px] md:text-[10px] text-muted-foreground/70 font-medium flex items-center gap-1.5">
                         <Clock3 className="h-3 w-3 shrink-0" />
                         Feedback is shared with instructor.
                       </p>
                       <p className="text-[9px] md:text-[10px] font-bold italic">
                         <span className="text-muted-foreground/50">Optional for approval</span>
                         <span className="text-muted-foreground/30 mx-1.5">|</span>
                         <span className="text-red-500/70">Required for rejection</span>
                       </p>
                    </div>
                 </div>
              </div>

              <div className="space-y-3 pt-2">
                 <Button 
                   className="w-full h-11 md:h-12 rounded-xl bg-primary hover:bg-primary/90 font-bold gap-2 text-primary-foreground shadow-lg shadow-primary/20 transition-all active:scale-95 disabled:opacity-50 text-xs md:text-sm"
                   onClick={handleApprove}
                   disabled={isPendingAction || verification.status !== 'PENDING'}
                 >
                    {approveMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
                    Approve Instructor
                 </Button>
                 <Button 
                   variant="outline" 
                   className="w-full h-11 md:h-12 rounded-xl border-destructive/20 text-destructive hover:bg-destructive/10 font-bold gap-2 transition-all active:scale-95 disabled:opacity-50 text-xs md:text-sm"
                   onClick={handleReject}
                   disabled={isRejectDisabled}
                 >
                    {rejectMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <XCircle className="h-4 w-4" />}
                    Reject Application
                 </Button>
              </div>
              
              {verification.status !== 'PENDING' && (
                <div className="p-3 bg-muted/30 rounded-xl border border-border/50 text-center space-y-2">
                   <p className="text-[10px] md:text-xs text-muted-foreground">
                     This application was processed on {verification.reviewedAt ? format(new Date(verification.reviewedAt), "PP") : format(new Date(), "PP")}.
                   </p>
                   {verification.adminNotes && (
                     <div className="pt-2 border-t border-border/50">
                       <p className="text-[9px] md:text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1 text-left px-1">Admin Notes</p>
                       <p className="text-[10px] md:text-xs text-left italic px-1 text-foreground/80 leading-relaxed">
                         "{verification.adminNotes}"
                       </p>
                     </div>
                   )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
