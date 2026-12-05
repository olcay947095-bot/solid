// Minimal observable store for session state and cached catalogue data.
const listeners = new Set();

export const store = {
  user: null,
  languages: null
};

export function setUser(user) {
  store.user = user;
  listeners.forEach(fn => fn("user"));
}

export function setLanguages(langs) {
  store.languages = langs;
  listeners.forEach(fn => fn("languages"));
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
