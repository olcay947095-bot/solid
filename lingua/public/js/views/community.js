import { api } from "../api.js";
import { store } from "../store.js";
import { navigate } from "../router.js";
import { esc, avatarHtml, fmtDate, spinner, toast, achievementToast, emptyState } from "../ui.js";

let activeFilter = "";

export async function render(root) {
  const user = store.user;

  root.innerHTML = `
    <h1>Community</h1>
    <p class="muted small">Share your progress, ask questions and cheer each other on.</p>

    <div class="row wrap" id="filters" style="margin:16px 0"></div>

    <section class="section">
      ${
        user
          ? `<div class="card composer">
              <div class="row" style="align-items:flex-start;gap:12px">
                ${avatarHtml(user, 42)}
                <div class="grow">
                  <textarea class="input" id="post-text" placeholder="What did you practise today?" maxlength="500"></textarea>
                  <div class="row between" style="margin-top:10px">
                    <select class="input" id="post-lang" style="max-width:200px"></select>
                    <button class="btn primary" id="post-btn">Post</button>
                  </div>
                </div>
              </div>
            </div>`
          : `<div class="card center">
              <p>Join the conversation to share your progress.</p>
              <button class="btn primary" id="community-signin">Sign in</button>
            </div>`
      }
    </section>

    <div id="feed"><div class="spinner"></div></div>`;

  // filter chips
  const filters = document.getElementById("filters");
  const chips = [{ code: "", label: "All" }, ...store.languages.map(l => ({ code: l.code, label: `${l.flag} ${l.name}` }))];
  filters.innerHTML = chips
    .map(c => `<button class="module-tab ${(c.code === activeFilter ? "active" : "")}" data-filter="${esc(c.code)}">${esc(c.label)}</button>`)
    .join("");
  filters.querySelectorAll("[data-filter]").forEach(btn => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter;
      filters.querySelectorAll("[data-filter]").forEach(b => b.classList.toggle("active", b.dataset.filter === activeFilter));
      loadFeed();
    });
  });

  if (user) {
    const sel = document.getElementById("post-lang");
    sel.innerHTML = store.languages
      .map(l => `<option value="${esc(l.code)}"${l.code === user.targetLanguage ? " selected" : ""}>${esc(l.flag)} ${esc(l.name)}</option>`)
      .join("");
    document.getElementById("post-btn").addEventListener("click", async () => {
      const text = document.getElementById("post-text");
      const content = text.value.trim();
      if (!content) return toast("Write something first.", "bad");
      const btn = document.getElementById("post-btn");
      btn.disabled = true;
      try {
        const data = await api("/community/posts", { method: "POST", body: { content, language: sel.value } });
        (data.unlocked || []).forEach(a => achievementToast(a));
        text.value = "";
        toast("Posted!", "good");
        loadFeed();
      } catch (err) {
        toast(err.message, "bad");
      } finally {
        btn.disabled = false;
      }
    });
  } else {
    document.getElementById("community-signin").addEventListener("click", () => navigate("/login"));
  }

  await loadFeed();
}

async function loadFeed() {
  const feed = document.getElementById("feed");
  if (!feed) return;
  feed.innerHTML = `<div class="spinner"></div>`;
  let posts = [];
  try {
    const q = activeFilter ? "?lang=" + encodeURIComponent(activeFilter) : "";
    ({ posts } = await api("/community/posts" + q));
  } catch (err) {
    feed.innerHTML = `<div class="card"><p>${esc(err.message)}</p></div>`;
    return;
  }
  if (!posts.length) {
    feed.innerHTML = emptyState("💬", "No posts here yet. Be the first to share!");
    return;
  }
  feed.innerHTML = posts.map(postHtml).join("");
  posts.forEach(p => wirePost(p));
}

function langFlag(code) {
  const l = store.languages.find(x => x.code === code);
  return l ? l.flag : "";
}

function postHtml(p) {
  const comments = (p.comments || [])
    .map(
      c => `
      <div class="comment">
        ${avatarHtml({ username: c.username, avatarColor: c.avatarColor }, 30)}
        <div class="c-body"><span class="c-name">${esc(c.username)}</span> <span class="muted small">${fmtDate(c.createdAt)}</span><div>${esc(c.content)}</div></div>
      </div>`
    )
    .join("");
  return `
    <div class="card post" data-post="${esc(p.id)}">
      <div class="post-head">
        ${avatarHtml({ username: p.username, avatarColor: p.avatarColor }, 42)}
        <div class="grow">
          <div class="post-name">${esc(p.username)} <span class="pill">${langFlag(p.language)} ${esc(p.language)}</span></div>
          <div class="post-time">${fmtDate(p.createdAt)}</div>
        </div>
      </div>
      <div class="post-body">${esc(p.content)}</div>
      <div class="post-actions">
        <button class="post-action ${p.liked ? "liked" : ""}" data-like>❤️ <span data-like-count>${p.likeCount}</span></button>
        <button class="post-action" data-toggle-comments>💬 ${(p.comments || []).length}</button>
      </div>
      <div class="comments" data-comments style="display:none">
        <div data-comment-list>${comments}</div>
        ${
          store.user
            ? `<div class="comment-form"><input class="input grow" data-comment-input placeholder="Add a comment…" maxlength="300"><button class="btn small primary" data-comment-btn>Send</button></div>`
            : `<div class="small muted">Sign in to comment.</div>`
        }
      </div>
    </div>`;
}

function wirePost(p) {
  const card = document.querySelector(`[data-post="${p.id}"]`);
  if (!card) return;

  const likeBtn = card.querySelector("[data-like]");
  likeBtn.addEventListener("click", async () => {
    if (!store.user) return toast("Sign in to like posts.", "info");
    try {
      const data = await api(`/community/posts/${p.id}/like`, { method: "POST" });
      likeBtn.classList.toggle("liked", data.liked);
      card.querySelector("[data-like-count]").textContent = data.likeCount;
    } catch (err) {
      toast(err.message, "bad");
    }
  });

  const toggle = card.querySelector("[data-toggle-comments]");
  const commentsBox = card.querySelector("[data-comments]");
  toggle.addEventListener("click", () => {
    commentsBox.style.display = commentsBox.style.display === "none" ? "block" : "none";
  });

  const sendBtn = card.querySelector("[data-comment-btn]");
  const input = card.querySelector("[data-comment-input]");
  if (sendBtn && input) {
    const send = async () => {
      const content = input.value.trim();
      if (!content) return;
      sendBtn.disabled = true;
      try {
        const data = await api(`/community/posts/${p.id}/comments`, { method: "POST", body: { content } });
        const list = card.querySelector("[data-comment-list]");
        list.insertAdjacentHTML(
          "beforeend",
          `<div class="comment">${avatarHtml({ username: data.comment.username, avatarColor: data.comment.avatarColor }, 30)}<div class="c-body"><span class="c-name">${esc(data.comment.username)}</span> <span class="muted small">just now</span><div>${esc(data.comment.content)}</div></div></div>`
        );
        input.value = "";
      } catch (err) {
        toast(err.message, "bad");
      } finally {
        sendBtn.disabled = false;
      }
    };
    sendBtn.addEventListener("click", send);
    input.addEventListener("keydown", e => {
      if (e.key === "Enter") send();
    });
  }
}
