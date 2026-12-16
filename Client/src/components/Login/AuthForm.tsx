import { ArrowRight } from "lucide-react";
import type { FormEvent } from "react";
import type { AuthMode } from "../../types/auth-ui";
import AuthError from "./AuthError";
import EmailInput from "./EmailInput";
import ForgotPasswordForm from "./ForgotPasswordForm";
import NameInput from "./NameInput";
import PasswordInput from "./PasswordInput";

interface AuthFormProps {
  mode: AuthMode;
  otpSent: boolean;
  email: string;
  onEmailChange: (email: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onForgotPassword: () => void;
  onResendOtp: () => void;
  passwordVisible: boolean;
  onTogglePassword: () => void;
  isPending: boolean;
  isForgotPasswordPending: boolean;
  isResetPasswordPending: boolean;
  errorMessage: string | null;
  otpSentSuccessfully: boolean;
}

export default function AuthForm({
  mode,
  otpSent,
  email,
  onEmailChange,
  onSubmit,
  onForgotPassword,
  onResendOtp,
  passwordVisible,
  onTogglePassword,
  isPending,
  isForgotPasswordPending,
  isResetPasswordPending,
  errorMessage,
  otpSentSuccessfully,
}: AuthFormProps) {
  const isLogin = mode === "login";
  const isRegister = mode === "register";
  const isForgot = mode === "forgot";
  const submitLabel = isLogin
    ? isPending
      ? "Signing in..."
      : "Sign in"
    : isRegister
      ? isPending
        ? "Creating account..."
        : "Create account"
      : isForgotPasswordPending
        ? "Sending OTP..."
        : isResetPasswordPending
          ? "Resetting password..."
          : otpSent
            ? "Reset password"
            : "Send OTP";

  return (
    <form onSubmit={onSubmit} className="space-y-4 sm:space-y-5">
      {isRegister && <NameInput />}
      <EmailInput
        value={email}
        onChange={onEmailChange}
        readOnly={isForgot && otpSent}
      />
      {isForgot ? (
        <ForgotPasswordForm
          otpSent={otpSent}
          passwordVisible={passwordVisible}
          onTogglePassword={onTogglePassword}
          onResendOtp={onResendOtp}
          isResending={isForgotPasswordPending}
        />
      ) : (
        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <label htmlFor="password" className="text-sm font-medium">
              Password
            </label>
            {isLogin && (
              <button
                type="button"
                onClick={onForgotPassword}
                className="text-xs text-pink-500 transition hover:text-pink-400"
              >
                Forgot password?
              </button>
            )}
          </div>
          <PasswordInput
            id="password"
            name="password"
            label=""
            placeholder="Enter your password"
            autoComplete={isRegister ? "new-password" : "current-password"}
            visible={passwordVisible}
            onToggleVisibility={onTogglePassword}
          />
        </div>
      )}
      {errorMessage && <AuthError message={errorMessage} />}
      {isForgot && otpSentSuccessfully && otpSent && (
        <p
          role="status"
          className="rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-300"
        >
          OTP sent successfully. Please check your email.
        </p>
      )}
      <button
        type="submit"
        disabled={isPending}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-pink-600 py-3 font-medium text-white shadow-lg shadow-pink-950/30 transition duration-300 hover:bg-pink-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {submitLabel}
        <ArrowRight size={18} />
      </button>
    </form>
  );
}
