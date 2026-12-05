import { api } from "../api.js";
import { store } from "../store.js";
import { navigate } from "../router.js";
import { esc, qsa } from "../ui.js";

export async function render(main) {
  const { achievements, stats } = await api("/achievements");
  const unlocked = achievements.filter(a => a.unlocked).length;

  main.innerHTML = `
    <div class="row between" style="margin-bottom:6px">
      <h1 style="margin:0">Achievements</h1>
      <span class="pill">${unlocked} / ${achievements.length} unlocked</span>
    </div>
    <p class="muted small">Earn badges as you build your streak, master vocabulary and take part in the community.</p>
    ${!store.user ? `<div class="card flat row between" style="margin:12px 0;background:#fff7ed;border-color:#fed7aa"><span class="small">Sign in to start unlocking these.</span><button class="btn small primary" data-go="/login">Sign in</button></div>` : ""}
    ${stats
      ? `<div class="card" style="margin:14px 0">
          <div class="grid cols-4" style="gap:10px">
            ${miniStat(stats.lessonsCompleted, "Lessons")}
            ${miniStat(stats.xp, "XP")}
            ${miniStat(stats.streak, "Streak")}
            ${miniStat(stats.vocabCards, "Cards")}
          </div>
        </div>`
      : ""}
    <div class="grid cols-3">
      ${achievements.map(achCard).join("")}
    </div>
  `;
  qsa("[data-go]", main).forEach(b => b.addEventListener("click", () => navigate(b.dataset.go)));
}

function miniStat(n, l) {
  return `<div class="stat"><div class="n" style="font-size:1.35rem">${esc(n)}</div><div class="l">${esc(l)}</div></div>`;
}

function achCard(a) {
  return `<div class="card ach ${a.unlocked ? "unlocked" : "locked"}">
    <div class="medal">${a.icon}</div>
    <div>
      <div style="font-weight:800">${esc(a.title)}</div>
      <div class="small muted">${esc(a.desc)}</div>
      ${a.unlocked ? `<div class="small" style="color:var(--good);font-weight:700;margin-top:4px">✓ Unlocked</div>` : ""}
    </div>
  </div>`;
}
