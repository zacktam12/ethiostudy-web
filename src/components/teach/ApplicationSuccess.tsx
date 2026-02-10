"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Check, CheckCircle2, LayoutDashboard, Search } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/features/auth/hooks/useAuth";

export function ApplicationSuccess() {
  const { user } = useAuth();
  const firstName = user?.name?.split(" ")[0] || "Educator";

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4">
      <Card className="max-w-xl w-full text-center shadow-lg border-border/60">
        <CardContent className="pt-12 pb-8 px-8 space-y-8">
          
          {/* Success Icon */}
          <div className="relative mx-auto w-24 h-24 mb-6">
             <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping opacity-75" />
             <div className="relative bg-primary text-primary-foreground w-24 h-24 rounded-full flex items-center justify-center shadow-xl shadow-primary/30">
                <Check className="w-12 h-12 stroke-[3]" />
             </div>
          </div>

          {/* Text Content */}
          <div className="space-y-4">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              Thank you for applying,<br />
              <span className="text-primary">{firstName}!</span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-md mx-auto">
              Your application to join the EthioStudy educator community has been received. 
              Our team is currently reviewing your documents. You will be notified via email within <span className="text-blue-600 font-semibold">3-5 business days</span> regarding your status.
            </p>
          </div>

          
          <div className="border-2 border-dashed border-border rounded-xl p-8 bg-muted/20 max-w-sm mx-auto">
             <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-full border-2 border-muted-foreground/30 flex items-center justify-center mb-1">
                    <CheckCircle2 className="w-6 h-6 text-muted-foreground/50" />
                </div>
                
                {/* Progress Dots */}
                <div className="flex gap-2 mb-2">
                   <div className="w-8 h-1.5 bg-primary rounded-full" />
                   <div className="w-8 h-1.5 bg-muted-foreground/20 rounded-full" />
                   <div className="w-8 h-1.5 bg-muted-foreground/20 rounded-full" />
                </div>
                
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
                    Review Phase: Step 1 of 3
                </p>
             </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
             <Link href="/student/dashboard" className="w-full sm:w-auto">
                <Button className="w-full sm:w-auto min-w-[200px] h-11 text-base shadow-lg shadow-primary/20">
                    <LayoutDashboard className="w-4 h-4 mr-2" />
                    Return to Dashboard
                </Button>
             </Link>
             
             <Link href="/courses" className="w-full sm:w-auto">
                <Button variant="secondary" className="w-full sm:w-auto min-w-[180px] h-11 text-base bg-muted/50 hover:bg-muted">
                    <Search className="w-4 h-4 mr-2" />
                    Browse Courses
                </Button>
             </Link>
          </div>

        </CardContent>

        <CardFooter className="flex flex-col items-center border-t bg-muted/5 p-6 space-y-4">
           <div className="text-sm text-muted-foreground text-center">
              Need help? <Link href="/support" className="text-primary hover:underline">Visit our Help Center</Link> or <Link href="/contact" className="text-primary hover:underline">Contact Support</Link>
           </div>
           <p className="text-[10px] text-muted-foreground/60 font-semibold uppercase tracking-widest">
              Powered by EthioStudy Global
           </p>
        </CardFooter>
      </Card>
    </div>
  );
}
