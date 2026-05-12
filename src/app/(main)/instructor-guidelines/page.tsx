import React from "react";
import { BookOpenCheck } from "lucide-react";

export default function InstructorGuidelinesPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-gray-50 dark:bg-zinc-950 px-4 py-16">
      <div className="max-w-2xl w-full text-center space-y-8 bg-white dark:bg-zinc-900 p-10 sm:p-16 rounded-3xl shadow-sm border border-gray-100 dark:border-zinc-800">
        <div className="mx-auto w-16 h-16 bg-primary/10 flex items-center justify-center rounded-2xl mb-6">
          <BookOpenCheck className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white">
          Instructor Guidelines
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-lg mx-auto leading-relaxed">
          We are currently updating our comprehensive instructor guidelines to ensure the highest quality of education on our platform. Please check back soon for detailed information on course creation and teaching best practices.
        </p>
      </div>
    </div>
  );
}
