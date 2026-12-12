import { api } from "../api.js";
import { store } from "../store.js";
import { navigate } from "../router.js";
import { esc, spinner, toast } from "../ui.js";

const MODULES = ["vocab", "grammar", "listening", "shadowing"];
const MODULE_META = {
  vocab: { icon: "🃏", label: "Vocabulary" },
  grammar: { icon: "✏️", label: "Grammar" },
  listening: { icon: "🎧", label: "Listening" },
  shadowing: { icon: "🗣️", label: "Speaking" }
};

function lessonRow(lesson, langCode) {
  const dots = MODULES.map(m => `<span class="dot ${lesson.moduleScores && lesson.moduleScores[m] ? "on" : ""}" title="${MODULE_META[m].label}"></span>`).join("");
  return `
    <div class="lesson-row ${lesson.completed ? "completed" : ""}" data-lesson="${esc(lesson.id)}">
      <div class="lesson-main">
        <div class="lesson-title">${esc(lesson.title)}${lesson.completed ? ' <span class="check">✓</span>' : ""}</div>
        <div class="small muted">${esc(lesson.objective || "")}</div>
      </div>
      <div class="module-dots">${dots}</div>
      <span class="pill">+${lesson.xp} XP</span>
    </div>`;
}

export async function render(root, code) {
  root.innerHTML = spinner();
  let course;
  try {
    ({ course } = await api("/courses/" + encodeURIComponent(code)));
  } catch (err) {
    root.innerHTML = `<div class="card"><p>${esc(err.message)}</p><button class="btn" onclick="location.hash='#/'">Back home</button></div>`;
    return;
  }

  const done = course.levels.flatMap(lv => lv.units.flatMap(u => u.lessons)).filter(l => l.completed).length;
  const total = course.levels.flatMap(lv => lv.units.flatMap(u => u.lessons)).length;

  root.innerHTML = `
    <a class="back-link" href="#/">← All languages</a>
    <section class="card" style="margin-bottom:20px">
      <div class="row between wrap">
        <div class="row" style="align-items:center;gap:14px">
          <div style="font-size:2.6rem">${esc(course.flag)}</div>
          <div>
            <h1 style="margin:0">${esc(course.name)} <span class="muted" style="font-size:1rem">${esc(course.nativeName)}</span></h1>
            <p class="muted small" style="margin:2px 0 0">${esc(course.blurb)}</p>
          </div>
        </div>
        <div class="center">
          <div class="stat-val" style="font-size:1.4rem;font-weight:800;color:var(--primary-dark)">${done}/${total}</div>
          <div class="small muted">lessons done</div>
        </div>
      </div>
      ${store.user ? `<div class="bar" style="margin-top:14px"><span style="width:${total ? Math.round((done / total) * 100) : 0}%"></span></div>` : ""}
    </section>
    ${course.levels.map(level => `
      <div class="level-block">
        <div class="level-head">
          <span class="level-code">${esc(level.code)}</span>
          <strong>${esc(level.name)}</strong>
        </div>
        ${level.units.map(unit => `
          <div class="unit">
            <div class="unit-title">${esc(unit.title)} <span class="pill">${esc(unit.theme || "")}</span></div>
            ${unit.lessons.map(l => lessonRow(l, course.code)).join("")}
          </div>`).join("")}
      </div>`).join("")}`;

  root.querySelectorAll("[data-lesson]").forEach(row => {
    row.addEventListener("click", () => {
      if (!store.user) {
        toast("Create a free account to start this lesson.", "info");
        navigate("/register");
        return;
      }
      navigate("/lesson/" + row.dataset.lesson);
    });
  });
}
