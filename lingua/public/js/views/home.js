import { api } from "../api.js";
import { store, setLanguages } from "../store.js";
import { navigate } from "../router.js";
import { esc, qs, qsa, scoreColor } from "../ui.js";

export async function render(main) {
  let languages = store.languages;
  if (!languages) {
    languages = (await api("/languages")).languages;
    setLanguages(languages);
  }
  const user = store.user;
  let recs = [];
  if (user) {
    try {
      recs = (await api("/recommendations")).recommendations;
    } catch (_) {}
  }

  main.innerHTML = `
    ${user ? memberHero(user, recs) : guestHero()}
    ${recs.length ? `<h2 style="margin-top:26px">Picked for you</h2><div class="grid cols-3">${recs.map(recCard).join("")}</div>` : ""}
    <h2 style="margin-top:26px">Choose a language</h2>
    <p class="muted small">Six courses, CEFR / JLPT / TOPIK / HSK aligned, each with vocabulary, grammar, listening and speaking drills.</p>
    <div class="grid cols-3" style="margin-top:14px">${languages.map(l => langCard(l, !!user)).join("")}</div>
  `;

  qsa("[data-course]", main).forEach(c =>
    c.addEventListener("click", () => navigate("/course/" + c.dataset.course))
  );
  qsa("[data-lesson]", main).forEach(c =>
    c.addEventListener("click", () => navigate("/lesson/" + c.dataset.lesson))
  );
  qsa("[data-go]", main).forEach(c =>
    c.addEventListener("click", () => navigate(c.dataset.go))
  );
}

function guestHero() {
  return `
  <section class="hero">
    <div class="flags">🇬🇧 🇯🇵 🇰🇷 🇪🇸 🇫🇷 🇨🇳</div>
    <p class="hello">LinguaQuest</p>
    <h1>Learn a language, for real.</h1>
    <p>Levelled courses, interactive vocabulary, grammar, listening and shadowing drills, personalised recommendations and a community that keeps you going.</p>
    <div class="row" style="margin-top:16px">
      <button class="btn primary lg" data-go="/register">Get started free</button>
      <button class="btn ghost lg" data-go="/login" style="background:rgba(255,255,255,.15);color:#fff;border-color:transparent">I have an account</button>
    </div>
  </section>`;
}

function memberHero(user, recs) {
  const next = recs.find(r => r.type === "next" || r.type === "weakness");
  return `
  <section class="hero">
    <div class="flags">📚</div>
    <p class="hello">Welcome back</p>
    <h1>${esc(user.username)} — level ${user.level} ${user.streak ? `· 🔥 ${user.streak}-day streak` : ""}</h1>
    <p>${next ? `Next up: <b>${esc(next.title)}</b>. ${esc(next.reason)}` : "Pick a course below and keep building momentum."}</p>
    <div class="row" style="margin-top:16px">
      ${next && next.lessonId ? `<button class="btn primary lg" data-lesson="${esc(next.lessonId)}">Continue learning</button>` : ""}
      <button class="btn ghost lg" data-go="/progress" style="background:rgba(255,255,255,.15);color:#fff;border-color:transparent">View progress</button>
    </div>
  </section>`;
}

function recCard(r) {
  const icon =
    { next: "➡️", weakness: "🎯", review: "🔁", habit: "🔥", community: "💬", mastery: "🏆" }[r.type] || "✨";
  const target = r.lessonId ? `data-lesson="${esc(r.lessonId)}"` : `data-go="/community"`;
  return `
  <div class="card rec-card" ${target} style="border-left-color:${esc(r.accent || "#6d5efc")}">
    <div class="rec-icon" style="background:${esc(r.accent || "#6d5efc")}">${icon}</div>
    <div>
      <span class="pill">${esc(r.badge)}</span>
      <h3 style="margin:6px 0 2px;font-size:1.05rem">${esc(r.title)}</h3>
      <div class="small muted">${esc(r.subtitle || "")}</div>
      <p class="small muted" style="margin:8px 0 0">${esc(r.reason || "")}</p>
    </div>
  </div>`;
}

function langCard(l, loggedIn) {
  const pct = loggedIn ? l.progress : 0;
  return `
  <button class="card lang-card" data-course="${esc(l.code)}">
    <div class="row between">
      <span class="flag">${esc(l.flag)}</span>
      <span class="muted small">${esc(l.totalLessons)} lessons</span>
    </div>
    <div>
      <h3>${esc(l.name)}</h3>
      <div class="native">${esc(l.nativeName)}</div>
    </div>
    <p class="small muted" style="margin:0">${esc(l.blurb)}</p>
    <div class="levels">${l.levels.map(v => `<span class="badge-lvl">${esc(v.code)}</span>`).join("")}</div>
    ${loggedIn
      ? `<div>
           <div class="row between small muted" style="margin-bottom:6px"><span>Progress</span><span style="color:${scoreColor(pct)};font-weight:800">${pct}%</span></div>
           <div class="progressbar"><span style="width:${pct}%"></span></div>
         </div>`
      : ""}
  </button>`;
}
