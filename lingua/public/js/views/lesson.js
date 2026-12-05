import { api } from "../api.js";
import { store, setUser } from "../store.js";
import { navigate } from "../router.js";
import { esc, qs, qsa, toast, achievementToast, modal } from "../ui.js";
import {
  speak,
  stopSpeaking,
  canSpeak,
  Recorder,
  recognizeOnce,
  recognitionSupported,
  similarity
} from "../audio.js";

export const MODULES = [
  { key: "vocab", label: "Vocabulary", icon: "🧠", desc: "Memorise new words", verb: "reviews" },
  { key: "grammar", label: "Grammar", icon: "✏️", desc: "Practise structures", verb: "questions" },
  { key: "listening", label: "Listening", icon: "🎧", desc: "Train your ear", verb: "prompts" },
  { key: "shadowing", label: "Speaking", icon: "🗣️", desc: "Shadow out loud", verb: "lines" }
];

let recorder = null;

export async function render(main, id) {
  stopSpeaking();
  main.innerHTML = `<div class="lesson-shell"><div class="card"><div class="skeleton" style="width:50%;margin-bottom:12px"></div><div class="skeleton" style="width:30%"></div></div></div>`;
  let lesson;
  try {
    lesson = (await api("/lessons/" + encodeURIComponent(id))).lesson;
  } catch (err) {
    main.innerHTML = `<div class="card"><h2>Lesson unavailable</h2><p class="muted">${esc(err.message)}</p><button class="btn primary" data-go="/">Home</button></div>`;
    qs("[data-go]", main).addEventListener("click", () => navigate("/"));
    return;
  }

  const progress = {
    completed: lesson.progress.completed,
    modules: Object.assign({}, lesson.progress.modules)
  };

  const shell = document.createElement("div");
  shell.className = "lesson-shell";
  shell.innerHTML = `
    <div class="lesson-head">
      <button class="back-btn" id="back">←</button>
      <div>
        <div class="small muted">${esc(lesson.langName)} · ${esc(lesson.levelCode)}</div>
        <h1 style="margin:2px 0 0;font-size:1.35rem">${esc(lesson.title)}</h1>
      </div>
    </div>
    <p class="muted small">${esc(lesson.objective)}</p>
    ${store.user ? "" : `<div class="card flat row between" style="margin-bottom:12px;background:#fff7ed;border-color:#fed7aa">
        <span class="small">You're browsing as a guest — sign in to save your XP and progress.</span>
        <button class="btn small primary" data-go="/login">Sign in</button>
      </div>`}
    <div class="module-tabs" id="tabs"></div>
    <div id="module-area"></div>
  `;
  main.innerHTML = "";
  main.appendChild(shell);

  const area = qs("#module-area", shell);
  const tabs = qs("#tabs", shell);

  function renderTabs() {
    tabs.innerHTML = MODULES.map(m => {
      const p = progress.modules[m.key];
      const active = m.key === currentKey;
      return `
      <button class="module-tab ${active ? "active" : ""}" data-mod="${m.key}">
        <div class="row between">
          <span class="t">${m.icon} ${m.label}</span>
          ${p ? `<span class="done-check">${p.best}%</span>` : ""}
        </div>
        <div class="s">${p ? "Completed · tap to retry" : m.desc}</div>
      </button>`;
    }).join("");
    qsa("[data-mod]", tabs).forEach(b =>
      b.addEventListener("click", () => open(b.dataset.mod))
    );
    qs("#back", shell).addEventListener("click", () => navigate("/course/" + lesson.langCode));
    qsa("[data-go]", shell).forEach(b =>
      b.addEventListener("click", () => navigate(b.dataset.go))
    );
  }

  let currentKey = firstIncomplete(lesson);

  function open(key) {
    currentKey = key;
    renderTabs();
    stopSpeaking();
    area.innerHTML = "";
    const done = result => finish(key, result);
    if (key === "vocab") renderVocab(area, lesson, done);
    else if (key === "grammar") renderGrammar(area, lesson, done);
    else if (key === "listening") renderListening(area, lesson, done);
    else renderShadowing(area, lesson, done);
  }

  async function finish(key, { score, count }) {
    const meta = MODULES.find(m => m.key === key);
    stopSpeaking();
    let saved = null;
    if (store.user) {
      try {
        saved = await api("/progress/lesson", {
          method: "POST",
          body: { lessonId: lesson.id, module: key, score, count }
        });
        progress.modules[key] = { best: Math.max((progress.modules[key] || {}).best || 0, score), last: score, attempts: 1 };
        progress.completed = saved.lessonProgress.completed;
        setUser(saved.user);
        (saved.unlocked || []).forEach(a => achievementToast(a));
      } catch (err) {
        toast(err.message, "bad");
      }
    } else {
      progress.modules[key] = { best: score, last: score, attempts: 1 };
    }
    const nextKey = MODULES.map(m => m.key).find(k => !progress.modules[k]);
    showSummary(area, { key, meta, score, saved, nextKey });
  }

  function showSummary(area, { key, meta, score, saved, nextKey }) {
    const next = nextKey ? MODULES.find(m => m.key === nextKey) : null;
    const allDone = !nextKey;
    area.innerHTML = `
      <div class="card module-summary">
        <div class="score-ring" style="--p:${score}%"><b>${score}%</b></div>
        <h2>${meta.label} session complete</h2>
        <p class="muted">
          ${saved
            ? `You earned <b>+${saved.gainedXp} XP</b>${saved.justCompleted ? " and completed the lesson 🎉" : ""}.`
            : "Sign in to bank your XP and keep your streak."}
        </p>
        <div class="row" style="justify-content:center;gap:10px;flex-wrap:wrap">
          ${next ? `<button class="btn primary lg" id="next-mod">Next: ${next.icon} ${next.label}</button>` : ""}
          ${allDone ? `<button class="btn primary lg" data-go="/progress">See your progress</button>` : ""}
          <button class="btn ghost" id="retry">Retry</button>
          <button class="btn ghost" id="to-course">Back to course</button>
        </div>
      </div>`;
    if (next) qs("#next-mod", area).addEventListener("click", () => open(next.key));
    qs("#retry", area).addEventListener("click", () => open(key));
    qs("#to-course", area).addEventListener("click", () => navigate("/course/" + lesson.langCode));
    qsa("[data-go]", area).forEach(b => b.addEventListener("click", () => navigate(b.dataset.go)));
    renderTabs();
    if (allDone && progress.completed) {
      modal(`<div class="celebrate"><div class="big">🎉</div><h2>Lesson complete!</h2>
        <p class="muted">You finished all four modules of <b>${esc(lesson.title)}</b>.</p>
        <button class="btn primary block" data-close>Nice!</button></div>`);
    }
  }

  renderTabs();
  open(currentKey);
}

