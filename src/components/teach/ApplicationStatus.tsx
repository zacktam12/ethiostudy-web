import { CheckCircle2, Clock, MoreHorizontal, GraduationCap, FileText, ChevronRight, Mail, AlertTriangle, XCircle, File } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";

interface ApplicationData {
  headline: string;
  bio: string;
  expertise: { value: string }[];
  documentType: string;
  documentName?: string;
}

export type ApplicationStatusType = "submitted" | "under_review" | "approved" | "rejected" | "changes_requested";

interface ApplicationStatusProps {
  status: ApplicationStatusType;
  adminNote?: string;
  rejectionReason?: string;
  applicationData?: ApplicationData;
  applicationId?: string;
}

export function ApplicationStatus({ status, adminNote, rejectionReason, applicationData, applicationId = "APP-2023-78241" }: ApplicationStatusProps) {
  const steps = [
    {
      id: "submitted",
      label: "Application Submitted",
      date: "Oct 24, 2023",
      time: "14:30",
      icon: CheckCircle2,
      status: "completed",
    },
    {
      id: "under_review",
      label: "Under Review",
      description: "Estimated completion: 2-3 days",
      icon: MoreHorizontal,
      status: "current",
    },
    {
      id: "approved",
      label: "Ready to Teach",
      description: "Start creating courses",
      icon: GraduationCap,
      status: "pending",
    },
  ];

  const currentStepIndex = status === "submitted" ? 0 
                         : status === "under_review" ? 1 
                         : status === "rejected" || status === "changes_requested" ? 1 // Stay on review step but show error
                         : 2;

  const progressPercentage = (currentStepIndex / (steps.length - 1)) * 100;
  
  const isRejected = status === "rejected";
  const isChangesRequested = status === "changes_requested";

  const statusColor = isRejected ? "text-destructive" : isChangesRequested ? "text-amber-600" : "text-primary";
  const statusBg = isRejected ? "bg-destructive/10" : isChangesRequested ? "bg-amber-50 dark:bg-amber-950/20" : "bg-primary/10";
  const statusBorder = isRejected ? "border-destructive/20" : isChangesRequested ? "border-amber-200 dark:border-amber-900/30" : "border-primary/20";

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-8 px-4 sm:px-6">
      {/* Header Section */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Application Status</h1>
        <p className="text-muted-foreground">Track the progress of your instructor application</p>
      </div>

      {/* Progress Overview Card */}
      <Card className="border-border/50 shadow-sm overflow-hidden">
        <CardContent className="p-6">
          <div className="space-y-6">
            {/* Progress Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className={cn("text-xl font-semibold flex items-center gap-2", statusColor)}>
                  {isRejected ? "Application Rejected" : isChangesRequested ? "Changes Requested" : "Under Review"}
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  {isRejected 
                    ? "Your application was not approved." 
                    : isChangesRequested 
                    ? "Please update your application based on feedback." 
                    : `Step ${currentStepIndex + 1} of ${steps.length} • Estimated completion in 2-3 days`}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className={cn("w-8 h-8 rounded-full flex items-center justify-center", statusBg)}>
                   {isRejected ? <XCircle className="w-4 h-4 text-destructive" /> 
                   : isChangesRequested ? <AlertTriangle className="w-4 h-4 text-amber-600" />
                   : <Clock className="w-4 h-4 text-primary" />}
                </div>
                <span className={cn("text-sm font-medium", statusColor)}>
                  {isRejected ? "Rejected" : isChangesRequested ? "Action Required" : "In Progress"}
                </span>
              </div>
            </div>

            {/* Admin Note / Rejection Reason */}
            {(adminNote || rejectionReason) && (
                <div className={cn("rounded-lg p-4 border flex items-start gap-3", statusBg, statusBorder)}>
                    <div className="mt-0.5">
                        {isRejected ? <XCircle className="w-5 h-5 text-destructive" /> : <AlertTriangle className="w-5 h-5 text-amber-600" />}
                    </div>
                    <div>
                        <h4 className={cn("text-sm font-semibold mb-1", statusColor)}>
                            {isRejected ? "Rejection Reason" : "Admin Note"}
                        </h4>
                        <p className="text-sm text-foreground/80">
                            {rejectionReason || adminNote}
                        </p>
                    </div>
                </div>
            )}

            {/* Progress Bar */}
            {!isRejected && (
                <div className="space-y-2">
                <div className="flex justify-between text-sm">
                    <span className="font-medium">{Math.round(progressPercentage)}% Complete</span>
                    <span className="text-muted-foreground">{currentStepIndex + 1}/{steps.length} steps</span>
                </div>
                <Progress value={progressPercentage} className={cn("h-2", isRejected ? "bg-destructive/20" : "")} indicatorClassName={isRejected ? "bg-destructive" : undefined} />
                </div>
            )}

            {/* Stepper */}
            <div className="relative pt-4">
              <div className="absolute top-9 left-0 right-0 h-0.5 bg-muted" />
              <div 
                className={cn("absolute top-9 left-0 h-0.5 transition-all duration-500 ease-out", isRejected ? "bg-destructive" : "bg-primary")}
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
                          ? cn("bg-white shadow-lg", isRejected ? "border-destructive shadow-destructive/20" : "border-primary shadow-primary/20")
                          : "bg-muted/50 border-muted",
                        isCurrent && "scale-110"
                      )}>
                        <step.icon className={cn(
                          "w-5 h-5",
                          isCompleted && "text-primary-foreground",
                          isCurrent && (isRejected ? "text-destructive" : "text-primary"),
                          isPending && "text-muted-foreground"
                        )} />
                      </div>
                      
                      <div className="mt-3 px-2">
                        <p className={cn(
                          "text-sm font-semibold",
                          isCompleted ? "text-primary" : 
                          isCurrent ? (isRejected ? "text-destructive" : "text-foreground") : 
                          "text-muted-foreground"
                        )}>
                          {step.label}
                        </p>
                        {(step.date || step.description) && (
                          <p className="text-xs text-muted-foreground mt-1">
                            {step.date ? (
                              <span className="flex items-center justify-center gap-1">
                                <Clock className="w-3 h-3" />
                                {step.date}
                              </span>
                            ) : step.description}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Status Details Card */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Status Card */}
        <Card className="lg:col-span-2 border-border/50 pt-6">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-primary/10 dark:bg-primary/30 flex items-center justify-center">
                <Clock className="w-5 h-5 text-primary dark:text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Review In Progress</h3>
                <CardDescription>Application ID: {applicationId}</CardDescription>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <h4 className="font-medium text-sm text-muted-foreground">WHAT&apos;S HAPPENING NOW</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3 h-3 text-green-600 dark:text-green-400" />
                  </div>
                  <span className="text-sm">Our team is verifying your credentials and documents</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 dark:bg-primary/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary dark:bg-primary/80 animate-pulse" />
                  </div>
                  <span className="text-sm">Background check and expertise validation</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-muted-foreground/50" />
                  </div>
                  <span className="text-sm text-muted-foreground">Final approval and onboarding</span>
                </li>
              </ul>
            </div>

            <div className="rounded-lg bg-primary/5 dark:bg-primary/10 p-4 border border-primary/20 dark:border-primary/20">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-primary dark:text-primary mt-0.5" />
                <div className="space-y-1">
                  <p className="text-sm font-medium">Notifications will be sent to:</p>
                  <p className="text-sm text-muted-foreground">abebe.bekele@example.com</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Timeline Card */}
        <Card className="border-border/50 pt-6">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Timeline</CardTitle>
            <CardDescription>Recent updates</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div className="flex gap-3 relative pl-6">
                <div className="absolute left-0 top-0 bottom-0 w-px bg-primary" />
                <div className="w-3 h-3 rounded-full bg-primary absolute left-[-1px] top-0" />
                <div>
                  <p className="text-sm font-medium">Application Submitted</p>
                  <p className="text-xs text-muted-foreground">Oct 24, 2023 • 14:30</p>
                  <p className="text-xs text-muted-foreground mt-1">Your application has been received</p>
                </div>
              </div>
              <div className="flex gap-3 relative pl-6">
                <div className="absolute left-0 top-0 bottom-0 w-px bg-muted" />
                <div className="w-3 h-3 rounded-full bg-muted absolute left-[-1px] top-0" />
                <div>
                  <p className="text-sm font-medium">Review Started</p>
                  <p className="text-xs text-muted-foreground">Oct 25, 2023 • 09:15</p>
                  <p className="text-xs text-muted-foreground mt-1">Initial screening completed</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Application Details */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Application Details</h3>
          
          <Dialog>
            <DialogTrigger asChild>
                <Button variant="ghost" size="sm" className="text-sm gap-1 hover:bg-primary/5 hover:text-primary">
                    View full application
                    <ChevronRight className="w-4 h-4" />
                </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold flex items-center gap-2">
                        <FileText className="w-6 h-6 text-primary" />
                        Full Application Details
                    </DialogTitle>
                    <DialogDescription>
                        Submitted on Oct 24, 2023 • Application ID: {applicationId}
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-6 mt-4">
                    {/* Basic Info */}
                    <div className="space-y-3">
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground border-b pb-1">Basic Information</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <p className="text-sm text-muted-foreground">Professional Headline</p>
                                <p className="font-medium">{applicationData?.headline || "Senior Mathematics Educator"}</p>
                            </div>
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Bio</p>
                            <p className="text-sm leading-relaxed mt-1">{applicationData?.bio || "Experienced mathematics educator with a passion for making complex concepts accessible to all students. Over 8 years of teaching experience in high school and university levels."}</p>
                        </div>
                    </div>

                    {/* Expertise */}
                    <div className="space-y-3">
                         <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground border-b pb-1">Expertise & Qualifications</h4>
                         <div>
                            <p className="text-sm text-muted-foreground mb-2">Subject Expertise</p>
                            <div className="flex flex-wrap gap-2">
                                {(applicationData?.expertise || [{value: "Mathematics"}, {value: "Physics"}]).map((expert, i) => (
                                    <Badge key={i} variant="secondary" className="px-3 py-1">{expert.value}</Badge>
                                ))}
                            </div>
                         </div>
                    </div>

                    {/* Documents */}
                     <div className="space-y-3">
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground border-b pb-1">Verification Documents</h4>
                        <div className="bg-muted/30 rounded-lg p-3 flex items-center justify-between border">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-red-100 dark:bg-red-900/20 flex items-center justify-center">
                                    <File className="w-5 h-5 text-red-600 dark:text-red-400" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium">{applicationData?.documentName || "Teaching_License_2023.pdf"}</p>
                                    <p className="text-xs text-muted-foreground capitalize">{applicationData?.documentType?.replace("_", " ") || "Teaching License"}</p>
                                </div>
                            </div>
                            <Button variant="outline" size="sm" className="h-8">View</Button>
                        </div>
                    </div>
                </div>

                <div className="mt-4 bg-muted/20 p-4 rounded-lg text-xs text-muted-foreground flex gap-2">
                    <div className="mt-0.5">🔒</div>
                    <p>This information is securely stored and only visible to authorized administrators.</p>
                </div>
            </DialogContent>
          </Dialog>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-border/50 hover:border-border transition-colors">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground mb-2">Professional Title</p>
              <p className="font-medium truncate">{applicationData?.headline || "Senior Mathematics Educator"}</p>
            </CardContent>
          </Card>
          
          <Card className="border-border/50 hover:border-border transition-colors">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground mb-2">Bio Length</p>
              <p className="font-medium">{applicationData?.bio?.length || 150} characters</p>
            </CardContent>
          </Card>
          
          <Card className="border-border/50 hover:border-border transition-colors">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground mb-2">Core Expertise</p>
              <div className="flex flex-wrap gap-1">
                 {(applicationData?.expertise?.slice(0, 2) || [{value: "Math"}, {value: "Physics"}]).map((expert, i) => (
                    <Badge key={i} variant="outline" className="rounded-md text-[10px]">{expert.value}</Badge>
                 ))}
                 {(applicationData?.expertise?.length || 0) > 2 && <Badge variant="outline" className="rounded-md text-[10px]">+{applicationData!.expertise!.length - 2}</Badge>}
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-border/50 hover:border-border transition-colors">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground mb-2">Documents</p>
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-primary" />
                <span className="font-medium text-sm truncate">{applicationData?.documentName || "Teaching_Certificate.pdf"}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t">
        <div className="space-y-1">
          <p className="text-sm font-medium">Have questions about your application?</p>
          <p className="text-sm text-muted-foreground">Our support team is here to help</p>
        </div>
        <div className="flex gap-3">
          <Link href="/student">
            <Button variant="outline" className="min-w-[140px]">
              Back to Dashboard
            </Button>
          </Link>
          <Button className="min-w-[140px] bg-primary hover:bg-primary/90">
            Contact Support
          </Button>
        </div>
      </div>
    </div>
  );
}