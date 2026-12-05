import { api } from "./api.js";
import { store, setUser, subscribe } from "./store.js";
import { onRoute, emit, navigate, currentPath } from "./router.js";
import { esc, qs, qsa, avatarHtml, modal } from "./ui.js";
import * as home from "./views/home.js";
import * as course from "./views/course.js";
import * as lesson from "./views/lesson.js";
import * as progress from "./views/progress.js";
import * as community from "./views/community.js";
import * as achievements from "./views/achievements.js";
import * as leaderboard from "./views/leaderboard.js";
import * as auth from "./views/auth.js";

const NAV = [
  { href: "#/", key: "learn", label: "Learn" },
  { href: "#/progress", key: "progress", label: "Progress" },
  { href: "#/community", key: "community", label: "Community" },
  { href: "#/achievements", key: "achievements", label: "Achievements" },
  { href: "#/leaderboard", key: "leaderboard", label: "Leaderboard" }
];

const TABS = [
  { href: "#/", key: "learn", icon: "🏠", label: "Learn" },
  { href: "#/progress", key: "progress", icon: "📈", label: "Progress" },
  { href: "#/community", key: "community", icon: "💬", label: "Community" },
  { href: "#/achievements", key: "achievements", icon: "🏅", label: "Awards" }
];

function xpChip(user) {
  const pct = Math.round(((user.xpIntoLevel || 0) / (user.xpForNextLevel || 100)) * 100);
  return `<div class="xp-chip" title="${user.xpIntoLevel}/${user.xpForNextLevel} XP to level ${user.level + 1}">
    <div class="ring" style="--p:${pct}%"><span>${user.level}</span></div>
    <span>${user.xp} XP</span>
  </div>`;
}

function renderChrome() {
  const user = store.user;
  const path = currentPath();
  const seg0 = path.split("/").filter(Boolean)[0] || "";

  qs("#topbar").innerHTML = `
    <div class="topbar-inner">
      <a class="brand" href="#/">🌍 Lingua<span class="q">Quest</span></a>
      <nav class="nav">
        ${NAV.map(n => `<a href="${n.href}" data-nav="${n.key}" class="${isActive(seg0, n.key) ? "active" : ""}">${n.label}</a>`).join("")}
      </nav>
      <div class="topbar-right">
        ${user
          ? `${xpChip(user)}<button class="avatar ${""}" id="me-btn" style="background:${esc(user.avatarColor)}" title="${esc(user.username)}">${esc((user.username || "?").slice(0, 2).toUpperCase())}</button>`
          : `<a class="btn ghost small" href="#/login">Sign in</a><a class="btn primary small" href="#/register">Get started</a>`}
      </div>
    </div>`;

  qs("#tabbar").innerHTML = TABS.map(
    t => `<a href="${t.href}" class="${isActive(seg0, t.key) ? "active" : ""}"><span class="i">${t.icon}</span>${t.label}</a>`
  ).join("");

  const meBtn = qs("#me-btn");
  if (meBtn) meBtn.addEventListener("click", openProfile);
}

function isActive(seg0, key) {
  if (key === "learn") return seg0 === "" || seg0 === "course" || seg0 === "lesson";
  return seg0 === key;
}

function openProfile() {
  const u = store.user;
  if (!u) return;
  const { close, body } = modal(`
    <div class="row" style="gap:12px;margin-bottom:14px">
      ${avatarHtml(u, "lg")}
      <div>
        <h2 style="margin:0">${esc(u.username)}</h2>
        <div class="small muted">Level ${u.level} · ${u.xp} XP · 🔥 ${u.streak} day streak</div>
      </div>
    </div>
    <div class="row small muted" style="gap:16px;margin-bottom:16px">
      <span>Native: <b>${esc((u.nativeLanguage || "").toUpperCase())}</b></span>
      <span>Learning: <b>${esc((u.targetLanguage || "").toUpperCase())} ${esc(u.levelCode || "")}</b></span>
    </div>
    <button class="btn primary block" id="go-progress">View my progress</button>
    <button class="btn ghost block" id="logout" style="margin-top:10px">Sign out</button>
    <button class="btn ghost block" data-close style="margin-top:10px">Close</button>
  `);
  qs("#go-progress", body).addEventListener("click", () => {
    close();
    navigate("/progress");
  });
  qs("#logout", body).addEventListener("click", async () => {
    try {
      await api("/auth/logout", { method: "POST" });
    } catch (_) {}
    setUser(null);
    close();
    navigate("/");
  });
}

async function route(path) {
  const main = qs("#main");
  const parts = path.split("/").filter(Boolean);
  const seg0 = parts[0] || "";
  const arg = parts[1];
  try {
    switch (seg0) {
      case "":
        await home.render(main);
        break;
      case "course":
        await course.render(main, arg);
        break;
      case "lesson":
        await lesson.render(main, arg);
        break;
      case "progress":
        await progress.render(main);
        break;
      case "community":
        await community.render(main);
        break;
      case "achievements":
        await achievements.render(main);
        break;
      case "leaderboard":
        await leaderboard.render(main);
        break;
      case "login":
        await auth.render(main, "login");
        break;
      case "register":
        await auth.render(main, "register");
        break;
      default:
        await home.render(main);
    }
  } catch (err) {
    main.innerHTML = `<div class="card"><h2>Something went wrong</h2><p class="muted">${esc(err.message)}</p>
      <button class="btn primary" id="retry-home">Home</button></div>`;
    const b = qs("#retry-home");
    if (b) b.addEventListener("click", () => navigate("/"));
  }
}

subscribe(renderChrome);
onRoute(async path => {
  renderChrome();
  await route(path);
});

(async function init() {
  try {
    const { user } = await api("/me");
    if (user) store.user = user;
  } catch (_) {}
  renderChrome();
  emit();
})();
