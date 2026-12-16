import { Headphones } from "lucide-react";
import Section from "./Section";

interface AssistantCapabilitiesProps {
  enableVoice: boolean;
  enableNavigation: boolean;
}

export default function AssistantCapabilities({
  enableVoice,
  enableNavigation,
}: AssistantCapabilitiesProps) {
  const capabilities = [
    { name: "Voice interaction", enabled: enableVoice },
    { name: "Website navigation", enabled: enableNavigation },
  ];

  return (
    <Section
      title="Assistant capabilities"
      description="Features enabled for your assistant."
    >
      {capabilities.map(({ name, enabled }) => (
        <div
          key={name}
          className="flex items-center justify-between border-b border-white/[0.06] py-4 last:border-0 last:pb-0"
        >
          <div className="flex items-center gap-3">
            <Headphones size={16} className="text-zinc-500" />
            <span className="text-xs text-zinc-300">{name}</span>
          </div>
          <span
            className={`text-[11px] ${
              enabled ? "text-emerald-400" : "text-zinc-600"
            }`}
          >
            {enabled ? "Enabled" : "Disabled"}
          </span>
        </div>
      ))}
    </Section>
  );
}
