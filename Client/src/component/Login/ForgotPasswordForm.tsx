import PasswordInput from "./PasswordInput";
import OtpInput from "./OtpInput";

interface ForgotPasswordFormProps {
  otpSent: boolean;
  passwordVisible: boolean;
  onTogglePassword: () => void;
  onResendOtp: () => void;
  isResending: boolean;
}

export default function ForgotPasswordForm({
  otpSent,
  passwordVisible,
  onTogglePassword,
  onResendOtp,
  isResending,
}: ForgotPasswordFormProps) {
  if (!otpSent) return null;

  return (
    <>
      <OtpInput />
      <PasswordInput
        id="newPassword"
        name="newPassword"
        label="New password"
        placeholder="Enter new password"
        autoComplete="new-password"
        visible={passwordVisible}
        onToggleVisibility={onTogglePassword}
      />
      <p className="text-center text-sm text-slate-400">
        Didn't receive the OTP?
        <button
          type="button"
          onClick={onResendOtp}
          disabled={isResending}
          className="ml-1 font-medium text-pink-500 transition hover:text-pink-400 disabled:opacity-50"
        >
          {isResending ? "Sending..." : "Resend OTP"}
        </button>
      </p>
    </>
  );
}
