import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import type { DashboardUser } from "../../types/dashboard";
import Section from "./Section";

interface KnowledgeBasePreviewProps {
  pages: DashboardUser["pages"];
}

export default function KnowledgeBasePreview({
  pages,
}: KnowledgeBasePreviewProps) {
  return (
    <Section
      title="Knowledge base"
      description="Website content available to your assistant."
    >
      {pages.length > 0 ? (
        <div className="space-y-2">
          {pages.slice(0, 3).map((page) => (
            <div
              key={page.path}
              className="flex items-center justify-between rounded-lg border border-white/[0.06] px-3 py-3"
            >
              <div>
                <p className="text-xs font-medium">{page.name}</p>
                <p className="mt-1 text-[11px] text-zinc-600">{page.path}</p>
              </div>
              <Check size={15} className="text-emerald-400" />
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