function firstIncomplete(lesson) {
  const mods = lesson.progress.modules || {};
  const next = MODULES.map(m => m.key).find(k => !mods[k]);
  return next || "vocab";
}

/* ------------------------------------------------------------------ *
 * Vocabulary — flashcards
 * ------------------------------------------------------------------ */
function renderVocab(area, lesson, done) {
  const cards = lesson.vocab;
  let i = 0;
  let flipped = false;
  let good = 0;

  function draw() {
    const c = cards[i];
    area.innerHTML = `
      <div class="row between small muted"><span>Card ${i + 1} / ${cards.length}</span><span>Marked known: ${good}</span></div>
      <div class="flashcard ${flipped ? "flipped" : ""}" id="fc">
        <div class="flashcard-inner">
          <div class="flash-face">
            <div class="row" style="gap:10px">
              <span class="term">${esc(c.term)}</span>
              ${canSpeak() ? `<button class="speak-btn" data-speak="${esc(c.term)}" title="Play pronunciation">🔊</button>` : ""}
            </div>
            ${c.reading ? `<div class="reading">${esc(c.reading)}</div>` : ""}
            <div class="small muted">Tap the card to reveal the meaning</div>
          </div>
          <div class="flash-face back">
            <div class="meaning">${esc(c.meaning)}</div>
            ${c.example ? `<div class="example">${esc(c.example)}</div>` : ""}
            ${c.exampleMeaning ? `<div class="small muted">${esc(c.exampleMeaning)}</div>` : ""}
          </div>
        </div>
      </div>
      <div class="row" style="gap:10px">
        <button class="btn ghost lg" id="again" style="flex:1">Again</button>
        <button class="btn primary lg" id="know" style="flex:1">Got it</button>
      </div>`;

    qs("#fc", area).addEventListener("click", () => {
      flipped = !flipped;
      qs("#fc", area).classList.toggle("flipped", flipped);
    });
    const spk = qs("[data-speak]", area);
    if (spk)
      spk.addEventListener("click", e => {
        e.stopPropagation();
        speak(c.term, lesson.speechLang);
      });
    qs("#again", area).addEventListener("click", () => advance(false));
    qs("#know", area).addEventListener("click", () => advance(true));
  }

  function advance(known) {
    if (known) good++;
    if (i + 1 >= cards.length) {
      done({ score: Math.round((good / cards.length) * 100), count: cards.length });
      return;
    }
    i++;
    flipped = false;
    draw();
  }

  draw();
}

