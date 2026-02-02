import LoginBanner from "./LoginBanner";
import LoginForm from "./LoginForm";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen w-full">
      <LoginBanner />
      <LoginForm />
    </div>
  );
}
