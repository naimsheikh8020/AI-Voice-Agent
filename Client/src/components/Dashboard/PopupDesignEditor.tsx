import { useState, type FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  CheckCircle2,
  MessageCircle,
  PaintBucket,
  Save,
  Sparkles,
  X,
} from "lucide-react";
import { assistantApi } from "../../api/assistant.api";
import { getAuthErrorMessage } from "../../lib/authError";
import { queryKeys } from "../../lib/queryKeys";
import type { User } from "../../types/auth";
import Section from "./Section";

interface PopupDesignEditorProps {
  user: User;
}

const inputClassName =
  "w-full rounded-lg border border-white/[0.09] bg-[#0B0B0D] px-3.5 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-pink-500/60 disabled:opacity-60";

type PopupColors = {
  background: string;
  text: string;
  border: string;
  accent: string;
};

const PRESETS: { name: string; colors: PopupColors }[] = [
  {
    name: "Dark",
    colors: {
      background: "#18181c",
      text: "#f4f4f5",
      border: "#2a2a31",
      accent: "#ec4899",
    },
  },
  {
    name: "Light",
    colors: {
      background: "#ffffff",
      text: "#111827",
      border: "#e5e7eb",
      accent: "#2563eb",
    },
  },
  {
    name: "Emerald",
    colors: {
      background: "#0f2f24",
      text: "#ecfdf5",
      border: "#1c4a38",
      accent: "#10b981",
    },
  },
];

