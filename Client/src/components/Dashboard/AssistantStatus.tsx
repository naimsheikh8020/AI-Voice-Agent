import { AlertCircle, Check } from "lucide-react";
import type { DashboardUser } from "../../types/dashboard";

interface AssistantStatusProps {
  user: DashboardUser;
}

export default function AssistantStatus({ user }: AssistantStatusProps) {
  const active = user.geminiStatus === "active";
  const ready = user.isSetUpComplete;

  return (
    <section className="flex flex-col justify-between gap-6 rounded-xl border border-white/[0.08] bg-[#111114] p-6 sm:flex-row sm:items-center sm:p-7">
      <div>
        <div className="mb-4 flex items-center gap-2">
          <span
            className={`size-2 rounded-full ${
              active ? "bg-emerald-400" : "bg-amber-400"
            }`}
          />
          <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
            {active
              ? "AI engine operational"
              : "AI engine requires attention"}
          </span>
        </div>
        <h2 className="text-2xl font-semibold tracking-tight">
          {user.assistantName}
        </h2>
        <p className="mt-2 text-sm text-zinc-500">
          Your AI assistant for {user.businessName}.
        </p>
      </div>

      <div className="flex items-center gap-3 border-t border-white/[0.07] pt-5 sm:border-l sm:border-t-0 sm:pl-7 sm:pt-0">
        <div
          className={`flex size-11 items-center justify-center rounded-lg ${
            ready ? "bg-emerald-400/10" : "bg-amber-400/10"
          }`}
        >
          {ready ? (
            <Check size={20} className="text-emerald-400" />
          ) : (
            <AlertCircle size={20} className="text-amber-400" />
          )}
        </div>
        <div>
          <p className="text-xs font-medium text-white">
            {ready ? "Ready to use" : "Setup required"}
          </p>
          <p className="mt-1 text-[11px] text-zinc-500">
            Assistant configuration
          </p>
        </div>
      </div>
    </section>
  );
}