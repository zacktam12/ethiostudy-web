import { Suspense } from "react";
import LoginBanner from "./LoginBanner";
import LoginForm from "./LoginForm";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen w-full">
      <LoginBanner />
      <Suspense fallback={<div className="w-full lg:w-1/2 flex items-center justify-center p-8"><div className="w-8 h-8 rounded-full border-4 border-primary border-t-transparent animate-spin"/></div>}>
        <LoginForm />
      </Suspense>
    </div>
  );
}
