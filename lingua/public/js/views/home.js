import { api } from "../api.js";
import { store } from "../store.js";
import { navigate } from "../router.js";
import { esc, avatarHtml, emptyState } from "../ui.js";

function languageCard(lang) {
  const pct = lang.progress || 0;
  return `
    <div class="card clickable lang-card" data-lang="${esc(lang.code)}">
      <div class="flag">${esc(lang.flag)}</div>
      <div>
        <div class="lang-name">${esc(lang.name)}</div>
        <div class="native">${esc(lang.nativeName)}</div>
      </div>
      <div class="blurb">${esc(lang.blurb)}</div>
      <div class="row between">
        <span class="pill">${lang.totalLessons} lessons</span>
        ${store.user ? `<span class="pill ${pct >= 100 ? "good" : "primary"}">${pct}%</span>` : `<span class="pill primary">${lang.levels.length} levels</span>`}
      </div>
      ${store.user ? `<div class="bar sm"><span style="width:${pct}%"></span></div>` : ""}
    </div>`;
}

function recCard(rec) {
  return `
    <div class="card clickable rec-card" style="--accent:${esc(rec.accent || "#6d5efc")}" data-rec="1">
      <div class="rec-badge">${esc(rec.badge || rec.type)}</div>
      <div class="rec-title">${esc(rec.title)}</div>
      ${rec.subtitle ? `<div class="small muted">${esc(rec.subtitle)}</div>` : ""}
      <div class="rec-reason">${esc(rec.reason || "")}</div>
    </div>`;
}

export async function render(root) {
  const user = store.user;

  if (!user) {
    root.innerHTML = `
      <section class="hero">
        <h1>Learn a language by living in it</h1>
        <p>Immersive, level-based courses in English, Japanese, Korean, Spanish, French, Chinese and more — with interactive vocabulary, grammar, listening and shadowing modules.</p>
        <div class="hero-actions">
          <button class="btn hero-btn" id="cta-start">Start learning free</button>
          <button class="btn hero-btn ghost" id="cta-browse">Browse courses</button>
        </div>
      </section>
      <section class="section">
        <div class="section-head"><h2>Available languages</h2></div>
        <div class="grid lang-grid" id="lang-grid">
          ${store.languages.map(languageCard).join("") || emptyState("🌐", "No languages loaded.")}
        </div>
      </section>
      <section class="section">
        <div class="grid cols-3">
          <div class="card"><div class="ach-icon" style="font-size:2rem">🎯</div><h3>Leveled paths</h3><p class="small muted">Aligned to CEFR, JLPT, TOPIK and HSK so you always know the next step.</p></div>
          <div class="card"><div class="ach-icon" style="font-size:2rem">🎧</div><h3>Interactive modules</h3><p class="small muted">Flashcards, grammar drills, listening and shadowing in every lesson.</p></div>
          <div class="card"><div class="ach-icon" style="font-size:2rem">🏆</div><h3>Progress &amp; community</h3><p class="small muted">Track skills, earn achievements and share your journey.</p></div>
        </div>
      </section>`;

    document.getElementById("cta-start").addEventListener("click", () => navigate("/register"));
    document.getElementById("cta-browse").addEventListener("click", () => {
      const first = store.languages[0];
      if (first) navigate("/course/" + first.code);
    });
    wireLangCards(root);
    return;
  }

  // member
  const target = store.languages.find(l => l.code === user.targetLanguage);
  const xpPct = user.xpForNextLevel ? Math.round((user.xpIntoLevel / user.xpForNextLevel) * 100) : 0;

  root.innerHTML = `
    <section class="hero">
      <h1> ${esc(user.username)}, ready for today's session?</h1>
      <p>Level ${user.level} · ${user.xp} XP · ${user.streak}-day streak</p>
      <div class="bar" style="max-width:340px;background:rgba(255,255,255,0.25)"><span style="width:${xpPct}%;background:#fff"></span></div>
      <p class="small" style="margin-top:8px">${user.xpIntoLevel}/${user.xpForNextLevel} XP to level ${user.level + 1}</p>
    </section>
    <section class="section">
      <div class="section-head"><h2>Recommended for you</h2><a class="link" href="#/progress">View progress</a></div>
      <div class="grid rec-grid" id="recs"><div class="spinner"></div></div>
    </section>
    <section class="section">
      <div class="section-head"><h2>Your languages</h2>${target ? `<span class="pill primary">Focus: ${esc(target.name)}</span>` : ""}</div>
      <div class="grid lang-grid" id="lang-grid">
        ${store.languages.map(languageCard).join("")}
      </div>
    </section>`;

  wireLangCards(root);

  const recs = await api("/recommendations").then(d => d.recommendations).catch(() => []);
  const recsBox = document.getElementById("recs");
  if (!recs.length) {
    recsBox.innerHTML = emptyState("✨", "No recommendations yet — complete a lesson to get personalised suggestions.");
  } else {
    recsBox.innerHTML = recs.map(recCard).join("");
    const cards = recsBox.querySelectorAll("[data-rec]");
    cards.forEach((card, i) => {
      card.addEventListener("click", () => {
        const rec = recs[i];
        if (rec.lessonId) navigate("/lesson/" + rec.lessonId);
        else if (rec.view) navigate("/" + rec.view);
      });
    });
  }
}

function wireLangCards(root) {
  root.querySelectorAll("[data-lang]").forEach(card => {
    card.addEventListener("click", () => navigate("/course/" + card.dataset.lang));
  });
}
