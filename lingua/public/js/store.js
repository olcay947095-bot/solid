// Minimal observable app store: current user + language catalogue.
const state = {
  user: null,
  languages: [],
  ready: false
};

const listeners = new Set();

export const store = state;

function emit() {
  for (const fn of listeners) fn(state);
}

export function setUser(user) {
  state.user = user || null;
  emit();
}

export function setLanguages(languages) {
  state.languages = languages || [];
  emit();
}

export function setReady() {
  state.ready = true;
  emit();
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function languageByCode(code) {
  return state.languages.find(l => l.code === code) || null;
}
