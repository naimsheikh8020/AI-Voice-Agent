// Lightweight keyword-based RAG for small knowledge bases.
// No embeddings — fast, free, good enough for <200 entries.

const STOPWORDS = new Set([
  "the","a","an","and","or","but","is","are","was","were","be","been","being",
  "to","of","in","on","for","with","as","at","by","from","this","that","these",
  "those","i","you","he","she","it","we","they","my","your","his","her","its",
  "our","their","me","him","us","them","what","which","who","whom","when",
  "where","why","how","can","could","should","would","will","just","about",
  "do","does","did","have","has","had","please","tell","know","want","need"
]);

function tokenize(text) {
  return (text || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s\u0980-\u09FF\u0900-\u097F\u00C0-\u024F]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOPWORDS.has(w));
}

function scoreEntry(queryTokens, entry) {
  const titleTokens = tokenize(entry.title || "");
  const keywordTokens = (entry.keywords || []).flatMap((k) => tokenize(k));
  const contentTokens = tokenize((entry.content || "").slice(0, 3000));

  let score = 0;

  for (const q of queryTokens) {
    if (titleTokens.includes(q)) score += 6;
    if (keywordTokens.includes(q)) score += 4;
    if (contentTokens.includes(q)) score += 1;
  }

  // Small bonus for shorter entries (more focused)
  if (entry.content && entry.content.length < 800) score += 0.5;

  return score;
}

/**
 * Returns the top N most relevant knowledge entries for the query.
 * @param {string} query user message
 * @param {Array} knowledgeBase user.knowledgeBase
 * @param {number} topN how many entries to return
 */
export function retrieveRelevantKnowledge(query, knowledgeBase = [], topN = 3) {
  if (!Array.isArray(knowledgeBase) || knowledgeBase.length === 0) return [];

  const queryTokens = tokenize(query);
  if (queryTokens.length === 0) return knowledgeBase.slice(0, topN);

  const scored = knowledgeBase
    .map((entry) => ({ entry, score: scoreEntry(queryTokens, entry) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    // No match — fall back to first few entries so the model still has context
    return knowledgeBase.slice(0, Math.min(topN, knowledgeBase.length));
  }

  return scored.slice(0, topN).map((x) => x.entry);
}