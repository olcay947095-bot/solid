import { api } from "../api.js";
import { store } from "../store.js";
import { navigate } from "../router.js";
import { esc, spinner } from "../ui.js";

export async function render(root) {
  root.innerHTML = spinner();
  let data;
  try {
    data = await api("/achievements");
  } catch (err) {
    root.innerHTML = `<div class="card"><p>${esc(err.message)}</p></div>`;
    return;
  }
  const { achievements, stats } = data;
  const unlocked = achievements.filter(a => a.unlocked).length;

  root.innerHTML = `
    <h1>Achievements</h1>
    <p class="muted small">${store.user ? `You have unlocked ${unlocked} of ${achievements.length}.` : "Sign in to start unlocking achievements."}</p>

    ${
      stats
        ? `<section class="section">
            <div class="grid stat-grid">
              <div class="card stat"><div class="stat-val">${stats.xp}</div><div class="stat-label">XP</div></div>
              <div class="card stat"><div class="stat-val">${stats.lessonsCompleted}</div><div class="stat-label">Lessons</div></div>
              <div class="card stat"><div class="stat-val">${stats.vocabCards}</div><div class="stat-label">Cards reviewed</div></div>
              <div class="card stat"><div class="stat-val">${stats.streak}</div><div class="stat-label">Streak</div></div>
            </div>
          </section>`
        : `<div class="card center" style="margin-bottom:20px"><p>Create a free account to track your achievements.</p><button class="btn primary" id="ach-signin">Sign in</button></div>`
    }

    <section class="section">
      <div class="ach-grid">
        ${achievements
          .map(
            a => `
          <div class="ach ${a.unlocked ? "" : "locked"}">
            <div class="ach-icon">${esc(a.icon)}</div>
            <div class="ach-title">${esc(a.title)}</div>
            <div class="ach-desc">${esc(a.desc)}</div>
            <div style="margin-top:8px">${a.unlocked ? '<span class="pill good">Unlocked</span>' : '<span class="pill">Locked</span>'}</div>
          </div>`
          )
          .join("")}
      </div>
    </section>`;

  const signin = document.getElementById("ach-signin");
  if (signin) signin.addEventListener("click", () => navigate("/login"));
}