/* ------------------------------------------------------------------ *
 * Grammar — multiple choice
 * ------------------------------------------------------------------ */
function renderGrammar(area, lesson, done) {
  const qs_ = lesson.grammar;
  let i = 0;
  let correct = 0;

  function draw() {
    const q = qs_[i];
    area.innerHTML = `
      <div class="row between small muted"><span>Question ${i + 1} / ${qs_.length}</span><span>Correct: ${correct}</span></div>
      <div class="card" style="margin-top:8px">
        <h3 style="font-size:1.2rem">${q.prompt.replace(/_{2,}/g, "<u>&nbsp;&nbsp;&nbsp;&nbsp;</u>")}</h3>
        <div class="quiz-options" id="opts">
          ${q.options
            .map((o, idx) => `<button class="opt" data-i="${idx}">${esc(o)}</button>`)
            .join("")}
        </div>
        <div id="fb"></div>
        <div class="row" style="justify-content:flex-end"><button class="btn primary" id="next" style="display:none">Next</button></div>
      </div>`;
    qsa(".opt", area).forEach(b =>
      b.addEventListener("click", () => choose(Number(b.dataset.i)))
    );
  }

  function choose(idx) {
    const q = qs_[i];
    const correctIdx = q.answer;
    const isRight = idx === correctIdx;
    if (isRight) correct++;
    qsa(".opt", area).forEach(b => {
      const bi = Number(b.dataset.i);
      b.disabled = true;
      if (bi === correctIdx) b.classList.add("correct");
      else if (bi === idx) b.classList.add("wrong");
    });
    const fb = qs("#fb", area);
    fb.innerHTML = `<div class="feedback ${isRight ? "good" : "bad"}">${isRight ? "✓ Correct!" : "✗ Not quite."} ${esc(q.explanation || "")}</div>`;
    const nextBtn = qs("#next", area);
    nextBtn.style.display = "inline-flex";
    nextBtn.onclick = () => {
      if (i + 1 >= qs_.length) {
        done({ score: Math.round((correct / qs_.length) * 100), count: qs_.length });
      } else {
        i++;
        draw();
      }
    };
  }

  draw();
}

/* ------------------------------------------------------------------ *
 * Listening — audio comprehension
 * ------------------------------------------------------------------ */
