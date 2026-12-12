import { api } from "../api.js";
import { setUser } from "../store.js";
import { navigate } from "../router.js";
import { esc, qs, toast, achievementToast, spinner, scoreColor, emptyState } from "../ui.js";
import {
  speak,
  canSpeak,
  stopSpeaking,
  recognizeOnce,
  recognitionSupported,
  similarity
} from "../audio.js";

const MODULES = [
  { key: "vocab", icon: "🃏", label: "Vocabulary" },
  { key: "grammar", icon: "✏️", label: "Grammar" },
  { key: "listening", icon: "🎧", label: "Listening" },
  { key: "shadowing", icon: "🗣️", label: "Speaking" }
];

let state = null;

export async function render(root, id) {
  stopSpeaking();
  root.innerHTML = spinner();
  let lesson;
  try {
    ({ lesson } = await api("/lessons/" + encodeURIComponent(id)));
  } catch (err) {
    root.innerHTML = `<div class="card"><p>${esc(err.message)}</p><button class="btn" onclick="location.hash='#/'">Back home</button></div>`;
    return;
  }

  state = {
    lesson,
    root,
    active: "vocab",
    done: new Set(Object.keys(lesson.progress.modules || {})),
    speechLang: lesson.speechLang || "en-US"
  };

  layout();
  mountModule();
  renderSummary();
}

function layout() {
  const l = state.lesson;
  state.root.innerHTML = `
    <a class="back-link" href="#/course/${esc(l.langCode)}">← ${esc(l.langName)} course</a>
    <div class="lesson-head">
      <h1>${esc(l.title)}</h1>
      <p class="muted small">${esc(l.objective || "")} · ${esc(l.levelCode)} · +${l.xp} XP on completion</p>
    </div>
    <div class="module-tabs" id="tabs">
      ${MODULES.map(m => `<button class="module-tab" data-tab="${m.key}">${m.icon} ${m.label}</button>`).join("")}
    </div>
    <div id="module-body"></div>
    <div id="lesson-summary"></div>`;

  state.root.querySelectorAll("[data-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (btn.dataset.tab === state.active) return;
      stopSpeaking();
      state.active = btn.dataset.tab;
      updateTabs();
      mountModule();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
  updateTabs();
}

function updateTabs() {
  state.root.querySelectorAll("[data-tab]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === state.active);
    btn.classList.toggle("done", state.done.has(btn.dataset.tab));
  });
}

function mountModule() {
  const box = qs("#module-body", state.root);
  box.innerHTML = "";
  const fn = {
    vocab: mountVocab,
    grammar: mountGrammar,
    listening: mountListening,
    shadowing: mountShadowing
  }[state.active];
  fn(box);
}

/* ---------------- submission ---------------- */

async function submit(module, score, count) {
  state.done.add(module);
  updateTabs();
  try {
    const data = await api("/progress/lesson", {
      method: "POST",
      body: { lessonId: state.lesson.id, module, score, count }
    });
    if (data.user) setUser(data.user);
    if (data.gainedXp) toast(`+${data.gainedXp} XP`, "good");
    (data.unlocked || []).forEach(a => achievementToast(a));
    state.done = new Set(Object.keys((data.lessonProgress && data.lessonProgress.modules) || {}));
    updateTabs();
    renderSummary(data.justCompleted);
  } catch (err) {
    toast(err.message, "bad");
  }
}

