import { User } from "lucide-react";

export default function NameInput() {
  return (
    <div>
      <label htmlFor="name" className="mb-2 block text-sm font-medium">
        Full name
      </label>
      <div className="flex min-w-0 items-center gap-3 rounded-lg border border-slate-700 px-4 transition focus-within:border-pink-500">
        <User size={18} className="shrink-0 text-slate-500" />
        <input
          id="name"
          name="name"
          type="text"
          placeholder="John Doe"
          autoComplete="name"
          required
          className="w-full min-w-0 bg-transparent py-3 text-base outline-none placeholder:text-slate-600"
        />
      </div>
    </div>
  );
}
