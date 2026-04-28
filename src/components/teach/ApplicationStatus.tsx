import { CheckCircle2, Clock, MoreHorizontal, GraduationCap, FileText, ChevronRight, Mail, AlertTriangle, XCircle, File, MessageSquare, ShieldCheck, User, Download, ExternalLink } from "lucide-react";
import { cn, getFileUrl } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { TeacherProfile } from "@/features/auth/types";

export interface ApplicationStatusProps {
  teacherProfile: TeacherProfile;
  email: string;
  onReapply?: () => void;
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const formatTime = (dateString: string) => {
  return new Date(dateString).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
};

export function ApplicationStatus({ teacherProfile, email, onReapply }: ApplicationStatusProps) {
  const { status, verifications, createdAt, updatedAt } = teacherProfile;
  const latestVerification = verifications?.[0];
  
  // Format dates
  const submittedDate = formatDate(createdAt);
  const submittedTime = formatTime(createdAt);
  


  const isRejected = status === "REJECTED";
  const isApproved = status === "APPROVED";
  // Assuming we don't have a "CHANGES_REQUESTED" status in the backend yet, but logic is here if needed.
  const isChangesRequested = false; 

  // Steps are only shown when status is PENDING
  const steps = [
    {
      id: "submitted",
      label: "Application Submitted",
      date: `${submittedDate} • ${submittedTime}`,
      description: "Your application has been received",
      icon: CheckCircle2,
      status: "completed",
    },
    {
      id: "under_review",
      label: "Under Review",
      description: "Estimated completion: 24-48 hours",
      icon: MoreHorizontal,
      status: "current",
    },
    {
      id: "decision",
      label: "Final Decision",
      description: "We will notify you via email",
      icon: File,
      status: "pending",
    }
  ];

  const currentStepIndex = 1; // Always at second step when pending loop is active
  const progressPercentage = 50; // Halfway through the 3-step process (Step 1 -> Step 2 -> Step 3)


  


  const statusColor = isRejected ? "text-destructive" : isApproved ? "text-green-600" : isChangesRequested ? "text-amber-600" : "text-primary";
  const statusBg = isRejected ? "bg-destructive/10" : isApproved ? "bg-green-100 dark:bg-green-900/20" : isChangesRequested ? "bg-amber-50 dark:bg-amber-950/20" : "bg-primary/10";
  const statusBorder = isRejected ? "border-destructive/20" : isApproved ? "border-green-200 dark:border-green-900/30" : isChangesRequested ? "border-amber-200 dark:border-amber-900/30" : "border-primary/20";

  return (
    <div className="max-w-6xl mx-auto space-y-6 py-8 px-4 sm:px-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Application Status</h1>
          <p className="text-muted-foreground">Track the progress of your instructor application</p>
        </div>
        {isRejected && onReapply && (
          <Button onClick={onReapply} variant="destructive" className="w-full sm:w-auto shadow-md">
            Re-apply Now
          </Button>
        )}
      </div>

      {/* Progress Overview Card */}
      <Card className="border-border/50 shadow-sm overflow-hidden">
        <CardContent className="p-6">
          <div className="space-y-6">
            {/* Progress Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className={cn("text-xl font-semibold flex items-center gap-2", statusColor)}>
                  {isRejected ? "Application Rejected" : isChangesRequested ? "Changes Requested" : (isApproved ? "Application Approved" : "Under Review")}
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  {isRejected 
                    ? "Your application was not approved." 
                    : (isApproved 
                        ? "Congratulations! You are now an instructor." 
                        : "Our team is reviewing your application.")}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className={cn("w-8 h-8 rounded-full flex items-center justify-center", statusBg)}>
                   {isRejected ? <XCircle className="w-4 h-4 text-destructive" /> 
                   : (isApproved ? <CheckCircle2 className="w-4 h-4 text-green-600" /> : <Clock className="w-4 h-4 text-primary" />)}
                </div>
                <span className={cn("text-sm font-medium", statusColor)}>
                  {status}
                </span>
              </div>
            </div>

            {/* Admin Note / Rejection Reason */}
            {(latestVerification?.adminNotes) && (
                <div className={cn("rounded-lg p-4 border flex items-start gap-3", statusBg, statusBorder)}>
                    <div className="mt-0.5">
                        {isRejected ? <XCircle className="w-5 h-5 text-destructive" /> : <AlertTriangle className="w-5 h-5 text-amber-600" />}
                    </div>
                    <div>
                        <h4 className={cn("text-sm font-semibold mb-1", statusColor)}>
                            {isRejected ? "Rejection Reason" : "Admin Note"}
                        </h4>
                        <p className="text-sm text-foreground/80">
                            {latestVerification.adminNotes}
                        </p>
                    </div>
                </div>
            )}

            {/* Progress Bar - Only valid if PENDING */}
            {status === "PENDING" && (
                <div className="space-y-2">
                <div className="flex justify-between text-sm">
                    <span className="font-medium">{Math.round(progressPercentage)}% Complete</span>
                    <span className="text-muted-foreground">{currentStepIndex + 1}/{steps.length} steps</span>
                </div>
                <Progress 
                    value={progressPercentage} 
                    className="h-2" 
                />
                </div>
            )}

            {/* Stepper - Only valid if PENDING */}
            {status === "PENDING" && (
            <div className="relative pt-4">
              <div className="absolute top-9 left-0 right-0 h-0.5 bg-muted" />
              <div 
                className="absolute top-9 left-0 h-0.5 bg-primary transition-all duration-500 ease-out"
                style={{ width: `${progressPercentage}%` }}
              />
              
              <div className="grid grid-cols-3 relative z-10">
                {steps.map((step, index) => {
                  const isCompleted = index < currentStepIndex;
                  const isCurrent = index === currentStepIndex;
                  const isPending = index > currentStepIndex;
                  
                  return (
                    <div key={step.id} className="flex flex-col items-center text-center">
                      <div className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300",
                        isCompleted 
                          ? "bg-primary border-primary text-primary-foreground shadow-sm"
                          : isCurrent 
                          ? "bg-white shadow-lg border-primary shadow-primary/20"
                          : "bg-muted/50 border-muted",
                        isCurrent && "scale-110"
                      )}>
                        <step.icon className={cn(
                          "w-5 h-5",
                          isCompleted && "text-white",
                          isCurrent && "text-primary",
                          isPending && "text-muted-foreground"
                        )} />
                      </div>
                      
                      <div className="mt-3 px-2">
                        <p className={cn(
                          "text-sm font-semibold",
                          isCompleted ? "text-primary" : 
                          isCurrent ? "text-foreground" : 
                          "text-muted-foreground"
                        )}>
                          {step.label}
                        </p>
                        {(step.date && isCompleted) ? (
                            <p className="text-xs text-muted-foreground mt-1">
                              {step.date}
                            </p>
                        ) : (
                             <p className="text-xs text-muted-foreground mt-1">
                                {step.description}
                             </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Status Details Card */}
      <div className="grid lg:grid-cols-5 gap-6">
        {/* Main Status Card */}
        <Card className="lg:col-span-3 border-border/50 pt-6">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-primary/10 dark:bg-primary/30 flex items-center justify-center">
                <Clock className="w-5 h-5 text-primary dark:text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Application Details</h3>
                <CardDescription>Application ID: {teacherProfile.id.slice(-8).toUpperCase()}</CardDescription>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <h4 className="font-medium text-sm text-muted-foreground">WHAT&apos;S HAPPENING NOW</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 bg-green-100">
                    <CheckCircle2 className="w-3 h-3 text-green-600" />
                  </div>
                  <span className="text-sm">Application submitted successfully</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className={cn("w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5", status === "PENDING" ? "bg-primary/20" : "bg-green-100")}>
                     {status === "PENDING" ? (
                        <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                     ) : (
                        <CheckCircle2 className="w-3 h-3 text-green-600" />
                     )}
                  </div>
                  <span className="text-sm">
                      {status === "PENDING" ? "Reviewing credentials and documents" : "Credentials and documents reviewed"}
                  </span>
                </li>
                 <li className="flex items-start gap-3">
                  <div className={cn("w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5", isApproved ? "bg-green-100" : isRejected ? "bg-red-100" : "bg-muted")}>
                     {isApproved ? (
                        <CheckCircle2 className="w-3 h-3 text-green-600" />
                     ) : isRejected ? (
                        <XCircle className="w-3 h-3 text-red-600" />
                     ) : (
                        <div className="w-2 h-2 rounded-full bg-muted-foreground/50" />
                     )}
                  </div>
                  <span className={cn("text-sm", isRejected ? "text-destructive font-medium" : isApproved ? "text-green-600 font-medium" : "text-muted-foreground")}>
                      {isApproved ? "Application Approved" : isRejected ? "Application Rejected" : "Final decision pending"}
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-lg bg-primary/5 dark:bg-primary/10 p-4 border border-primary/20 dark:border-primary/20">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-primary dark:text-primary mt-0.5" />
                <div className="space-y-1">
                  <p className="text-sm font-medium">Notifications will be sent to:</p>
                  <p className="text-sm text-muted-foreground">{email}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Timeline Card */}
<Card className="border pt-6 lg:col-span-2">
  <CardHeader>
    <div className="flex items-center gap-3">
      <Clock className="h-5 w-5 text-muted-foreground" />
      <div>
        <CardTitle className="text-lg">Application Timeline</CardTitle>
        <CardDescription>Progress and updates</CardDescription>
      </div>
    </div>
  </CardHeader>
  
  <CardContent>
    <div className="space-y-6">
      {/* Submitted */}
      <div className="relative">
        {/* Vertical line connecting to next step - starts from middle of bullet */}
        <div className="absolute left-2.5 top-2.5 bottom-0 w-0.5 bg-primary" />
        <div className="relative pl-8 flex gap-4">
          {/* Bullet */}
          <div className="absolute left-1 top-1.5 h-3.5 w-3.5 rounded-full bg-primary border-2 border-background z-10" />
          
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <p className="font-medium text-sm leading-none pt-1">Application Submitted</p>
              <Badge variant="outline" className="text-[10px] py-0 h-5">
                Completed
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              {submittedDate} at {submittedTime}
            </p>
          </div>
        </div>
      </div>

      {/* Review Started */}
      {(status !== "PENDING" || (new Date().getTime() - new Date(createdAt).getTime() > 3600000)) && (
        <div className="relative pt-6">
           {/* Vertical line from previous step */}
          <div className={cn(
            "absolute left-2.5 -top-6 bottom-0 w-0.5",
            (status === "APPROVED" || status === "REJECTED") ? "bg-primary" : "bg-muted"
          )} />
          
          <div className="relative pl-8 flex gap-4">
            {/* Bullet */}
            <div className={cn(
              "absolute left-1 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-background z-10",
              (status === "APPROVED" || status === "REJECTED") 
                ? "bg-primary" 
                : "bg-muted"
            )} />
            
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <p className="font-medium text-sm leading-none pt-1">Review Started</p>
                <Badge 
                  variant={status === "PENDING" ? "secondary" : "outline"}
                  className="text-[10px] py-0 h-5"
                >
                  {status === "PENDING" ? "In Progress" : "Completed"}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                {status === "PENDING" 
                  ? "Currently being reviewed" 
                  : `${formatDate(createdAt)} at ${formatTime(new Date(new Date(createdAt).getTime() + 3600000).toISOString())}`}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Decision Made */}
      {(isApproved || isRejected) && (
        <div className="relative pt-6">
           {/* Vertical line from previous step */}
          <div className={cn(
            "absolute left-2.5 -top-6 bottom-0 w-0.5",
             isApproved ? "bg-green-500" : isRejected ? "bg-transparent" : "bg-muted" 
             // If rejected, line stops at bullet. If approved, continues.
          )} />
          
          <div className="relative pl-8 flex gap-4">
            {/* Bullet */}
            <div className={cn(
              "absolute left-1 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-background z-10",
              isApproved ? "bg-green-500" : "bg-destructive"
            )} />
            
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <p className="font-medium text-sm leading-none pt-1">
                  {isApproved ? "Application Approved" : "Application Rejected"}
                </p>
                <Badge 
                  variant={isApproved ? "default" : "destructive"}
                  className="text-[10px] py-0 h-5"
                >
                  {isApproved ? "Approved" : "Rejected"}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                {formatDate(updatedAt)} at {formatTime(updatedAt)}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Instructor Activation (only if approved) */}
      {isApproved && (
        <div className="relative pt-6">
           {/* Vertical line from previous step (ends here) */}
          <div className="absolute left-2.5 -top-6 h-8 w-0.5 bg-green-500" />
          
          <div className="relative pl-8 flex gap-4">
            {/* Bullet */}
            <div className="absolute left-1 top-1.5 h-3.5 w-3.5 rounded-full bg-green-500 border-2 border-background z-10" />
            
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <p className="font-medium text-sm leading-none pt-1">Instructor Account Activated</p>
                <Badge variant="outline" className="text-[10px] py-0 h-5 bg-green-500/10 text-green-600 border-green-200">
                  Active
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                {formatDate(updatedAt)} at {formatTime(updatedAt)}
              </p>
              <div className="flex items-center gap-2 mt-1 text-sm text-green-600">
                <CheckCircle2 className="h-4 w-4" />
                <span>Welcome to the team!</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Pending / Current Status */}
      {status === "PENDING" && (
        <div className="relative pt-6">
          {/* Vertical line from previous step (ends here) */}
          <div className="absolute left-2.5 -top-6 h-8 w-0.5 bg-muted" />
          
          <div className="relative pl-8 flex gap-4">
            {/* Bullet */}
            <div className="absolute left-1 top-1.5 h-3.5 w-3.5 rounded-full bg-muted border-2 border-background z-10" />
            
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <p className="font-medium text-sm leading-none pt-1">Decision</p>
                <Badge variant="secondary" className="text-[10px] py-0 h-5">
                  Pending
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                Estimated completion: 1-3 business days
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  </CardContent>
</Card>
</div>

      {/* Application Details */}
<div className="space-y-6">
  {/* Header */}
  <div className="flex items-center justify-between">
    <div>
      <h3 className="text-xl font-semibold tracking-tight">Application Details</h3>
      <p className="text-sm text-muted-foreground mt-1">Submitted on {formatDate(teacherProfile.createdAt)}</p>
    </div>
    
    <div className="flex items-center gap-3">
      <Badge variant={status === "APPROVED" ? "default" : status === "REJECTED" ? "destructive" : "secondary"}>
        {status}
      </Badge>
      
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline" size="sm" className="gap-2">
            View Details
            <ExternalLink className="h-3.5 w-3.5" />
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Application Overview</DialogTitle>
            <DialogDescription>
              Application ID: {teacherProfile.id.toUpperCase()}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            {/* Professional Info */}
            <div className="space-y-3">
              <h4 className="font-medium text-sm text-muted-foreground">PROFESSIONAL INFORMATION</h4>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Headline</p>
                  <p className="font-medium">{teacherProfile.headline}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Bio</p>
                  <p className="text-sm leading-relaxed">{teacherProfile.bio}</p>
                </div>
              </div>
            </div>

            {/* Expertise & Languages */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="font-medium text-sm text-muted-foreground">EXPERTISE</h4>
                <div className="flex flex-wrap gap-2">
                  {teacherProfile.expertise.map((item, i) => (
                    <Badge key={i} variant="secondary">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* <div className="space-y-3">
                <h4 className="font-medium text-sm text-muted-foreground">LANGUAGES</h4>
                <div className="flex flex-wrap gap-2">
                  {teacherProfile.languages.map((lang, i) => (
                    <Badge key={i} variant="outline">
                      {lang}
                    </Badge>
                  ))}
                </div>
              </div> */}
            </div>

            {/* Documents */}
            <div className="space-y-3">
              <h4 className="font-medium text-sm text-muted-foreground">DOCUMENTS</h4>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">
                        {latestVerification?.documentUrl.split('/').pop()}
                      </p>
                      <p className="text-xs text-muted-foreground capitalize">
                        {latestVerification?.documentType?.replace('_', ' ')}
                      </p>
                    </div>
                    <Button size="sm" variant="ghost" asChild className="h-8 w-8 p-0">
                      <a 
                        href={getFileUrl(latestVerification?.documentUrl)} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        download
                      >
                        <Download className="h-4 w-4" />
                        <span className="sr-only">Download</span>
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  </div>

  {/* Quick Overview Cards */}
  <div className="grid md:grid-cols-3 gap-4">
    <Card className="border">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm font-medium">Professional Profile</p>
          <User className="h-4 w-4 text-muted-foreground" />
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {teacherProfile.headline}
        </p>
      </CardContent>
    </Card>

    <Card className="border">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm font-medium">Expertise Areas</p>
          <GraduationCap className="h-4 w-4 text-muted-foreground" />
        </div>
        <div className="flex items-center gap-1">
          <Badge variant="secondary" className="text-xs">
            {teacherProfile.expertise[0]}
          </Badge>
          {teacherProfile.expertise.length > 1 && (
            <span className="text-xs text-muted-foreground">
              +{teacherProfile.expertise.length - 1}
            </span>
          )}
        </div>
      </CardContent>
    </Card>

    <Card className="border">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm font-medium">Verification</p>
          <ShieldCheck className="h-4 w-4 text-muted-foreground" />
        </div>
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded bg-muted flex items-center justify-center">
            <File className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium truncate">
              {latestVerification?.documentType?.replace('_', ' ')}
            </p>
            <p className="text-xs text-muted-foreground">Submitted</p>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
</div>

{/* Actions */}
<div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t">
  <div className="text-center sm:text-left">
    <p className="font-medium">Need assistance?</p>
    <p className="text-sm text-muted-foreground">Contact our support team</p>
  </div>
  
  <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
    {isRejected && onReapply && (
      <Button onClick={onReapply} variant="destructive" className="w-full sm:w-auto shadow-sm">
        Re-apply Now
      </Button>
    )}
    
    <Link href="/dashboard" className="w-full sm:w-auto">
      <Button variant="outline" className="w-full">
        Back to Dashboard
      </Button>
    </Link>
    
    {!isRejected && (
      <Button className="w-full sm:w-auto">
        <MessageSquare className="h-4 w-4 mr-2" />
        Contact Support
      </Button>
    )}
  </div>
</div>
</div>
  );
}
