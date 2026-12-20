import type { FormEvent } from "react";
import { useState } from "react";
import {
  CheckCircle2,
  MessageCircle,
  Save,
  Sparkles,
  X,
} from "lucide-react";
import type { User } from "../../types/auth";
import type { PopupDesign } from "../../api/assistant.api";
import {
  POPUP_PRESETS,
  usePopupDesign,
} from "../../hooks/dashboard/usePopupDesign";
import Section from "./Section";

interface PopupDesignEditorProps {
  user: User;
}

const inputClassName =
  "w-full rounded-lg border border-white/[0.09] bg-[#0B0B0D] px-3.5 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-pink-500/60 disabled:opacity-60";

export default function PopupDesignEditor({ user }: PopupDesignEditorProps) {
  const { design, update, applyPreset, reset, save, isSaving, isSaved, error } =
    usePopupDesign(user);

  const [previewOpen, setPreviewOpen] = useState(true);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    save.mutate(design);
  };

  const colorFields: [keyof PopupDesign, string][] = [
    ["background", "Background"],
    ["text", "Text"],
    ["border", "Border"],
    ["accent", "Accent (icon & send)"],
  ];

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

      <form onSubmit={handleSubmit}>
        <div className="grid gap-6 lg:grid-cols-5">
          {/* LEFT: Controls */}
          <div className="space-y-5 lg:col-span-3">
            {/* Presets */}
            <Section title="Presets" description="One click fills all colors.">
              <div className="grid grid-cols-3 gap-3">
                {POPUP_PRESETS.map((p) => {
                  const active =
                    p.design.background === design.background &&
                    p.design.accent === design.accent;
                  return (
                    <button
                      key={p.name}
                      type="button"
                      onClick={() => applyPreset(p)}
                      className={`rounded-xl border p-3 text-left transition ${
                        active
                          ? "border-pink-500 bg-pink-500/[0.06]"
                          : "border-white/[0.08] hover:border-white/25"
                      }`}
                    >
                      <div
                        className="mb-2 h-10 rounded-md"
                        style={{
                          background: p.design.background,
                          border: `1px solid ${p.design.border}`,
                        }}
                      >
                        <div
                          className="h-3 rounded-t-md"
                          style={{ background: p.design.accent }}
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
              description="Colors apply to the chat popup box only."
            >
              <div className="grid gap-4 sm:grid-cols-2">
                {colorFields.map(([key, label]) => (
                  <label key={key} className="block">
                    <span className="text-xs font-medium text-zinc-300">
                      {label}
                    </span>
                    <div className="mt-2 flex items-center gap-2">
                      <input
                        type="color"
                        value={design[key] as string}
                        onChange={(e) => update(key, e.target.value as any)}
                        className="size-10 shrink-0 cursor-pointer rounded-lg border border-white/[0.1] bg-transparent p-0.5"
                        aria-label={label}
                      />
                      <input
                        value={design[key] as string}
                        onChange={(e) => update(key, e.target.value as any)}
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
                    {design.radius}px
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={32}
                  step={1}
                  value={design.radius}
                  onChange={(e) => update("radius", Number(e.target.value))}
                  className="mt-3 w-full accent-pink-500"
                />
              </div>
            </Section>

            {/* Greeting */}
            <Section
              title="Greeting"
              description="First message inside the popup."
            >
              <textarea
                rows={3}
                maxLength={500}
                value={design.greeting}
                onChange={(e) => update("greeting", e.target.value)}
                className={`${inputClassName} resize-y`}
              />
              <span className="mt-1 block text-right text-[11px] text-zinc-600">
                {design.greeting.length}/500
              </span>
            </Section>

            {error && (
              <p role="alert" className="text-sm text-red-400">
                {error}
              </p>
            )}
            {isSaved && (
              <p
                role="status"
                className="inline-flex items-center gap-2 text-sm text-emerald-400"
              >
                <CheckCircle2 size={16} /> Design saved.
              </p>
            )}

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={reset}
                className="rounded-lg border border-white/[0.09] px-4 py-2.5 text-xs text-zinc-400 transition hover:text-white"
              >
                Reset to defaults
              </button>

              <button
                type="submit"
                disabled={isSaving}
                className="inline-flex items-center gap-2 rounded-lg bg-pink-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-pink-400 disabled:opacity-60"
              >
                <Save size={16} />
                {isSaving ? "Saving..." : "Save design"}
              </button>
            </div>
          </div>

          {/* RIGHT: Preview */}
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

                  {previewOpen && (
                    <div
                      className="relative z-10 flex w-full max-w-[320px] flex-col overflow-hidden"
                      style={{
                        background: design.background,
                        color: design.text,
                        border: `1px solid ${design.border}`,
                        borderRadius: design.radius,
                        boxShadow: "0 20px 40px -12px rgba(0,0,0,0.6)",
                      }}
                    >
                      <div
                        className="flex items-center gap-3 px-4 py-3"
                        style={{ borderBottom: `1px solid ${design.border}` }}
                      >
                        <div
                          className="flex size-9 items-center justify-center rounded-full"
                          style={{ background: design.accent }}
                        >
                          <Sparkles size={16} color="#fff" />
                        </div>
                        <p className="text-sm font-semibold">
                          {user.assistantName || "Trivexa AI"}
                        </p>
                        <button
                          type="button"
                          onClick={() => setPreviewOpen(false)}
                          className="ml-auto opacity-60 hover:opacity-100"
                          style={{ color: design.text }}
                          aria-label="Close preview"
                        >
                          <X size={14} />
                        </button>
                      </div>

                      <div className="space-y-3 p-4">
                        <div
                          className="max-w-[85%] rounded-2xl rounded-tl-sm px-3.5 py-2.5 text-xs leading-5"
                          style={{
                            background: design.border,
                            color: design.text,
                          }}
                        >
                          {design.greeting}
                        </div>
                      </div>

                      <div
                        className="flex items-center gap-2 px-4 py-3"
                        style={{ borderTop: `1px solid ${design.border}` }}
                      >
                        <input
                          readOnly
                          placeholder="Type a message..."
                          className="flex-1 rounded-lg px-3 py-2 text-xs outline-none"
                          style={{
                            background: design.background,
                            color: design.text,
                            border: `1px solid ${design.border}`,
                          }}
                        />
                        <button
                          type="button"
                          className="flex size-9 items-center justify-center rounded-lg"
                          style={{ background: design.accent }}
                          aria-label="Send"
                        >
                          <MessageCircle size={15} color="#fff" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <p className="mt-3 text-[11px] text-zinc-500">
                  Only the chat popup is styled — launcher, header chrome, and
                  page layout stay untouched.
                </p>
              </Section>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}