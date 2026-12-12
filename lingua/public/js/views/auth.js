import { api } from "../api.js";
import { setUser, store } from "../store.js";
import { navigate } from "../router.js";
import { esc, qs, toast } from "../ui.js";

function langOptions(selected) {
  return store.languages
    .map(l => `<option value="${esc(l.code)}"${l.code === selected ? " selected" : ""}>${esc(l.flag)} ${esc(l.name)} — ${esc(l.nativeName)}</option>`)
    .join("");
}

function levelOptions(code, selected) {
  const lang = store.languages.find(l => l.code === code);
  if (!lang) return "";
  return lang.levels
    .map(lv => `<option value="${esc(lv.code)}"${lv.code === selected ? " selected" : ""}>${esc(lv.code)} — ${esc(lv.name)}</option>`)
    .join("");
}

export function renderLogin(root) {
  root.innerHTML = `
    <div class="auth-wrap">
      <div class="card">
        <h1>Welcome back</h1>
        <p class="muted small">Sign in to continue your learning path.</p>
        <div id="err"></div>
        <form id="login-form" novalidate>
          <div class="field">
            <label for="li-id">Username or email</label>
            <input class="input" id="li-id" name="username" autocomplete="username" required>
          </div>
          <div class="field">
            <label for="li-pw">Password</label>
            <input class="input" id="li-pw" name="password" type="password" autocomplete="current-password" required>
          </div>
          <button class="btn primary block" type="submit">Sign in</button>
        </form>
        <div class="auth-switch">
          No account? <a href="#/register">Create one</a>
        </div>
        <div class="auth-switch small muted">
          Demo account: <strong>Carlos</strong> / <strong>demo1234</strong>
        </div>
      </div>
    </div>`;

  const form = qs("#login-form", root);
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const errBox = qs("#err", root);
    errBox.innerHTML = "";
    const btn = qs("button[type=submit]", form);
    btn.disabled = true;
    try {
      const data = await api("/auth/login", {
        method: "POST",
        body: {
          username: qs("#li-id", root).value.trim(),
          password: qs("#li-pw", root).value
        }
      });
      setUser(data.user);
      toast(`Welcome back, ${data.user.username}!`, "good");
      navigate("/");
    } catch (err) {
      errBox.innerHTML = `<div class="form-error">${esc(err.message)}</div>`;
    } finally {
      btn.disabled = false;
    }
  });
}

export function renderRegister(root) {
  const firstCode = (store.languages[0] && store.languages[0].code) || "en";
  root.innerHTML = `
    <div class="auth-wrap">
      <div class="card">
        <h1>Create your account</h1>
        <p class="muted small">Choose what you speak and what you want to learn.</p>
        <div id="err"></div>
        <form id="reg-form" novalidate>
          <div class="field">
            <label for="rg-user">Username</label>
            <input class="input" id="rg-user" autocomplete="username" placeholder="3-20 letters, numbers, _" required>
          </div>
          <div class="field">
            <label for="rg-email">Email</label>
            <input class="input" id="rg-email" type="email" autocomplete="email" required>
          </div>
          <div class="field">
            <label for="rg-pw">Password</label>
            <input class="input" id="rg-pw" type="password" autocomplete="new-password" placeholder="At least 6 characters" required>
          </div>
          <div class="field">
            <label for="rg-native">I speak</label>
            <select class="input" id="rg-native">${langOptions("en")}</select>
          </div>
          <div class="field">
            <label for="rg-target">I want to learn</label>
            <select class="input" id="rg-target">${langOptions(firstCode)}</select>
          </div>
          <div class="field">
            <label for="rg-level">Current level</label>
            <select class="input" id="rg-level">${levelOptions(firstCode, "")}</select>
          </div>
          <button class="btn primary block" type="submit">Start learning</button>
        </form>
        <div class="auth-switch">Already have an account? <a href="#/login">Sign in</a></div>
      </div>
    </div>`;

  const targetSel = qs("#rg-target", root);
  const levelSel = qs("#rg-level", root);
  targetSel.addEventListener("change", () => {
    levelSel.innerHTML = levelOptions(targetSel.value, "");
  });

  const form = qs("#reg-form", root);
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const errBox = qs("#err", root);
    errBox.innerHTML = "";
    const btn = qs("button[type=submit]", form);
    btn.disabled = true;
    try {
      const data = await api("/auth/register", {
        method: "POST",
        body: {
          username: qs("#rg-user", root).value.trim(),
          email: qs("#rg-email", root).value.trim(),
          password: qs("#rg-pw", root).value,
          nativeLanguage: qs("#rg-native", root).value,
          targetLanguage: targetSel.value,
          levelCode: levelSel.value
        }
      });
      setUser(data.user);
      toast(`Welcome, ${data.user.username}! Your path is ready.`, "good");
      navigate("/");
    } catch (err) {
      errBox.innerHTML = `<div class="form-error">${esc(err.message)}</div>`;
    } finally {
      btn.disabled = false;
    }
  });
}
