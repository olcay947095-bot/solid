// Audio helpers: text-to-speech, microphone recording and (when available)
// on-device speech recognition used by the listening and shadowing modules.

let voices = [];

function loadVoices() {
  if (!("speechSynthesis" in window)) return;
  voices = window.speechSynthesis.getVoices() || [];
}

if ("speechSynthesis" in window) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

export function canSpeak() {
  return "speechSynthesis" in window;
}

function pickVoice(lang) {
  if (!voices.length) loadVoices();
  const base = String(lang || "").toLowerCase();
  return (
    voices.find(v => v.lang && v.lang.toLowerCase() === base) ||
    voices.find(v => v.lang && v.lang.toLowerCase().startsWith(base.slice(0, 2))) ||
    null
  );
}

export function voiceAvailable(lang) {
  return !!pickVoice(lang);
}

export function speak(text, lang, rate = 0.95) {
  return new Promise(resolve => {
    if (!canSpeak() || !text) return resolve(false);
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang || "en-US";
      u.rate = rate;
      const v = pickVoice(lang);
      if (v) u.voice = v;
      u.onend = () => resolve(true);
      u.onerror = () => resolve(false);
      window.speechSynthesis.speak(u);
    } catch (_) {
      resolve(false);
    }
  });
}

export function stopSpeaking() {
  if (canSpeak()) window.speechSynthesis.cancel();
}

// ---- microphone recorder ----
export class Recorder {
  constructor() {
    this.mediaRecorder = null;
    this.chunks = [];
    this.stream = null;
  }

  static supported() {
    return !!(navigator.mediaDevices && window.MediaRecorder);
  }

  async start() {
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    this.chunks = [];
    this.mediaRecorder = new MediaRecorder(this.stream);
    this.mediaRecorder.ondataavailable = e => {
      if (e.data.size > 0) this.chunks.push(e.data);
    };
    this.mediaRecorder.start();
  }

  stop() {
    return new Promise(resolve => {
      if (!this.mediaRecorder) return resolve(null);
      this.mediaRecorder.onstop = () => {
        const blob = new Blob(this.chunks, { type: this.mediaRecorder.mimeType || "audio/webm" });
        this.cleanup();
        resolve(URL.createObjectURL(blob));
      };
      this.mediaRecorder.stop();
    });
  }

  cleanup() {
    if (this.stream) this.stream.getTracks().forEach(t => t.stop());
    this.stream = null;
  }
}

// ---- optional speech recognition ----
export function recognitionSupported() {
  return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
}

export function recognizeOnce(lang) {
  return new Promise(resolve => {
    const Ctor = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Ctor) return resolve(null);
    const rec = new Ctor();
    rec.lang = lang || "en-US";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    let settled = false;
    const done = result => {
      if (settled) return;
      settled = true;
      try {
        rec.stop();
      } catch (_) {}
      resolve(result);
    };
    rec.onresult = e => done(e.results[0][0].transcript);
    rec.onerror = () => done(null);
    rec.onend = () => done(null);
    try {
      rec.start();
      setTimeout(() => done(null), 8000);
    } catch (_) {
      done(null);
    }
  });
}

// Normalise + similarity for comparing a spoken transcript to the target.
export function similarity(a, b) {
  const norm = s =>
    String(s || "")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, "")
      .trim()
      .replace(/\s+/g, " ");
  const x = norm(a);
  const y = norm(b);
  if (!x || !y) return 0;
  const m = x.length;
  const n = y.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1)
      );
    }
  }
  return Math.round((1 - dp[m][n] / Math.max(m, n)) * 100);
}
