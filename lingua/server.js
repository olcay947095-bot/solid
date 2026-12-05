"use strict";

/*
 * LinguaQuest — zero-dependency Node.js backend.
 *
 * Serves the static SPA from ./public and exposes a JSON REST API under /api.
 * Persistence is a single JSON file at ./data/store.json (debounced writes).
 */

const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { LANGUAGES } = require("./curriculum.js");

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const PUBLIC_DIR = path.join(ROOT, "public");
const DATA_DIR = path.join(ROOT, "data");
const DB_FILE = path.join(DATA_DIR, "store.json");
const SESSION_TTL = 1000 * 60 * 60 * 24 * 30; // 30 days

/* ------------------------------------------------------------------ *
 * Curriculum index
 * ------------------------------------------------------------------ */

const LESSON_INDEX = new Map(); // lessonId -> { lesson, langCode, lang, levelId, level, unitId }
const LANG_INDEX = new Map(); // code -> language

for (const lang of LANGUAGES) {
  LANG_INDEX.set(lang.code, lang);
  for (const level of lang.levels) {
    for (const unit of level.units) {
      for (const lesson of unit.lessons) {
        LESSON_INDEX.set(lesson.id, {
          lesson,
          langCode: lang.code,
          lang,
          levelId: level.id,
          level,
          unitId: unit.id
        });
      }
    }
  }
}

/* Ordered flat lesson list, used for sequencing / recommendations. */
const ORDERED_LESSONS = [];
for (const lang of LANGUAGES) {
  for (const level of lang.levels) {
    for (const unit of level.units) {
      for (const lesson of unit.lessons) {
        ORDERED_LESSONS.push({ lesson, langCode: lang.code, levelId: level.id });
      }
    }
  }
}

const MODULES = ["vocab", "grammar", "listening", "shadowing"];
const MODULE_LABELS = {
  vocab: "Vocabulary",
  grammar: "Grammar",
  listening: "Listening",
  shadowing: "Speaking"
};

/* ------------------------------------------------------------------ *
 * Persistence
 * ------------------------------------------------------------------ */

function defaultDB() {
  return {
    users: [],
    sessions: {},
    posts: [],
    counters: { user: 0, post: 0, comment: 0 }
  };
}

let db = defaultDB();
let writeTimer = null;

function loadDB() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
      db = Object.assign(defaultDB(), parsed);
      db.counters = Object.assign({ user: 0, post: 0, comment: 0 }, db.counters);
    }
  } catch (err) {
    console.error("[db] failed to load, starting fresh:", err.message);
    db = defaultDB();
  }
}

function saveDB() {
  if (writeTimer) return;
  writeTimer = setTimeout(() => {
    writeTimer = null;
    try {
      fs.mkdirSync(DATA_DIR, { recursive: true });
      fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
    } catch (err) {
      console.error("[db] write failed:", err.message);
    }
  }, 250);
}

/* ------------------------------------------------------------------ *
 * Helpers
 * ------------------------------------------------------------------ */

function uid() {
  return crypto.randomBytes(12).toString("hex");
}

function hashPassword(password, salt) {
  return crypto.scryptSync(password, salt, 64).toString("hex");
}

function verifyPassword(password, user) {
  const candidate = Buffer.from(hashPassword(password, user.salt), "hex");
  const stored = Buffer.from(user.passwordHash, "hex");
  if (candidate.length !== stored.length) return false;
  return crypto.timingSafeEqual(candidate, stored);
}

function todayStr(offsetDays = 0) {
  const d = new Date();
  if (offsetDays) d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

function avatarColor(seed) {
  const palette = ["#6d5efc", "#0ea5e9", "#f97316", "#10b981", "#ec4899", "#8b5cf6", "#ef4444", "#14b8a6"];
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return palette[h % palette.length];
}

function parseCookies(req) {
  const header = req.headers.cookie;
  const out = {};
  if (!header) return out;
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
  }
  return out;
}