function renderListening(area, lesson, done) {
  const items = lesson.listening;
  let i = 0;
  let correct = 0;

  function draw() {
    const it = items[i];
    area.innerHTML = `
      <div class="row between small muted"><span>Clip ${i + 1} / ${items.length}</span><span>Correct: ${correct}</span></div>
      <div class="card" style="margin-top:8px;text-align:center">
        ${canSpeak()
          ? `<button class="btn primary lg" id="play" style="margin:10px 0">🔊 Play audio</button>`
          : `<p class="muted small">Audio playback isn't available in this browser — read the prompt below.</p>`}
        <p class="muted small" id="hint">Listen carefully, then answer.</p>
        <h3 style="margin-top:12px">${esc(it.question)}</h3>
        <div class="quiz-options" id="opts">
          ${it.options.map((o, idx) => `<button class="opt" data-i="${idx}">${esc(o)}</button>`).join("")}
        </div>
        <div id="reveal" style="display:none"></div>
        <div class="row" style="justify-content:flex-end"><button class="btn primary" id="next" style="display:none">Next</button></div>
      </div>`;

    const play = qs("#play", area);
    if (play) {
      play.addEventListener("click", () => {
        play.textContent = "🔈 Playing…";
        speak(it.text, lesson.speechLang).then(() => (play.innerHTML = "🔊 Play audio"));
      });
      // auto-play once
      setTimeout(() => speak(it.text, lesson.speechLang), 250);
    }
    qsa(".opt", area).forEach(b => b.addEventListener("click", () => choose(Number(b.dataset.i))));
  }

  function choose(idx) {
    const it = items[i];
    const isRight = idx === it.answer;
    if (isRight) correct++;
    qsa(".opt", area).forEach(b => {
      const bi = Number(b.dataset.i);
      b.disabled = true;
      if (bi === it.answer) b.classList.add("correct");
      else if (bi === idx) b.classList.add("wrong");
    });
    const rev = qs("#reveal", area);
    rev.style.display = "block";
    rev.innerHTML = `
      <div class="feedback ${isRight ? "good" : "bad"}">${isRight ? "✓ Correct!" : "✗ Not quite."}</div>
      <p style="font-size:1.15rem;font-weight:700;margin:6px 0">“${esc(it.text)}”</p>
      <p class="muted small" style="margin:0">${esc(it.translation)}</p>`;
    const nextBtn = qs("#next", area);
    nextBtn.style.display = "inline-flex";
    nextBtn.onclick = () => {
      if (i + 1 >= items.length) done({ score: Math.round((correct / items.length) * 100), count: items.length });
      else {
        i++;
        draw();
      }
    };
  }

  draw();
}

/* ------------------------------------------------------------------ *
 * Shadowing — speak along, record and score
 * ------------------------------------------------------------------ */
function renderShadowing(area, lesson, done) {
  const lines = lesson.shadowing;
  let i = 0;
  const scores = [];
  const micOk = Recorder.supported();
  const recOk = recognitionSupported();

  function draw() {
    const l = lines[i];
    area.innerHTML = `
      <div class="row between small muted"><span>Line ${i + 1} / ${lines.length}</span><span>${scores.length ? "Avg: " + Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) + "%" : ""}</span></div>
      <div class="card" style="margin-top:8px">
        <div class="row" style="gap:10px;align-items:flex-start">
          <div style="flex:1">
            <div style="font-size:1.5rem;font-weight:800">${esc(l.text)}</div>
            <div class="muted" style="margin-top:4px">${esc(l.translation)}</div>
            <p class="small muted" style="margin-top:10px">💡 ${esc(l.tip)}</p>
          </div>
        </div>
        <div class="record-row">
          ${canSpeak() ? `<button class="btn primary" id="play">🔊 Hear it</button>` : ""}
          ${micOk ? `<button class="btn" id="rec"><span class="rec-dot"></span> Record my voice</button>` : ""}
          <span id="mic-status" class="small muted"></span>
        </div>
        <audio id="playback" controls style="display:none;width:100%;margin-top:8px"></audio>
        <div id="rate" class="row" style="gap:10px;margin-top:12px">
          <button class="btn ghost lg" data-rate="60" style="flex:1">😕 Needs work</button>
          <button class="btn primary lg" data-rate="95" style="flex:1">😄 Nailed it</button>
        </div>
        <div class="small muted" style="margin-top:6px">Rate yourself, or record your voice${recOk ? " and we'll check your pronunciation" : ""}.</div>
      </div>`;

    if (canSpeak())
      qs("#play", area).addEventListener("click", () => speak(l.text, lesson.speechLang, 0.9));

    qsa("[data-rate]", area).forEach(b =>
      b.addEventListener("click", () => record(Number(b.dataset.rate)))
    );

    const recBtn = qs("#rec", area);
    if (recBtn) {
      recBtn.addEventListener("click", async () => {
        const status = qs("#mic-status", area);
        if (recorder && recorder.mediaRecorder && recorder.mediaRecorder.state === "recording") {
          const url = await recorder.stop();
          recBtn.innerHTML = `<span class="rec-dot"></span> Record my voice`;
          const pb = qs("#playback", area);
          pb.src = url;
          pb.style.display = "block";
          status.textContent = "";
          if (recOk) {
            status.textContent = "Listening back to check your pronunciation…";
            const heard = await recognizeOnce(lesson.speechLang);
            if (heard) {
              const sim = similarity(heard, l.text);
              status.innerHTML = `We heard: “${esc(heard)}” · match <b>${sim}%</b>`;
              // Auto-fill a rating based on recognition match
              const row = qs("#rate", area);
              row.style.display = "flex";
              row.dataset.auto = String(sim);
            } else {
              status.textContent = "Couldn't capture speech — rate yourself below.";
              qs("#rate", area).style.display = "flex";
            }
          } else {
            qs("#rate", area).style.display = "flex";
          }
        } else {
          try {
            recorder = new Recorder();
            await recorder.start();
            recBtn.innerHTML = `<span class="rec-dot pulse"></span> Stop recording`;
            status.textContent = "Recording… read the sentence aloud.";
          } catch (err) {
            status.textContent = "Microphone unavailable — rate yourself below.";
            qs("#rate", area).style.display = "flex";
          }
        }
      });
    }

    // If mic/recognition isn't available, always show manual rating.
    if (!micOk) qs("#rate", area).style.display = "flex";
  }

  function record(score) {
    const row = qs("#rate", area);
    if (row && row.dataset.auto && Number(row.dataset.auto) > 0 && score === 95) {
      // blend recognition with self-assessment
      score = Math.round((Number(row.dataset.auto) + 95) / 2);
    }
    scores.push(score);
    if (i + 1 >= lines.length) {
      done({ score: Math.round(scores.reduce((a, b) => a + b, 0) / scores.length), count: lines.length });
    } else {
      i++;
      draw();
    }
  }

  draw();
}
