import { Eye, EyeOff, LockKeyhole } from "lucide-react";

interface PasswordInputProps {
  id: string;
  name: string;
  label?: string;
  placeholder: string;
  autoComplete: string;
  visible: boolean;
  onToggleVisibility: () => void;
  minLength?: number;
}

export default function PasswordInput({
  id,
  name,
  label,
  placeholder,
  autoComplete,
  visible,
  onToggleVisibility,
  minLength = 8,
}: PasswordInputProps) {
  return (
    <div>
      {label && (
        <label htmlFor={id} className="mb-2 block text-sm font-medium">
          {label}
        </label>
      )}
      <div className="flex min-w-0 items-center gap-3 rounded-lg border border-slate-700 px-4 transition focus-within:border-pink-500">
        <LockKeyhole size={18} className="shrink-0 text-slate-500" />
        <input
          id={id}
          name={name}
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          autoComplete={autoComplete}
          minLength={minLength}
          required
          className="w-full min-w-0 bg-transparent py-3 text-base outline-none placeholder:text-slate-600"
        />
        <button
          type="button"
          onClick={onToggleVisibility}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          className="shrink-0 text-slate-500 transition hover:text-white"
        >
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  );
}
