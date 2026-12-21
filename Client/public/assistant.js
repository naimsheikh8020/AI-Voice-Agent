(function () {
  var current = document.currentScript;
  var userId = current && current.getAttribute("data-user-id");
  if (!userId) return;
  if (window.__trivexaAssistantLoaded) return;
  window.__trivexaAssistantLoaded = true;

  var API_BASE =
    (current.getAttribute("data-api-base") || "http://localhost:3000").replace(/\/$/, "");

  fetch(API_BASE + "/api/public/assistant/config?userId=" + encodeURIComponent(userId))
    .then(function (r) {
      if (!r.ok) throw new Error("Failed to load assistant config");
      return r.json();
    })
    .then(function (data) {
      if (!data || !data.success) return;
      mount(data.config);
    })
    .catch(function (e) {
      console.warn("[Trivexa] assistant.js failed:", e);
    });

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function mount(cfg) {
    var d = cfg.popupDesign || {};
    var colors = {
      background: d.background || "#18181c",
      text: d.text || "#f4f4f5",
      border: d.border || "#2a2a31",
      accent: d.accent || "#ec4899",
      radius: typeof d.radius === "number" ? d.radius : 18,
      greeting:
        d.greeting ||
        "Hi! I'm " + (cfg.assistantName || "your assistant") + ". How can I help you today?",
    };

    var style = document.createElement("style");
    style.textContent = `
      .trv-launcher {
        position: fixed; bottom: 20px; right: 20px; z-index: 2147483000;
        display: flex; align-items: center; gap: 8px;
        padding: 12px 18px; border-radius: 999px; cursor: pointer;
        font: 600 13px/1 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        color: #fff;
        background: ${colors.accent};
        box-shadow: 0 10px 30px -8px ${colors.accent}90;
        border: none; transition: transform .15s ease;
      }
      .trv-launcher:hover { transform: scale(1.05); }

      .trv-popup {
        position: fixed; bottom: 90px; right: 20px; z-index: 2147483000;
        width: 340px; max-width: calc(100vw - 40px);
        display: none; flex-direction: column; overflow: hidden;
        background: ${colors.background};
        color: ${colors.text};
        border: 1px solid ${colors.border};
        border-radius: ${colors.radius}px;
        box-shadow: 0 20px 40px -12px rgba(0,0,0,0.6);
        font: 400 13px/1.5 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      }
      .trv-popup.trv-open { display: flex; }

      .trv-header {
        display: flex; align-items: center; gap: 12px;
        padding: 12px 16px;
        border-bottom: 1px solid ${colors.border};
      }
      .trv-avatar {
        width: 36px; height: 36px; border-radius: 999px;
        display: flex; align-items: center; justify-content: center;
        background: ${colors.accent}; color: #fff;
      }
      .trv-title { font-weight: 600; font-size: 14px; }
      .trv-close {
        margin-left: auto; background: transparent; border: none;
        cursor: pointer; color: ${colors.text}; opacity: .6;
        font-size: 14px; line-height: 1;
      }
      .trv-close:hover { opacity: 1; }

      .trv-body {
        padding: 16px; display: flex; flex-direction: column; gap: 12px;
        max-height: 360px; overflow-y: auto;
      }
      .trv-msg {
        max-width: 85%; padding: 10px 14px; border-radius: 16px;
        border-top-left-radius: 4px;
        font-size: 12px; line-height: 1.5;
        background: ${colors.border}; color: ${colors.text};
      }
      .trv-msg.trv-user {
        align-self: flex-end;
        border-top-left-radius: 16px;
        border-top-right-radius: 4px;
        background: ${colors.accent}; color: #fff;
      }

      .trv-footer {
        display: flex; align-items: center; gap: 8px;
        padding: 12px 16px;
        border-top: 1px solid ${colors.border};
      }
      .trv-input {
        flex: 1; padding: 9px 12px; border-radius: 8px;
        border: 1px solid ${colors.border};
        background: ${colors.background}; color: ${colors.text};
        font-size: 12px; outline: none;
      }
      .trv-input::placeholder { opacity: .5; }
      .trv-send {
        width: 36px; height: 36px; border-radius: 8px; border: none;
        background: ${colors.accent}; color: #fff; cursor: pointer;
      }
    `;
    document.head.appendChild(style);

    // Launcher
    var launcher = document.createElement("button");
    launcher.className = "trv-launcher";
    launcher.innerHTML = "💬 Chat with us";
    document.body.appendChild(launcher);

    // Popup
    var popup = document.createElement("div");
    popup.className = "trv-popup";
    popup.innerHTML = `
      <div class="trv-header">
        <div class="trv-avatar">${esc((cfg.assistantName || "AI").charAt(0).toUpperCase())}</div>
        <div class="trv-title">${esc(cfg.assistantName || "Assistant")}</div>
        <button class="trv-close" aria-label="Close">✕</button>
      </div>
      <div class="trv-body">
        <div class="trv-msg">${esc(colors.greeting)}</div>
      </div>
      <div class="trv-footer">
        <input class="trv-input" placeholder="Type a message..." />
        <button class="trv-send" aria-label="Send">➤</button>
      </div>
    `;
    document.body.appendChild(popup);

    var input = popup.querySelector(".trv-input");
    var send = popup.querySelector(".trv-send");
    var body = popup.querySelector(".trv-body");

    launcher.addEventListener("click", function () {
      popup.classList.toggle("trv-open");
      if (popup.classList.contains("trv-open")) input.focus();
    });
    popup.querySelector(".trv-close").addEventListener("click", function () {
      popup.classList.remove("trv-open");
    });

    function append(text, who) {
      var div = document.createElement("div");
      div.className = "trv-msg" + (who === "user" ? " trv-user" : "");
      div.textContent = text;
      body.appendChild(div);
      body.scrollTop = body.scrollHeight;
    }

    function sendMsg() {
      var text = (input.value || "").trim();
      if (!text) return;
      append(text, "user");
      input.value = "";

      // TODO: replace with real chat API call
      setTimeout(function () {
        append("Thanks! This is a demo reply.", "bot");
      }, 400);
    }

    send.addEventListener("click", sendMsg);
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        sendMsg();
      }
    });
  }
})();