import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import type { DashboardUser } from "../../types/dashboard";
import Section from "./Section";


interface KnowledgeBasePreviewProps {
  pages: DashboardUser["pages"];
  knowledgeBase?: DashboardUser["knowledgeBase"];
}

export default function KnowledgeBasePreview({
  pages,
  knowledgeBase = [],
}: KnowledgeBasePreviewProps) {
  const total = pages.length + knowledgeBase.length;

  return (
    <Section
      title="Knowledge base"
      description="Website content available to your assistant."
    >
      {total > 0 ? (
        <div className="space-y-2">
          {knowledgeBase.slice(0, 3).map((entry) => (
            <div
              key={entry._id}
              className="flex items-center justify-between rounded-lg border border-white/[0.06] px-3 py-3"
            >
              <div className="min-w-0">
                <p className="truncate text-xs font-medium">{entry.title}</p>
                <p className="mt-1 truncate text-[11px] text-zinc-600">
                  {entry.sourceUrl || entry.sourceType || "manual"}
                </p>
              </div>
              <Check size={15} className="shrink-0 text-emerald-400" />
            </div>
          ))}

          {pages
            .slice(0, Math.max(0, 3 - knowledgeBase.length))
            .map((page) => (
              <div
                key={page.path}
                className="flex items-center justify-between rounded-lg border border-white/[0.06] px-3 py-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium">{page.name}</p>
                  <p className="mt-1 truncate text-[11px] text-zinc-600">
                    {page.path}
                  </p>
                </div>
                <Check size={15} className="shrink-0 text-emerald-400" />
              </div>
            ))}
        </div>
      ) : (
        <p className="py-5 text-center text-xs text-zinc-500">
          No knowledge pages connected yet.
        </p>
      )}
      <Link
        to="/dashboard/knowledge"
        className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-pink-400 hover:text-pink-300"
      >
        Manage knowledge base <ArrowUpRight size={14} />
      </Link>
    </Section>
  );
}