import { useState } from "react";
import type { FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { isAxiosError } from "axios";
import {
  AuthForm,
  AuthHeader,
  AuthLayout,
  AuthModeSwitch,
  GoogleLoginButton,
} from "../components/Login";
import { useForgotPassword } from "../hooks/auth/useForgotPassword";
import { useLogin } from "../hooks/auth/useLogin";
import { useRegister } from "../hooks/auth/useRegister";
import { useResetPassword } from "../hooks/auth/useResetPassword";
import { getAuthErrorMessage } from "../lib/authError";
import type { AuthMode } from "../types/auth-ui";

function getForgotPasswordErrorMessage(error: unknown): string {
  if (!isAxiosError<{ message?: string }>(error)) {
    return "Something went wrong. Please try again.";
  }
  if (!error.response) {
    return "Unable to connect. Check your internet connection and try again.";
  }
  if (error.response.status === 404) {
    return "Email not found.";
  }
  if (error.response.status >= 500) {
    return "Server error. Please try again later.";
  }
  return (
    error.response.data?.message ??
    "Unable to send the OTP. Please try again."
  );
}

export default function Login() {
  const [mode, setMode] = useState<AuthMode>("login");
  const [showPassword, setShowPassword] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [email, setEmail] = useState("");

  const loginMutation = useLogin();
  const registerMutation = useRegister();
  const forgotMutation = useForgotPassword();
  const resetMutation = useResetPassword();

  const resetForgotState = () => {
    setOtpSent(false);
    forgotMutation.reset();
    resetMutation.reset();
  };

  const changeMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setEmail("");
    resetForgotState();
    setShowPassword(false);
    loginMutation.reset();
    registerMutation.reset();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const submittedEmail = String(formData.get("email") ?? "");
    setEmail(submittedEmail);

    if (mode === "login") {
      loginMutation.mutate({
        email: submittedEmail,
        password: String(formData.get("password") ?? ""),
      });
      return;
    }
    if (mode === "register") {
      registerMutation.mutate({
        name: String(formData.get("name") ?? ""),
        email: submittedEmail,
        password: String(formData.get("password") ?? ""),
      });
      return;
    }
    if (!otpSent) {
      forgotMutation.mutate(
        { email: submittedEmail },
        { onSuccess: () => setOtpSent(true) }
      );
      return;
    }
    resetMutation.mutate(
      {
        email: submittedEmail,
        otp: String(formData.get("otp") ?? ""),
        newPassword: String(formData.get("newPassword") ?? ""),
      },
      { onSuccess: () => changeMode("login") }
    );
  };

  const handleResendOtp = () => {
    if (!email) return;
    forgotMutation.mutate(
      { email },
      { onSuccess: () => resetMutation.reset() }
    );
  };

  const activeError =
    mode === "login"
      ? loginMutation.error
      : mode === "register"
        ? registerMutation.error
        : forgotMutation.error ?? resetMutation.error;
  const errorMessage = activeError
    ? mode === "forgot" && forgotMutation.error
      ? getForgotPasswordErrorMessage(forgotMutation.error)
      : getAuthErrorMessage(activeError)
    : null;
  const isPending =
    (mode === "login" && loginMutation.isPending) ||
    (mode === "register" && registerMutation.isPending) ||
    (mode === "forgot" &&
      (forgotMutation.isPending || resetMutation.isPending));

  return (
    <AuthLayout>
      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={{ opacity: 0, x: 15 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -15 }}
          transition={{ duration: 0.2 }}
        >
          <AuthHeader
            mode={mode}
            otpSent={otpSent}
            onBackToLogin={() => changeMode("login")}
          />
          {mode !== "forgot" && (
            <>
              <GoogleLoginButton />
              <div className="my-6 flex items-center gap-3 sm:gap-4">
                <div className="h-px flex-1 bg-slate-800" />
                <span className="shrink-0 text-[10px] text-slate-500 sm:text-xs">
                  OR CONTINUE WITH EMAIL
                </span>
                <div className="h-px flex-1 bg-slate-800" />
              </div>
            </>
          )}
          <AuthForm
            mode={mode}
            otpSent={otpSent}
            email={email}
            onEmailChange={setEmail}
            onSubmit={handleSubmit}
            onForgotPassword={() => changeMode("forgot")}
            onResendOtp={handleResendOtp}
            passwordVisible={showPassword}
            onTogglePassword={() => setShowPassword((visible) => !visible)}
            isPending={isPending}
            isForgotPasswordPending={forgotMutation.isPending}
            isResetPasswordPending={resetMutation.isPending}
            errorMessage={errorMessage}
            otpSentSuccessfully={forgotMutation.isSuccess}
          />
          <AuthModeSwitch
            mode={mode}
            otpSent={otpSent}
            onChangeMode={changeMode}
          />
        </motion.div>
      </AnimatePresence>
    </AuthLayout>
  );
}
