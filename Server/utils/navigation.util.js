// Detect navigation intent and match it against user.pages.

const NAV_PATTERNS = [
  /\b(go to|navigate to|open|take me to|show me|visit|redirect to|jump to)\b/i,
  /\b(where is|how do i get to|find)\b/i,
];

const ROUTE_LIKE = /^(https?:\/\/|\/)[^\s]*$/i;

function isNavigationIntent(message) {
  return NAV_PATTERNS.some((re) => re.test(message));
}

function normalize(s) {
  return (s || "").toLowerCase().replace(/[^a-z0-9\u0980-\u09FF\u0900-\u097F]+/g, " ").trim();
}

/**
 * If the message looks like a navigation request and a page matches,
 * returns { name, path, keywords } — else null.
 */
export function detectNavigation(message, pages = []) {
  if (!isNavigationIntent(message)) return null;
  if (!Array.isArray(pages) || pages.length === 0) return null;

  const msg = normalize(message);

  // Direct URL/route in the message
  const routeMatch = message.match(ROUTE_LIKE);
  if (routeMatch) {
    const match = pages.find(
      (p) => p.path && (p.path === routeMatch[0] || p.path.endsWith(routeMatch[0]))
    );
    if (match) return match;
  }

  // Match by page name
  for (const page of pages) {
    const name = normalize(page.name);
    if (name && msg.includes(name)) return page;
  }

  // Match by any keyword
  for (const page of pages) {
    for (const kw of page.keywords || []) {
      const k = normalize(kw);
      if (k && msg.includes(k)) return page;
    }
  }

  // Fuzzy: pick page with most token overlap
  const msgTokens = msg.split(" ").filter(Boolean);
  let best = null;
  let bestScore = 0;

  for (const page of pages) {
    const pageTokens = [
      ...normalize(page.name).split(" "),
      ...(page.keywords || []).flatMap((k) => normalize(k).split(" ")),
    ].filter(Boolean);

    const score = msgTokens.filter((t) => pageTokens.includes(t)).length;
    if (score > bestScore) {
      bestScore = score;
      best = page;
    }
  }

  return bestScore >= 1 ? best : null;
}