// DOM + presentation helpers shared by every view.

export function esc(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function qs(sel, root = document) {
  return root.querySelector(sel);
}

export function qsa(sel, root = document) {
  return Array.from(root.querySelectorAll(sel));
}

export function el(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

export function initials(name) {
  const n = String(name || "?").trim();
  if (!n) return "?";
  return n.slice(0, 2).toUpperCase();
}

export function avatarHtml(user, size = 40) {
  const color = (user && user.avatarColor) || "#6d5efc";
  const name = (user && user.username) || "?";
  return `<span class="avatar" style="--av:${esc(color)};width:${size}px;height:${size}px;font-size:${Math.round(size * 0.4)}px">${esc(initials(name))}</span>`;
}

export function scoreColor(score) {
  if (score >= 80) return "#10b981";
  if (score >= 50) return "#f59e0b";
  return "#ef4444";
}

/* ---- toasts ---- */
function pushToast(node, ttl) {
  const root = qs("#toasts");
  if (!root) return;
  root.appendChild(node);
  setTimeout(() => {
    node.classList.add("out");
    setTimeout(() => node.remove(), 260);
  }, ttl);
}

export function toast(message, kind = "info", ttl = 2600) {
  const node = el(
    `<div class="toast ${kind === "good" ? "good" : kind === "bad" ? "bad" : ""}"><span>${esc(message)}</span></div>`
  );
  pushToast(node, ttl);
}

export function achievementToast(a) {
  const node = el(
    `<div class="toast ach"><span class="t-icon">${esc(a.icon || "🏆")}</span><span>Achievement unlocked — <strong>${esc(a.title)}</strong></span></div>`
  );
  pushToast(node, 4200);
}

/* ---- modal ---- */
export function modal(contentHtml, { onMount } = {}) {
  const root = qs("#modal-root");
  const backdrop = el(`<div class="modal-backdrop"><div class="modal"></div></div>`);
  const box = qs(".modal", backdrop);
  box.innerHTML = contentHtml;
  backdrop.addEventListener("click", e => {
    if (e.target === backdrop) close();
  });
  root.appendChild(backdrop);

  const closeBtn = qs(".modal-close", box);
  if (closeBtn) closeBtn.addEventListener("click", () => close());

  function close() {
    backdrop.remove();
    document.removeEventListener("keydown", onKey);
  }
  function onKey(e) {
    if (e.key === "Escape") close();
  }
  document.addEventListener("keydown", onKey);

  if (onMount) onMount(box, close);
  return close;
}

/* ---- dates ---- */
export function fmtDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "";
  const diff = Date.now() - d.getTime();
  const mins = Math.round(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.round(hrs / 24);
  if (days < 7) return `${days}d ago`;
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

export function weekdayShort(dateStr) {
  const d = new Date(dateStr + "T00:00:00");
  return ["S", "M", "T", "W", "T", "F", "S"][d.getDay()];
}

export function spinner() {
  return `<div class="spinner"></div>`;
}

export function emptyState(emoji, text) {
  return `<div class="empty"><span class="emoji">${emoji}</span>${esc(text)}</div>`;
}
