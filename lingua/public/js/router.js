// Hash-based router.
const listeners = new Set();

export function currentPath() {
  const h = window.location.hash.replace(/^#/, "");
  return h || "/";
}

export function navigate(path) {
  if (currentPath() === path) {
    emit();
    return;
  }
  window.location.hash = path;
}

export function onRoute(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function emit() {
  const path = currentPath();
  for (const fn of listeners) fn(path);
}

window.addEventListener("hashchange", emit);

export function matchPath(pattern, path) {
  const p = pattern.split("/").filter(Boolean);
  const s = path.split("/").filter(Boolean);
  if (p.length !== s.length) return null;
  const params = {};
  for (let i = 0; i < p.length; i++) {
    if (p[i].startsWith(":")) params[p[i].slice(1)] = decodeURIComponent(s[i]);
    else if (p[i] !== s[i]) return null;
  }
  return params;
}
