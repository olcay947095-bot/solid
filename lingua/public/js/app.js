import { api } from "./api.js";
import { store, setUser, setLanguages, setReady, subscribe } from "./store.js";
import { currentPath, navigate, onRoute, matchPath, emit } from "./router.js";
import { esc, qs, avatarHtml, modal, toast } from "./ui.js";
import { stopSpeaking } from "./audio.js";

import * as Home from "./views/home.js";
import * as Auth from "./views/auth.js";
import * as Course from "./views/course.js";
import * as Lesson from "./views/lesson.js";
import * as Progress from "./views/progress.js";
import * as Community from "./views/community.js";
import * as Achievements from "./views/achievements.js";
import * as Leaderboard from "./views/leaderboard.js";

const TABS = [
  { path: "/", icon: "🏠", label: "Home" },
  { path: "/progress", icon: "📈", label: "Progress" },
  { path: "/community", icon: "💬", label: "Community" },
  { path: "/achievements", icon: "🏆", label: "Awards" },
  { path: "/leaderboard", icon: "🏅", label: "Rank" }
];

/* ---------------- chrome ---------------- */

function renderChrome() {
  renderTopbar();
  renderTabbar();
}

function renderTopbar() {
  const bar = qs("#topbar");
  const user = store.user;
  bar.innerHTML = `
    <div class="topbar-inner">
      <a class="brand" href="#/"><span class="logo">🌍</span><span>Lingua<span class="sub brand-sub">Quest</span></span></a>
      <div class="top-right">
        ${
          user
            ? `<span class="xp-chip">⚡ ${user.xp} XP</span>
               <button class="avatar" id="profile-btn" style="--av:${esc(user.avatarColor)};width:38px;height:38px;font-size:15px" title="${esc(user.username)}">${esc((user.username || "?").slice(0, 2).toUpperCase())}</button>`
            : `<a class="btn ghost small" href="#/login">Sign in</a><a class="btn primary small" href="#/register">Get started</a>`
        }
      </div>
    </div>`;
  const btn = qs("#profile-btn", bar);
  if (btn) btn.addEventListener("click", openProfile);
}

function renderTabbar() {
  const bar = qs("#tabbar");
  const path = currentPath();
  bar.innerHTML = `<div class="tabbar-inner">${TABS.map(
    t => `<button class="tab ${isActive(t.path, path) ? "active" : ""}" data-tab="${t.path}">
      <span class="tab-ico">${t.icon}</span><span>${t.label}</span>
    </button>`
  ).join("")}</div>`;
  bar.querySelectorAll("[data-tab]").forEach(b => {
    b.addEventListener("click", () => navigate(b.dataset.tab));
  });
}

function isActive(tab, path) {
  if (tab === "/") return path === "/";
  return path === tab || path.startsWith(tab + "/");
}

function openProfile() {
  const u = store.user;
  if (!u) return;
  const target = store.languages.find(l => l.code === u.targetLanguage);
  const pct = u.xpForNextLevel ? Math.round((u.xpIntoLevel / u.xpForNextLevel) * 100) : 0;

  modal(
    `
    <div class="modal-head"><h3 style="margin:0">Your profile</h3><button class="modal-close">✕</button></div>
    <div class="row" style="align-items:center;gap:12px;margin-bottom:14px">
      ${avatarHtml(u, 52)}
      <div>
        <div style="font-weight:800">${esc(u.username)}</div>
        <div class="small muted">Level ${u.level} · ${u.xp} XP · ${u.streak}-day streak</div>
      </div>
    </div>
    <div class="row between" style="margin-bottom:8px"><span class="muted small">Learning</span><strong>${target ? esc(target.flag + " " + target.name) : "—"}</strong></div>
    <div class="row between" style="margin-bottom:14px"><span class="muted small">Current level</span><strong>${esc(u.levelCode || "—")}</strong></div>
    <div class="bar" style="margin-bottom:16px"><span style="width:${pct}%"></span></div>
    <div class="stack">
      <button class="btn block" id="p-progress">📈 View progress</button>
      <button class="btn block" id="p-ach">🏆 Achievements</button>
      <button class="btn block" id="p-lb">🏅 Leaderboard</button>
      <button class="btn block bad" id="p-logout">Log out</button>
    </div>`,
    {
      onMount(box, close) {
        qs("#p-progress", box).onclick = () => {
          close();
          navigate("/progress");
        };
        qs("#p-ach", box).onclick = () => {
          close();
          navigate("/achievements");
        };
        qs("#p-lb", box).onclick = () => {
          close();
          navigate("/leaderboard");
        };
        qs("#p-logout", box).onclick = async () => {
          await api("/auth/logout", { method: "POST" }).catch(() => {});
          setUser(null);
          close();
          toast("Signed out.", "good");
          navigate("/");
        };
      }
    }
  );
}

/* ---------------- routing ---------------- */

function guard(fn) {
  if (!store.user) {
    toast("Please sign in first.", "info");
    navigate("/login");
    return;
  }
  return fn();
}

function route(path) {
  stopSpeaking();
  const main = qs("#main");
  let m;
  if (path === "/") return Home.render(main);
  if (path === "/login") return Auth.renderLogin(main);
  if (path === "/register") return Auth.renderRegister(main);
  if (path === "/progress") return guard(() => Progress.render(main));
  if (path === "/community") return Community.render(main);
  if (path === "/achievements") return Achievements.render(main);
  if (path === "/leaderboard") return Leaderboard.render(main);
  if ((m = matchPath("/course/:code", path))) return Course.render(main, m.code);
  if ((m = matchPath("/lesson/:id", path))) return guard(() => Lesson.render(main, m.id));
  main.innerHTML = `<div class="card center"><h2>Page not found</h2><p class="muted">The page you're looking for doesn't exist.</p><button class="btn primary" id="nf-home">Go home</button></div>`;
  qs("#nf-home", main).onclick = () => navigate("/");
}

/* ---------------- boot ---------------- */

async function init() {
  renderChrome();
  subscribe(renderChrome);
  onRoute(path => {
    renderTabbar();
    route(path);
  });

  const [me, langs] = await Promise.all([
    api("/me").catch(() => ({ user: null })),
    api("/languages").catch(() => ({ languages: [] }))
  ]);
  if (me) setUser(me.user);
  setLanguages((langs && langs.languages) || []);
  setReady();

  emit();
}

init();
