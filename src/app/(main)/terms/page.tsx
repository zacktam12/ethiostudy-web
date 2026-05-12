import React from "react";
import { FileText } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-gray-50 dark:bg-zinc-950 px-4 py-16">
      <div className="max-w-3xl w-full space-y-8 bg-white dark:bg-zinc-900 p-8 sm:p-12 rounded-3xl shadow-sm border border-gray-100 dark:border-zinc-800">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-12 h-12 bg-primary/10 flex items-center justify-center rounded-xl">
            <FileText className="h-6 w-6 text-primary" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
            Terms of Service
          </h1>
        </div>
        
        <div className="prose prose-gray dark:prose-invert max-w-none space-y-6 text-gray-600 dark:text-gray-400">
          <p>
            Welcome to EthioStudy. These Terms of Service outline the rules and regulations for the use of our educational platform.
          </p>
          <p>
            By accessing this website we assume you accept these terms and conditions. Do not continue to use EthioStudy if you do not agree to take all of the terms and conditions stated on this page.
          </p>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">License</h3>
          <p>
            Unless otherwise stated, EthioStudy and/or its licensors own the intellectual property rights for all material on EthioStudy. All intellectual property rights are reserved. You may access this from EthioStudy for your own personal use subjected to restrictions set in these terms and conditions.
          </p>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">User Content</h3>
          <p>
            In these terms and conditions, "Your User Content" shall mean any audio, video text, images or other material you choose to display on this Website. By displaying Your User Content, you grant EthioStudy a non-exclusive, worldwide irrevocable, sub licensable license to use, reproduce, adapt, publish, translate and distribute it in any and all media.
          </p>
          <p className="text-sm italic mt-8 text-gray-500">
            Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
        </div>

      </div>
    </div>
  );
}
