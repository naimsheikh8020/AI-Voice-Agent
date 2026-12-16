import { LockKeyhole } from "lucide-react";

export default function OtpInput() {
  return (
    <div>
      <label htmlFor="otp" className="mb-2 block text-sm font-medium">
        Verification OTP
      </label>
      <div className="flex items-center gap-3 rounded-lg border border-slate-700 px-4 transition focus-within:border-pink-500">
        <LockKeyhole size={18} className="shrink-0 text-slate-500" />
        <input
          id="otp"
          name="otp"
          type="text"
          inputMode="numeric"
          pattern="[0-9]{6}"
          maxLength={6}
          placeholder="Enter 6-digit OTP"
          autoComplete="one-time-code"
          required
          className="w-full min-w-0 bg-transparent py-3 text-base outline-none placeholder:text-slate-600"
        />
      </div>
    </div>
  );
}
