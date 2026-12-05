import { api } from "../api.js";
import { navigate } from "../router.js";
import { esc, qs, qsa, scoreColor } from "../ui.js";

const MODULE_LABELS = { vocab: "Vocabulary", grammar: "Grammar", listening: "Listening", shadowing: "Speaking" };

export async function render(main, code) {
  main.innerHTML = `<div class="card"><div class="skeleton" style="width:40%"></div></div>`;
  let course;
  try {
    course = (await api("/courses/" + encodeURIComponent(code))).course;
  } catch (err) {
    main.innerHTML = `<div class="card"><h2>Not found</h2><p class="muted">${esc(err.message)}</p><button class="btn primary" data-go="/">Back home</button></div>`;
    qs("[data-go]", main).addEventListener("click", () => navigate("/"));
    return;
  }

  const totalLessons = course.levels.reduce((n, l) => n + l.units.reduce((m, u) => m + u.lessons.length, 0), 0);
  const doneLessons = course.levels.reduce(
    (n, l) => n + l.units.reduce((m, u) => m + u.lessons.filter(x => x.completed).length, 0),
    0
  );
  const pct = totalLessons ? Math.round((doneLessons / totalLessons) * 100) : 0;

  main.innerHTML = `
    <div class="row" style="margin-bottom:14px">
      <button class="back-btn" id="back">←</button>
      <div class="row" style="gap:12px">
        <span style="font-size:2.2rem">${esc(course.flag)}</span>
        <div>
          <h1 style="margin:0">${esc(course.name)} <span class="muted" style="font-weight:600;font-size:1rem">${esc(course.nativeName)}</span></h1>
          <div class="small muted">${esc(course.script)} script · ${doneLessons}/${totalLessons} lessons complete</div>
        </div>
      </div>
    </div>
    <div class="card" style="margin-bottom:18px">
      <div class="row between small muted" style="margin-bottom:6px"><span>Course progress</span><span style="font-weight:800;color:${scoreColor(pct)}">${pct}%</span></div>
      <div class="progressbar"><span style="width:${pct}%"></span></div>
    </div>
    ${course.levels.map(levelBlock).join("")}
  `;

  qs("#back", main).addEventListener("click", () => navigate("/"));
  qsa("[data-lesson]", main).forEach(r =>
    r.addEventListener("click", () => navigate("/lesson/" + r.dataset.lesson))
  );
}

function levelBlock(level) {
  return `
  <section class="level-block">
    <div class="unit-head">
      <span class="badge-lvl">${esc(level.code)}</span>
      <h2 style="margin:0;font-size:1.2rem">${esc(level.name)}</h2>
    </div>
    ${level.units
      .map(
        unit => `
      <div class="card flat" style="margin-bottom:14px">
        <div class="row between" style="margin-bottom:4px">
          <h3 style="margin:0;font-size:1.05rem">${esc(unit.title)}</h3>
          <span class="pill">${esc(unit.theme)}</span>
        </div>
        <div style="margin-top:10px">
          ${unit.lessons.map(lessonRow).join("")}
        </div>
      </div>`
      )
      .join("")}
  </section>`;
}

function lessonRow(lesson) {
  const mods = ["vocab", "grammar", "listening", "shadowing"];
  return `
  <div class="lesson-row ${lesson.completed ? "done" : ""}" data-lesson="${esc(lesson.id)}">
    <div class="status">${lesson.completed ? "✓" : "▶"}</div>
    <div>
      <div style="font-weight:700">${esc(lesson.title)}</div>
      <div class="small muted">${esc(lesson.objective)}</div>
      <div class="module-scores small muted" style="justify-content:flex-start">
        ${mods.map(m => {
          const s = lesson.moduleScores[m];
          return `<span title="${MODULE_LABELS[m]}${s != null ? " · " + s + "%" : ""}" class="dot ${s != null ? "on" : ""}"></span>`;
        }).join("")}
        <span style="margin-left:6px">${mods.filter(m => lesson.moduleScores[m] != null).length}/4 modules</span>
      </div>
    </div>
    <div class="meta">
      <span class="pill">+${lesson.xp} XP</span>
    </div>
  </div>`;
}
