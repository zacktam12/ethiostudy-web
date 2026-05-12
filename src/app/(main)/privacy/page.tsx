import React from "react";
import { Shield } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-gray-50 dark:bg-zinc-950 px-4 py-16">
      <div className="max-w-3xl w-full space-y-8 bg-white dark:bg-zinc-900 p-8 sm:p-12 rounded-3xl shadow-sm border border-gray-100 dark:border-zinc-800">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-12 h-12 bg-primary/10 flex items-center justify-center rounded-xl">
            <Shield className="h-6 w-6 text-primary" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
            Privacy Policy
          </h1>
        </div>
        
        <div className="prose prose-gray dark:prose-invert max-w-none space-y-6 text-gray-600 dark:text-gray-400">
          <p>
            At EthioStudy, accessible from our platform, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by EthioStudy and how we use it.
          </p>
          <p>
            If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us.
          </p>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">Information We Collect</h3>
          <p>
            The personal information that you are asked to provide, and the reasons why you are asked to provide it, will be made clear to you at the point we ask you to provide your personal information.
          </p>
          <p>
            If you contact us directly, we may receive additional information about you such as your name, email address, phone number, the contents of the message and/or attachments you may send us, and any other information you may choose to provide.
          </p>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">How We Use Your Information</h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>Provide, operate, and maintain our website</li>
            <li>Improve, personalize, and expand our website</li>
            <li>Understand and analyze how you use our website</li>
            <li>Develop new products, services, features, and functionality</li>
            <li>Communicate with you, either directly or through one of our partners</li>
          </ul>
          <p className="text-sm italic mt-8 text-gray-500">
            Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
        </div>

      </div>
    </div>
  );
}
