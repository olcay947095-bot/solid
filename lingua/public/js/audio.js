// Speech: TTS playback, speech recognition and a MediaRecorder wrapper.

let voices = [];

function loadVoices() {
  if (!("speechSynthesis" in window)) return;
  try {
    voices = window.speechSynthesis.getVoices() || [];
  } catch (e) {
    voices = [];
  }
}

if ("speechSynthesis" in window) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

export function canSpeak() {
  return "speechSynthesis" in window;
}

export function voiceAvailable(lang) {
  if (!canSpeak()) return false;
  if (!voices.length) loadVoices();
  return !!pickVoice(lang);
}

function pickVoice(lang) {
  if (!lang) return null;
  const base = lang.toLowerCase();
  const short = base.split("-")[0];
  return (
    voices.find(v => (v.lang || "").toLowerCase() === base) ||
    voices.find(v => (v.lang || "").toLowerCase().startsWith(short)) ||
    null
  );
}

export function speak(text, lang, rate = 1) {
  if (!canSpeak()) return false;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(text));
    if (lang) u.lang = lang;
    const v = pickVoice(lang);
    if (v) u.voice = v;
    u.rate = rate;
    window.speechSynthesis.speak(u);
    return true;
  } catch (e) {
    return false;
  }
}

export function stopSpeaking() {
  if (canSpeak()) {
    try {
      window.speechSynthesis.cancel();
    } catch (e) {
      /* ignore */
    }
  }
}

/* ---- recording ---- */
export function recordingSupported() {
  return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
}

export class Recorder {
  constructor() {
    this.chunks = [];
    this.recorder = null;
    this.stream = null;
  }

  async start() {
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    this.chunks = [];
    this.recorder = new MediaRecorder(this.stream);
    this.recorder.ondataavailable = e => {
      if (e.data && e.data.size) this.chunks.push(e.data);
    };
    this.recorder.start();
  }

  stop() {
    return new Promise(resolve => {
      if (!this.recorder) return resolve(null);
      this.recorder.onstop = () => {
        const blob = new Blob(this.chunks, { type: "audio/webm" });
        if (this.stream) this.stream.getTracks().forEach(t => t.stop());
        resolve(URL.createObjectURL(blob));
      };
      this.recorder.stop();
    });
  }
}

/* ---- recognition ---- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

export const recognitionSupported = !!SR;

export function recognizeOnce(lang, { onResult, onEnd, onError } = {}) {
  if (!SR) {
    onError && onError(new Error("Speech recognition is not supported in this browser."));
    return null;
  }
  const rec = new SR();
  rec.lang = lang || "en-US";
  rec.interimResults = false;
  rec.maxAlternatives = 1;
  rec.onresult = e => {
    const transcript = e.results[0][0].transcript;
    onResult && onResult(transcript, e);
  };
  rec.onerror = e => onError && onError(e);
  rec.onend = () => onEnd && onEnd();
  try {
    rec.start();
  } catch (e) {
    onError && onError(e);
  }
  return rec;
}

/* ---- text similarity (Levenshtein ratio, 0..1) ---- */
function normalize(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/[\s\p{P}\p{S}]+/gu, "");
}

export function similarity(a, b) {
  const s1 = normalize(a);
  const s2 = normalize(b);
  if (!s1 && !s2) return 1;
  if (!s1 || !s2) return 0;
  const n = s1.length;
  const m = s2.length;
  const dp = new Array(m + 1);
  for (let j = 0; j <= m; j++) dp[j] = j;
  for (let i = 1; i <= n; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= m; j++) {
      const tmp = dp[j];
      const cost = s1[i - 1] === s2[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = tmp;
    }
  }
  return 1 - dp[m] / Math.max(n, m);
}
