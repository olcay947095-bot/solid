import { api } from "../api.js";
import { store } from "../store.js";
import { navigate } from "../router.js";
import { esc, qs, qsa, scoreColor, weekdayShort } from "../ui.js";

const SKILLS = [
  { key: "vocab", label: "Vocabulary", color: "#6d5efc" },
  { key: "grammar", label: "Grammar", color: "#0ea5e9" },
  { key: "listening", label: "Listening", color: "#10b981" },
  { key: "shadowing", label: "Speaking", color: "#f97316" }
];

export async function render(main) {
  if (!store.user) {
    main.innerHTML = `<div class="card auth-wrap"><h2>Sign in to track progress</h2>
      <p class="muted">Your XP, streaks, skill breakdown and achievements live here.</p>
      <div class="row"><button class="btn primary" data-go="/login">Sign in</button>
      <button class="btn ghost" data-go="/register">Create account</button></div></div>`;
    qsa("[data-go]", main).forEach(b => b.addEventListener("click", () => navigate(b.dataset.go)));
    return;
  }

  const { dashboard } = await api("/dashboard");
  const { stats, skills, week, completedLessons, targetCourse, achievements } = dashboard;
  const maxXp = Math.max(10, ...week.map(w => w.xp));
  const unlocked = achievements.filter(a => a.unlocked);

  main.innerHTML = `
    <div class="row between" style="margin-bottom:16px">
      <h1 style="margin:0">Your progress</h1>
      <span class="pill">Level ${dashboard.user.level}</span>
    </div>

    <div class="card" style="margin-bottom:16px">
      <div class="stat-grid">
        ${stat(stats.xp, "Total XP")}
        ${stat(dashboard.user.level, "Level")}
        ${stat(stats.streak + "🔥", "Day streak")}
        ${stat(stats.lessonsCompleted, "Lessons done")}
      </div>
    </div>

    <div class="grid cols-2">
      <div class="card">
        <h3>This week</h3>
        <p class="small muted">XP earned per day</p>
        <div class="bars">
          ${week
            .map(w => `<div class="bar-wrap">
              <div class="bar ${w.xp ? "" : "dim"}" style="height:${Math.max(4, Math.round((w.xp / maxXp) * 100))}%" title="${w.xp} XP"></div>
              <div class="cap">${weekdayShort(w.date)}</div>
            </div>`)
            .join("")}
        </div>
      </div>

      <div class="card">
        <h3>Skill balance</h3>
        <p class="small muted">Average score per skill</p>
        ${SKILLS.map(
          s => `
          <div class="skill-row">
            <div class="top"><span>${s.label}</span><span style="color:${scoreColor(skills[s.key])}">${skills[s.key] || 0}%</span></div>
            <div class="skill-bar"><span style="width:${skills[s.key] || 0}%;background:${s.color}"></span></div>
          </div>`
        ).join("")}
      </div>
    </div>

    ${targetCourse
      ? `<div class="card" style="margin-top:16px">
          <div class="row between">
            <div class="row" style="gap:12px">
              <span style="font-size:2rem">${esc(targetCourse.flag)}</span>
              <div><h3 style="margin:0">${esc(targetCourse.name)} path</h3>
              <div class="small muted">${targetCourse.completedLessons} / ${targetCourse.totalLessons} lessons · ${esc(targetCourse.nativeName)}</div></div>
            </div>
            <button class="btn primary" data-course="${esc(targetCourse.code)}">Continue</button>
          </div>
          <div class="progressbar" style="margin-top:14px"><span style="width:${targetCourse.progress}%"></span></div>
        </div>`
      : ""}

    <h2 style="margin-top:24px">Recent lessons</h2>
    ${completedLessons.length
      ? `<div class="card">${completedLessons
          .slice(0, 6)
          .map(
            l => `<div class="lesson-row done" data-lesson="${esc(l.id)}">
              <div class="status">✓</div>
              <div><div style="font-weight:700">${esc(l.title)}</div>
              <div class="small muted">Best score ${l.bestScore}% · +${l.xp} XP</div></div>
              <div class="meta"><span class="pill">Review</span></div>
            </div>`
          )
          .join("")}</div>`
      : `<div class="card"><p class="muted">No completed lessons yet — pick a course and finish your first one!</p>
         <button class="btn primary" data-go="/">Browse courses</button></div>`}

    <div class="row between" style="margin-top:24px">
      <h2 style="margin:0">Achievements</h2>
      <button class="link" data-go="/achievements">See all (${unlocked.length}/${achievements.length})</button>
    </div>
    <div class="grid cols-3">${achievements.slice(0, 3).map(achCard).join("")}</div>
  `;

  qsa("[data-go]", main).forEach(b => b.addEventListener("click", () => navigate(b.dataset.go)));
  qsa("[data-course]", main).forEach(b => b.addEventListener("click", () => navigate("/course/" + b.dataset.course)));
  qsa("[data-lesson]", main).forEach(b => b.addEventListener("click", () => navigate("/lesson/" + b.dataset.lesson)));
}

function stat(n, label) {
  return `<div class="stat"><div class="n">${esc(n)}</div><div class="l">${esc(label)}</div></div>`;
}

function achCard(a) {
  return `<div class="card ach ${a.unlocked ? "unlocked" : "locked"}">
    <div class="medal">${a.icon}</div>
    <div><div style="font-weight:800">${esc(a.title)}</div><div class="small muted">${esc(a.desc)}</div></div>
  </div>`;
}
