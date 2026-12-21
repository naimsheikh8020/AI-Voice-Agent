// assistant.js — Trivexa AI Voice Widget (English, Bangla, German, Hindi)

(function () {
  "use strict";

  var currentScript = document.currentScript;

  if (!currentScript) {
    console.error("[Trivexa] Could not identify the assistant script.");
    return;
  }

  var userId = currentScript.getAttribute("data-user-id");

  if (!userId || !userId.trim()) {
    console.error("[Trivexa] Missing data-user-id.");
    return;
  }

  if (window.__trivexaAssistantLoaded) return;
  window.__trivexaAssistantLoaded = true;

  var API_BASE = (
    currentScript.getAttribute("data-api-base") || "http://localhost:3000"
  ).replace(/\/+$/, "");

  var CONFIG_TIMEOUT = 10000;
  var CHAT_TIMEOUT = 30000;
  var MAX_SILENT_RESTARTS = 2;
  var NAVIGATION_DELAY = 1800;

  var LANGUAGES = {
    "en-US": {
      label: "English",
      listening: "Listening...",
      thinking: "Thinking...",
      speaking: "Speaking...",
      retry: "Tap the mic to try again.",
      noVoice: "No English voice on this device.",
      error: "Sorry, I couldn't process your request. Please try again."
    },
    "bn-BD": {
      label: "বাংলা",
      listening: "শুনছি...",
      thinking: "ভাবছি...",
      speaking: "বলছি...",
      retry: "আবার চেষ্টা করতে মাইকে চাপ দিন।",
      noVoice: "এই ডিভাইসে বাংলা ভয়েস নেই।",
      error: "দুঃখিত, অনুরোধটি সম্পন্ন করা যায়নি। আবার চেষ্টা করুন।"
    },
    "de-DE": {
      label: "Deutsch",
      listening: "Ich höre zu...",
      thinking: "Ich denke nach...",
      speaking: "Ich spreche...",
      retry: "Tippe auf das Mikrofon, um es erneut zu versuchen.",
      noVoice: "Keine deutsche Stimme auf diesem Gerät.",
      error: "Entschuldigung, das hat nicht geklappt. Bitte versuche es erneut."
    },
    "hi-IN": {
      label: "हिन्दी",
      listening: "सुन रहा हूँ...",
      thinking: "सोच रहा हूँ...",
      speaking: "बोल रहा हूँ...",
      retry: "फिर से कोशिश करने के लिए माइक दबाएँ।",
      noVoice: "इस डिवाइस पर हिन्दी आवाज़ नहीं है।",
      error: "माफ़ कीजिए, अनुरोध पूरा नहीं हो सका। फिर से कोशिश करें।"
    }
  };

  var DEFAULT_COLORS = {
    background: "#18181c",
    text: "#f4f4f5",
    border: "#2a2a31",
    accent: "#ec4899"
  };

  function isObject(value) {
    return value !== null && typeof value === "object";
  }

  function getSafeColor(value, fallback) {
    if (typeof value !== "string") return fallback;
    return /^#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(value)
      ? value
      : fallback;
  }

  function getSafeRadius(value) {
    if (typeof value !== "number" || !isFinite(value)) return 18;
    return Math.min(32, Math.max(8, value));
  }

  function matchLanguage(value) {
    if (typeof value !== "string" || !value) return null;
    var prefix = value.slice(0, 2).toLowerCase();
    var keys = Object.keys(LANGUAGES);
    for (var i = 0; i < keys.length; i++) {
      if (keys[i].slice(0, 2) === prefix) return keys[i];
    }
    return null;
  }

  // ----------------------------------------------
  // Load configuration
  // ----------------------------------------------

  var configController = new AbortController();
  var configTimer = setTimeout(function () {
    configController.abort();
  }, CONFIG_TIMEOUT);

  fetch(
    API_BASE + "/api/public/assistant/config?userId=" + encodeURIComponent(userId),
    { signal: configController.signal }
  )
    .then(function (response) {
      if (!response.ok) {
        throw new Error("Config request failed: " + response.status);
      }
      return response.json();
    })
    .then(function (data) {
      if (!isObject(data) || data.success !== true || !isObject(data.config)) {
        throw new Error("Invalid assistant configuration.");
      }
      mountAssistant(data.config);
    })
    .catch(function (error) {
      console.error("[Trivexa] Initialization failed:", error);
      window.__trivexaAssistantLoaded = false;
    })
    .finally(function () {
      clearTimeout(configTimer);
    });

  // ----------------------------------------------
  // Mount widget
  // ----------------------------------------------

  function mountAssistant(config) {
    if (!document.body || !document.head) {
      console.error("[Trivexa] Document is not ready.");
      window.__trivexaAssistantLoaded = false;
      return;
    }

    var design = isObject(config.popupDesign) ? config.popupDesign : {};

    var assistantName =
      typeof config.assistantName === "string" && config.assistantName.trim()
        ? config.assistantName.trim()
        : "Trivexa AI";

    var colors = {
      background: getSafeColor(design.background, DEFAULT_COLORS.background),
      text: getSafeColor(design.text, DEFAULT_COLORS.text),
      border: getSafeColor(design.border, DEFAULT_COLORS.border),
      accent: getSafeColor(design.accent, DEFAULT_COLORS.accent),
      radius: getSafeRadius(design.radius)
    };

    var greeting =
      typeof design.greeting === "string" && design.greeting.trim()
        ? design.greeting.trim()
        : "Hi! I'm " + assistantName + ". Choose a language and tap the mic.";

    var language =
      matchLanguage(currentScript.getAttribute("data-lang")) ||
      matchLanguage(config.language) ||
      matchLanguage(navigator.language) ||
      "en-US";

    var style = document.createElement("style");
    style.textContent = [
      ".trv-launcher{position:fixed;bottom:20px;right:20px;z-index:2147483000;width:56px;height:56px;display:flex;align-items:center;justify-content:center;padding:0;border:none;border-radius:50%;cursor:pointer;background:" + colors.accent + ";box-shadow:0 10px 30px -8px " + colors.accent + ";transition:transform .15s ease}",
      ".trv-launcher:hover,.trv-mic:hover{transform:scale(1.05)}",
      ".trv-launcher svg,.trv-mic svg{width:23px;height:23px;fill:white}",
      ".trv-popup{position:fixed;bottom:88px;right:20px;z-index:2147483000;width:340px;max-width:calc(100vw - 40px);display:none;flex-direction:column;overflow:hidden;background:" + colors.background + ";color:" + colors.text + ";border:1px solid " + colors.border + ";border-radius:" + colors.radius + "px;box-shadow:0 20px 40px -12px rgba(0,0,0,.6);font:400 13px/1.5 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif}",
      ".trv-popup.trv-open{display:flex}",
      ".trv-header{display:flex;align-items:center;gap:10px;padding:12px 16px;border-bottom:1px solid " + colors.border + "}",
      ".trv-avatar{width:36px;height:36px;display:flex;align-items:center;justify-content:center;border-radius:50%;background:" + colors.accent + ";color:white;font-weight:700}",
      ".trv-title{font-weight:600;font-size:14px}",
      ".trv-lang{margin-left:auto;padding:4px 6px;border-radius:8px;font-size:12px;background:" + colors.background + ";color:" + colors.text + ";border:1px solid " + colors.border + "}",
      ".trv-close{background:transparent;border:none;cursor:pointer;color:" + colors.text + ";opacity:.7;font-size:16px}",
      ".trv-body{padding:16px;display:flex;flex-direction:column;gap:10px;max-height:300px;overflow-y:auto}",
      ".trv-msg{max-width:85%;padding:10px 14px;border-radius:16px;border-top-left-radius:4px;font-size:13px;overflow-wrap:anywhere;background:" + colors.border + ";color:" + colors.text + "}",
      ".trv-msg.trv-user{align-self:flex-end;border-top-left-radius:16px;border-top-right-radius:4px;background:" + colors.accent + ";color:white}",
      ".trv-msg.trv-interim{opacity:.65;font-style:italic}",
      ".trv-footer{display:flex;flex-direction:column;align-items:center;gap:12px;padding:14px;border-top:1px solid " + colors.border + "}",
      ".trv-mic{width:56px;height:56px;display:flex;align-items:center;justify-content:center;border:none;border-radius:50%;background:" + colors.accent + ";cursor:pointer;transition:transform .15s ease}",
      ".trv-mic.trv-listening{animation:trv-pulse 1.2s infinite}",
      "@keyframes trv-pulse{0%{box-shadow:0 0 0 0 " + colors.accent + "}70%{box-shadow:0 0 0 18px transparent}100%{box-shadow:0 0 0 0 transparent}}",
      ".trv-status{min-height:16px;font-size:11px;opacity:.7;text-align:center}",
      ".trv-wave{display:none;align-items:center;justify-content:center;gap:4px;height:40px}",
      ".trv-wave.trv-active{display:flex}",
      ".trv-wave-bar{width:4px;height:6px;border-radius:2px;background:" + colors.accent + ";animation:trv-wave .8s ease-in-out infinite alternate}",
      ".trv-wave-bar:nth-child(2){animation-delay:.1s}.trv-wave-bar:nth-child(3){animation-delay:.2s}.trv-wave-bar:nth-child(4){animation-delay:.3s}.trv-wave-bar:nth-child(5){animation-delay:.4s}.trv-wave-bar:nth-child(6){animation-delay:.5s}.trv-wave-bar:nth-child(7){animation-delay:.6s}",
      "@keyframes trv-wave{from{height:6px}to{height:30px}}"
    ].join("");
    document.head.appendChild(style);

    var micSvg =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z"/></svg>';

    var launcher = document.createElement("button");
    launcher.className = "trv-launcher";
    launcher.type = "button";
    launcher.setAttribute("aria-label", "Open voice assistant");
    launcher.innerHTML = micSvg;

    var popup = document.createElement("div");
    popup.className = "trv-popup";
    popup.innerHTML =
      '<div class="trv-header">' +
        '<div class="trv-avatar"></div>' +
        '<div class="trv-title"></div>' +
        '<select class="trv-lang" aria-label="Language"></select>' +
        '<button class="trv-close" type="button" aria-label="Close">✕</button>' +
      "</div>" +
      '<div class="trv-body"></div>' +
      '<div class="trv-footer">' +
        '<div class="trv-wave">' +
          new Array(8).join('<div class="trv-wave-bar"></div>') +
        "</div>" +
        '<button class="trv-mic" type="button" aria-label="Talk">' + micSvg + "</button>" +
        '<div class="trv-status" aria-live="polite"></div>' +
      "</div>";

    var bodyEl = popup.querySelector(".trv-body");
    var closeBtn = popup.querySelector(".trv-close");
    var micBtn = popup.querySelector(".trv-mic");
    var statusEl = popup.querySelector(".trv-status");
    var waveEl = popup.querySelector(".trv-wave");
    var langSelect = popup.querySelector(".trv-lang");

    popup.querySelector(".trv-avatar").textContent =
      assistantName.charAt(0).toUpperCase();
    popup.querySelector(".trv-title").textContent = assistantName;

    Object.keys(LANGUAGES).forEach(function (code) {
      var option = document.createElement("option");
      option.value = code;
      option.textContent = LANGUAGES[code].label;
      langSelect.appendChild(option);
    });
    langSelect.value = language;

    document.body.appendChild(launcher);
    document.body.appendChild(popup);

    // ----------------------------------------------
    // State
    // ----------------------------------------------

    var state = "idle"; // idle | listening | processing | speaking
    var recognition = null;
    var interimBubble = null;
    var activeChatController = null;
    var activeUtterance = null;
    var speechTimer = null;
    var restartTimer = null;
    var navigationTimer = null;
    var silentRestarts = 0;
    var interactionId = 0;
    var isDestroyed = false;
    var voices = [];

    function text(key) {
      return LANGUAGES[language][key];
    }

    function setStatus(message) {
      statusEl.textContent = message || "";
    }

    function setState(nextState) {
      state = nextState;
      micBtn.classList.toggle("trv-listening", nextState === "listening");
      waveEl.classList.toggle("trv-active", nextState === "listening");
    }

    function isPopupOpen() {
      return popup.classList.contains("trv-open");
    }

    function appendMessage(message, sender, extraClass) {
      var div = document.createElement("div");
      div.className =
        "trv-msg" +
        (sender === "user" ? " trv-user" : "") +
        (extraClass ? " " + extraClass : "");
      div.textContent = message;
      bodyEl.appendChild(div);
      bodyEl.scrollTop = bodyEl.scrollHeight;
      return div;
    }

    function clearInterimBubble() {
      if (!interimBubble) return;
      interimBubble.remove();
      interimBubble = null;
    }

    function stopRecognition() {
      var active = recognition;
      recognition = null;
      clearTimeout(restartTimer);
      if (active) {
        try {
          active.abort();
        } catch (error) {
          console.warn("[Trivexa] Recognition abort error:", error);
        }
      }
      clearInterimBubble();
    }

    function stopSpeaking() {
      activeUtterance = null;
      clearTimeout(speechTimer);
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    }

    function cancelChatRequest() {
      if (!activeChatController) return;
      activeChatController.abort();
      activeChatController = null;
    }

    function cancelNavigation() {
      if (navigationTimer) {
        clearTimeout(navigationTimer);
        navigationTimer = null;
      }
    }

    function stopEverything() {
      interactionId++;
      stopRecognition();
      cancelChatRequest();
      cancelNavigation();
      stopSpeaking();
      setState("idle");
      setStatus("");
    }

    function listenSoon() {
      clearTimeout(restartTimer);
      restartTimer = setTimeout(startListening, 350);
    }

    // ----------------------------------------------
    // Text-to-speech
    // ----------------------------------------------

    function loadVoices() {
      if ("speechSynthesis" in window) {
        voices = window.speechSynthesis.getVoices();
      }
    }

    loadVoices();
    if ("speechSynthesis" in window && window.speechSynthesis.addEventListener) {
      window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
    }

    function findVoice(code) {
      var prefix = code.slice(0, 2);
      var matches = voices.filter(function (voice) {
        return voice.lang.toLowerCase().replace("_", "-").indexOf(prefix) === 0;
      });
      var exact = matches.filter(function (voice) {
        return voice.lang.replace("_", "-") === code;
      });
      return exact[0] || matches[0] || null;
    }

    function replyLanguage(message) {
      if (/[\u0980-\u09FF]/.test(message)) return "bn-BD";
      if (/[\u0900-\u0963\u0971-\u097F]/.test(message)) return "hi-IN";
      return language;
    }

    function splitForSpeech(message) {
      var sentences = message.match(/[^.!?।\n]+[.!?।]*\s*/g) || [message];
      var chunks = [];
      var current = "";
      sentences.forEach(function (sentence) {
        if (current && (current + sentence).length > 160) {
          chunks.push(current);
          current = "";
        }
        current += sentence;
      });
      if (current.trim()) chunks.push(current);
      return chunks;
    }

    function speak(message, onDone) {
      if (!isPopupOpen() || isDestroyed) {
        if (onDone) onDone();
        return;
      }

      stopRecognition();
      stopSpeaking();

      var currentInteraction = interactionId;
      var code = replyLanguage(message);
      var voice = null;

      if ("speechSynthesis" in window) {
        loadVoices();
        voice = findVoice(code);
      }

      if (!("speechSynthesis" in window) || (voices.length && !voice)) {
        setState("idle");
        setStatus(LANGUAGES[code].noVoice);
        if (onDone) onDone();
        return;
      }

      var chunks = splitForSpeech(message);
      var index = 0;

      setState("speaking");
      setStatus(text("speaking"));

      function finish() {
        if (currentInteraction !== interactionId) return;
        activeUtterance = null;
        setState("idle");
        setStatus("");
        if (typeof onDone === "function") onDone();
        else listenSoon();
      }

      function next() {
        clearTimeout(speechTimer);
        if (currentInteraction !== interactionId) return;
        if (index >= chunks.length) return finish();

        var utterance = new SpeechSynthesisUtterance(chunks[index++]);
        activeUtterance = utterance;
        utterance.lang = code;
        if (voice) utterance.voice = voice;

        function done() {
          if (activeUtterance === utterance) next();
        }

        utterance.onend = done;
        utterance.onerror = done;

        window.speechSynthesis.speak(utterance);

        speechTimer = setTimeout(function () {
          window.speechSynthesis.cancel();
          done();
        }, 5000 + utterance.text.length * 150);
      }

      next();
    }

    // ----------------------------------------------
    // Navigation
    // ----------------------------------------------

    function handleNavigation(nav) {
      if (!nav || !nav.path) return;
      cancelNavigation();

      navigationTimer = setTimeout(function () {
        navigationTimer = null;
        var path = String(nav.path);

        if (/^https?:\/\//i.test(path)) {
          window.open(path, "_blank", "noopener");
        } else {
          window.location.href = path;
        }
      }, NAVIGATION_DELAY);
    }

    // ----------------------------------------------
    // Backend chat
    // ----------------------------------------------

    function sendToBackend(message) {
      if (!message || !isPopupOpen()) return;

      cancelChatRequest();
      cancelNavigation();

      var controller = new AbortController();
      var currentInteraction = interactionId;
      activeChatController = controller;

      setState("processing");
      setStatus(text("thinking"));

      var timer = setTimeout(function () {
        controller.abort();
      }, CHAT_TIMEOUT);

      function isStale() {
        return currentInteraction !== interactionId || !isPopupOpen() || isDestroyed;
      }

      fetch(API_BASE + "/api/public/assistant/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: userId,
          message: message,
          language: language
        }),
        signal: controller.signal
      })
        .then(function (response) {
          if (!response.ok) {
            throw new Error("Chat request failed: " + response.status);
          }
          return response.json();
        })
        .then(function (data) {
          if (isStale()) return;

          if (
            !isObject(data) ||
            data.success !== true ||
            typeof data.reply !== "string" ||
            !data.reply.trim()
          ) {
            throw new Error("Invalid AI response.");
          }

          appendMessage(data.reply.trim(), "bot");

          // 🔑 If the backend detected navigation intent, navigate
          // AFTER the reply finishes speaking.
          if (data.navigation && data.navigation.path) {
            speak(data.reply.trim(), function () {
              if (currentInteraction !== interactionId) return;
              handleNavigation(data.navigation);
            });
          } else {
            speak(data.reply.trim());
          }
        })
        .catch(function (error) {
          if (isStale()) return;
          console.error("[Trivexa] Chat error:", error);
          setState("idle");
          setStatus(text("retry"));
          appendMessage(text("error"), "bot");
        })
        .finally(function () {
          clearTimeout(timer);
          if (activeChatController === controller) {
            activeChatController = null;
          }
        });
    }

    // ----------------------------------------------
    // Speech recognition
    // ----------------------------------------------

    function startListening() {
      if (isDestroyed || !isPopupOpen() || state !== "idle") return;

      var SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;

      if (!SpeechRecognition) {
        setStatus("Voice input is not supported. Please use Chrome or Edge.");
        return;
      }

      clearInterimBubble();

      var session;
      var heard = "";
      var submitted = false;
      var failed = false;

      try {
        session = new SpeechRecognition();
      } catch (error) {
        console.error("[Trivexa] Recognition creation failed:", error);
        setStatus("Could not initialize voice input.");
        return;
      }

      recognition = session;
      session.lang = language;
      session.interimResults = true;
      session.continuous = false;
      session.maxAlternatives = 1;

      setState("listening");
      setStatus(text("listening"));

      function submit(message) {
        if (submitted) return;
        submitted = true;
        silentRestarts = 0;
        setState("processing");
        stopRecognition();
        appendMessage(message, "user");
        sendToBackend(message);
      }

      // 🔑 FIX: start from resultIndex and only submit FINAL text
      session.onresult = function (event) {
        if (recognition !== session || state !== "listening") return;

        var finalText = "";
        var interimText = "";

        for (var i = event.resultIndex; i < event.results.length; i++) {
          var result = event.results[i];
          if (result.isFinal) finalText += result[0].transcript + " ";
          else interimText += result[0].transcript + " ";
        }

        heard = (finalText + interimText).replace(/\s+/g, " ").trim();
        if (!heard) return;

        // Only submit when we have a FINAL result and no pending interim.
        if (finalText.trim() && !interimText.trim()) {
          submit(finalText.trim());
          return;
        }

        if (!interimBubble) {
          interimBubble = appendMessage(heard, "user", "trv-interim");
        } else {
          interimBubble.textContent = heard;
          bodyEl.scrollTop = bodyEl.scrollHeight;
        }
      };

      session.onerror = function (event) {
        if (recognition !== session) return;

        if (event.error === "no-speech" || event.error === "aborted") return;

        failed = true;
        recognition = null;
        setState("idle");
        clearInterimBubble();

        var messages = {
          "not-allowed": "Please allow microphone access.",
          "service-not-allowed": "Please allow microphone access.",
          "audio-capture": "No microphone was found.",
          "network": "Speech recognition network error.",
          "language-not-supported":
            "This browser can't listen in " + LANGUAGES[language].label + "."
        };

        setStatus(messages[event.error] || text("retry"));
      };

      // 🔑 FIX: never submit partial text from onend — just retry listening.
      session.onend = function () {
        if (failed || recognition !== session) return;
        recognition = null;

        if (state !== "listening") return;
        if (submitted) return;

        setState("idle");
        clearInterimBubble();

        if (silentRestarts < MAX_SILENT_RESTARTS) {
          silentRestarts++;
          listenSoon();
        } else {
          setStatus(text("retry"));
        }
      };

      try {
        session.start();
      } catch (error) {
        console.error("[Trivexa] Recognition start failed:", error);
        recognition = null;
        setState("idle");
        setStatus(text("retry"));
      }
    }

    // ----------------------------------------------
    // Events
    // ----------------------------------------------

    function closeAssistant() {
      popup.classList.remove("trv-open");
      stopEverything();
    }

    launcher.addEventListener("click", function () {
      if (isPopupOpen()) closeAssistant();
      else if (!isDestroyed) popup.classList.add("trv-open");
    });

    closeBtn.addEventListener("click", closeAssistant);

    langSelect.addEventListener("change", function () {
      stopEverything();
      language = langSelect.value;
    });

    micBtn.addEventListener("click", function () {
      if (!isPopupOpen()) return;

      silentRestarts = 0;

      if (state === "processing") {
        setStatus(text("thinking"));
        return;
      }

      if (state === "listening") {
        stopRecognition();
        setState("idle");
        setStatus(text("retry"));
        return;
      }

      clearTimeout(restartTimer);
      cancelNavigation();
      stopSpeaking();
      setState("idle");
      startListening();
    });

    function destroyWidget(event) {
      if (event && event.persisted) {
        stopEverything();
        return;
      }
      if (isDestroyed) return;
      isDestroyed = true;
      stopEverything();
      launcher.remove();
      popup.remove();
      style.remove();
      window.removeEventListener("pagehide", destroyWidget);
      window.__trivexaAssistantLoaded = false;
    }

    window.addEventListener("pagehide", destroyWidget);

    appendMessage(greeting, "bot");
  }
})();