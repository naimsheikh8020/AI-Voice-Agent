import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
}

export default function StatCard({
  title,
  value,
  description,
  icon: Icon,
}: StatCardProps) {
  return (
    <div className="rounded-xl border border-white/[0.08] bg-[#111114] p-5 transition-colors hover:border-white/[0.15]">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-zinc-400">{title}</p>
        <Icon size={17} className="text-zinc-500" />
      </div>
      <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white">
        {value}
      </h3>
      <p className="mt-1.5 text-xs text-zinc-500">{description}</p>
    </div>
  );
}