function send(res, status, body, headers = {}) {
  const payload = typeof body === "string" ? body : JSON.stringify(body);
  res.writeHead(status, Object.assign({ "Content-Type": "application/json; charset=utf-8" }, headers));
  res.end(payload);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    let size = 0;
    req.on("data", chunk => {
      size += chunk.length;
      if (size > 1_000_000) {
        reject(new Error("payload too large"));
        req.destroy();
        return;
      }
      raw += chunk;
    });
    req.on("end", () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch (err) {
        reject(new Error("invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

function levelForXp(xp) {
  // Every level needs progressively more XP.
  let level = 1;
  let need = 100;
  let remaining = xp;
  while (remaining >= need) {
    remaining -= need;
    level += 1;
    need = Math.round(need * 1.25);
  }
  return { level, into: remaining, need };
}

/* ------------------------------------------------------------------ *
 * Achievements
 * ------------------------------------------------------------------ */

const ACHIEVEMENTS = [
  { id: "first_lesson", icon: "🌟", title: "First Steps", desc: "Complete your first lesson.", test: s => s.lessonsCompleted >= 1 },
  { id: "five_lessons", icon: "📚", title: "Getting Serious", desc: "Complete 5 lessons.", test: s => s.lessonsCompleted >= 5 },
  { id: "ten_lessons", icon: "🎓", title: "Dedicated Learner", desc: "Complete 10 lessons.", test: s => s.lessonsCompleted >= 10 },
  { id: "xp_100", icon: "⚡", title: "Quick Starter", desc: "Earn 100 XP.", test: s => s.xp >= 100 },
  { id: "xp_500", icon: "🔥", title: "On Fire", desc: "Earn 500 XP.", test: s => s.xp >= 500 },
  { id: "streak_3", icon: "📅", title: "Three Day Streak", desc: "Study 3 days in a row.", test: s => s.streak >= 3 },
  { id: "streak_7", icon: "🗓️", title: "Week Warrior", desc: "Study 7 days in a row.", test: s => s.streak >= 7 },
  { id: "vocab_20", icon: "🧠", title: "Word Collector", desc: "Review 20 vocabulary cards.", test: s => s.vocabCards >= 20 },
  { id: "vocab_100", icon: "📖", title: "Lexicon Builder", desc: "Review 100 vocabulary cards.", test: s => s.vocabCards >= 100 },
  { id: "grammar_ace", icon: "✏️", title: "Grammar Ace", desc: "Score 100% on a grammar exercise.", test: s => s.grammarPerfect >= 1 },
  { id: "listener_10", icon: "🎧", title: "Keen Ear", desc: "Finish 10 listening prompts.", test: s => s.listeningDone >= 10 },
  { id: "speaker_10", icon: "🗣️", title: "Out Loud", desc: "Finish 10 shadowing lines.", test: s => s.shadowingDone >= 10 },
  { id: "polyglot", icon: "🌍", title: "Polyglot", desc: "Study two different languages.", test: s => s.languagesStudied >= 2 },
  { id: "social", icon: "🤝", title: "Community Voice", desc: "Share your first post.", test: s => s.posts >= 1 }
];
const ACHIEVEMENT_MAP = new Map(ACHIEVEMENTS.map(a => [a.id, a]));

function userStats(user) {
  const p = user.progress || {};
  const lessons = p.lessons || {};
  const s = user.stats || {};
  return {
    lessonsCompleted: Object.values(lessons).filter(l => l.completed).length,
    xp: user.xp || 0,
    streak: user.streak || 0,
    vocabCards: s.vocabCards || 0,
    grammarPerfect: s.grammarPerfect || 0,
    listeningDone: s.listeningDone || 0,
    shadowingDone: s.shadowingDone || 0,
    languagesStudied: Object.keys(s.langs || {}).length,
    posts: s.posts || 0
  };
}

function evaluateAchievements(user) {
  const stats = userStats(user);
  const owned = new Set(user.achievements || []);
  const unlocked = [];
  for (const a of ACHIEVEMENTS) {
    if (!owned.has(a.id) && a.test(stats)) {
      owned.add(a.id);
      unlocked.push({ id: a.id, icon: a.icon, title: a.title, desc: a.desc, unlockedAt: new Date().toISOString() });
    }
  }
  if (unlocked.length) {
    user.achievements = Array.from(owned);
    user.achievementDates = user.achievementDates || {};
    for (const u of unlocked) user.achievementDates[u.id] = u.unlockedAt;
  }
  return unlocked;
}

/* ------------------------------------------------------------------ *
 * Views
 * ------------------------------------------------------------------ */

function publicUser(user) {
  const lv = levelForXp(user.xp || 0);
  return {
    id: user.id,
    username: user.username,
    avatarColor: user.avatarColor,
    nativeLanguage: user.nativeLanguage,
    targetLanguage: user.targetLanguage,
    levelCode: user.levelCode,
    xp: user.xp || 0,
    streak: user.streak || 0,
    level: lv.level,
    xpIntoLevel: lv.into,
    xpForNextLevel: lv.need,
    createdAt: user.createdAt
  };
}

function langSummary(lang, user) {
  const lessonsProgress = (user && user.progress && user.progress.lessons) || {};
  let total = 0;
  let completed = 0;
  for (const level of lang.levels) {
    for (const unit of level.units) {
      for (const lesson of unit.lessons) {
        total += 1;
        if (lessonsProgress[lesson.id] && lessonsProgress[lesson.id].completed) completed += 1;
      }
    }
  }
  return {
    code: lang.code,
    name: lang.name,
    nativeName: lang.nativeName,
    flag: lang.flag,
    script: lang.script,
    blurb: lang.blurb,
    speechLang: lang.speechLang,
    levels: lang.levels.map(l => ({ id: l.id, code: l.code, name: l.name })),
    totalLessons: total,
    completedLessons: completed,
    progress: total ? Math.round((completed / total) * 100) : 0
  };
}

function courseView(lang, user) {
  const lessonsProgress = (user && user.progress && user.progress.lessons) || {};
  return {
    code: lang.code,
    name: lang.name,
    nativeName: lang.nativeName,
    flag: lang.flag,
    script: lang.script,
    blurb: lang.blurb,
    speechLang: lang.speechLang,
    levels: lang.levels.map(level => ({
      id: level.id,
      code: level.code,
      name: level.name,
      units: level.units.map(unit => ({
        id: unit.id,
        title: unit.title,
        theme: unit.theme,
        lessons: unit.lessons.map(lesson => {
          const pr = lessonsProgress[lesson.id] || {};
          return {
            id: lesson.id,
            title: lesson.title,
            objective: lesson.objective,
            xp: lesson.xp,
            counts: {
              vocab: lesson.vocab.length,
              grammar: lesson.grammar.length,
              listening: lesson.listening.length,
              shadowing: lesson.shadowing.length
            },
            completed: !!pr.completed,
            moduleScores: pr.modules
              ? Object.fromEntries(Object.entries(pr.modules).map(([k, v]) => [k, v.best]))
              : {}
          };
        })
      }))
    }))
  };
}

function lessonView(lessonId, user) {
  const entry = LESSON_INDEX.get(lessonId);
  if (!entry) return null;
  const pr = (user && user.progress && user.progress.lessons && user.progress.lessons[lessonId]) || {};
  return {
    id: entry.lesson.id,
    title: entry.lesson.title,
    objective: entry.lesson.objective,
    xp: entry.lesson.xp,
    langCode: entry.langCode,
    langName: entry.lang.name,
    speechLang: entry.lang.speechLang,
    levelId: entry.levelId,
    levelCode: entry.level.code,
    unitId: entry.unitId,
    vocab: entry.lesson.vocab,
    grammar: entry.lesson.grammar,
    listening: entry.lesson.listening,
    shadowing: entry.lesson.shadowing,
    progress: {
      completed: !!pr.completed,
      modules: pr.modules || {}
    }
  };
}

function skillAverages(user) {
  const agg = (user && user.skillAgg) || {};
  const out = {};
  for (const m of MODULES) {
    const a = agg[m];
    out[m] = a && a.count ? Math.round(a.sum / a.count) : 0;
  }
  return out;
}

function dashboardView(user) {
  const skills = skillAverages(user);
  const stats = userStats(user);
  const lessons = (user.progress && user.progress.lessons) || {};
  const completedList = Object.entries(lessons)
    .filter(([, v]) => v.completed)
    .map(([id, v]) => ({
      id,
      title: (LESSON_INDEX.get(id) || {}).lesson ? LESSON_INDEX.get(id).lesson.title : id,
      bestScore: v.bestScore || 0,
      xp: v.xpEarned || 0,
      updatedAt: v.updatedAt
    }))
    .sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""));

  // last 7 days of XP
  const activity = (user.activity) || {};
  const week = [];
  for (let i = 6; i >= 0; i--) {
    const d = todayStr(-i);
    week.push({ date: d, xp: activity[d] || 0 });
  }

  const target = user.targetLanguage && LANG_INDEX.get(user.targetLanguage);
  const targetSummary = target ? langSummary(target, user) : null;

  return {
    user: publicUser(user),
    stats,
    skills,
    week,
    completedLessons: completedList,
    targetCourse: targetSummary,
    achievements: ACHIEVEMENTS.map(a => ({
      id: a.id,
      icon: a.icon,
      title: a.title,
      desc: a.desc,
      unlocked: (user.achievements || []).includes(a.id),
      unlockedAt: (user.achievementDates || {})[a.id] || null
    }))
  };
}

/* ------------------------------------------------------------------ *
 * Recommendations
 * ------------------------------------------------------------------ */

function recommendations(user) {
  const out = [];
  const lessons = (user.progress && user.progress.lessons) || {};
  const skills = skillAverages(user);
  const stats = userStats(user);
  const langCode = user.targetLanguage;
  const lang = langCode && LANG_INDEX.get(langCode);

  const isDone = id => lessons[id] && lessons[id].completed;

  // 1. Weakest skill -> a lesson that trains it.
  const weakest = MODULES.slice().sort((a, b) => skills[a] - skills[b])[0];
  if (weakest && stats.lessonsCompleted > 0) {
    const candidate = ORDERED_LESSONS.filter(e => e.lesson[weakest] && !isDone(e.lesson.id))[0]
      || ORDERED_LESSONS.filter(e => e.lesson[weakest])[0];
    if (candidate) {
      out.push({
        type: "weakness",
        badge: "Focus",
        title: `Strengthen your ${MODULE_LABELS[weakest].toLowerCase()}`,
        subtitle: candidate.lesson.title,
        lessonId: candidate.lesson.id,
        reason: `Your ${MODULE_LABELS[weakest].toLowerCase()} score averages ${skills[weakest]}%. A short session here will balance your skills.`,
        accent: "#f97316"
      });
    }
  }

  // 2. Next lesson in the chosen language.
  if (lang) {
    let next = null;
    for (const level of lang.levels) {
      for (const unit of level.units) {
        for (const lesson of unit.lessons) {
          if (!isDone(lesson.id)) { next = { lesson, level }; break; }
        }
        if (next) break;
      }
      if (next) break;
    }
    if (next) {
      out.push({
        type: "next",
        badge: "Continue",
        title: next.lesson.title,
        subtitle: `${lang.name} · ${next.level.code}`,
        lessonId: next.lesson.id,
        reason: `This is the next step in your ${lang.name} path.`,
        accent: "#6d5efc"
      });
    } else {
      out.push({
        type: "mastery",
        badge: "Mastery",
        title: `You finished ${lang.name}!`,
        subtitle: "Keep it sharp with review",
        lessonId: ORDERED_LESSONS.filter(e => e.langCode === lang.code)[0].lesson.id,
        reason: "Revisit a lesson to keep your vocabulary fresh, or start a new language.",
        accent: "#10b981"
      });
    }
  }

  // 3. Review a completed lesson with the lowest score.
  const reviews = Object.entries(lessons)
    .filter(([, v]) => v.completed && (v.bestScore || 0) < 90)
    .sort((a, b) => (a[1].bestScore || 0) - (b[1].bestScore || 0));
  if (reviews.length) {
    const [id, v] = reviews[0];
    const entry = LESSON_INDEX.get(id);
    out.push({
      type: "review",
      badge: "Review",
      title: entry ? entry.lesson.title : id,
      subtitle: "Spaced review",
      lessonId: id,
      reason: `You scored ${v.bestScore || 0}% here — a quick repeat will lock it in.`,
      accent: "#0ea5e9"
    });
  }

  // 4. Habit nudge.
  const lastDate = user.lastStudyDate;
  if (!lastDate || lastDate !== todayStr()) {
    out.push({
      type: "habit",
      badge: "Habit",
      title: stats.streak > 0 ? `Keep your ${stats.streak}-day streak` : "Start a daily habit",
      subtitle: "A 5-minute session counts",
      lessonId: out[0] && out[0].lessonId,
      reason: "Short daily sessions beat long weekly ones for retention.",
      accent: "#f43f5e"
    });
  }

  // 5. Community nudge.
  out.push({
    type: "community",
    badge: "Community",
    title: "Share your progress",
    subtitle: "Post to the community feed",
    reason: "Learners who post are more likely to keep going. Tell others what you practised today.",
    accent: "#8b5cf6",
    view: "community"
  });

  return out.slice(0, 5);
}

/* ------------------------------------------------------------------ *
 * Auth plumbing
 * ------------------------------------------------------------------ */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function currentUser(req) {
  const cookies = parseCookies(req);
  let token = cookies.sid;
  if (!token && req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
    token = req.headers.authorization.slice(7);
  }
  if (!token) return null;
  const session = db.sessions[token];
  if (!session) return null;
  if (session.expires < Date.now()) {
    delete db.sessions[token];
    saveDB();
    return null;
  }
  return db.users.find(u => u.id === session.userId) || null;
}

function createUser({ username, email, password, nativeLanguage, targetLanguage, levelCode }) {
  const salt = crypto.randomBytes(16).toString("hex");
  const user = {
    id: uid(),
    username,
    email,
    salt,
    passwordHash: hashPassword(password, salt),
    avatarColor: avatarColor(username + email),
    nativeLanguage: nativeLanguage || "en",
    targetLanguage: targetLanguage || "en",
    levelCode: levelCode || "A1",
    xp: 0,
    streak: 0,
    lastStudyDate: null,
    createdAt: new Date().toISOString(),
    progress: { lessons: {} },
    skillAgg: {},
    activity: {},
    stats: { vocabCards: 0, grammarPerfect: 0, listeningDone: 0, shadowingDone: 0, langs: {}, posts: 0 },
    achievements: [],
    achievementDates: {}
  };
  // anyone who has chosen to study gets the first achievement on their first lesson
  return user;
}

/* ------------------------------------------------------------------ *
 * Community seed
 * ------------------------------------------------------------------ */

function seedCommunity() {
  if (db.posts.length) return;
  const seeds = [
    { name: "Yuki", lang: "ja", text: "Just finished all the N5 greetings lessons! The shadowing module is surprisingly fun 🎧", likes: 12 },
    { name: "Minji", lang: "ko", text: "TOPIK1 food unit vocabulary is so useful. I can finally read a menu 🍜", likes: 8 },
    { name: "Carlos", lang: "es", text: "7 day streak! El subjuntivo todavía me cuesta pero vamos 💪", likes: 15 },
    { name: "Amélie", lang: "fr", text: "Le module d'écoute m'a aidée énormément avec la prononciation.", likes: 6 },
    { name: "Wei", lang: "zh", text: "HSK1 tones are tricky but the listening drills really help. 加油!", likes: 10 },
    { name: "Sam", lang: "en", text: "Started English A1 today. The course levels make it really clear where to begin.", likes: 4 }
  ];
  for (const s of seeds) {
    let author = db.users.find(u => u.username === s.name);
    if (!author) {
      db.counters.user += 1;
      author = createUser({
        username: s.name,
        email: `${s.name.toLowerCase()}@example.com`,
        password: "demo1234",
        targetLanguage: s.lang,
        nativeLanguage: "en",
        levelCode: "A1"
      });
      author.xp = 40 + s.likes * 6;
      db.users.push(author);
    }
    db.counters.post += 1;
    db.posts.push({
      id: "p" + db.counters.post,
      userId: author.id,
      username: author.username,
      avatarColor: author.avatarColor,
      language: s.lang,
      content: s.text,
      createdAt: new Date(Date.now() - Math.floor(Math.random() * 6 + 1) * 3600 * 1000).toISOString(),
      likes: [],
      likeCount: s.likes,
      comments: []
    });
  }
  saveDB();
}

/* ------------------------------------------------------------------ *
 * Route handlers
 * ------------------------------------------------------------------ */

async function handleApi(req, res, url) {
  const seg = url.pathname.replace(/^\/api\/?/, "").split("/").filter(Boolean);
  const method = req.method.toUpperCase();
  const user = currentUser(req);
  const route = seg.join("/");

  /* ---- health ---- */
  if (route === "health") return send(res, 200, { ok: true, time: new Date().toISOString() });

  /* ---- auth ---- */
  if (route === "auth/register" && method === "POST") {
    const body = await readBody(req);
    const username = String(body.username || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    if (username.length < 3 || username.length > 20) return send(res, 400, { error: "Username must be 3-20 characters." });
    if (!/^[a-zA-Z0-9_]+$/.test(username)) return send(res, 400, { error: "Username may only contain letters, numbers and underscore." });
    if (!EMAIL_RE.test(email)) return send(res, 400, { error: "Please enter a valid email address." });
    if (password.length < 6) return send(res, 400, { error: "Password must be at least 6 characters." });
    if (db.users.some(u => u.username.toLowerCase() === username.toLowerCase())) return send(res, 409, { error: "That username is already taken." });
    if (db.users.some(u => u.email === email)) return send(res, 409, { error: "That email is already registered." });
    if (body.targetLanguage && !LANG_INDEX.has(body.targetLanguage)) return send(res, 400, { error: "Unknown target language." });

    db.counters.user += 1;
    const newUser = createUser({
      username,
      email,
      password,
      nativeLanguage: body.nativeLanguage,
      targetLanguage: body.targetLanguage,
      levelCode: body.levelCode
    });
    db.users.push(newUser);
    ensureWelcomePost(newUser);
    const token = issueSession(newUser);
    saveDB();
    return send(res, 201, { user: publicUser(newUser) }, { "Set-Cookie": cookieFor(token) });
  }

  if (route === "auth/login" && method === "POST") {
    const body = await readBody(req);
    const id = String(body.username || body.email || "").trim();
    const password = String(body.password || "");
    const found = db.users.find(u => u.username.toLowerCase() === id.toLowerCase() || u.email === id.toLowerCase());
    if (!found || !verifyPassword(password, found)) return send(res, 401, { error: "Incorrect username or password." });
    const token = issueSession(found);
    saveDB();
    return send(res, 200, { user: publicUser(found) }, { "Set-Cookie": cookieFor(token) });
  }

  if (route === "auth/logout" && method === "POST") {
    const cookies = parseCookies(req);
    if (cookies.sid) delete db.sessions[cookies.sid];
    saveDB();
    return send(res, 200, { ok: true }, { "Set-Cookie": "sid=; Path=/; HttpOnly; Max-Age=0" });
  }

  if (route === "me" && method === "GET") {
    if (!user) return send(res, 200, { user: null });
    return send(res, 200, { user: publicUser(user) });
  }

  /* ---- catalogue ---- */
  if (route === "languages" && method === "GET") {
    return send(res, 200, { languages: LANGUAGES.map(l => langSummary(l, user)) });
  }

  if (seg[0] === "courses" && method === "GET" && seg[1]) {
    const lang = LANG_INDEX.get(seg[1]);
    if (!lang) return send(res, 404, { error: "Language not found." });
    return send(res, 200, { course: courseView(lang, user) });
  }

  if (seg[0] === "lessons" && method === "GET" && seg[1]) {
    const view = lessonView(seg[1], user);
    if (!view) return send(res, 404, { error: "Lesson not found." });
    return send(res, 200, { lesson: view });
  }

  /* ---- authenticated endpoints ---- */
  if (seg[0] === "dashboard" && method === "GET") {
    if (!user) return send(res, 401, { error: "Not signed in." });
    return send(res, 200, { dashboard: dashboardView(user) });
  }

  if (seg[0] === "recommendations" && method === "GET") {
    if (!user) return send(res, 401, { error: "Not signed in." });
    return send(res, 200, { recommendations: recommendations(user) });
  }

  if (seg[0] === "achievements" && method === "GET") {
    const stats = user ? userStats(user) : null;
    return send(res, 200, {
      achievements: ACHIEVEMENTS.map(a => ({
        id: a.id,
        icon: a.icon,
        title: a.title,
        desc: a.desc,
        unlocked: user ? (user.achievements || []).includes(a.id) : false,
        unlockedAt: user ? (user.achievementDates || {})[a.id] || null : null
      })),
      stats
    });
  }

  if (seg[0] === "leaderboard" && method === "GET") {
    const rows = db.users
      .slice()
      .sort((a, b) => (b.xp || 0) - (a.xp || 0))
      .slice(0, 10)
      .map((u, i) => ({
        rank: i + 1,
        username: u.username,
        avatarColor: u.avatarColor,
        xp: u.xp || 0,
        level: levelForXp(u.xp || 0).level,
        targetLanguage: u.targetLanguage,
        isMe: !!user && user.id === u.id
      }));
    return send(res, 200, { leaderboard: rows });
  }

  /* ---- progress ---- */
  if (route === "progress/lesson" && method === "POST") {
    if (!user) return send(res, 401, { error: "Not signed in." });
    const body = await readBody(req);
    const lessonId = String(body.lessonId || "");
    const module = String(body.module || "");
    const score = Math.max(0, Math.min(100, Math.round(Number(body.score) || 0)));
    const count = Math.max(1, Math.min(50, Math.round(Number(body.count) || 1)));
    const entry = LESSON_INDEX.get(lessonId);
    if (!entry) return send(res, 404, { error: "Lesson not found." });
    if (!MODULES.includes(module)) return send(res, 400, { error: "Unknown module." });

    user.progress = user.progress || { lessons: {} };
    const lp = (user.progress.lessons[lessonId] = user.progress.lessons[lessonId] || { modules: {} });
    lp.modules = lp.modules || {};
    const prev = lp.modules[module];
    lp.modules[module] = {
      best: Math.max(prev ? prev.best : 0, score),
      last: score,
      attempts: (prev ? prev.attempts : 0) + 1,
      updatedAt: new Date().toISOString()
    };

    // skill aggregate
    user.skillAgg = user.skillAgg || {};
    const agg = (user.skillAgg[module] = user.skillAgg[module] || { sum: 0, count: 0 });
    agg.sum += score;
    agg.count += 1;

    // stats counters
    user.stats = user.stats || { vocabCards: 0, grammarPerfect: 0, listeningDone: 0, shadowingDone: 0, langs: {}, posts: 0 };
    user.stats.langs = user.stats.langs || {};
    user.stats.langs[entry.langCode] = true;
    if (module === "vocab") user.stats.vocabCards += count;
    if (module === "grammar") { if (score === 100) user.stats.grammarPerfect += 1; }
    if (module === "listening") user.stats.listeningDone += count;
    if (module === "shadowing") user.stats.shadowingDone += count;

    // xp for the attempt
    const attemptXp = Math.max(1, Math.round(score / 10));

    // completion
    const allDone = MODULES.every(m => lp.modules[m]);
    let completionXp = 0;
    let justCompleted = false;
    if (allDone && !lp.completed) {
      lp.completed = true;
      lp.completedAt = new Date().toISOString();
      completionXp = entry.lesson.xp || 50;
      justCompleted = true;
    }
    lp.bestScore = Math.max(
      ...MODULES.map(m => (lp.modules[m] ? lp.modules[m].best : 0)),
      lp.bestScore || 0
    );
    lp.updatedAt = new Date().toISOString();
    lp.xpEarned = (lp.xpEarned || 0) + attemptXp + completionXp;

    const gainedXp = attemptXp + completionXp;
    user.xp = (user.xp || 0) + gainedXp;

    // streak + activity
    const today = todayStr();
    if (user.lastStudyDate !== today) {
      if (user.lastStudyDate === todayStr(-1)) user.streak = (user.streak || 0) + 1;
      else user.streak = 1;
      user.lastStudyDate = today;
    }
    user.activity = user.activity || {};
    user.activity[today] = (user.activity[today] || 0) + gainedXp;

    const unlocked = evaluateAchievements(user);
    saveDB();

    return send(res, 200, {
      lessonProgress: {
        id: lessonId,
        completed: !!lp.completed,
        modules: lp.modules,
        bestScore: lp.bestScore
      },
      gainedXp,
      justCompleted,
      unlocked,
      user: publicUser(user)
    });
  }

  /* ---- community ---- */
  if (seg[0] === "community" && seg[1] === "posts" && method === "GET") {
    const lang = url.searchParams.get("lang");
    let posts = db.posts.slice();
    if (lang) posts = posts.filter(p => p.language === lang);
    posts.sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
    const view = posts.map(p => ({
      id: p.id,
      username: p.username,
      avatarColor: p.avatarColor,
      language: p.language,
      content: p.content,
      createdAt: p.createdAt,
      likeCount: (p.likeCount || 0) + (p.likes ? p.likes.length : 0),
      liked: !!user && !!p.likes && p.likes.includes(user.id),
      comments: p.comments || []
    }));
    return send(res, 200, { posts: view });
  }

  if (route === "community/posts" && method === "POST") {
    if (!user) return send(res, 401, { error: "Sign in to post." });
    const body = await readBody(req);
    const content = String(body.content || "").trim().slice(0, 500);
    if (!content) return send(res, 400, { error: "Post cannot be empty." });
    db.counters.post += 1;
    const post = {
      id: "p" + db.counters.post,
      userId: user.id,
      username: user.username,
      avatarColor: user.avatarColor,
      language: body.language || user.targetLanguage,
      content,
      createdAt: new Date().toISOString(),
      likes: [],
      likeCount: 0,
      comments: []
    };
    db.posts.push(post);
    user.stats = user.stats || {};
    user.stats.posts = (user.stats.posts || 0) + 1;
    const unlocked = evaluateAchievements(user);
    saveDB();
    return send(res, 201, { post: Object.assign({}, post, { liked: false }), unlocked });
  }

  if (seg[0] === "community" && seg[1] === "posts" && seg[2] && seg[3] === "like" && method === "POST") {
    if (!user) return send(res, 401, { error: "Sign in to like posts." });
    const post = db.posts.find(p => p.id === seg[2]);
    if (!post) return send(res, 404, { error: "Post not found." });
    post.likes = post.likes || [];
    const i = post.likes.indexOf(user.id);
    if (i === -1) post.likes.push(user.id);
    else post.likes.splice(i, 1);
    saveDB();
    return send(res, 200, { liked: i === -1, likeCount: (post.likeCount || 0) + post.likes.length });
  }

  if (seg[0] === "community" && seg[1] === "posts" && seg[2] && seg[3] === "comments" && method === "POST") {
    if (!user) return send(res, 401, { error: "Sign in to comment." });
    const post = db.posts.find(p => p.id === seg[2]);
    if (!post) return send(res, 404, { error: "Post not found." });
    const body = await readBody(req);
    const content = String(body.content || "").trim().slice(0, 300);
    if (!content) return send(res, 400, { error: "Comment cannot be empty." });
    db.counters.comment += 1;
    const comment = {
      id: "c" + db.counters.comment,
      userId: user.id,
      username: user.username,
      avatarColor: user.avatarColor,
      content,
      createdAt: new Date().toISOString()
    };
    post.comments = post.comments || [];
    post.comments.push(comment);
    saveDB();
    return send(res, 201, { comment });
  }

  return send(res, 404, { error: "Unknown endpoint: /api/" + route });
}

function cookieFor(token) {
  return `sid=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${Math.floor(SESSION_TTL / 1000)}`;
}

function issueSession(user) {
  const token = crypto.randomBytes(32).toString("hex");
  db.sessions[token] = { userId: user.id, expires: Date.now() + SESSION_TTL };
  return token;
}

function ensureWelcomePost(user) {
  db.counters.post += 1;
  db.posts.push({
    id: "p" + db.counters.post,
    userId: user.id,
    username: user.username,
    avatarColor: user.avatarColor,
    language: user.targetLanguage,
    content: `Hi everyone! Just joined LinguaQuest and I'm learning ${(LANG_INDEX.get(user.targetLanguage) || {}).name || "a new language"}. Any tips? 👋`,
    createdAt: new Date().toISOString(),
    likes: [],
    likeCount: 0,
    comments: []
  });
}

/* ------------------------------------------------------------------ *
 * Static files
 * ------------------------------------------------------------------ */

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".webmanifest": "application/manifest+json"
};

function serveStatic(req, res, url) {
  let rel = decodeURIComponent(url.pathname);
  if (rel === "/" || rel === "") rel = "/index.html";
  const filePath = path.join(PUBLIC_DIR, path.normalize(rel).replace(/^(\.\.[/\\])+/, ""));
  if (!filePath.startsWith(PUBLIC_DIR)) return send(res, 403, { error: "Forbidden" });
  fs.readFile(filePath, (err, data) => {
    if (err) {
      // SPA fallback
      if (!path.extname(filePath)) {
        return fs.readFile(path.join(PUBLIC_DIR, "index.html"), (e2, html) => {
          if (e2) return send(res, 404, { error: "Not found" });
          res.writeHead(200, { "Content-Type": MIME[".html"] });
          res.end(html);
        });
      }
      return send(res, 404, { error: "Not found" });
    }
    res.writeHead(200, { "Content-Type": MIME[path.extname(filePath)] || "application/octet-stream" });
    res.end(data);
  });
}

/* ------------------------------------------------------------------ *
 * Server
 * ------------------------------------------------------------------ */

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  try {
    if (url.pathname.startsWith("/api/")) {
      return await handleApi(req, res, url);
    }
    return serveStatic(req, res, url);
  } catch (err) {
    console.error("[server] error:", err);
    if (!res.headersSent) send(res, 500, { error: err.message || "Internal error" });
  }
});

loadDB();
seedCommunity();

server.listen(PORT, () => {
  console.log(`LinguaQuest running at http://localhost:${PORT}`);
  console.log(`Loaded ${LANGUAGES.length} languages, ${LESSON_INDEX.size} lessons.`);
});
