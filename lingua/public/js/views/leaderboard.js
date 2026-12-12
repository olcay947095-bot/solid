import { api } from "../api.js";
import { store } from "../store.js";
import { navigate } from "../router.js";
import { esc, avatarHtml, spinner, emptyState } from "../ui.js";

export async function render(root) {
  root.innerHTML = spinner();
  let rows;
  try {
    ({ leaderboard: rows } = await api("/leaderboard"));
  } catch (err) {
    root.innerHTML = `<div class="card"><p>${esc(err.message)}</p></div>`;
    return;
  }

  if (!rows.length) {
    root.innerHTML = `<h1>Leaderboard</h1>${emptyState("🏆", "No learners yet — be the first!")}`;
    return;
  }

  root.innerHTML = `
    <h1>Leaderboard</h1>
    <p class="muted small">Top learners by XP.</p>
    <section class="section">
      ${rows
        .map(
          r => `
        <div class="lb-row ${r.isMe ? "me" : ""}">
          <div class="lb-rank ${r.rank <= 3 ? "top" : ""}">${r.rank <= 3 ? ["🥇", "🥈", "🥉"][r.rank - 1] : r.rank}</div>
          ${avatarHtml({ username: r.username, avatarColor: r.avatarColor }, 40)}
          <div class="lb-name">${esc(r.username)}${r.isMe ? ' <span class="pill primary">You</span>' : ""}</div>
          <div class="center"><div style="font-weight:800">${r.xp}</div><div class="small muted">Lv ${r.level}</div></div>
        </div>`
        )
        .join("")}
    </section>`;

  const me = rows.find(r => r.isMe);
  if (!me && store.user) {
    root.querySelector("section").insertAdjacentHTML("beforeend", `<p class="center muted small">Keep learning to climb into the top 10!</p>`);
  }
}
