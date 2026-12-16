import { motion } from "motion/react";
import type { DashboardUser } from "../../types/dashboard";
import Section from "./Section";

interface UsageSectionProps {
  user: DashboardUser;
  usagePercent: number;
  remainingMessages: number;
}

export default function UsageSection({
  user,
  usagePercent,
  remainingMessages,
}: UsageSectionProps) {
  return (
    <Section
      title="Message usage"
      description="Your current billing cycle consumption."
    >
      <div className="flex items-end justify-between">
        <div>
          <p className="text-3xl font-semibold tracking-tight">
            {user.totalMessages.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-zinc-500">Messages used</p>
        </div>
        <p className="text-xs text-zinc-500">
          of {user.requestLimit.toLocaleString()}
        </p>
      </div>
      <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/[0.07]">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${usagePercent}%` }}
          transition={{ duration: 0.8 }}
          className="h-full rounded-full bg-pink-500"
        />
      </div>
      <div className="mt-3 flex justify-between text-xs">
        <span className="text-zinc-500">{usagePercent.toFixed(1)}% consumed</span>
        <span className="text-emerald-400">
          {remainingMessages.toLocaleString()} remaining
        </span>
      </div>
    </Section>
  );
}
