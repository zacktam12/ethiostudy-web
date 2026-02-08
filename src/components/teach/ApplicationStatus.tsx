import { CheckCircle2, Circle, Clock, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ApplicationStatusProps {
  status: "submitted" | "under_review" | "approved" | "rejected";
}

export function ApplicationStatus({ status }: ApplicationStatusProps) {
  const steps = [
    {
      id: "submitted",
      label: "Application Submitted",
      description: "Your application was received successfully",
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      icon: CheckCircle2,
      activeColor: "text-green-600",
      bgColor: "bg-green-100",
      lineColor: "bg-green-600",
    },
    {
      id: "under_review",
      label: "Under Review",
      description: "Hiring manager reviewing your application",
      date: new Date().toLocaleDateString("en-US", {
         month: "short",
         day: "numeric",
         year: "numeric",
         hour: "2-digit",
         minute: "2-digit",
       }), // Ideally this would be dynamic or pending
      icon: Clock, // Changed from Eye to Clock to match "Waiting" feel, or use Eye if strictly following image
      activeColor: "text-emerald-600",
      bgColor: "bg-emerald-100",
      lineColor: "bg-emerald-600",
    },
    {
      id: "decision", // Generic ID for final state
      label: "Final Decision",
      description: "You've been hired!",
      date: null,
      icon: CheckCircle2,
      activeColor: "text-green-600",
      bgColor: "bg-green-100",
      lineColor: "bg-gray-200", // Last item doesn't need a line after it, but handling logic below
    },
  ];

  // Determine current step index for logic
  const currentStepIndex = status === "submitted" ? 0 
                         : status === "under_review" ? 1 
                         : status === "approved" ? 2 
                         : 2; // Default to last for now

  return (
    <div className="max-w-md mx-auto w-full bg-white rounded-xl shadow-sm border border-border/50 overflow-hidden">
      <div className="p-4 border-b border-border/50 flex justify-between items-center bg-muted/20">
        <div>
          <h3 className="font-semibold text-lg">Job Application</h3>
          <p className="text-muted-foreground text-sm">Application Timeline</p>
        </div>
      </div>

      <div className="p-6">
        {/* Banner for current status */}
        <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 flex gap-4 mb-8">
           <div className="h-10 w-10 shrink-0 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
             <Clock className="w-5 h-5" />
           </div>
           <div>
             <h4 className="font-semibold text-blue-900">Application Submitted</h4>
             <p className="text-blue-700 text-sm">Your application is in the queue.</p>
           </div>
        </div>

        {/* Timeline */}
        <div className="relative space-y-0">
          {steps.map((step, index) => {
            const isCompleted = index <= currentStepIndex;
            const isCurrent = index === currentStepIndex;
            const isLast = index === steps.length - 1;

            return (
              <div key={index} className="relative pl-12 pb-8 last:pb-0">
                {/* Vertical Line */}
                {!isLast && (
                  <div
                    className={cn(
                      "absolute left-[19px] top-8 bottom-0 w-0.5",
                      index < currentStepIndex ? "bg-green-500" : "bg-gray-200"
                    )}
                  />
                )}

                {/* Icon Circle */}
                <div
                  className={cn(
                    "absolute left-0 top-0 h-10 w-10 rounded-full flex items-center justify-center z-10",
                    isCompleted
                      ? step.activeColor.replace("text-", "bg-").replace("600", "500") + " text-white"
                      : "bg-gray-100 text-gray-400"
                  )}
                >
                  <step.icon className="w-5 h-5" />
                </div>

                {/* Content */}
                <div className={cn("flex flex-col", isCompleted ? "opacity-100" : "opacity-60")}>
                  <h4 className="font-bold text-base leading-none mb-1.5">{step.label}</h4>
                  <p className="text-muted-foreground text-sm mb-1">{step.description}</p>
                  {step.date && <p className="text-xs text-muted-foreground">{step.date}</p>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
       <div className="p-4 bg-muted/20 border-t border-border/50 text-center">
         <p className="text-xs text-muted-foreground">Reference ID: #APP-{Math.floor(Math.random() * 100000)}</p>
       </div>
    </div>
  );
}
