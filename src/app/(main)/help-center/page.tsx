import React from "react";
import { HelpCircle } from "lucide-react";

export default function HelpCenterPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-gray-50 dark:bg-zinc-950 px-4 py-16">
      <div className="max-w-2xl w-full text-center space-y-8 bg-white dark:bg-zinc-900 p-10 sm:p-16 rounded-3xl shadow-sm border border-gray-100 dark:border-zinc-800">
        <div className="mx-auto w-16 h-16 bg-primary/10 flex items-center justify-center rounded-2xl mb-6">
          <HelpCircle className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white">
          Help Center
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-lg mx-auto leading-relaxed">
          Our Help Center is under construction. Soon you will find answers to frequently asked questions, tutorials, and ways to contact our support team.
        </p>
      </div>
    </div>
  );
}
