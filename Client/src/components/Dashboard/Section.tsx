import type { ReactNode } from "react";

interface SectionProps {
  title?: string;
  description?: string;
  children: ReactNode;
}

export default function Section({
  title,
  description,
  children,
}: SectionProps) {
  return (
    <section className="rounded-xl border border-white/[0.08] bg-[#111114] p-5 sm:p-6">
      {(title || description) && (
        <div className="mb-6">
          {title && <h2 className="text-sm font-semibold text-white">{title}</h2>}
          {description && (
            <p className="mt-1 text-xs text-zinc-500">{description}</p>
          )}
        </div>
      )}
      {children}
    </section>
  );
}
