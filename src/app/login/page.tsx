import { Suspense } from "react";
import LoginForm from "./login-form";

export const metadata = { title: "Sign In" };

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="flex min-h-[70vh] items-center justify-center">Loading...</div>}>
      <LoginForm />
    </Suspense>
  );
}
