// Hash-based router shared by the app shell and views.
const listeners = new Set();

export function currentPath() {
  const h = location.hash.replace(/^#/, "");
  return h || "/";
}

export function navigate(path) {
  if (currentPath() === path) {
    emit();
    return;
  }
  location.hash = path;
}

export function onRoute(fn) {
  listeners.add(fn);
}

export function emit() {
  const path = currentPath();
  listeners.forEach(fn => fn(path));
  window.scrollTo({ top: 0 });
}

window.addEventListener("hashchange", emit);
