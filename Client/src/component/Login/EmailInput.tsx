import { Mail } from "lucide-react";

interface EmailInputProps {
  value: string;
  onChange: (value: string) => void;
  readOnly?: boolean;
}

export default function EmailInput({
  value,
  onChange,
  readOnly = false,
}: EmailInputProps) {
  return (
    <div>
      <label htmlFor="email" className="mb-2 block text-sm font-medium">
        Email address
      </label>
      <div className="flex min-w-0 items-center gap-3 rounded-lg border border-slate-700 px-4 transition focus-within:border-pink-500">
        <Mail size={18} className="shrink-0 text-slate-500" />
        <input
          id="email"
          name="email"
          type="email"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="you@example.com"
          autoComplete="email"
          required
          readOnly={readOnly}
          className="w-full min-w-0 bg-transparent py-3 text-base outline-none placeholder:text-slate-600 read-only:cursor-not-allowed read-only:opacity-60"
        />
      </div>
    </div>
  );
}
