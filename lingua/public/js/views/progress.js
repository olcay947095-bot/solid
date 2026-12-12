import { api } from "../api.js";
import { navigate } from "../router.js";
import { esc, spinner, weekdayShort, scoreColor, emptyState } from "../ui.js";

const SKILL_LABELS = { vocab: "Vocabulary", grammar: "Grammar", listening: "Listening", shadowing: "Speaking" };

export async function render(root) {
  root.innerHTML = spinner();
  let d;
  try {
    ({ dashboard: d } = await api("/dashboard"));
  } catch (err) {
    root.innerHTML = `<div class="card"><p>${esc(err.message)}</p></div>`;
    return;
  }

  const { user, stats, skills, week, completedLessons, targetCourse } = d;
  const maxXp = Math.max(1, ...week.map(w => w.xp));
  const unlockedCount = d.achievements.filter(a => a.unlocked).length;

  root.innerHTML = `
    <h1>Your progress</h1>

    <section class="section">
      <div class="grid stat-grid">
        <div class="card stat"><div class="stat-val">${stats.xp}</div><div class="stat-label">Total XP</div></div>
        <div class="card stat"><div class="stat-val">${user.level}</div><div class="stat-label">Level</div></div>
        <div class="card stat"><div class="stat-val">${stats.streak}</div><div class="stat-label">Day streak</div></div>
        <div class="card stat"><div class="stat-val">${stats.lessonsCompleted}</div><div class="stat-label">Lessons done</div></div>
      </div>
    </section>

    <section class="section">
      <div class="section-head"><h2>This week</h2><span class="pill">${week.reduce((a, w) => a + w.xp, 0)} XP</span></div>
      <div class="card">
        <div class="week-chart">
          ${week
            .map(w => `
            <div class="week-col">
              <div class="week-xp">${w.xp || ""}</div>
              <div class="week-bar" style="height:${Math.round((w.xp / maxXp) * 100)}%"></div>
              <div class="week-label">${weekdayShort(w.date)}</div>
            </div>`)
            .join("")}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section-head"><h2>Skill balance</h2></div>
      <div class="card">
        ${Object.keys(SKILL_LABELS)
          .map(k => {
            const v = skills[k] || 0;
            return `
            <div class="skill-row">
              <span class="skill-name">${SKILL_LABELS[k]}</span>
              <div class="bar"><span style="width:${v}%;background:${scoreColor(v)}"></span></div>
              <span class="skill-val">${v}%</span>
            </div>`;
          })
          .join("")}
      </div>
    </section>

    ${
      targetCourse
        ? `<section class="section">
            <div class="section-head"><h2>Target course</h2><a class="link" href="#/course/${esc(targetCourse.code)}">Open</a></div>
            <div class="card">
              <div class="row between">
                <div class="row" style="align-items:center;gap:12px">
                  <div style="font-size:2rem">${esc(targetCourse.flag)}</div>
                  <div>
                    <div class="lang-name">${esc(targetCourse.name)}</div>
                    <div class="small muted">${targetCourse.completedLessons}/${targetCourse.totalLessons} lessons · ${esc(user.levelCode)}</div>
                  </div>
                </div>
                <span class="pill primary">${targetCourse.progress}%</span>
              </div>
              <div class="bar" style="margin-top:12px"><span style="width:${targetCourse.progress}%"></span></div>
            </div>
          </section>`
        : ""
    }

    <section class="section">
      <div class="section-head"><h2>Recent lessons</h2></div>
      ${
        completedLessons.length
          ? completedLessons
              .slice(0, 6)
              .map(
                l => `
          <div class="lesson-row" data-lesson="${esc(l.id)}">
            <div class="lesson-main">
              <div class="lesson-title">${esc(l.title)}</div>
              <div class="small muted">Best score ${l.bestScore || 0}% · +${l.xp || 0} XP</div>
            </div>
            <span class="check">✓</span>
          </div>`
              )
              .join("")
          : emptyState("📘", "No lessons completed yet — start your first one!")
      }
    </section>

    <section class="section">
      <div class="section-head"><h2>Achievements</h2><a class="link" href="#/achievements">See all (${unlockedCount}/${d.achievements.length})</a></div>
      <div class="ach-grid">
        ${d.achievements
          .slice(0, 6)
          .map(a => `<div class="ach ${a.unlocked ? "" : "locked"}"><div class="ach-icon">${esc(a.icon)}</div><div class="ach-title">${esc(a.title)}</div></div>`)
          .join("")}
      </div>
    </section>`;

  root.querySelectorAll("[data-lesson]").forEach(row => {
    row.addEventListener("click", () => navigate("/lesson/" + row.dataset.lesson));
  });
}
