import type { AuthMode } from "../../types/auth-ui";

interface AuthModeSwitchProps {
  mode: AuthMode;
  otpSent: boolean;
  onChangeMode: (mode: AuthMode) => void;
}

export default function AuthModeSwitch({
  mode,
  otpSent,
  onChangeMode,
}: AuthModeSwitchProps) {
  if (mode === "forgot" && otpSent) return null;

  if (mode === "forgot") {
    return (
      <p className="mt-6 text-center text-sm text-slate-400 sm:mt-7">
        Remember your password?
        <button
          type="button"
          onClick={() => onChangeMode("login")}
          className="ml-1 font-medium text-pink-500 hover:text-pink-400"
        >
          Sign in
        </button>
      </p>
    );
  }

  const isLogin = mode === "login";

  return (
    <p className="mt-6 text-center text-sm text-slate-400 sm:mt-7">
      {isLogin ? "Don't have an account?" : "Already have an account?"}
      <button
        type="button"
        onClick={() => onChangeMode(isLogin ? "register" : "login")}
        className="ml-1 font-medium text-pink-500 transition hover:text-pink-400"
      >
        {isLogin ? "Sign up" : "Sign in"}
      </button>
    </p>
  );
}
