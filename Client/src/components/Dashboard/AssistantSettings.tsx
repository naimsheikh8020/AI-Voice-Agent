import { useEffect, useRef, useState, type FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import {
  Check,
  CheckCircle2,
  Copy,
  KeyRound,
  Plus,
  Save,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import {
  assistantApi,
  type AssistantPageInput,
  type AssistantSettingsInput,
} from "../../api/assistant.api";
import { getAuthErrorMessage } from "../../lib/authError";
import { queryKeys } from "../../lib/queryKeys";
import type { User } from "../../types/auth";
import Section from "./Section";

interface AssistantSettingsProps {
  user: User;
}

type SettingsForm = Omit<AssistantSettingsInput, "geminiApiKey" | "pages">;

interface PageRow {
  id: string;
  name: string;
  path: string;
  keywords: string;
}

const inputClassName =
  "mt-2 w-full rounded-lg border border-white/[0.09] bg-[#0B0B0D] px-3.5 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-pink-500/60 disabled:cursor-not-allowed disabled:opacity-60";

const statusLabels: Record<string, string> = {
  active: "Connected",
  quota_exceeded: "Usage limit reached",
  invalid: "Key needs attention",
  not_configured: "Not connected",
};

const makeRowId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : String(Date.now() + Math.random());

// ---------------------------------------------------------------------------
// DUMMY embed data — replace these with real values from your API later.
// ---------------------------------------------------------------------------
const DUMMY_USER_ID = "6a01731d076245f4d504b1f6";
const DUMMY_SCRIPT_SRC =
  "https://shifraaiclient.onrender.com/assistant.js";

export default function AssistantSettings({ user }: AssistantSettingsProps) {
  const queryClient = useQueryClient();
  const successRef = useRef<HTMLParagraphElement>(null);

  const [form, setForm] = useState<SettingsForm>({
    assistantName: user.assistantName,
    businessName: user.businessName,
    businessType: user.businessType,
    businessDescription: user.businessDescription,
    tone: user.tone as SettingsForm["tone"],
    theme: user.theme as SettingsForm["theme"],
    enableVoice: user.enableVoice,
    enableNavigation: user.enableNavigation,
  });
  const [geminiApiKey, setGeminiApiKey] = useState("");
  const [replaceMode, setReplaceMode] = useState(false);
  const [removeSavedKey, setRemoveSavedKey] = useState(false);

  const [pages, setPages] = useState<PageRow[]>(() =>
    (user.pages ?? []).map((p) => ({
      id: makeRowId(),
      name: p.name ?? "",
      path: p.path ?? "",
      keywords: Array.isArray(p.keywords) ? p.keywords.join(", ") : "",
    }))
  );

  const [copied, setCopied] = useState(false);

  const saveSettings = useMutation({
    mutationFn: assistantApi.save,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.auth.me });
      setGeminiApiKey("");
      setReplaceMode(false);
      setRemoveSavedKey(false);
    },
  });

  useEffect(() => {
    if (!saveSettings.isSuccess) return;
    successRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    const t = setTimeout(() => saveSettings.reset(), 3000);
    return () => clearTimeout(t);
  }, [saveSettings.isSuccess]);

  useEffect(() => {
    if (saveSettings.isError) setReplaceMode(true);
  }, [saveSettings.isError]);

  const updateForm = <K extends keyof SettingsForm>(
    key: K,
    value: SettingsForm[K]
  ) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const addPage = () => {
    setPages((current) => [
      ...current,
      { id: makeRowId(), name: "", path: "", keywords: "" },
    ]);
  };

  const updatePage = (
    id: string,
    key: "name" | "path" | "keywords",
    value: string
  ) => {
    setPages((current) =>
      current.map((p) => (p.id === id ? { ...p, [key]: value } : p))
    );
  };

  const removePage = (id: string) => {
    setPages((current) => current.filter((p) => p.id !== id));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const cleanedPages: AssistantPageInput[] = pages
      .map(({ name, path, keywords }) => ({
        name: name.trim(),
        path: path.trim(),
        keywords: keywords
          .split(",")
          .map((k) => k.trim())
          .filter(Boolean),
      }))
      .filter((p) => p.name && p.path);

    const settings: AssistantSettingsInput = {
      ...form,
      pages: cleanedPages,
    };

    if (removeSavedKey) {
      settings.geminiApiKey = "";
    } else if (geminiApiKey) {
      settings.geminiApiKey = geminiApiKey;
    }

    saveSettings.mutate(settings);
  };

  const connectionLabel =
    statusLabels[user.geminiStatus] ?? "Connection status unavailable";
  const isConnected = user.geminiStatus === "active";

  const keyInputEditable =
    (!isConnected || replaceMode || saveSettings.isError) && !removeSavedKey;

  const setupIsComplete = user.isSetUpComplete;

  // Embed script (dummy data for now)
  const embedScript = `<script src="${DUMMY_SCRIPT_SRC}" data-user-id="${DUMMY_USER_ID}"></script>`;

  const handleCopyEmbed = async () => {
    try {
      await navigator.clipboard.writeText(embedScript);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy embed code:", error);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          Configure your assistant
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">
          Set up your assistant's business context, response style, and
          capabilities. Changes are saved to your account.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <Section
          title="Assistant profile"
          description="Give your assistant the context it needs to represent your business."
        >
          <div className="grid gap-5 md:grid-cols-2">
            <label className="block text-xs font-medium text-zinc-300">
              Assistant name
              <input
                required
                maxLength={100}
                value={form.assistantName}
                onChange={(event) =>
                  updateForm("assistantName", event.target.value)
                }
                className={inputClassName}
                placeholder="e.g. Alex"
              />
            </label>
            <label className="block text-xs font-medium text-zinc-300">
              Business name
              <input
                maxLength={150}
                value={form.businessName}
                onChange={(event) =>
                  updateForm("businessName", event.target.value)
                }
                className={inputClassName}
                placeholder="Your company"
              />
            </label>
            <label className="block text-xs font-medium text-zinc-300 md:col-span-2">
              Business type
              <input
                maxLength={100}
                value={form.businessType}
                onChange={(event) =>
                  updateForm("businessType", event.target.value)
                }
                className={inputClassName}
                placeholder="e.g. Online retail, law firm, SaaS"
              />
            </label>
            <label className="block text-xs font-medium text-zinc-300 md:col-span-2">
              About your business
              <textarea
                maxLength={2000}
                rows={4}
                value={form.businessDescription}
                onChange={(event) =>
                  updateForm("businessDescription", event.target.value)
                }
                className={`${inputClassName} resize-y`}
                placeholder="Describe your products, services, and what customers usually need help with."
              />
              <span className="mt-1 block text-right text-[11px] font-normal text-zinc-600">
                {form.businessDescription.length}/2000
              </span>
            </label>
          </div>
        </Section>

        <Section
          title="Response behavior"
          description="Choose how your assistant communicates and what it can do."
        >
          <div className="grid gap-5 md:grid-cols-2">
            <label className="block text-xs font-medium text-zinc-300">
              Communication style
              <select
                value={form.tone}
                onChange={(event) =>
                  updateForm("tone", event.target.value as SettingsForm["tone"])
                }
                className={inputClassName}
              >
                <option value="friendly">Friendly</option>
                <option value="professional">Professional</option>
                <option value="sales">Sales-focused</option>
              </select>
            </label>
            <label className="block text-xs font-medium text-zinc-300">
              Widget appearance
              <select
                value={form.theme}
                onChange={(event) =>
                  updateForm("theme", event.target.value as SettingsForm["theme"])
                }
                className={inputClassName}
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="glass">Glass</option>
                <option value="neon">Neon</option>
              </select>
            </label>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <label className="flex cursor-pointer items-center justify-between gap-4 rounded-lg border border-white/[0.07] bg-white/[0.02] p-4">
              <span>
                <span className="block text-sm font-medium text-white">
                  Voice interaction
                </span>
                <span className="mt-1 block text-xs text-zinc-500">
                  Allow visitors to speak with the assistant.
                </span>
              </span>
              <input
                type="checkbox"
                checked={form.enableVoice}
                onChange={(event) =>
                  updateForm("enableVoice", event.target.checked)
                }
                className="size-4 shrink-0 accent-pink-500"
              />
            </label>
            <label className="flex cursor-pointer items-center justify-between gap-4 rounded-lg border border-white/[0.07] bg-white/[0.02] p-4">
              <span>
                <span className="block text-sm font-medium text-white">
                  Website navigation
                </span>
                <span className="mt-1 block text-xs text-zinc-500">
                  Let the assistant guide visitors to relevant pages.
                </span>
              </span>
              <input
                type="checkbox"
                checked={form.enableNavigation}
                onChange={(event) =>
                  updateForm("enableNavigation", event.target.checked)
                }
                className="size-4 shrink-0 accent-pink-500"
              />
            </label>
          </div>
        </Section>

        <Section
          title="AI provider"
          description="Connect Gemini to power your assistant's responses."
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-pink-500/10 text-pink-300">
                <KeyRound size={18} />
              </div>
              <div>
                <p className="text-sm font-medium text-white">Gemini API key</p>
                <p className="mt-1 text-xs text-zinc-500">
                  {isConnected
                    ? "A key is saved and locked. Use Replace key to change it."
                    : "No active key is currently connected."}
                </p>
              </div>
            </div>
            <span
              className={`inline-flex items-center gap-2 text-xs ${
                isConnected ? "text-emerald-400" : "text-amber-300"
              }`}
            >
              {isConnected ? (
                <CheckCircle2 size={15} />
              ) : (
                <ShieldCheck size={15} />
              )}
              {connectionLabel}
            </span>
          </div>

          <label className="mt-5 block text-xs font-medium text-zinc-300">
            {isConnected && !replaceMode ? "API key (locked)" : "API key"}
            <input
              type="password"
              autoComplete="new-password"
              value={geminiApiKey}
              disabled={!keyInputEditable}
              onChange={(event) => {
                setGeminiApiKey(event.target.value);
                setRemoveSavedKey(false);
              }}
              className={inputClassName}
              placeholder={
                !keyInputEditable
                  ? "•••••••••••• (stored securely)"
                  : "Paste your Gemini API key"
              }
            />
          </label>

          {!setupIsComplete && user.geminiStatus === "not_configured" && !geminiApiKey && (
            <p className="mt-2 text-xs text-amber-300">
              Add a Gemini API key to complete setup.
            </p>
          )}

          {saveSettings.isError && keyInputEditable && (
            <p role="alert" className="mt-2 text-xs text-red-400">
              {getAuthErrorMessage(saveSettings.error)}
            </p>
          )}

          <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[11px] leading-5 text-zinc-600">
              Keys are encrypted before storage and are never shown again.
            </p>

            <div className="flex items-center gap-3">
              {isConnected && !replaceMode && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setReplaceMode(true);
                      setRemoveSavedKey(false);
                    }}
                    className="text-xs text-zinc-500 transition hover:text-pink-400"
                  >
                    Replace key
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setGeminiApiKey("");
                      setRemoveSavedKey((current) => !current);
                    }}
                    className={`text-xs transition ${
                      removeSavedKey
                        ? "text-amber-300"
                        : "text-zinc-500 hover:text-red-300"
                    }`}
                  >
                    {removeSavedKey
                      ? "Key will be removed on save"
                      : "Remove saved key"}
                  </button>
                </>
              )}

              {replaceMode && (
                <button
                  type="button"
                  onClick={() => {
                    setReplaceMode(false);
                    setGeminiApiKey("");
                  }}
                  className="text-xs text-zinc-500 transition hover:text-zinc-300"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
        </Section>

        <Section
          title="Navigation Pages"
          description="Assistant can redirect users"
        >
          <div className="flex justify-end">
            <button
              type="button"
              onClick={addPage}
              className="mb-4 inline-flex items-center gap-1.5 rounded-lg bg-pink-500 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-pink-400"
            >
              <Plus size={14} />
              Add
            </button>
          </div>

          {pages.length === 0 ? (
            <p className="py-4 text-center text-xs text-zinc-500">
              No navigation pages yet. Click Add to create one.
            </p>
          ) : (
            <div className="space-y-4">
              {pages.map((page) => (
                <div key={page.id} className="grid items-center gap-4 md:grid-cols-3">
                  <input
                    type="text"
                    value={page.name}
                    onChange={(e) => updatePage(page.id, "name", e.target.value)}
                    placeholder="Page name (e.g. InterviewPage)"
                    aria-label="Page name"
                    className={inputClassName}
                  />
                  <input
                    type="text"
                    value={page.path}
                    onChange={(e) => updatePage(page.id, "path", e.target.value)}
                    placeholder="Route (e.g. /interview)"
                    aria-label="Page path"
                    className={inputClassName}
                  />
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={page.keywords}
                      onChange={(e) =>
                        updatePage(page.id, "keywords", e.target.value)
                      }
                      placeholder="Keywords (comma separated)"
                      aria-label="Keywords"
                      className={`${inputClassName} flex-1`}
                    />
                    <button
                      type="button"
                      onClick={() => removePage(page.id)}
                      aria-label="Remove page"
                      className="rounded-lg p-2.5 text-zinc-500 transition hover:bg-red-400/10 hover:text-red-400"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <p className="mt-4 text-[11px] leading-5 text-zinc-600">
            Rows without both a page name and route are ignored on save.
          </p>
        </Section>

        {/* ================= EMBED SCRIPT (only when setup complete) ================= */}
        {setupIsComplete && (
          <Section
            title="Embed your assistant"
            description="Add this script to your website to activate the assistant."
          >
            {/* Instruction box */}
            <div className="rounded-xl border border-amber-400/20 bg-amber-400/[0.06] p-5">
              <p className="text-sm font-semibold text-amber-200">
                Where to paste this script?
              </p>
              <p className="mt-1 text-xs text-amber-200/80">
                Paste this script before the closing{" "}
                <code className="rounded bg-black/30 px-1 py-0.5 text-[11px]">
                  &lt;/body&gt;
                </code>{" "}
                tag of your website HTML file.
              </p>

              <p className="mt-4 text-xs font-medium text-amber-200/80">
                Example:
              </p>
              <pre className="mt-2 overflow-x-auto rounded-lg border border-white/[0.08] bg-[#0B0B0D] p-4 text-[11px] leading-6 text-emerald-300">
{`<body>

  Your Website Content

  ${embedScript}

</body>`}
              </pre>
            </div>

            {/* Embed code */}
            <div className="mt-5">
              <p className="mb-2 text-xs font-medium text-zinc-300">
                Embed Code
              </p>
              <div className="relative rounded-xl border border-white/[0.08] bg-[#0B0B0D] p-4 pr-14">
                <pre className="overflow-x-auto whitespace-pre-wrap break-all text-[12px] leading-6 text-emerald-300">
                  {embedScript}
                </pre>
                <button
                  type="button"
                  onClick={handleCopyEmbed}
                  aria-label="Copy embed code"
                  className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.04] px-2.5 py-1.5 text-[11px] font-medium text-zinc-300 transition hover:bg-white/[0.08]"
                >
                  {copied ? (
                    <>
                      <Check size={14} className="text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy size={14} />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

         
          </Section>
        )}

        {saveSettings.isError && !keyInputEditable && (
          <p role="alert" className="text-sm text-red-400">
            {getAuthErrorMessage(saveSettings.error)}
          </p>
        )}
        {saveSettings.isSuccess && (
          <p ref={successRef} role="status" className="text-sm text-emerald-400">
            {setupIsComplete
              ? "Assistant settings saved."
              : "Settings saved. Add a Gemini API key to finish setup."}
          </p>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saveSettings.isPending}
            className="inline-flex items-center gap-2 rounded-lg bg-pink-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-pink-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save size={16} />
            {saveSettings.isPending ? "Saving..." : "Save assistant"}
          </button>
        </div>
      </form>
    </div>
  );
}