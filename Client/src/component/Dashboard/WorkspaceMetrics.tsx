import { CreditCard, FileText, MessageSquare, Zap } from "lucide-react";
import type { DashboardUser } from "../../types/dashboard";
import StatCard from "./StatCard";

interface WorkspaceMetricsProps {
  user: DashboardUser;
  remainingMessages: number;
}

export default function WorkspaceMetrics({
  user,
  remainingMessages,
}: WorkspaceMetricsProps) {
  return (
    <section>
      <div className="mb-4">
        <h2 className="text-sm font-semibold">Workspace metrics</h2>
        <p className="mt-1 text-xs text-zinc-600">
          A summary of your account activity.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total messages"
          value={user.totalMessages.toLocaleString()}
          description="Messages processed"
          icon={MessageSquare}
        />
        <StatCard
          title="Available messages"
          value={remainingMessages.toLocaleString()}
          description="Remaining this billing cycle"
          icon={Zap}
        />
        <StatCard
          title="Knowledge pages"
          value={String(user.pages.length)}
          description="Connected website pages"
          icon={FileText}
        />
        <StatCard
          title="Subscription"
          value={user.plan}
          description="Current account plan"
          icon={CreditCard}
        />
      </div>
    </section>
  );
}
