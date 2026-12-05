import { api } from "../api.js";
import { store } from "../store.js";
import { navigate } from "../router.js";
import { esc, qsa, avatarHtml } from "../ui.js";

export async function render(main) {
  const { leaderboard } = await api("/leaderboard");
  if (!store.user) {
    // refresh highlights once signed in
  }
  main.innerHTML = `
    <div class="row between" style="margin-bottom:6px">
      <h1 style="margin:0">Leaderboard</h1>
      <button class="btn ghost small" data-go="/community">💬 Community</button>
    </div>
    <p class="muted small">Top learners by total XP. Everyone starts at zero — consistency wins.</p>
    <div class="card" style="margin-top:14px">
      ${leaderboard
        .map(
          r => `
        <div class="lb-row ${r.isMe ? "me" : ""}">
          <div class="rank">${r.rank <= 3 ? ["🥇", "🥈", "🥉"][r.rank - 1] : r.rank}</div>
          ${avatarHtml({ username: r.username, avatarColor: r.avatarColor }, "sm")}
          <div>
            <div style="font-weight:700">${esc(r.username)}${r.isMe ? " (you)" : ""}</div>
            <div class="small muted">Level ${r.level} · ${esc((r.targetLanguage || "").toUpperCase())}</div>
          </div>
          <div class="spacer"></div>
          <b>${r.xp} XP</b>
        </div>`
        )
        .join("")}
    </div>
  `;
  qsa("[data-go]", main).forEach(b => b.addEventListener("click", () => navigate(b.dataset.go)));
}
