import { useState, type FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  CheckCircle2,
  Globe,
  Link2,
  Loader2,
  Pencil,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import {
  assistantApi,
  type KnowledgeEntry,
  type ScrapePreview,
} from "../../api/assistant.api";
import { getAuthErrorMessage } from "../../lib/authError";
import { queryKeys } from "../../lib/queryKeys";
import type { User } from "../../types/auth";
import Section from "./Section";

interface KnowledgeBaseEditorProps {
  user: User;
}

const inputClassName =
  "w-full rounded-lg border border-white/[0.09] bg-[#0B0B0D] px-3.5 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-pink-500/60 disabled:cursor-not-allowed disabled:opacity-60";

interface ScrapeRow {
  id: string;
  url: string;
  preview: ScrapePreview | null;
  scraping: boolean;
  saving: boolean;
  error: string | null;
}

const makeId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : String(Date.now() + Math.random());

type Tab = "scrape" | "manual";

export default function KnowledgeBaseEditor({ user }: KnowledgeBaseEditorProps) {
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<Tab>("scrape");

  // Scrape tab — multiple rows
  const [rows, setRows] = useState<ScrapeRow[]>([
    { id: makeId(), url: "", preview: null, scraping: false, saving: false, error: null },
  ]);

  // Manual tab
  const [manualTitle, setManualTitle] = useState("");
  const [manualContent, setManualContent] = useState("");

  // Edit existing entry
  const [editing, setEditing] = useState<KnowledgeEntry | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  const manualMutation = useMutation({
    mutationFn: assistantApi.saveManualKnowledge,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.auth.me });
      setManualTitle("");
      setManualContent("");
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, input }: { id: string; input: any }) =>
      assistantApi.updateKnowledge(id, input),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.auth.me });
      setEditing(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: assistantApi.deleteKnowledge,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.auth.me });
    },
  });

  // ── Row helpers ────────────────────────────────────────────
  const addRow = () => {
    setRows((current) => [
      ...current,
      { id: makeId(), url: "", preview: null, scraping: false, saving: false, error: null },
    ]);
  };

  const removeRow = (id: string) => {
    setRows((current) => current.filter((r) => r.id !== id));
  };

  const updateRow = (id: string, patch: Partial<ScrapeRow>) => {
    setRows((current) =>
      current.map((r) => (r.id === id ? { ...r, ...patch } : r))
    );
  };

  const handleScrapeRow = async (row: ScrapeRow) => {
    if (!row.url.trim()) return;
    updateRow(row.id, { scraping: true, error: null, preview: null });
    try {
      const res = await assistantApi.previewScrape(row.url.trim());
      updateRow(row.id, { preview: res.preview, scraping: false });
    } catch (err) {
      updateRow(row.id, {
        scraping: false,
        error: getAuthErrorMessage(err),
      });
    }
  };

  const handleSaveRow = async (row: ScrapeRow) => {
    if (!row.preview) return;
    updateRow(row.id, { saving: true, error: null });
    try {
      await assistantApi.saveScrapedKnowledge({
        title: row.preview.title,
        content: row.preview.content,
        sourceUrl: row.preview.sourceUrl,
        sourceType: row.preview.sourceType,
      });
      await queryClient.invalidateQueries({ queryKey: queryKeys.auth.me });
      // clear this row
      updateRow(row.id, { url: "", preview: null, saving: false });
    } catch (err) {
      updateRow(row.id, { saving: false, error: getAuthErrorMessage(err) });
    }
  };

  // ── Manual + edit handlers ─────────────────────────────────
  const handleManualSave = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!manualTitle.trim() || !manualContent.trim()) return;
    manualMutation.mutate({ title: manualTitle.trim(), content: manualContent.trim() });
  };

  const startEdit = (entry: KnowledgeEntry) => {
    setEditing(entry);
    setEditTitle(entry.title);
    setEditContent(entry.content);
  };

  const handleUpdate = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editing) return;
    updateMutation.mutate({
      id: editing._id,
      input: { title: editTitle.trim(), content: editContent },
    });
  };

  const entries: KnowledgeEntry[] = user.knowledgeBase ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          Knowledge Base
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">
          Add up to 5 pages by pasting each URL, reviewing what we scrape, and saving.
        </p>
      </div>

      {/* Tabs */}
      <div className="inline-flex rounded-lg border border-white/[0.08] bg-white/[0.02] p-1">
        <button
          type="button"
          onClick={() => setTab("scrape")}
          className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-medium transition ${tab === "scrape" ? "bg-pink-500 text-white" : "text-zinc-400 hover:text-white"
            }`}
        >
          <Globe size={14} /> Scrape Website
        </button>
        <button
          type="button"
          onClick={() => setTab("manual")}
          className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-medium transition ${tab === "manual" ? "bg-pink-500 text-white" : "text-zinc-400 hover:text-white"
            }`}
        >
          <Pencil size={14} /> Write Manual
        </button>
      </div>

      {/* SCRAPE TAB — multiple URL rows */}
      {tab === "scrape" && (
        <Section
          title="Scrape pages"
          description="Paste a URL per row. Scrape → review → save. Click Add for more pages."
        >
          <div className="flex justify-end">
            <button
              type="button"
              onClick={addRow}
              className="mb-4 inline-flex items-center gap-1.5 rounded-lg bg-pink-500 px-3.5 py-2 text-xs font-semibold text-white hover:bg-pink-400"
            >
              <Plus size={14} /> Add
            </button>
          </div>

          <div className="space-y-5">
            {rows.map((row) => (
              <div
                key={row.id}
                className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4"
              >
                {/* URL + actions */}
                <div className="flex items-end gap-2">
                  <label className="block flex-1 text-xs font-medium text-zinc-300">
                    Website URL
                    <div className="relative mt-2">
                      <Link2
                        size={16}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500"
                      />
                      <input
                        type="url"
                        value={row.url}
                        onChange={(e) =>
                          updateRow(row.id, { url: e.target.value, error: null })
                        }
                        placeholder="https://example.com/about"
                        className={`${inputClassName} pl-10`}
                      />
                    </div>
                  </label>

                  <button
                    type="button"
                    onClick={() => handleScrapeRow(row)}
                    disabled={row.scraping || !row.url.trim()}
                    className="mb-[1px] inline-flex items-center gap-2 rounded-lg bg-pink-500 px-4 py-3 text-xs font-semibold text-white hover:bg-pink-400 disabled:opacity-60"
                  >
                    {row.scraping ? (
                      <><Loader2 size={14} className="animate-spin" /> Scraping...</>
                    ) : (
                      <><Globe size={14} /> Scrape</>
                    )}
                  </button>

                  {rows.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeRow(row.id)}
                      aria-label="Remove row"
                      className="mb-[1px] rounded-lg p-3 text-zinc-500 hover:bg-red-400/10 hover:text-red-400"
                    >
                      <Trash2 size={15} />
                    </button>
                  )}
                </div>

                {row.error && (
                  <p role="alert" className="mt-2 text-xs text-red-400">
                    {row.error}
                  </p>
                )}

                {/* Preview */}
                {row.preview && (
                  <div className="mt-4 space-y-3 border-t border-white/[0.07] pt-4">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-semibold text-white">
                        Scraped preview
                      </p>
                      <span className="rounded-full bg-white/[0.05] px-2.5 py-0.5 text-[10px] uppercase text-zinc-400">
                        {row.preview.scraper ?? "website"}
                      </span>
                    </div>

                    <label className="block text-xs font-medium text-zinc-300">
                      Title
                      <input
                        value={row.preview.title}
                        onChange={(e) =>
                          updateRow(row.id, {
                            preview: { ...row.preview!, title: e.target.value },
                          })
                        }
                        className={`${inputClassName} mt-2`}
                      />
                    </label>

                    <label className="block text-xs font-medium text-zinc-300">
                      Content (editable)
                      <textarea
                        rows={10}
                        value={row.preview.content}
                        onChange={(e) =>
                          updateRow(row.id, {
                            preview: { ...row.preview!, content: e.target.value },
                          })
                        }
                        onWheel={(e) => e.stopPropagation()}
                        className={`${inputClassName} mt-2 max-h-[420px] min-h-[200px] resize-y overflow-y-auto font-mono text-xs leading-5`}
                      />
                      <span className="mt-1 block text-right text-[11px] text-zinc-600">
                        {row.preview.content.length}/10000
                      </span>
                    </label>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => handleSaveRow(row)}
                        disabled={row.saving}
                        className="inline-flex items-center gap-2 rounded-lg bg-pink-500 px-5 py-2.5 text-xs font-semibold text-white hover:bg-pink-400 disabled:opacity-60"
                      >
                        <Save size={14} />
                        {row.saving ? "Saving..." : "Save this page"}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* MANUAL TAB */}
      {tab === "manual" && (
        <Section title="Write knowledge" description="Type details, FAQs, or policies.">
          <form onSubmit={handleManualSave} className="space-y-4">
            <label className="block text-xs font-medium text-zinc-300">
              Title / Topic
              <input
                required
                maxLength={200}
                value={manualTitle}
                onChange={(e) => setManualTitle(e.target.value)}
                className={`${inputClassName} mt-2`}
                placeholder="e.g. Shipping policy"
              />
            </label>

            <label className="block text-xs font-medium text-zinc-300">
              Content
              <textarea
                required
                rows={12}
                value={manualContent}
                onChange={(e) => setManualContent(e.target.value)}
                className={`${inputClassName} mt-2 resize-y text-xs leading-5`}
                placeholder="Write clear structured details. Markdown works well."
              />
            </label>

            {manualMutation.isError && (
              <p role="alert" className="text-sm text-red-400">
                {getAuthErrorMessage(manualMutation.error)}
              </p>
            )}
            {manualMutation.isSuccess && (
              <p role="status" className="inline-flex items-center gap-2 text-sm text-emerald-400">
                <CheckCircle2 size={16} /> Knowledge saved.
              </p>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={manualMutation.isPending}
                className="inline-flex items-center gap-2 rounded-lg bg-pink-500 px-5 py-3 text-sm font-semibold text-white hover:bg-pink-400 disabled:opacity-60"
              >
                <Save size={16} />
                {manualMutation.isPending ? "Saving..." : "Save knowledge"}
              </button>
            </div>
          </form>
        </Section>
      )}

      {/* EDIT EXISTING ENTRY */}
      {editing && (
        <Section
          title={`Edit: ${editing.title || "Untitled"}`}
          description={editing.sourceUrl || editing.sourceType || "manual"}
        >
          <form onSubmit={handleUpdate} className="space-y-4">
            <label className="block text-xs font-medium text-zinc-300">
              Title
              <input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className={`${inputClassName} mt-2`}
              />
            </label>
            <label className="block text-xs font-medium text-zinc-300">
              Content
              <textarea
                rows={12}
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                onWheel={(e) => e.stopPropagation()}
                className={`${inputClassName} mt-2 resize-y font-mono text-xs leading-5`}
              />
            </label>

            {updateMutation.isError && (
              <p role="alert" className="text-sm text-red-400">
                {getAuthErrorMessage(updateMutation.error)}
              </p>
            )}

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.09] px-4 py-2.5 text-xs text-zinc-400 hover:text-white"
              >
                <X size={14} /> Cancel
              </button>
              <button
                type="submit"
                disabled={updateMutation.isPending}
                className="inline-flex items-center gap-2 rounded-lg bg-pink-500 px-5 py-2.5 text-xs font-semibold text-white hover:bg-pink-400 disabled:opacity-60"
              >
                <Save size={14} />
                {updateMutation.isPending ? "Saving..." : "Save changes"}
              </button>
            </div>
          </form>
        </Section>
      )}

      {/* SAVED ENTRIES */}
      <Section title="Saved knowledge" description={`${entries.length} / 200 entries`}>
        {entries.length === 0 ? (
          <p className="py-6 text-center text-xs text-zinc-500">
            No knowledge saved yet.
          </p>
        ) : (
          <div className="space-y-3">
            {entries.map((entry) => (
              <div
                key={entry._id}
                className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-white">
                      {entry.title || "Untitled"}
                    </p>
                    {entry.sourceUrl && (
                      <p className="mt-1 truncate text-[11px] text-zinc-500">
                        {entry.sourceUrl}
                      </p>
                    )}
                  </div>

                  <span className="shrink-0 rounded-full bg-white/[0.05] px-2.5 py-0.5 text-[10px] uppercase text-zinc-400">
                    {entry.sourceType || "manual"}
                  </span>

                  <button
                    type="button"
                    onClick={() => startEdit(entry)}
                    className="shrink-0 rounded-lg p-2 text-zinc-500 hover:bg-white/[0.06] hover:text-white"
                    aria-label="Edit knowledge"
                  >
                    <Pencil size={15} />
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteMutation.mutate(entry._id)}
                    disabled={deleteMutation.isPending}
                    className="shrink-0 rounded-lg p-2 text-zinc-500 hover:bg-red-400/10 hover:text-red-400 disabled:opacity-50"
                    aria-label="Delete knowledge"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>

                <p className="mt-3 line-clamp-3 text-xs leading-5 text-zinc-500">
                  {entry.content?.replace(/\s+/g, " ").slice(0, 240)}
                </p>
              </div>
            ))}
          </div>
        )}
      </Section>
    </div>
  );
}