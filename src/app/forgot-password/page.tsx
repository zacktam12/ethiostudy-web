import { Suspense } from "react";
import LoginBanner from "../auth/login/LoginBanner";
import ForgotPasswordForm from "./ForgotPasswordForm";

export default function ForgotPasswordPage() {
  return (
    <div className="flex min-h-screen w-full">
      <LoginBanner />
      <Suspense fallback={<div className="w-full lg:w-1/2 flex items-center justify-center p-8"><div className="w-8 h-8 rounded-full border-4 border-primary border-t-transparent animate-spin"/></div>}>
        <ForgotPasswordForm />
      </Suspense>
    </div>
  );
}
