import { ArrowLeft } from "lucide-react";
import type { AuthMode } from "../../types/auth-ui";

interface AuthHeaderProps {
  mode: AuthMode;
  otpSent: boolean;
  onBackToLogin: () => void;
}

export default function AuthHeader({
  mode,
  otpSent,
  onBackToLogin,
}: AuthHeaderProps) {
  const heading =
    mode === "login"
      ? "Welcome back"
      : mode === "register"
        ? "Create an account"
        : otpSent
          ? "Verify OTP"
          : "Forgot password?";
  const description =
    mode === "login"
      ? "Enter your details to access your account."
      : mode === "register"
        ? "Start your journey with us today."
        : otpSent
          ? "Enter the OTP sent to your email and create a new password."
          : "Enter your email address and we'll send you a 6-digit OTP.";

  return (
    <div className="mb-7 text-center sm:mb-8">
      {mode === "forgot" && (
        <button
          type="button"
          onClick={onBackToLogin}
          className="mb-6 flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
        >
          <ArrowLeft size={16} />
          Back to login
        </button>
      )}
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
        {heading}
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-400">
        {description}
      </p>
    </div>
  );
}
