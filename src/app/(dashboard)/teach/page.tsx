"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, DollarSign, Globe2, Trophy } from "lucide-react";

export default function TeachIntroPage() {
  return (
    <div className="container max-w-5xl pb-10 mx-auto">
      
      {/* Hero */}
      <div className="mx-auto max-w-2xl text-center space-y-4 mb-12">
        <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
          Become an Instructor
        </h1>
        <p className="text-lg text-muted-foreground">
          Share your expertise, inspire learners, and earn income by teaching
          what you know best.
        </p>
      </div>

      {/* Benefits */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20">
        <Card className="border-none shadow-none pt-6">
          <CardContent className="flex flex-col items-center text-center gap-4 p-0">
            <Globe2 className="h-8 w-8 text-primary" />
            <h3 className="text-lg font-semibold">Reach learners worldwide</h3>
            <p className="text-sm text-muted-foreground max-w-xs">
              Teach students from different countries and cultures on one platform.
            </p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-none pt-6">
          <CardContent className="flex flex-col items-center text-center gap-4 p-0">
            <DollarSign className="h-8 w-8 text-primary" />
            <h3 className="text-lg font-semibold">Earn on your terms</h3>
            <p className="text-sm text-muted-foreground max-w-xs">
              Get paid for every enrollment and grow your income over time.
            </p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-none pt-6">
          <CardContent className="flex flex-col items-center text-center gap-4 p-0">
            <Trophy className="h-8 w-8 text-primary" />
            <h3 className="text-lg font-semibold">Build your reputation</h3>
            <p className="text-sm text-muted-foreground max-w-xs">
              Establish yourself as an expert and grow your professional brand.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Requirements + CTA */}
      <div className="flex flex-col items-center gap-8">
        <div className="text-center space-y-4">
          <h4 className="text-base font-semibold">
            What you need to apply
          </h4>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              Teaching experience
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              Valid ID or certification
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              High-quality content
            </span>
          </div>
        </div>

        <Link href="/dashboard/teach/apply">
          <Button size="lg" className="px-10 h-12 text-base">
            Start your application
          </Button>
        </Link>
      </div>
    </div>
  );
}
