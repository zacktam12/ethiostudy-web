import RegisterBanner from "./RegisterBanner";
import RegisterForm from "./RegisterForm";

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen w-full">
      <RegisterBanner />
      <RegisterForm />
    </div>
  );
}
