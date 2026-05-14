import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { 
  CheckCircle2, 
  ShieldCheck, 
  Video, 
  Mic, 
  AlertCircle,
  FileText,
  Clock,
  ArrowRight,
  HelpCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Teacher Guidelines | EthioStudy",
  description: "Important requirements and quality standards for EthioStudy instructors.",
};

export default function TeacherGuidelinesPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Concise Hero Section */}
      <section className="bg-primary/5 py-16 border-b border-border/50">
        <div className="container px-4 mx-auto text-center">
          <Badge variant="outline" className="mb-4 px-4 py-1 text-primary border-primary/30 bg-primary/5 rounded-full font-semibold">
            Instructor Standards
          </Badge>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-foreground mb-4">
            Teaching Guidelines
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg leading-relaxed">
            Everything you need to know about getting verified and maintaining high-quality courses on EthioStudy.
          </p>
        </div>
      </section>

      <div className="container px-4 mx-auto py-16">
        <div className="max-w-4xl mx-auto space-y-16">
          
          {/* 1. Verification Requirements */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <ShieldCheck className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-2xl font-bold">Verification Requirements</h2>
            </div>
            
            <Card className="border-border/60 shadow-sm overflow-hidden">
              <div className="bg-amber-50 dark:bg-amber-950/20 px-6 py-3 border-b border-amber-100 dark:border-amber-900/30 flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                <span className="text-sm font-semibold text-amber-800 dark:text-amber-300">Mandatory for all instructors</span>
              </div>
              <CardContent className="p-6">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h3 className="font-bold text-lg">Accepted Documents</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-primary mt-1 shrink-0" />
                        <span>University Degree or Diploma</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-primary mt-1 shrink-0" />
                        <span>Professional Teaching License</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-primary mt-1 shrink-0" />
                        <span>Relevant Professional Certificates</span>
                      </li>
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-bold text-lg">File Standards</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-primary mt-1 shrink-0" />
                        <span>High-resolution scan or clear photo</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-primary mt-1 shrink-0" />
                        <span>PDF, JPG, or PNG formats only</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-primary mt-1 shrink-0" />
                        <span>Maximum file size: 5MB</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* 2. Content Quality Standards */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Video className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-2xl font-bold">Content Quality Standards</h2>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-6">
              <Card className="border-border/60 bg-muted/30 pt-6">
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2">
                    <Video className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg">Video Quality</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  <ul className="space-y-2">
                    <li>• HD resolution (720p or 1080p)</li>
                    <li>• Good lighting</li>
                    <li>• Steady camera</li>
                    <li>• Professional background</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border/60 bg-muted/30 pt-6">
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2">
                    <Mic className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg">Audio Quality</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  <ul className="space-y-2">
                    <li>• No background noise or echo</li>
                    <li>• Consistent volume levels</li>
                    <li>• Use a dedicated microphone if possible</li>
                    <li>• Synchronized audio and video</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* 3. Prohibited Content */}
          <section className="bg-destructive/5 rounded-3xl p-8 border border-destructive/10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center">
                <AlertCircle className="h-6 w-6 text-destructive" />
              </div>
              <h2 className="text-2xl font-bold text-destructive">Strictly Prohibited</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-4">
              {[
                "Plagiarism or unauthorized content",
                "Political or religious promotion",
                "External links in course videos",
                "Asking students for direct payments",
                "Inappropriate language or imagery",
                "Low-quality AI-generated voices"
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-2 text-foreground font-medium">
                  <div className="w-1.5 h-1.5 rounded-full bg-destructive/40" />
                  {item}
                </div>
              ))}
            </div>
          </section>

          {/* 4. Timeline & Next Steps */}
          <section className="bg-muted/50 rounded-3xl p-8 border border-border/50">
            <div className="flex flex-col md:flex-row gap-8 items-center justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-primary font-bold">
                  <Clock className="h-5 w-5" />
                  <span>Approval Timeline</span>
                </div>
                <p className="text-muted-foreground max-w-md">
                  Initial teacher applications are reviewed within <strong>24-48 hours</strong>. Once approved, you can start creating your first course.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                <Button size="lg" className="rounded-xl px-8 font-bold" asChild>
                  <Link href="/teacher-apply">
                    Apply Now <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="rounded-xl px-8 font-bold" asChild>
                  <Link href="/help-center">
                    <HelpCircle className="mr-2 h-4 w-4" />
                    Help Center
                  </Link>
                </Button>
              </div>
            </div>
          </section>

        </div>
      </div>

      <footer className="py-12 border-t border-border/50 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} EthioStudy. All teacher submissions are subject to manual review.</p>
      </footer>
    </div>
  );
}
