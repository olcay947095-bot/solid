// DOM + formatting helpers shared by all views.

export function esc(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
  );
}

export function el(html) {
  const tpl = document.createElement("template");
  tpl.innerHTML = html.trim();
  return tpl.content.firstElementChild;
}

export const qs = (sel, root = document) => root.querySelector(sel);
export const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

export function initials(name) {
  const s = String(name || "?").trim();
  const parts = s.split(/[\s_]+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return s.slice(0, 2).toUpperCase();
}

export function avatarHtml(user, size = "") {
  const color = (user && user.avatarColor) || "#6d5efc";
  const name = (user && user.username) || "?";
  return `<div class="avatar ${size}" style="background:${esc(color)}">${esc(initials(name))}</div>`;
}

let toastId = 0;
export function toast(message, kind = "", ms = 3200) {
  const root = qs("#toasts");
  if (!root) return;
  const node = el(`<div class="toast ${kind}">${esc(message)}</div>`);
  node.dataset.id = String(++toastId);
  root.appendChild(node);
  setTimeout(() => {
    node.style.transition = "opacity .3s, transform .3s";
    node.style.opacity = "0";
    node.style.transform = "translateY(10px)";
    setTimeout(() => node.remove(), 300);
  }, ms);
}

export function achievementToast(a) {
  const node = el(`<div class="toast ach">🏅 Achievement unlocked — <b>${esc(a.title)}</b></div>`);
  const root = qs("#toasts");
  if (!root) return;
  root.appendChild(node);
  setTimeout(() => {
    node.style.transition = "opacity .3s";
    node.style.opacity = "0";
    setTimeout(() => node.remove(), 300);
  }, 4200);
}

export function modal(html, { onClose } = {}) {
  const root = qs("#modal-root");
  const backdrop = el(`<div class="modal-backdrop"><div class="modal">${html}</div></div>`);
  root.appendChild(backdrop);
  const close = () => {
    backdrop.remove();
    if (onClose) onClose();
  };
  backdrop.addEventListener("click", e => {
    if (e.target === backdrop) close();
  });
  qsa("[data-close]", backdrop).forEach(b => b.addEventListener("click", close));
  return { root: backdrop, close, body: qs(".modal", backdrop) };
}

export function fmtDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  const now = Date.now();
  const diff = Math.floor((now - d.getTime()) / 1000);
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
  return d.toLocaleDateString();
}

export function weekdayShort(dateStr) {
  const d = new Date(dateStr + "T00:00:00");
  return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d.getDay()];
}

export function scoreColor(score) {
  if (score >= 85) return "var(--good)";
  if (score >= 60) return "#f59e0b";
  return "var(--bad)";
}
