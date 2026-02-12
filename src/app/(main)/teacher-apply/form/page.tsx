"use client";

import { TeacherApplicationForm } from "@/components/teach/TeacherApplicationForm";
import { AuthGuard } from "@/features/auth/components/AuthGuard";

export default function TeachApplyFormPage() {
  return (
    <AuthGuard>
      <div className="container mx-auto max-w-6xl py-10">
        <TeacherApplicationForm />
      </div>
    </AuthGuard>
  );
}