function renderSummary(justCompleted) {
  const sum = qs("#lesson-summary", state.root);
  if (!sum) return;
  const allDone = MODULES.every(m => state.done.has(m.key));

  if (allDone) {
    sum.innerHTML = `
      <div class="card result-hero" style="margin-top:16px">
        <div class="big">${justCompleted ? "🏅" : "✅"}</div>
        <h2>${justCompleted ? "Lesson complete!" : "Already mastered"}</h2>
        <p class="muted">All four modules of “${esc(state.lesson.title)}” are done.</p>
        <div class="row center" style="justify-content:center;gap:10px;flex-wrap:wrap">
          <button class="btn primary" id="go-course">Back to ${esc(state.lesson.langName)} course</button>
          <button class="btn ghost" id="go-home">Home</button>
        </div>
      </div>`;
    qs("#go-course", sum).onclick = () => navigate("/course/" + state.lesson.langCode);
    qs("#go-home", sum).onclick = () => navigate("/");
    return;
  }

  const nextMod = MODULES.find(m => !state.done.has(m.key));
  const doneCount = MODULES.filter(m => state.done.has(m.key)).length;
  sum.innerHTML = `
    <div class="card tight center" style="margin-top:16px">
      <div class="small muted">${doneCount} / ${MODULES.length} modules complete</div>
      <div style="margin-top:10px">
        <button class="btn primary" id="go-next">${nextMod.icon} Continue to ${nextMod.label}</button>
      </div>
    </div>`;
  qs("#go-next", sum).onclick = () => {
    stopSpeaking();
    state.active = nextMod.key;
    updateTabs();
    mountModule();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
}

let submittingGuard = false;
function submitOnce(module, score, count) {
  if (submittingGuard) return;
  submittingGuard = true;
  submit(module, score, count).finally(() => {
    submittingGuard = false;
  });
}

function resultCard(kind, score, correct, total, detail) {
  const emoji = score >= 80 ? "🎉" : score >= 50 ? "👍" : "💪";
  return `
    <div class="card result-hero">
      <div class="big">${emoji}</div>
      <h2>${kind} complete</h2>
      <div class="score-ring" style="--ring:${scoreColor(score)};--val:${score}"><span>${score}%</span></div>
      <p class="muted">${esc(detail || `You got ${correct} of ${total} right.`)}</p>
    </div>`;
}

/* ---------------- Vocabulary ---------------- */

function mountVocab(box) {
  const cards = state.lesson.vocab || [];
  if (!cards.length) {
    box.innerHTML = emptyState("🃏", "No vocabulary in this lesson.");
    return;
  }
  const queue = cards.map((_, i) => i);
  const results = {};
  let flipped = false;

  box.innerHTML = `
    <p class="muted small center">Tap the card to reveal the meaning, then rate yourself honestly.</p>
    <div class="flashcard" id="fc">
      <div class="flashcard-inner" id="fci">
        <div class="flash-face front">
          <div class="flash-term" id="v-term"></div>
          <div class="flash-reading" id="v-read"></div>
          <div class="flash-hint">Tap to flip</div>
        </div>
        <div class="flash-face back">
          <div class="flash-meaning" id="v-mean"></div>
          <div class="flash-example" id="v-ex"></div>
          <div class="flash-example" id="v-exm" style="opacity:0.8"></div>
        </div>
      </div>
    </div>
    <div class="row center" id="vocab-controls" style="justify-content:center;flex-wrap:wrap"></div>
    <p class="center small muted" id="vocab-progress"></p>`;

  qs("#fc", box).addEventListener("click", () => {
    flipped = !flipped;
    paint();
  });

  function paint() {
    if (!queue.length) return finish();
    const idx = queue[0];
    const c = cards[idx];
    qs("#v-term", box).textContent = c.term;
    qs("#v-read", box).textContent = c.reading || "";
    qs("#v-mean", box).textContent = c.meaning || "";
    qs("#v-ex", box).textContent = c.example || "";
    qs("#v-exm", box).textContent = c.exampleMeaning || "";
    qs("#fc", box).classList.toggle("flipped", flipped);

    const controls = qs("#vocab-controls", box);
    if (flipped) {
      controls.innerHTML = `
        <button class="btn bad" id="v-again">Review again</button>
        <button class="btn good" id="v-got">Got it</button>`;
      qs("#v-again", box).onclick = e => {
        e.stopPropagation();
        if (results[idx] === undefined) results[idx] = false;
        queue.push(queue.shift());
        flipped = false;
        paint();
      };
      qs("#v-got", box).onclick = e => {
        e.stopPropagation();
        if (results[idx] === undefined) results[idx] = true;
        queue.shift();
        flipped = false;
        paint();
      };
    } else {
      controls.innerHTML = canSpeak() ? `<button class="btn ghost small" id="v-speak">🔊 Hear it</button>` : "";
      const sp = qs("#v-speak", box);
      if (sp)
        sp.onclick = e => {
          e.stopPropagation();
          speak(c.term, state.speechLang);
        };
    }
    const done = Object.keys(results).length;
    qs("#vocab-progress", box).textContent = `${done} / ${cards.length} reviewed`;
  }

  function finish() {
    const total = cards.length;
    const correct = Object.values(results).filter(Boolean).length;
    const score = Math.round((correct / total) * 100);
    box.innerHTML = resultCard("Vocabulary", score, correct, total, `You recalled ${correct} of ${total} words on the first try.`);
    submitOnce("vocab", score, total);
  }

  paint();
}

/* ---------------- Grammar ---------------- */

function mountGrammar(box) {
  const items = state.lesson.grammar || [];
  if (!items.length) {
    box.innerHTML = emptyState("✏️", "No grammar exercises in this lesson.");
    return;
  }
  let i = 0;
  let correct = 0;
  let answered = false;

  function paint() {
    if (i >= items.length) return finish();
    answered = false;
    const q = items[i];
    box.innerHTML = `
      <div class="card">
        <div class="row between"><span class="pill">Question ${i + 1} / ${items.length}</span><span class="small muted">Grammar</span></div>
        <h3 style="margin-top:12px">${esc(q.prompt)}</h3>
        <div id="opts">
          ${q.options
            .map((o, k) => `<div class="q-option" data-opt="${k}"><span class="key">${String.fromCharCode(65 + k)}</span><span>${esc(o)}</span></div>`)
            .join("")}
        </div>
        <div id="explain"></div>
      </div>`;
    box.querySelectorAll("[data-opt]").forEach(opt => {
      opt.addEventListener("click", () => choose(Number(opt.dataset.opt)));
    });
  }

  function choose(k) {
    if (answered) return;
    answered = true;
    const q = items[i];
    box.querySelectorAll("[data-opt]").forEach((o, idx) => {
      if (idx === q.answer) o.classList.add("correct");
      else if (idx === k) o.classList.add("wrong");
    });
    if (k === q.answer) correct++;
    qs("#explain", box).innerHTML = `
      <div class="explain">${k === q.answer ? "✅ Correct. " : "❌ Not quite. "}${esc(q.explanation || "")}</div>
      <button class="btn primary" id="g-next" style="margin-top:12px">${i + 1 >= items.length ? "See results" : "Next question"}</button>`;
    qs("#g-next", box).onclick = () => {
      i++;
      paint();
    };
  }

  function finish() {
    const score = Math.round((correct / items.length) * 100);
    box.innerHTML = resultCard("Grammar", score, correct, items.length);
    submitOnce("grammar", score, items.length);
  }

  paint();
}

/* ---------------- Listening ---------------- */

function mountListening(box) {
  const items = state.lesson.listening || [];
  if (!items.length) {
    box.innerHTML = emptyState("🎧", "No listening exercises in this lesson.");
    return;
  }
  let i = 0;
  let correct = 0;
  let answered = false;

  function paint() {
    if (i >= items.length) return finish();
    answered = false;
    const it = items[i];
    box.innerHTML = `
      <div class="card audio-card">
        <div class="row between"><span class="pill">${i + 1} / ${items.length}</span><span class="small muted">Listening</span></div>
        <div style="margin-top:14px">
          <button class="big-play" id="l-play" title="Play">🔊</button>
        </div>
        <div class="small muted" id="l-status">${canSpeak() ? "Tap to hear the sentence again" : "Text-to-speech is unavailable in this browser"}</div>
        <h3 style="margin-top:16px">${esc(it.question || "What did you hear?")}</h3>
        <div id="opts" style="text-align:left">
          ${it.options
            .map((o, k) => `<div class="q-option" data-opt="${k}"><span class="key">${String.fromCharCode(65 + k)}</span><span>${esc(o)}</span></div>`)
            .join("")}
        </div>
        <div id="explain" style="text-align:left"></div>
      </div>`;
    qs("#l-play", box).onclick = () => speak(it.text, state.speechLang);
    box.querySelectorAll("[data-opt]").forEach(opt => {
      opt.addEventListener("click", () => choose(Number(opt.dataset.opt)));
    });
    speak(it.text, state.speechLang);
  }

  function choose(k) {
    if (answered) return;
    answered = true;
    const it = items[i];
    box.querySelectorAll("[data-opt]").forEach((o, idx) => {
      if (idx === it.answer) o.classList.add("correct");
      else if (idx === k) o.classList.add("wrong");
    });
    if (k === it.answer) correct++;
    qs("#explain", box).innerHTML = `
      <div class="explain">${k === it.answer ? "✅ Correct. " : "❌ Not quite. "}“${esc(it.text)}” — ${esc(it.translation || "")}</div>
      <button class="btn primary" id="l-next" style="margin-top:12px">${i + 1 >= items.length ? "See results" : "Next"}</button>`;
    qs("#l-next", box).onclick = () => {
      i++;
      paint();
    };
  }

  function finish() {
    const score = Math.round((correct / items.length) * 100);
    box.innerHTML = resultCard("Listening", score, correct, items.length);
    submitOnce("listening", score, items.length);
  }

  paint();
}

/* ---------------- Shadowing ---------------- */

const RATINGS = [
  { label: "😅 Hard", value: 40 },
  { label: "🙂 Okay", value: 70 },
  { label: "👍 Easy", value: 100 }
];

function mountShadowing(box) {
  const items = state.lesson.shadowing || [];
  if (!items.length) {
    box.innerHTML = emptyState("🗣️", "No speaking lines in this lesson.");
    return;
  }
  let i = 0;
  const scores = [];
  let currentScore = null;

  function advance(value) {
    scores.push(typeof value === "number" ? value : 70);
    i++;
    paint();
  }

  function paint() {
    if (i >= items.length) return finish();
    currentScore = null;
    const it = items[i];
    box.innerHTML = `
      <div class="card">
        <div class="row between"><span class="pill">${i + 1} / ${items.length}</span><span class="small muted">Speaking</span></div>
        <div class="shadow-target" style="margin-top:12px">${esc(it.text)}</div>
        <div class="shadow-translation">${esc(it.translation || "")}</div>
        ${it.tip ? `<div class="explain">💡 ${esc(it.tip)}</div>` : ""}
        <div class="row center" style="justify-content:center;gap:10px;flex-wrap:wrap;margin:18px 0">
          <button class="btn ghost" id="s-hear">🔊 Hear it</button>
          ${recognitionSupported ? `<button class="btn primary" id="s-mic">🎙️ Speak &amp; score</button>` : ""}
        </div>
        <div id="s-result"></div>
        <div class="center" style="margin-top:10px">
          <div class="small muted">How did it feel?</div>
          <div class="rate-row" id="rate">
            ${RATINGS.map(r => `<button class="btn ghost small" data-rate="${r.value}">${r.label}</button>`).join("")}
          </div>
        </div>
      </div>`;

    qs("#s-hear", box).onclick = () => speak(it.text, state.speechLang);
    box.querySelectorAll("#rate [data-rate]").forEach(b => {
      b.addEventListener("click", () => advance(Number(b.dataset.rate)));
    });
    const mic = qs("#s-mic", box);
    if (mic) mic.addEventListener("click", () => doMic(it));
  }

  function doMic(it) {
    const btn = qs("#s-mic", box);
    if (!btn) return;
    btn.disabled = true;
    btn.textContent = "🎙️ Listening…";
    let gotResult = false;
    recognizeOnce(state.speechLang, {
      onResult: transcript => {
        gotResult = true;
        const sim = similarity(transcript, it.text);
        currentScore = Math.round(sim * 100);
        const res = qs("#s-result", box);
        res.innerHTML = `
          <div class="card tight center" style="margin-top:8px">
            <div class="score-ring" style="--ring:${scoreColor(currentScore)};--val:${currentScore};width:92px;height:92px;font-size:1.35rem"><span style="width:70px;height:70px">${currentScore}%</span></div>
            <div class="transcript">Heard: “${esc(transcript)}”</div>
            <button class="btn primary" id="s-next" style="margin-top:12px">Continue</button>
          </div>`;
        qs("#s-next", box).onclick = () => advance(currentScore);
      },
      onError: () => {
        toast("Microphone unavailable — rate yourself below.", "info");
      },
      onEnd: () => {
        if (!gotResult && !currentScore) {
          btn.disabled = false;
          btn.textContent = "🎙️ Speak & score";
        }
      }
    });
  }

  function finish() {
    const total = scores.length;
    const mean = total ? Math.round(scores.reduce((a, b) => a + b, 0) / total) : 0;
    box.innerHTML = resultCard("Speaking", mean, scores.filter(s => s >= 70).length, total, `Average pronunciation score across ${total} lines.`);
    submitOnce("shadowing", mean, total);
  }

  paint();
}
