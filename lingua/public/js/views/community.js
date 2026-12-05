import { api } from "../api.js";
import { store, setUser } from "../store.js";
import { navigate } from "../router.js";
import { esc, qs, qsa, fmtDate, avatarHtml, toast, achievementToast } from "../ui.js";

let activeLang = "";

export async function render(main) {
  const user = store.user;
  main.innerHTML = `
    <div class="row between" style="margin-bottom:16px">
      <h1 style="margin:0">Community</h1>
      <button class="btn ghost small" data-go="/leaderboard">🏆 Leaderboard</button>
    </div>
    ${
      user
        ? `<div class="card composer" style="margin-bottom:16px">
            <div class="row" style="margin-bottom:10px">
              ${avatarHtml(user, "sm")}
              <b>${esc(user.username)}</b>
              <span class="pill" style="margin-left:auto">${esc((user.targetLanguage || "").toUpperCase())}</span>
            </div>
            <textarea id="post-text" rows="2" placeholder="Share what you practised today…"></textarea>
            <div class="row" style="justify-content:flex-end;margin-top:10px">
              <button class="btn primary" id="post-btn">Post</button>
            </div>
          </div>`
        : `<div class="card flat row between" style="margin-bottom:16px;background:#fff7ed;border-color:#fed7aa">
            <span class="small">Join the conversation — sign in to post, like and comment.</span>
            <button class="btn small primary" data-go="/login">Sign in</button>
          </div>`
    }
    <div class="lang-filter" id="filters"></div>
    <div id="feed"><div class="card"><div class="skeleton" style="width:60%"></div></div></div>
  `;

  qsa("[data-go]", main).forEach(b => b.addEventListener("click", () => navigate(b.dataset.go)));
  if (user) qs("#post-btn", main).addEventListener("click", () => submitPost(main));

  const langs = store.languages || (await api("/languages")).languages;
  const filters = qs("#filters", main);
  filters.innerHTML =
    `<button class="chip ${activeLang === "" ? "active" : ""}" data-lang="">🌍 All</button>` +
    langs.map(l => `<button class="chip ${activeLang === l.code ? "active" : ""}" data-lang="${esc(l.code)}">${esc(l.flag)} ${esc(l.name)}</button>`).join("");
  qsa("[data-lang]", filters).forEach(c =>
    c.addEventListener("click", () => {
      activeLang = c.dataset.lang;
      qsa("[data-lang]", filters).forEach(x => x.classList.toggle("active", x === c));
      loadFeed(main);
    })
  );

  loadFeed(main);
}

async function loadFeed(main) {
  const feed = qs("#feed", main);
  feed.innerHTML = `<div class="card"><div class="skeleton" style="width:60%"></div></div>`;
  const { posts } = await api("/community/posts" + (activeLang ? "?lang=" + activeLang : ""));
  if (!posts.length) {
    feed.innerHTML = `<div class="card"><p class="muted">No posts yet — be the first!</p></div>`;
    return;
  }
  feed.innerHTML = posts.map(postCard).join("");
  qsa("[data-like]", feed).forEach(b =>
    b.addEventListener("click", async () => {
      if (!store.user) return toast("Sign in to like posts", "bad");
      const { liked, likeCount } = await api(`/community/posts/${b.dataset.like}/like`, { method: "POST" });
      const post = b.closest(".post");
      b.classList.toggle("liked", liked);
      qs(".like-count", b).textContent = likeCount;
    })
  );
  qsa("[data-comment-toggle]", feed).forEach(b =>
    b.addEventListener("click", () => {
      const form = qs(".comment-form", b.closest(".post"));
      form.style.display = form.style.display === "none" ? "block" : "none";
      const input = qs("input", form);
      if (input) input.focus();
    })
  );
  qsa("[data-comment-submit]", feed).forEach(b =>
    b.addEventListener("click", async () => {
      if (!store.user) return toast("Sign in to comment", "bad");
      const form = b.closest(".comment-form");
      const input = qs("input", form);
      const content = input.value.trim();
      if (!content) return;
      await api(`/community/posts/${b.dataset.commentSubmit}/comments`, { method: "POST", body: { content } });
      input.value = "";
      loadFeed(main);
    })
  );
}

function postCard(p) {
  const comments = p.comments || [];
  return `
  <div class="card post">
    <div class="post-head">
      ${avatarHtml({ username: p.username, avatarColor: p.avatarColor }, "sm")}
      <div>
        <div style="font-weight:800">${esc(p.username)}</div>
        <div class="small muted">${fmtDate(p.createdAt)} · ${esc((p.language || "").toUpperCase())}</div>
      </div>
    </div>
    <div class="content">${esc(p.content)}</div>
    <div class="post-actions">
      <button class="icon-btn ${p.liked ? "liked" : ""}" data-like="${esc(p.id)}">
        ${p.liked ? "❤️" : "🤍"} <span class="like-count">${p.likeCount}</span>
      </button>
      <button class="icon-btn" data-comment-toggle="${esc(p.id)}">💬 ${comments.length}</button>
    </div>
    ${comments.length
      ? `<div style="margin-top:10px">${comments
          .map(
            c => `<div class="comment">
              ${avatarHtml({ username: c.username, avatarColor: c.avatarColor }, "sm")}
              <div class="bubble"><b class="small">${esc(c.username)}</b><div class="small">${esc(c.content)}</div></div>
            </div>`
          )
          .join("")}</div>`
      : ""}
    <div class="comment-form" style="display:none;margin-top:10px">
      <div class="row">
        <input class="comment-input" placeholder="Add a comment…" />
        <button class="btn primary small" data-comment-submit="${esc(p.id)}">Send</button>
      </div>
    </div>
  </div>`;
}

async function submitPost(main) {
  const ta = qs("#post-text", main);
  const content = ta.value.trim();
  if (!content) return toast("Write something first", "bad");
  try {
    const res = await api("/community/posts", { method: "POST", body: { content } });
    ta.value = "";
    (res.unlocked || []).forEach(a => achievementToast(a));
    if (res.unlocked && res.unlocked.some(a => a.id === "social") && store.user) {
      // refresh user stats badge silently
      const me = await api("/me");
      if (me.user) setUser(me.user);
    }
    loadFeed(main);
    toast("Posted!", "good");
  } catch (err) {
    toast(err.message, "bad");
  }
}
