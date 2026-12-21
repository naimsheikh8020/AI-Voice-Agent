export async function verifyGeminiKey(apiKey) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(
    apiKey
  )}`;

  try {
    const res = await fetch(url, { method: "GET" });

    if (res.ok) return { valid: true, reason: "ok" };
    if (res.status === 429) return { valid: true, reason: "rate_limited" };
    if ([400, 401, 403].includes(res.status)) {
      return { valid: false, reason: `http_${res.status}` };
    }
    return { valid: false, reason: `server_error_${res.status}` };
  } catch {
    return { valid: false, reason: "network_error" };
  }
}