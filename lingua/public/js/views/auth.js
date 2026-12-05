import { api } from "../api.js";
import { setUser } from "../store.js";
import { navigate } from "../router.js";
import { esc, qs, toast, el } from "../ui.js";

export async function render(main, mode = "login") {
  let languages = [];
  try {
    languages = (await api("/languages")).languages;
  } catch (_) {}

  if (mode === "register") {
    main.innerHTML = registerTemplate(languages);
    wireRegister(main, languages);
  } else {
    main.innerHTML = loginTemplate();
    wireLogin(main);
  }
}

function loginTemplate() {
  return `
  <div class="auth-wrap">
    <div class="card">
      <h1>Welcome back 👋</h1>
      <p class="muted">Sign in to keep your streak alive.</p>
      <div id="auth-error" class="form-error" style="display:none"></div>
      <form id="login-form">
        <div class="field">
          <label for="id">Username or email</label>
          <input id="id" name="id" autocomplete="username" placeholder="you@example.com" required />
        </div>
        <div class="field">
          <label for="pw">Password</label>
          <input id="pw" name="pw" type="password" autocomplete="current-password" placeholder="••••••" required />
        </div>
        <button class="btn primary block lg" type="submit">Sign in</button>
      </form>
      <p class="auth-switch small muted">No account? <button class="link" data-go="/register">Create one</button></p>
      <p class="auth-switch small muted">Demo account — <b>Carlos</b> / <b>demo1234</b></p>
    </div>
  </div>`;
}

function wireLogin(main) {
  qs("[data-go]", main).addEventListener("click", () => navigate("/register"));
  const form = qs("#login-form", main);
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const err = qs("#auth-error", main);
    err.style.display = "none";
    const btn = qs("button[type=submit]", form);
    btn.disabled = true;
    btn.textContent = "Signing in…";
    try {
      const { user } = await api("/auth/login", {
        method: "POST",
        body: { username: qs("#id", form).value.trim(), password: qs("#pw", form).value }
      });
      setUser(user);
      toast(`Welcome back, ${user.username}!`, "good");
      navigate("/progress");
    } catch (ex) {
      err.textContent = ex.message;
      err.style.display = "block";
      btn.disabled = false;
      btn.textContent = "Sign in";
    }
  });
}

function registerTemplate(languages) {
  const langOpts = languages
    .map(l => `<option value="${esc(l.code)}">${esc(l.flag)} ${esc(l.name)}</option>`)
    .join("");
  return `
  <div class="auth-wrap">
    <div class="card">
      <h1>Create your account</h1>
      <p class="muted">Pick a language and start your journey.</p>
      <div id="auth-error" class="form-error" style="display:none"></div>
      <form id="reg-form">
        <div class="field">
          <label for="u">Username</label>
          <input id="u" placeholder="linguist99" autocomplete="username" required />
        </div>
        <div class="field">
          <label for="e">Email</label>
          <input id="e" type="email" placeholder="you@example.com" autocomplete="email" required />
        </div>
        <div class="field">
          <label for="p">Password</label>
          <input id="p" type="password" placeholder="At least 6 characters" autocomplete="new-password" required />
        </div>
        <div class="field">
          <label for="native">I speak</label>
          <select id="native">${langOpts}</select>
        </div>
        <div class="field">
          <label for="target">I want to learn</label>
          <select id="target">${langOpts}</select>
        </div>
        <div class="field">
          <label for="lvl">Starting level</label>
          <select id="lvl"></select>
        </div>
        <button class="btn primary block lg" type="submit">Start learning</button>
      </form>
      <p class="auth-switch small muted">Already have an account? <button class="link" data-go="/login">Sign in</button></p>
    </div>
  </div>`;
}

function wireRegister(main, languages) {
  qs("[data-go]", main).addEventListener("click", () => navigate("/login"));
  const targetSel = qs("#target", main);
  const nativeSel = qs("#native", main);
  const lvlSel = qs("#lvl", main);
  targetSel.value = "en";
  nativeSel.value = "en";

  const byCode = Object.fromEntries(languages.map(l => [l.code, l]));
  function fillLevels() {
    const lang = byCode[targetSel.value];
    lvlSel.innerHTML = (lang ? lang.levels : [{ code: "A1", name: "Beginner" }])
      .map(l => `<option value="${esc(l.code)}">${esc(l.code)} · ${esc(l.name)}</option>`)
      .join("");
  }
  fillLevels();
  targetSel.addEventListener("change", fillLevels);

  const form = qs("#reg-form", main);
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const err = qs("#auth-error", main);
    err.style.display = "none";
    const btn = qs("button[type=submit]", form);
    btn.disabled = true;
    btn.textContent = "Creating…";
    try {
      const { user } = await api("/auth/register", {
        method: "POST",
        body: {
          username: qs("#u", form).value.trim(),
          email: qs("#e", form).value.trim(),
          password: qs("#p", form).value,
          nativeLanguage: nativeSel.value,
          targetLanguage: targetSel.value,
          levelCode: lvlSel.value
        }
      });
      setUser(user);
      toast(`Welcome aboard, ${user.username}! 🎉`, "good");
      navigate("/progress");
    } catch (ex) {
      err.textContent = ex.message;
      err.style.display = "block";
      btn.disabled = false;
      btn.textContent = "Start learning";
    }
  });
}