export default function PopupDesignEditor({ user }: PopupDesignEditorProps) {
  const queryClient = useQueryClient();

  const [colors, setColors] = useState<PopupColors>(PRESETS[0].colors);
  const [radius, setRadius] = useState(18);
  const [greeting, setGreeting] = useState(
    `Hi! I'm ${user.assistantName || "your assistant"}. How can I help you today?`
  );

  const updateColor = (key: keyof PopupColors, value: string) =>
    setColors((c) => ({ ...c, [key]: value }));

  const saveDesign = useMutation({
    mutationFn: assistantApi.save,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.auth.me });
    },
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    saveDesign.mutate({
      assistantName: user.assistantName,
      businessName: user.businessName,
      businessType: user.businessType ?? "",
      businessDescription: user.businessDescription ?? "",
      tone: (user.tone as any) ?? "friendly",
      theme: "dark",
      enableVoice: user.enableVoice,
      enableNavigation: user.enableNavigation,
      pages: user.pages ?? [],
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          Popup Design
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">
          Change the look of your chat popup. Everything previews live.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* LEFT: Controls */}
        <form onSubmit={handleSubmit} className="space-y-5 lg:col-span-3">
          {/* Presets */}
          <Section
            title="Presets"
            description="One click fills all colors."
          >
            <div className="grid grid-cols-3 gap-3">
              {PRESETS.map((p) => {
                const active =
                  p.colors.background === colors.background &&
                  p.colors.accent === colors.accent;
                return (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => setColors(p.colors)}
                    className={`rounded-xl border p-3 text-left transition ${
                      active
                        ? "border-pink-500 bg-pink-500/[0.06]"
                        : "border-white/[0.08] hover:border-white/25"
                    }`}
                  >
                    <div
                      className="mb-2 h-10 rounded-md"
                      style={{
                        background: p.colors.background,
                        border: `1px solid ${p.colors.border}`,
                      }}
                    >
                      <div
                        className="h-3 rounded-t-md"
                        style={{ background: p.colors.accent }}
                      />
                    </div>
                    <span className="text-xs font-medium text-white">
                      {p.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </Section>

          {/* Popup colors */}
          <Section
            title="Popup colors"
            description="These colors apply to the chat popup box only."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {(
                [
                  ["background", "Background"],
                  ["text", "Text"],
                  ["border", "Border"],
                  ["accent", "Accent (icon & send)"],
                ] as [keyof PopupColors, string][]
              ).map(([key, label]) => (
                <label key={key} className="block">
                  <span className="text-xs font-medium text-zinc-300">
                    {label}
                  </span>
                  <div className="mt-2 flex items-center gap-2">
                    <input
                      type="color"
                      value={colors[key]}
                      onChange={(e) => updateColor(key, e.target.value)}
                      className="size-10 shrink-0 cursor-pointer rounded-lg border border-white/[0.1] bg-transparent p-0.5"
                      aria-label={label}
                    />
                    <input
                      value={colors[key]}
                      onChange={(e) => updateColor(key, e.target.value)}
                      className={`${inputClassName} font-mono text-[11px] uppercase`}
                    />
                  </div>
                </label>
              ))}
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-300">
                  Corner radius
                </span>
                <span className="rounded-md bg-white/[0.06] px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                  {radius}px
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={32}
                step={1}
                value={radius}
                onChange={(e) => setRadius(Number(e.target.value))}
                className="mt-3 w-full accent-pink-500"
              />
            </div>
          </Section>

          {/* Greeting */}
          <Section title="Greeting" description="First message inside the popup.">
            <textarea
              rows={3}
              maxLength={500}
              value={greeting}
              onChange={(e) => setGreeting(e.target.value)}
              className={`${inputClassName} resize-y`}
            />
            <span className="mt-1 block text-right text-[11px] text-zinc-600">
              {greeting.length}/500
            </span>
          </Section>

          {saveDesign.isError && (
            <p role="alert" className="text-sm text-red-400">
              {getAuthErrorMessage(saveDesign.error)}
            </p>
          )}
          {saveDesign.isSuccess && (
            <p
              role="status"
              className="inline-flex items-center gap-2 text-sm text-emerald-400"
            >
              <CheckCircle2 size={16} /> Design saved.
            </p>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saveDesign.isPending}
              className="inline-flex items-center gap-2 rounded-lg bg-pink-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-pink-400 disabled:opacity-60"
            >
              <Save size={16} />
              {saveDesign.isPending ? "Saving..." : "Save design"}
            </button>
          </div>
        </form>

        {/* RIGHT: Live preview */}
        <div className="lg:col-span-2">
          <div className="lg:sticky lg:top-24">
            <Section
              title="Live preview"
              description="Your chat popup — nothing else."
            >
              <div
                className="relative flex h-[440px] items-center justify-center overflow-hidden rounded-lg border border-white/[0.08] p-6"
                style={{ background: "#0B0B0D" }}
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.08) 1px, transparent 1px)",
                    backgroundSize: "18px 18px",
                  }}
                />

                {/* Popup card — this is the only element being styled */}
                <div
                  className="relative z-10 flex w-full max-w-[320px] flex-col overflow-hidden"
                  style={{
                    background: colors.background,
                    color: colors.text,
                    border: `1px solid ${colors.border}`,
                    borderRadius: radius,
                    boxShadow: "0 20px 40px -12px rgba(0,0,0,0.6)",
                  }}
                >
                  {/* Header uses accent as small strip */}
                  <div
                    className="flex items-center gap-3 px-4 py-3"
                    style={{
                      borderBottom: `1px solid ${colors.border}`,
                    }}
                  >
                    <div
                      className="flex size-9 items-center justify-center rounded-full"
                      style={{ background: colors.accent }}
                    >
                      <Sparkles
                        size={16}
                        color={
                          // readable icon color
                          parseInt(colors.accent.slice(1), 16) > 0x888888
                            ? "#111111"
                            : "#ffffff"
                        }
                      />
                    </div>
                    <p className="text-sm font-semibold">
                      {user.assistantName || "Trivexa AI"}
                    </p>
                    <button
                      type="button"
                      className="ml-auto opacity-60 hover:opacity-100"
                      aria-label="Close"
                      style={{ color: colors.text }}
                    >
                      <X size={14} />
                    </button>
                  </div>

                  {/* Body */}
                  <div className="space-y-3 p-4">
                    <div
                      className="max-w-[85%] rounded-2xl rounded-tl-sm px-3.5 py-2.5 text-xs leading-5"
                      style={{
                        background: colors.border,
                        color: colors.text,
                      }}
                    >
                      {greeting}
                    </div>
                  </div>

                  {/* Input row */}
                  <div
                    className="flex items-center gap-2 px-4 py-3"
                    style={{ borderTop: `1px solid ${colors.border}` }}
                  >
                    <input
                      readOnly
                      placeholder="Type a message..."
                      className="flex-1 rounded-lg px-3 py-2 text-xs outline-none"
                      style={{
                        background: colors.background,
                        color: colors.text,
                        border: `1px solid ${colors.border}`,
                      }}
                    />
                    <button
                      type="button"
                      className="flex size-9 items-center justify-center rounded-lg"
                      style={{ background: colors.accent }}
                      aria-label="Send"
                    >
                      <MessageCircle size={15} color="#ffffff" />
                    </button>
                  </div>
                </div>
              </div>

              <p className="mt-3 text-[11px] text-zinc-500">
                Only the chat popup is styled — launcher, header chrome, and
                page layout stay untouched.
              </p>
            </Section>
          </div>
        </div>
      </div>
    </div>
  );
}