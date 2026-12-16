import { Check } from "lucide-react";
import type { SetupChecklistItem } from "../../types/dashboard";
import Section from "./Section";

interface SetupChecklistProps {
  items: SetupChecklistItem[];
}

export default function SetupChecklist({ items }: SetupChecklistProps) {
  const completed = items.filter((item) => item.complete).length;
  const progress = items.length ? (completed / items.length) * 100 : 0;

  return (
    <Section
      title="Workspace setup"
      description="Your configuration checklist."
    >
      <div className="flex items-center justify-between">
        <span className="text-2xl font-semibold">{Math.round(progress)}%</span>
        <span className="text-xs text-zinc-500">
          {completed}/{items.length} complete
        </span>
      </div>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
        <div
          style={{ width: `${progress}%` }}
          className="h-full rounded-full bg-emerald-400"
        />
      </div>
      <div className="mt-6 space-y-4">
        {items.map(({ label, complete }) => (
          <div key={label} className="flex items-center gap-3">
            <Check
              size={15}
              className={complete ? "text-emerald-400" : "text-zinc-700"}
            />
            <span
              className={`text-xs ${
                complete ? "text-zinc-300" : "text-zinc-600"
              }`}
            >
              {label}
            </span>
          </div>
        ))}
      </div>
    </Section>
  );
}
