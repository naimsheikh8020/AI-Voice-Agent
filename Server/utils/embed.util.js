export function buildEmbedScriptUrl() {
  const origin = process.env.CLIENT_ORIGIN || "http://localhost:5173";
  const path = process.env.ASSISTANT_SCRIPT_PATH || "/assistant.js";
  return `${origin.replace(/\/$/, "")}${path}`;
}

export function buildEmbedScript(user) {
  const scriptUrl = buildEmbedScriptUrl();
  return `<script src="${scriptUrl}" data-user-id="${user._id}"></script>`;
}