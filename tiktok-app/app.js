const SHORTS_API = "https://yt.chocolatemoo53.com";
const CRED_KEY = "tt-fingerprint";
const FEED_TAGS = ["viral", "funnyvideo", "food", "magic", "shortsvideo", "shorts", "comedy", "memes", "soccer", "basketball", "gaming", "animals", "dance", "travel", "cars", "fitness", "diy", "nature", "science", "art", "music", "pets", "satisfying", "trending"];
const PLAIN_TAGS = new Set(["shorts", "short", "viral", "fyp", "foryou", "foryoupage", "trending", "youtubeshorts", "ytshorts", "shortsfeed", "shortsvideo", "shortvideo", "youtube", "tiktok", "reels", "explore", "subscribe", "like", "video", "videos"]);
const BANK_LOW = 14;
const FEED_AHEAD = 10;
const FEED_URLS = [
  "https://raw.githubusercontent.com/LukeAnthony-Del/Tiktok.com/feed-data/feed.json",
  "./feed.json",
];
const AVATAR_HOST = "https://yt3.ggpht.com/";
// Paste these from AdSense → Ads → By ad unit. Ads stay off until both are set.
const AD_CLIENT = "ca-pub-4023508950830956";
const AD_SLOT = "6062424897";
const AD_LAYOUT = "-6t+ed+2i-1n-4w";
const AD_EVERY = 8;

function hashStats(id) {
  let h = 2166136261;
  for (const ch of id) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  h >>>= 0;
  return {
    likes: 1200 + (h % 850000),
    comments: 8 + (h % 9000),
    saves: 40 + (h % 70000),
    shares: 12 + (h % 20000),
  };
}

const BOOT_STARTERS = [
  { id: "EZ8T4ler96Y", handle: "KiroText", name: "Kiro", authorId: "UClF0nAI7IX4i-K6A__IhT0g", caption: "Bro got the Temu special 💀", avatar: "034d8OgvvLlJQEDVAwrxAHBU1OAIbuw5kLkVuQuJGOD3GFgzZr8zxesMKm8oCUwR1ypMgvWlzYs=s48-c-k-c0x00ffffff-no-rj" },
  { id: "R3YTslZdahQ", handle: "Gfgu-66", name: "Hhvb", authorId: "UCBi9FvU-f2I13x-LCCTR1Ow", caption: "I already said to wait! #movie #film #edit #drama #tvshow #fyp #foryou #shorts", avatar: "B6_B0nZCLlcXrAT-GRuti_OSN1TBlo7jibszPbPQ4mqs5tmvT4pTVlr8AzqvgImOqPAeC7n0zg=s48-c-k-c0x00ffffff-no-rj" },
  { id: "RngjqOR4HXU", handle: "ItsBombiClat", name: "Bombiclat", authorId: "UCDdv9MQQu9IaMEJA9vCeWIg", caption: "President's Daugther #roblox #shorts", avatar: "QXYWHVOqZfmgVKQo9RE5zL_kavil7n0u-VTYSfTmmE3OBISuFeectkN7FR6MuQtj376a--IMKw=s48-c-k-c0x00ffffff-no-rj" },
  { id: "G9ktRg_CeM8", handle: "Kirtikaart", name: "Kirtika Art", authorId: "UClCamiK6EUco4InTMjql6mA", caption: "mother gives everything for her daughter, hoping one day she's realize just how much love ❤️#art", avatar: "T8hVcKK5E6zpJdSLMJOK8R9bN1DYoohSuwQ7_U7nU6fa2vdHd0rXNIRvfMIvO1rk-ATqzEPSHA=s48-c-k-c0x00ffffff-no-rj" },
  { id: "gUh1sIGM3rg", handle: "Brixel63", name: "Brixel", authorId: "UCNROD4SRe_ZUAysb-eGvCeQ", caption: "Every Baby Has A Twin In The Woods, And On Your 12th Birthday It Comes To TAKE YOUR PLACE", avatar: "f6aIs1SOHktIF24XG0OomYdYTLqa419eoLftzJpM45x4ySTsLUNTxZeHryqmCBSc4-K8-wb3WEE=s48-c-k-c0x00ffffff-no-rj" },
  { id: "jeDjUcZimAI", handle: "butterbloxe", name: "butter blox", authorId: "UC4S92k4CuQkFvblKjdKxP2g", caption: "The Superpower 🦸", avatar: "1iVfMFQjE8tOfL1SdwT3DKtlDWkIheM5aL55Havuow9HVgOey0zZv0IJ6dGIR976WeFrgmmj=s48-c-k-c0x00ffffff-no-rj" },
  { id: "OqH3rsDtTwM", handle: "KaruHeet", name: "Karu Heet", authorId: "UCw_DeHt9DMhT4e_Lxfncx-Q", caption: "The patience I have is immaculate at certain points ##foryoupageofficiall ##goawaykaren ##scam #", avatar: "wMxlJ-DOd-1icSiFprz3ztprHvmU8EWuN4l4cJdbWJio53BnkRbks2dQzww2NROtKzHaZFVozA=s48-c-k-c0x00ffffff-no-rj" },
  { id: "CIgW4ukbMGs", handle: "CentraldaNoiva", name: "Central da Noiva", authorId: "UCmSaoeNfS0WbHxl2bYLgiDw", caption: "Um pequeno detalhe… 🔪👀", avatar: "gPvS06gDKr5IOzqzyOPe0IRcoGJGupRoDvsf2aXCe48qNaoY8oD_Top3AZKUNZA9iF29O0-XxQ=s48-c-k-c0x00ffffff-no-rj" },
  { id: "leEth1s_fnc", handle: "blockotown", name: "Blocko", authorId: "UCpcoJ-TZg-dY14nfB8KPZYw", caption: "Skip ⏭️", avatar: "MerMcX4yMv2Om4yw-2jXB3h7v5Ps8YqqcsCabEu2epG-amid29lbv8unTARtKrD6l4hGe4h0=s48-c-k-c0x00ffffff-no-rj" },
  { id: "Yf3GMe1EVho", handle: "ShadyzYT", name: "Shadeyz", authorId: "UC-bICmmBP4gR-tRwysBX7lg", caption: "The Link 🔗", avatar: "t-UR1U2nGa0HetpKIJ-wEmK3CB3oUikVRDqnBGGM2xoOPrisdKoWiolJKCiKJc43ulxY-QaZ=s48-c-k-c0x00ffffff-no-rj" },
];

function pickBootStarter() {
  let last = "";
  try { last = localStorage.getItem("tt-boot-id") || ""; } catch {}
  const choices = BOOT_STARTERS.filter((item) => item.id !== last);
  const pick = (choices.length ? choices : BOOT_STARTERS)[Math.floor(Math.random() * (choices.length || BOOT_STARTERS.length))];
  try { localStorage.setItem("tt-boot-id", pick.id); } catch {}
  const avatar = pick.avatar && !String(pick.avatar).startsWith("http") ? AVATAR_HOST + pick.avatar : pick.avatar;
  return { ...pick, avatar, ...hashStats(pick.id) };
}

const STARTER = pickBootStarter();

const SEEDS = [
  ["alex", "I watched this way too many times"],
  ["sam", "the end caught me off guard"],
  ["riley", "sending this to the group chat"],
  ["jordan", "why is this actually perfect"],
  ["casey", "ok I need the full version"],
  ["drew", "wait go back"],
  ["quinn", "this showed up at the right time"],
  ["morgan", "the sound makes it"],
];

const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.2c-.4 0-7.4-4.1-9-8C1.6 8.8 3 5.6 6 4.9c1.8-.4 3.5.2 4.7 1.8L12 8.4l1.3-1.7c1.2-1.6 2.9-2.2 4.7-1.8 3 .7 4.4 3.9 3 7.3-1.6 3.9-8.6 8-9.7 8z" fill="currentColor"/></svg>';
const COMMENT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M12 4.2a7.3 7.3 0 0 0-6.4 10.8l-1.2 3a.7.7 0 0 0 .9.9l3-1.2A7.3 7.3 0 1 0 12 4.2zM8.5 11.1a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3zm3.5 0a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3zm3.5 0a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3z"/></svg>';
const BOOK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.2 4.2h9.6a1 1 0 0 1 1 1V20l-5.8-3.2L6.2 20V5.2a1 1 0 0 1 1-1z" fill="currentColor"/></svg>';
const BOOK_ON = BOOK;
const SHARE = '<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="scale(-1,1) translate(-24,0)"><path fill="currentColor" d="M13.4 4.7c.5-.4 1.3-.1 1.3.6v2.2c2.4.2 5.8 1.6 6.2 5.5.1.8-.8 1.2-1.3.6-1.3-1.5-3.2-2.3-4.9-2.5v2.3c0 .7-.8 1-1.3.6L7.6 11a.85.85 0 0 1 0-1.3l5.8-5z"/></g></svg>';
const NOTE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9 6.2v9.2a3.1 3.1 0 1 1-1.6-2.7V8.2l8.4-1.7v7.1a3.1 3.1 0 1 1-1.6-2.7V5.1L9 6.2z"/></svg>';
const FAST = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3.5 6.3v11.4a.6.6 0 0 0 .95.5l7.05-5.2v4.7a.6.6 0 0 0 .95.5l7.8-5.7a.6.6 0 0 0 0-1l-7.8-5.7a.6.6 0 0 0-.95.5V11L4.45 5.8a.6.6 0 0 0-.95.5z"/></svg>';
const GATE_FRIENDS = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8.1" r="2.5" fill="currentColor"/><circle cx="16.1" cy="9.1" r="2" fill="currentColor"/><path d="M3.8 18.8c.7-2.8 2.8-4.2 5.2-4.2s4.5 1.4 5.2 4.2H3.8zm9.2-4.2c1.2-.5 2.5-.5 3.6 0 1.5.6 2.5 2 3 3.8h-4.2c-.4-1.1-1.1-2-2.4-3.8z" fill="currentColor"/></svg>';
const GATE_INBOX = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M6 5.6h12a2 2 0 0 1 2 2v6.6a2 2 0 0 1-2 2h-4.4L9.4 19.6v-3.4H6a2 2 0 0 1-2-2V7.6a2 2 0 0 1 2-2zm2.1 4.6h7.8v1.7H8.1v-1.7z"/></svg>';
const GATE_PROFILE = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.1" fill="currentColor"/><path d="M5.4 19.2c.9-3 3.2-4.6 6.6-4.6s5.7 1.6 6.6 4.6H5.4z" fill="currentColor"/></svg>';

const app = document.querySelector("#app");
const scroller = document.querySelector("#scroller");
let playersLayer = document.querySelector("#players");

function ensurePlayersLayer() {
  if (playersLayer && playersLayer.isConnected) return playersLayer;
  const feed = document.querySelector("#feed") || app;
  let layer = document.querySelector("#players");
  if (!layer) {
    layer = document.createElement("div");
    layer.id = "players";
    layer.className = "players-layer";
    layer.setAttribute("aria-hidden", "true");
  }
  // Keep it behind the scroller even if an old cached page was missing it.
  if (scroller && scroller.parentNode) scroller.parentNode.insertBefore(layer, scroller);
  else feed.appendChild(layer);
  playersLayer = layer;
  return playersLayer;
}
const sheet = document.querySelector("#sheet");
const backdrop = document.querySelector("#backdrop");
const searchLayer = document.querySelector("#search");
const inboxDot = document.querySelector("#inbox-dot");
const menuPanel = document.querySelector("#menu");
const menuBackdrop = document.querySelector("#menu-backdrop");
const loginErr = document.querySelector("#login-err");
const unlockGate = document.querySelector("#unlock-gate");
let loginErrTimer = 0;
let menuOpen = false;
let openFeed = false;
try { openFeed = localStorage.getItem("tt-open-feed") === "1"; } catch {}
let unlockMode = "unlock";
let unlockDrag = null;
let transparencyHold = 0;

const slideList = scroller.getElementsByClassName("slide");
const players = [];
const PLAYER_COUNT = 3;
let reuseMisses = 0;
let feedDir = 1;
let backSteps = 0;
let settleTimer = 0;
let warmAt = 0;
let snapLock = false;
let swipeOrigin = 0;
let swipeActive = false;
let swipeEndTimer = 0;
let liveIndex = -1;
let wheelLockUntil = 0;
let watchingId = "";
let seenTimer = 0;
let activeIndex = -1;
let userPaused = false;
let soundOn = true;
let heardGesture = false;
let feedMode = "foryou";
let screen = "feed";
let searchOpen = false;
let sheetOpen = false;
let inboxTab = "activity";
let profileTab = "liked";
let toastTimer = 0;
let lastTap = 0;
let tapTimer = 0;
let commentFor = null;
let unlocked = false;
let fingerBusy = false;
let installPrompt = null;
let creatorToken = 0;
let searchTimer = 0;
let searchToken = 0;
let searchTerm = "";
let searchPage = 1;
let searchDone = false;
let followTurn = 0;
const sessionFriends = [];
const manual = [];
const live = [];
const followingVideos = [];
const searchVideos = [];
const followJobs = [];
const channelCache = new Map();
const knownVideos = new Map();
knownVideos.set(STARTER.id, STARTER);
let pool = [];
let poolCursor = 0;
let poolReady = false;
let pumping = false;
const bank = [];
const tagJobs = [];
const channelJobs = [];
const recentHandles = [];
let feedReady = false;
let refilling = false;
let refillTurn = 0;
let refillAfter = 0;
let refillTimer = 0;
let refillMisses = 0;
let banked = 0;
let leaveStarter = false;
let apiHoldUntil = 0;
let avatarTimer = 0;
let lastAvatarAt = 0;
let thinTimer = 0;
let yt = null;
let ytJob = null;
let ytIds = [];
let ytStartAt = 0;
let ytTurn = 0;
let ytDry = false;
const ytNear = [];
let activeSince = 0;
let activeEnded = false;
let speedTimer = 0;
let speedOn = false;

function load(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value == null ? fallback : value;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function likes() { return load("tt-likes", {}); }
function saves() { return load("tt-saves", {}); }
function follows() { return load("tt-follows", {}); }
function comments() { return load("tt-comments", {}); }
function profile() { return load("tt-profile", { name: "You", handle: "you" }); }

function decodeText(value) {
  let text = String(value ?? "");
  if (!text.includes("&")) return text;
  const box = document.createElement("textarea");
  for (let i = 0; i < 2; i++) {
    box.innerHTML = text;
    if (box.value === text) break;
    text = box.value;
  }
  return text;
}

function escapeHtml(value) {
  return decodeText(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;",
  }[ch]));
}

function captionHtml(text) {
  return decodeText(text).split(/(#[\p{L}\p{N}_]+)/gu).map((part) => {
    if (/^#[\p{L}\p{N}_]+$/u.test(part)) return `<b class="tag">${escapeHtml(part)}</b>`;
    return escapeHtml(part);
  }).join("");
}

function cssUrl(url) {
  return String(url || "").replace(/["\\()]/g, "");
}

function compact(n) {
  n = Math.max(0, Math.round(n));
  if (n >= 1000000) return String(+(n / 1000000).toFixed(n >= 10000000 ? 0 : 1)).replace(/\.0$/, "") + "M";
  if (n >= 1000) return String(+(n / 1000).toFixed(n >= 10000 ? 0 : 1)).replace(/\.0$/, "") + "K";
  return String(n);
}

function hue(text) {
  let h = 7;
  for (const ch of text) h = (h * 33 + ch.charCodeAt(0)) >>> 0;
  return h % 360;
}

function initial(name) {
  const ch = [...String(name).trim()][0] || "?";
  return escapeHtml(ch.toUpperCase());
}

function isId(id) {
  return /^[A-Za-z0-9_-]{11}$/.test(id);
}

const watchedIds = new Set((load("tt-seen", []) || []).filter((id) => isId(id) && id !== STARTER.id));
const sessionIds = new Set();
const badIds = new Set((load("tt-bad", []) || []).filter(isId));

const servedIds = new Set((load("tt-served", []) || []).filter((id) => isId(id) && id !== STARTER.id));

function holdId(id) {
  if (isId(id)) sessionIds.add(id);
}

function serveId(id) {
  holdId(id);
  if (!isId(id) || id === STARTER.id || servedIds.has(id)) return;
  servedIds.add(id);
  save("tt-served", [...servedIds].slice(-4000));
}

function taken(id) {
  return !isId(id) || id === STARTER.id || watchedIds.has(id) || servedIds.has(id) || badIds.has(id);
}

function skipFetched(id) {
  return taken(id) || sessionIds.has(id);
}

function markBad(id) {
  if (!isId(id) || id === STARTER.id || badIds.has(id)) return;
  badIds.add(id);
  save("tt-bad", [...badIds].slice(-1500));
}

function watchId(id) {
  if (!unlocked || !isId(id) || id === STARTER.id || watchedIds.has(id)) return;
  watchedIds.add(id);
  serveId(id);
  clearTimeout(seenTimer);
  seenTimer = setTimeout(saveSeen, 400);
}

function saveSeen() {
  if (!seenTimer) return;
  clearTimeout(seenTimer);
  seenTimer = 0;
  save("tt-seen", [...watchedIds].slice(-5000));
}

const TASTE_STOP = new Set(["this", "that", "with", "from", "your", "have", "just", "like", "video", "shorts", "short", "youtube", "about", "what", "when", "they", "them", "then", "than", "into", "over", "after", "before", "been", "were", "will", "would", "could", "should", "there", "their", "here"]);

function taste() {
  const data = load("tt-taste", { handles: {}, words: {}, tags: {} });
  if (!data || typeof data !== "object") return { handles: {}, words: {}, tags: {} };
  if (!data.handles || typeof data.handles !== "object") data.handles = {};
  if (!data.words || typeof data.words !== "object") data.words = {};
  if (!data.tags || typeof data.tags !== "object") data.tags = {};
  return data;
}

function captionTags(text) {
  const found = decodeText(text || "").toLowerCase().match(/#[a-z0-9_]+/g) || [];
  const tags = found.map((tag) => tag.slice(1).replace(/_/g, ""));
  return [...new Set(tags)].filter((tag) => tag.length > 2 && tag.length < 25 && !PLAIN_TAGS.has(tag));
}

function learnTaste(video, weight) {
  if (!video || !weight) return;
  const data = taste();
  const handle = video.handle;
  if (handle && handle !== "youtube") {
    const prev = data.handles[handle] && typeof data.handles[handle] === "object" ? data.handles[handle] : { score: 0 };
    const score = Math.max(0, (prev.score || 0) + weight);
    if (score <= 0) delete data.handles[handle];
    else data.handles[handle] = {
      name: video.name || prev.name || handle,
      authorId: video.authorId || prev.authorId || "",
      score,
    };
  }
  const words = decodeText(video.caption || "").toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length > 3 && !TASTE_STOP.has(word));
  for (const word of [...new Set(words)].slice(0, 8)) {
    const next = Math.max(0, (data.words[word] || 0) + weight);
    if (next <= 0) delete data.words[word];
    else data.words[word] = next;
  }
  const kept = Object.entries(data.words).sort((a, b) => b[1] - a[1]).slice(0, 40);
  data.words = Object.fromEntries(kept);
  for (const tag of captionTags(video.caption).slice(0, 6)) {
    const next = Math.max(0, (data.tags[tag] || 0) + weight);
    if (next <= 0) delete data.tags[tag];
    else data.tags[tag] = next;
  }
  data.tags = Object.fromEntries(Object.entries(data.tags).sort((a, b) => b[1] - a[1]).slice(0, 40));
  save("tt-taste", data);
}

function everyVideo() {
  const seen = new Set();
  const list = [];
  for (const video of [STARTER, ...manual, ...live, ...followingVideos, ...searchVideos, ...knownVideos.values()]) {
    if (!video || !isId(video.id) || seen.has(video.id)) continue;
    seen.add(video.id);
    list.push(video);
  }
  return list;
}

function currentList() {
  if (feedMode === "search") return searchVideos;
  if (feedMode === "following") {
    const followed = follows();
    if (unlocked) return followingVideos;
    return [STARTER, ...manual].filter((video) => followed[video.handle]);
  }
  if (!unlocked) return [STARTER, ...manual];
  return [...manual, ...live.filter((video) => !watchedIds.has(video.id))].filter((video) => video.id !== STARTER.id);
}

function videoById(id) {
  return knownVideos.get(id) || everyVideo().find((video) => video.id === id);
}

function poster(id) {
  return `https://i.ytimg.com/vi/${id}/oar2.jpg`;
}

function firstFrame(id) {
  return `https://i.ytimg.com/vi/${id}/frame0.jpg`;
}

function ago(time) {
  const seconds = Math.max(0, Math.round((Date.now() - time) / 1000));
  if (seconds < 60) return "now";
  if (seconds < 3600) return Math.floor(seconds / 60) + "m";
  if (seconds < 86400) return Math.floor(seconds / 3600) + "h";
  return Math.floor(seconds / 86400) + "d";
}

function toast(message) {
  const el = document.querySelector("#toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 1800);
}

function pushActivity(text) {
  const items = load("tt-activity", []);
  items.unshift({ text, t: Date.now(), seen: false });
  save("tt-activity", items.slice(0, 40));
  paintInboxDot();
}

function paintInboxDot() {
  const unseen = load("tt-activity", []).some((item) => !item.seen);
  inboxDot.hidden = !unseen;
}

function hasAiMedia(video) {
  const text = decodeText(video?.caption || "").toLowerCase();
  return /\b(ai[- ]?generated|aigenerated|made with ai|midjourney|sora\b|stable diffusion|chatgpt|generative ai|ai art|ai animation|#ai\b|\\#ai)\b/.test(text)
    || /#ai(#|\s|$)/.test(text)
    || /\bai generated media\b/.test(text);
}

function slideHtml(video) {
  const liked = !!likes()[video.id];
  const saved = !!saves()[video.id];
  const followed = !!follows()[video.handle];
  const sound = `original sound - ${decodeText(video.name)}`;
  const photo = video.avatar ? ` has-photo" style="--h:${hue(video.handle)};background-image:url('${cssUrl(video.avatar)}')` : `" style="--h:${hue(video.handle)}`;
  const ai = hasAiMedia(video) ? `<div class="ai-label">Contains AI generated media</div>` : "";
  return `<article class="slide" data-id="${video.id}">
    <div class="stage">
      <img class="poster" alt="" decoding="async" src="${firstFrame(video.id)}" data-fallback="${poster(video.id)} https://i.ytimg.com/vi/${video.id}/hqdefault.jpg" />
    </div>
    <div class="hit" data-action="hit"></div>
    <div class="scrim"></div>
    <div class="speed" aria-hidden="true">Speed 2x${FAST}</div>
    <div class="meta">
      <button class="handle" type="button" data-action="creator" data-handle="${escapeHtml(video.handle)}">@${escapeHtml(video.handle)}</button>
      ${ai}
      <p class="caption" data-action="caption">${captionHtml(video.caption)}</p>
      <div class="sound">${NOTE}<div class="marquee"><span>${escapeHtml(sound)}</span></div></div>
    </div>
    <div class="progress" aria-hidden="true"><i></i></div>
    <div class="rail">
      <div class="avatar-wrap${followed ? " followed" : ""}">
        <button class="avatar${photo}" type="button" data-action="creator" data-handle="${escapeHtml(video.handle)}" aria-label="${escapeHtml(video.name)}">${initial(video.name)}</button>
        <button class="plus" type="button" data-action="follow" data-handle="${escapeHtml(video.handle)}" aria-label="Follow">+</button>
      </div>
      <button type="button" data-action="like" class="${liked ? "on" : ""}" aria-label="Like">${HEART}<span class="like-count">${compact(video.likes + (liked ? 1 : 0))}</span></button>
      <button type="button" data-action="comment" aria-label="Comments">${COMMENT}<span class="comment-count">${compact(video.comments + (comments()[video.id] || []).length)}</span></button>
      <button type="button" data-action="save" class="save${saved ? " on" : ""}" aria-label="Save">${BOOK}<span class="save-count">${compact(video.saves + (saved ? 1 : 0))}</span></button>
      <button type="button" data-action="share" aria-label="Share">${SHARE}<span>${compact(video.shares)}</span></button>
      <div class="disc" style="background-image:url('${poster(video.id)}')" aria-hidden="true"></div>
    </div>
  </article>`;
}

function bindPosters() {
  scroller.querySelectorAll(".poster").forEach((img) => {
    if (img.dataset.bound) return;
    img.dataset.bound = "1";
    img.addEventListener("error", () => {
      const rest = (img.dataset.fallback || "").split(" ").filter(Boolean);
      const next = rest.shift();
      img.dataset.fallback = rest.join(" ");
      if (next) img.src = next;
    });
  });
}

function sizeSlides(list) {
  const height = scroller.clientHeight + "px";
  for (const slide of list || slideList) slide.style.height = height;
}

function slideCount() {
  return slideList.length;
}

function slideAt(index) {
  return slideList[index] || null;
}

function jumpTo(index) {
  // Programmatic moves must not be treated as a finger swipe.
  snapLock = true;
  clearTimeout(swipeEndTimer);
  scroller.classList.remove("is-swiping");
  scroller.style.scrollBehavior = "auto";
  scroller.scrollTop = index * scroller.clientHeight;
  scroller.style.scrollBehavior = "";
  requestAnimationFrame(() => { snapLock = false; });
}

function clearFeed(html) {
  for (const player of players) {
    clearTimeout(player.timer);
    player.box.remove();
  }
  players.splice(0);
  scroller.innerHTML = html;
}

let videosSinceAd = 0;

function adsReady() {
  return /^ca-pub-\d+$/.test(AD_CLIENT) && /^\d+$/.test(AD_SLOT);
}

function adSlideHtml() {
  return `<article class="slide slide-ad" data-ad="1">
    <div class="ad-frame">
      <ins class="adsbygoogle" style="display:block" data-ad-format="fluid" data-ad-layout-key="${AD_LAYOUT}" data-ad-client="${AD_CLIENT}" data-ad-slot="${AD_SLOT}"></ins>
    </div>
    <p class="ad-tag">Ad</p>
  </article>`;
}

function feedHtml(videos) {
  let html = "";
  for (const video of videos) {
    html += slideHtml(video);
    if (!adsReady()) continue;
    videosSinceAd += 1;
    if (videosSinceAd >= AD_EVERY) {
      html += adSlideHtml();
      videosSinceAd = 0;
    }
  }
  return html;
}

function loadAdsScript() {
  if (!adsReady() || document.querySelector("script[data-ads]")) return;
  const script = document.createElement("script");
  script.async = true;
  script.dataset.ads = "1";
  script.crossOrigin = "anonymous";
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(AD_CLIENT)}`;
  document.head.appendChild(script);
}

function paintAds(root) {
  if (!adsReady() || !root) return;
  loadAdsScript();
  const here = Math.max(activeIndex, 0);
  root.querySelectorAll(".adsbygoogle:not([data-pushed])").forEach((slot) => {
    const slide = slot.closest(".slide");
    const width = Math.max(slide?.clientWidth || 0, slot.parentElement?.clientWidth || 0);
    if (width < 250) return;
    const index = slide ? [...slideList].indexOf(slide) : -1;
    if (index >= 0 && Math.abs(index - here) > 1) return;
    slot.style.display = "block";
    slot.style.width = "100%";
    slot.dataset.pushed = "1";
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch {}
  });
}

function renderFeed(keepIndex) {
  const list = currentList();
  document.querySelectorAll("[data-mode]").forEach((button) => {
    button.classList.toggle("on", button.dataset.mode === feedMode);
  });
  scroller.classList.toggle("live", unlocked);
  if (!list.length) {
    activeIndex = -1;
    const following = feedMode === "following";
    clearFeed(`<div class="empty"><h2>${following ? "Follow creators" : "For You"}</h2><p>${following ? "Videos from people you follow show up here." : "No new Shorts right now."}</p>${following ? `<button class="primary" type="button" data-action="mode" data-mode="foryou">Watch For You</button>` : ""}</div>`);
    return;
  }
  const keepId = keepIndex ? slideList[activeIndex]?.dataset.id || "" : "";
  videosSinceAd = 0;
  clearFeed(feedHtml(list));
  bindPosters();
  sizeSlides();
  paintAds(scroller);
  activeIndex = -1;
  userPaused = false;
  let next = 0;
  if (keepId) {
    const at = [...slideList].findIndex((slide) => slide.dataset.id === keepId);
    if (at >= 0) next = at;
  }
  jumpTo(next);
  setActive(next, true);
}

function shouldPlay() {
  return screen === "feed" && !searchOpen && !document.hidden;
}

function frameSrc(id, autoplay) {
  const params = new URLSearchParams({
    autoplay: autoplay ? "1" : "0",
    mute: "1",
    controls: "0",
    rel: "0",
    modestbranding: "1",
    playsinline: "1",
    fs: "0",
    disablekb: "1",
    iv_load_policy: "3",
    cc_load_policy: "0",
    enablejsapi: "1",
    origin: location.origin,
  });
  return `https://www.youtube.com/embed/${id}?${params}`;
}

function commandFrame(frame, func, args) {
  if (!frame?.contentWindow) return;
  frame.contentWindow.postMessage(JSON.stringify({
    event: "command",
    func,
    args: args || [],
  }), "*");
}

function playCmd(frame) {
  if (!frame) return;
  // Unmuted autoplay is blocked, so the first Short stays muted until a tap.
  commandFrame(frame, heardGesture && soundOn ? "unMute" : "mute");
  commandFrame(frame, "playVideo");
}

function showReady(player, slide) {
  if (!player || !slide || player.slide !== slide) return;
  if (!player.started || player.shown !== player.id) return;
  slide.classList.add("is-playing");
  slide.classList.remove("is-paused");
  player.box.classList.add("is-lead");
}

function kickLead() {
  const slide = slideList[Math.max(activeIndex, 0)];
  const lead = slide && playerFor(slide);
  if (!lead || userPaused || !shouldPlay()) return;
  playCmd(lead.frame);
  showReady(lead, slide);
}

function armAutoplay() {
  [0, 250, 700, 1400, 2600].forEach((ms) => setTimeout(kickLead, ms));
}

// A few YouTube players are kept for the whole session and handed from video to
// video. Loading a new video into a running player is much lighter than starting
// a new player, which is what made fast scrolling stall.

function playerFor(slide) {
  return players.find((player) => player.slide === slide) || null;
}

function mountPlayer(player, slide) {
  if (!player?.box) return;
  if (!slide || !slide.isConnected) {
    ensurePlayersLayer().appendChild(player.box);
    return;
  }
  const stage = slide.querySelector(".stage") || slide;
  if (player.box.parentElement !== stage) stage.appendChild(player.box);
}

function makePlayer() {
  const box = document.createElement("div");
  box.className = "player";
  const frame = document.createElement("iframe");
  frame.title = "Short";
  frame.allow = "autoplay; encrypted-media; picture-in-picture";
  frame.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
  box.appendChild(frame);
  const player = {
    box,
    frame,
    slide: null,
    id: "",
    shown: "",
    booted: false,
    started: false,
    rewind: false,
    askedAt: 0,
    timer: 0,
    time: 0,
    duration: 0,
  };
  frame.addEventListener("load", () => {
    if (!player.id) return;
    frame.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: "player" }), "*");
    player.booted = true;
    player.shown = player.id;
    commandFrame(frame, "unloadModule", ["captions"]);
    syncPlayers(false);
    if (player.slide === slideList[activeIndex]) kickLead();
  });
  players.push(player);
  return player;
}

function bootPlayer(player) {
  clearTimeout(player.timer);
  player.booted = false;
  player.shown = "";
  const url = frameSrc(player.id, true);
  mountPlayer(player, player.slide);
  const frame = player.frame;
  if (!frame.src) {
    frame.src = url;
    return;
  }
  try {
    frame.contentWindow.location.replace(url);
  } catch {
    frame.src = url;
  }
}

function freePlayer(player) {
  clearTimeout(player.timer);
  if (player.slide) player.slide.classList.remove("is-playing", "is-paused", "is-fast");
  player.slide = null;
  player.id = "";
  player.started = false;
  player.rewind = false;
  player.box.classList.remove("is-lead");
  mountPlayer(player, null);
  commandFrame(player.frame, "mute");
  commandFrame(player.frame, "pauseVideo");
}

function assignPlayer(player, slide) {
  const id = slide.dataset.id;
  if (player.slide && player.slide !== slide) player.slide.classList.remove("is-playing", "is-paused", "is-fast");
  player.slide = slide;
  mountPlayer(player, slide);
  if (player.id === id) return;
  clearTimeout(player.timer);
  player.id = id;
  player.started = false;
  player.rewind = false;
  player.askedAt = performance.now();
  if (player.booted && reuseMisses < 2) {
    commandFrame(player.frame, "mute");
    commandFrame(player.frame, "setPlaybackRate", [1]);
    commandFrame(player.frame, "loadVideoById", [id, 0]);
    // Ask again soon if the player stays quiet; phones often need an explicit play.
    player.timer = setTimeout(() => checkPlayer(player, id), 700);
  } else {
    bootPlayer(player);
  }
}

function checkPlayer(player, id) {
  if (player.id !== id || !player.slide) return;
  if (player.shown !== id) {
    // The running player never took the new video, so start a new one for it.
    reuseMisses += 1;
    bootPlayer(player);
    return;
  }
  if (!player.started) {
    commandFrame(player.frame, "mute");
    commandFrame(player.frame, "playVideo");
    // Nudge once more before giving up. Rebooting too eagerly made later
    // swipes fall back to a cold iframe and feel slow again.
    player.timer = setTimeout(() => {
      if (player.id !== id || player.shown !== id || player.started) return;
      commandFrame(player.frame, "playVideo");
      player.timer = setTimeout(() => {
        if (player.id === id && player.shown === id && !player.started) {
          reuseMisses += 1;
          bootPlayer(player);
        }
      }, 2500);
    }, 1200);
  }
}

function playerCurrent(player) {
  return player.shown === player.id || performance.now() - player.askedAt > 1500;
}

function fillPlayers() {
  const wanted = [];
  for (const step of [0, 1, -1]) {
    const slide = slideList[activeIndex + step];
    if (slide && !slide.dataset.ad && !slide.dataset.thin && !slide.dataset.dead && !wanted.includes(slide)) wanted.push(slide);
  }
  const far = (player) => {
    if (!player.slide || !player.slide.isConnected) return Infinity;
    return Math.abs(Array.prototype.indexOf.call(slideList, player.slide) - activeIndex);
  };
  const spare = players.filter((player) => !wanted.includes(player.slide)).sort((a, b) => far(b) - far(a));
  for (const slide of wanted) {
    if (playerFor(slide)) continue;
    const player = spare.shift() || (players.length < PLAYER_COUNT ? makePlayer() : null);
    if (!player) break;
    assignPlayer(player, slide);
  }
}

function placePlayers() {
  const lead = slideList[activeIndex];
  for (const player of players) {
    if (player.slide) mountPlayer(player, player.slide);
    const on = Boolean(lead && player.slide === lead);
    player.box.classList.toggle("is-lead", on);
  }
}

function applyPlayer(player, lead, settled) {
  const slide = player.slide;
  const frame = player.frame;
  if (!slide || !player.booted) return;
  const live = shouldPlay();
  if (slide === lead && live) {
    if (userPaused) return;
    if (player.rewind) {
      player.rewind = false;
      commandFrame(frame, "seekTo", [0, true]);
    }
    playCmd(frame);
    showReady(player, slide);
    return;
  }
  commandFrame(frame, "mute");
  if (slide === lead) {
    commandFrame(frame, "pauseVideo");
    return;
  }
  const showing = slide.classList.contains("is-playing");
  if (showing && !settled && live) return;
  if (showing) {
    slide.classList.remove("is-playing", "is-paused", "is-fast");
    player.rewind = true;
  }
  // Keep the next and previous Shorts playing muted. Pausing them made the
  // next swipe wait on YouTube to start again.
  const distance = Math.abs(Array.prototype.indexOf.call(slideList, slide) - activeIndex);
  if (live && distance > 0 && distance <= 1) {
    commandFrame(frame, "mute");
    if (player.rewind) {
      player.rewind = false;
      commandFrame(frame, "seekTo", [0, true]);
    }
    commandFrame(frame, "playVideo");
    return;
  }
  if (player.started) commandFrame(frame, "pauseVideo");
  else if (live && playerCurrent(player)) commandFrame(frame, "playVideo");
}

// Start the Shorts on either side as soon as the finger moves, so the next
// one is already running under its poster by the time the snap finishes.
function paintProgress(player) {
  const slide = player?.slide;
  if (!slide || slide !== slideList[activeIndex]) return;
  const bar = slide.querySelector(".progress > i");
  if (!bar) return;
  const duration = player.duration || 0;
  const pct = duration > 0 ? Math.max(0, Math.min(100, (player.time / duration) * 100)) : 0;
  bar.style.width = pct.toFixed(2) + "%";
}

function warmNeighbors(force) {
  if (!shouldPlay() || userPaused) return;
  const now = performance.now();
  if (!force && now - warmAt < 90) return;
  warmAt = now;
  for (const step of [1, -1]) {
    const slide = slideList[activeIndex + step];
    const player = slide && playerFor(slide);
    if (!player?.booted) continue;
    commandFrame(player.frame, "mute");
    if (!force && player.rewind) {
      player.rewind = false;
      commandFrame(player.frame, "seekTo", [0, true]);
    }
    commandFrame(player.frame, "playVideo");
  }
}

function syncPlayers(settled) {
  const lead = slideList[activeIndex];
  if (!lead) return;
  placePlayers();
  for (const player of players) applyPlayer(player, lead, settled);
}

function onPlayerState(player, state) {
  const slide = player.slide;
  if (!slide || !playerCurrent(player)) return;
  const lead = slide === slideList[activeIndex];
  if (state === 1) {
    clearTimeout(player.timer);
    const first = !player.started;
    player.started = true;
    if (reuseMisses > 0) reuseMisses -= 1;
    if (first) {
      commandFrame(player.frame, "unloadModule", ["captions"]);
      placePlayers();
    }
    if (lead && shouldPlay() && !userPaused) {
      slide.classList.add("is-playing");
      slide.classList.remove("is-paused");
      player.box.classList.add("is-lead");
    }
    return;
  }
  if (state === 5 || state === -1) {
    // Cued / idle: kick it so the next swipe already has a buffer.
    if (!player.started && shouldPlay()) commandFrame(player.frame, "playVideo");
    return;
  }
  if (state === 0 && lead) {
    activeEnded = true;
    commandFrame(player.frame, "seekTo", [0, true]);
    commandFrame(player.frame, "playVideo");
  }
}

function pumpIfNeeded(index) {
  if (!unlocked) return;
  if (feedMode === "foryou") {
    pumpLive();
    return;
  }
  if (index < slideCount() - 4) return;
  if (feedMode === "following") pumpFollowing();
  else if (feedMode === "search") pumpSearch();
}

function thinSlides() {
  if (!unlocked || swipeActive || slideList.length < 40) return;
  let restored = false;
  [...slideList].forEach((slide, at) => {
    // Only thin far ahead. Changing slides above the active one shifts
    // scrollTop and makes the feed hitch.
    const farAhead = at > activeIndex + 12;
    const farBehind = at < activeIndex - 16;
    if ((farAhead || farBehind) && !slide.dataset.thin) {
      const player = playerFor(slide);
      if (player) freePlayer(player);
      slide.dataset.thin = "1";
      slide.classList.remove("is-playing", "is-paused", "is-fast");
      slide.innerHTML = "";
    } else if (!farAhead && !farBehind && slide.dataset.thin && at >= activeIndex) {
      const video = videoById(slide.dataset.id);
      if (!video) return;
      const box = document.createElement("div");
      box.innerHTML = slideHtml(video);
      slide.innerHTML = box.firstElementChild.innerHTML;
      delete slide.dataset.thin;
      restored = true;
    }
  });
  if (restored) {
    bindPosters();
    fillPlayers();
    syncPlayers(false);
  }
}

function loadAvatar(slide) {
  clearTimeout(avatarTimer);
  const handle = slide?.querySelector("[data-action='creator']")?.dataset.handle;
  if (!handle) return;
  const paint = () => resolveChannel(handle).then((meta) => { if (meta) paintAvatar(handle, meta); });
  if (!unlocked || channelCache.has(handle)) {
    paint();
    return;
  }
  if (videoById(slide.dataset.id)?.avatar) return;
  avatarTimer = setTimeout(() => {
    const now = Date.now();
    if (now < apiHoldUntil || now - lastAvatarAt < 8000) return;
    lastAvatarAt = now;
    paint();
  }, 1500);
}

// While the feed is moving only class changes run. Moving YouTube iframes or
// sending player commands mid-swipe is what made scrolling feel glitchy.
function setActive(index, now) {
  if (index < 0 || index >= slideList.length) return;
  if (index !== activeIndex) {
    stopSpeed();
    const prev = slideList[activeIndex];
    if (prev) prev.classList.remove("is-paused", "is-active");
    if (activeIndex >= 0 && index > activeIndex) {
      feedDir = 1;
      backSteps = 0;
    } else if (activeIndex >= 0) {
      backSteps += 1;
      if (backSteps >= 2) feedDir = -1;
    }
    userPaused = false;
    activeIndex = index;
    const slide = slideList[index];
    slide.classList.add("is-active");
    const player = playerFor(slide);
    if (player && shouldPlay() && !userPaused) {
      player.box.classList.add("is-lead");
      playCmd(player.frame);
      showReady(player, slide);
    }
  }
  if (now) settle();
  else queueSettle();
}

function queueSettle() {
  clearTimeout(settleTimer);
  settleTimer = setTimeout(settle, 60);
}

function settle() {
  clearTimeout(settleTimer);
  settleTimer = 0;
  // Never mount players or rewrite the feed while a finger swipe is in progress.
  if (swipeActive) return;
  const slide = slideList[activeIndex];
  if (!slide) return;
  if (slide.dataset.ad) {
    scoreLeave();
    watchingId = "";
    activeSince = 0;
    fillPlayers();
    syncPlayers(true);
    paintAds(slide);
    return;
  }
  const id = slide.dataset.id;
  if (id !== watchingId) {
    scoreLeave();
    watchingId = id;
    activeSince = Date.now();
    activeEnded = false;
    watchId(id);
    loadAvatar(slide);
  }
  fillPlayers();
  syncPlayers(true);
  warmNeighbors();
  const player = playerFor(slide);
  if (player) paintProgress(player);
  // Keep the feed topped up immediately so fast swipes never dead-end,
  // but delay thinning so we do not rewrite DOM under the finger.
  pumpIfNeeded(activeIndex);
  paintAds(scroller);
  clearTimeout(thinTimer);
  thinTimer = setTimeout(thinSlides, 450);
}

function scoreLeave() {
  const id = watchingId;
  const since = activeSince;
  watchingId = "";
  activeSince = 0;
  if (!unlocked || !id || !since || id === STARTER.id) return;
  const video = videoById(id);
  if (!video) return;
  const seconds = (Date.now() - since) / 1000;
  if (activeEnded || seconds >= 15) {
    learnTaste(video, 2);
    engage(video, 2);
  } else if (seconds < 2.5) {
    learnTaste(video, -1);
  }
}

function startSpeed() {
  speedTimer = 0;
  const slide = slideAt(activeIndex);
  const player = slide && playerFor(slide);
  if (!player || userPaused || !shouldPlay()) return;
  speedOn = true;
  slide.classList.add("is-fast");
  commandFrame(player.frame, "setPlaybackRate", [2]);
  if (navigator.vibrate) navigator.vibrate(8);
}

function stopSpeed() {
  clearTimeout(speedTimer);
  speedTimer = 0;
  if (!speedOn) return false;
  speedOn = false;
  scroller.querySelectorAll(".slide.is-fast").forEach((slide) => {
    slide.classList.remove("is-fast");
    const player = playerFor(slide);
    if (player) commandFrame(player.frame, "setPlaybackRate", [1]);
  });
  return true;
}

function dropSlide(slide) {
  const slides = [...slideList];
  const index = slides.indexOf(slide);
  if (index < 0) return;
  const id = slide.dataset.id;
  markBad(id);
  if (slides.length < 2) {
    slide.dataset.dead = "1";
    return;
  }
  for (const list of [manual, live, followingVideos, searchVideos]) {
    const at = list.findIndex((video) => video.id === id);
    if (at >= 0) list.splice(at, 1);
  }
  const player = playerFor(slide);
  if (player) freePlayer(player);
  slide.remove();
  if (index < activeIndex) {
    activeIndex -= 1;
    jumpTo(activeIndex);
  } else if (index === activeIndex) {
    const next = Math.min(index, slides.length - 2);
    activeIndex = -1;
    watchingId = "";
    activeSince = 0;
    jumpTo(next);
    setActive(next, true);
    return;
  }
  fillPlayers();
  syncPlayers(false);
  pumpIfNeeded(Math.max(activeIndex, 0));
}

function enableSound() {
  soundOn = true;
  userPaused = false;
  slideAt(activeIndex)?.classList.remove("is-paused");
  syncPlayers(false);
}

function togglePause() {
  const slide = slideAt(activeIndex);
  const player = slide && playerFor(slide);
  if (!player) return;
  if (slide.classList.contains("is-playing") && !userPaused) {
    userPaused = true;
    slide.classList.add("is-paused");
    commandFrame(player.frame, "pauseVideo");
  } else {
    userPaused = false;
    slide.classList.remove("is-paused");
    syncPlayers(false);
  }
}

function go(delta) {
  const count = slideCount();
  if (!count) return;
  const step = delta < 0 ? -1 : 1;
  const index = Math.max(0, Math.min(count - 1, Math.max(0, activeIndex) + step));
  if (index === activeIndex) return;
  swipeActive = false;
  swipeOrigin = index;
  warmNeighbors();
  jumpTo(index);
  setActive(index, true);
}

function paintSlide(id) {
  const video = videoById(id);
  if (!video) return;
  scroller.querySelectorAll(".slide").forEach((slide) => {
    if (slide.dataset.id !== id || slide.dataset.thin) return;
    const liked = !!likes()[id];
    const saved = !!saves()[id];
    const likeBtn = slide.querySelector("[data-action='like']");
    likeBtn.classList.toggle("on", liked);
    likeBtn.querySelector(".like-count").textContent = compact(video.likes + (liked ? 1 : 0));
    const saveBtn = slide.querySelector("[data-action='save']");
    saveBtn.classList.toggle("on", saved);
    saveBtn.querySelector(".save-count").textContent = compact(video.saves + (saved ? 1 : 0));
    slide.querySelector(".comment-count").textContent = compact(video.comments + (comments()[id] || []).length);
    const followed = !!follows()[video.handle];
    slide.querySelector(".avatar-wrap").classList.toggle("followed", followed);
  });
}

function burst(event) {
  const slide = event.target.closest(".slide");
  if (!slide) return;
  const rect = slide.getBoundingClientRect();
  const el = document.createElement("div");
  el.className = "burst";
  el.style.left = event.clientX - rect.left + "px";
  el.style.top = event.clientY - rect.top + "px";
  el.innerHTML = HEART;
  slide.appendChild(el);
  setTimeout(() => el.remove(), 700);
}

function toggleLike(id, fromDoubleTap) {
  const map = likes();
  const video = videoById(id);
  if (!map[id]) {
    map[id] = true;
    learnTaste(video, 5);
    feedFromLike(video);
    engage(video, 5);
    if (video && !fromDoubleTap) pushActivity(`You liked a video by @${video.handle}`);
    if (navigator.vibrate) navigator.vibrate(12);
  } else if (!fromDoubleTap) {
    delete map[id];
    learnTaste(video, -5);
    engage(video, -5);
  }
  save("tt-likes", map);
  paintSlide(id);
}

function toggleSave(id) {
  const map = saves();
  if (map[id]) delete map[id];
  else map[id] = true;
  save("tt-saves", map);
  if (map[id]) engage(videoById(id), 3);
  paintSlide(id);
  toast(map[id] ? "Saved" : "Removed");
}

function toggleFollow(handle) {
  const map = follows();
  if (map[handle]) {
    delete map[handle];
    const jobAt = followJobs.findIndex((job) => job.handle === handle);
    if (jobAt >= 0) followJobs.splice(jobAt, 1);
  } else {
    const video = everyVideo().find((item) => item.handle === handle);
    map[handle] = {
      handle,
      name: video?.name || handle,
      authorId: video?.authorId || "",
      avatar: video?.avatar || "",
      description: "",
    };
    pushActivity(`You followed @${handle}`);
    resolveChannel(handle).then((meta) => { if (meta) paintAvatar(handle, meta); });
  }
  save("tt-follows", map);
  scroller.querySelectorAll("[data-handle]").forEach((node) => {
    if (node.dataset.handle !== handle) return;
    node.closest(".avatar-wrap")?.classList.toggle("followed", !!map[handle]);
  });
  toast(map[handle] ? "Following" : "Unfollowed");
  if (feedMode === "following") setFeedMode("following");
  if (screen === "friends") renderFriends();
}

function activeId() {
  return slideAt(activeIndex)?.dataset.id || null;
}

function onHit(event) {
  const now = Date.now();
  if (now - lastTap < 280) {
    clearTimeout(tapTimer);
    lastTap = 0;
    const id = event.target.closest(".slide")?.dataset.id;
    if (id) {
      burst(event);
      if (!likes()[id]) toggleLike(id, true);
      else paintSlide(id);
    }
    return;
  }
  lastTap = now;
  tapTimer = setTimeout(() => {
    togglePause();
  }, 260);
}

function openSheet(html) {
  sheet.innerHTML = html;
  sheet.hidden = false;
  backdrop.hidden = false;
  requestAnimationFrame(() => sheet.classList.add("show"));
  sheetOpen = true;
}

function closeSheet() {
  document.activeElement?.blur?.();
  sheet.classList.remove("show");
  sheetOpen = false;
  commentFor = null;
  backdrop.hidden = true;
  setTimeout(() => {
    if (!sheetOpen) sheet.hidden = true;
  }, 280);
}

function seedComments(id) {
  const start = [...id].reduce((n, ch) => n + ch.charCodeAt(0), 0) % SEEDS.length;
  return [0, 1, 2, 3].map((offset) => SEEDS[(start + offset) % SEEDS.length]);
}

function openComments(id) {
  const video = videoById(id);
  if (!video) return;
  commentFor = id;
  const mine = comments()[id] || [];
  const total = video.comments + mine.length;
  const rows = [
    ...mine.map((item) => commentRow(profile().name, item.text, ago(item.t))),
    ...seedComments(id).map(([name, text]) => commentRow(name, text, "")),
  ].join("");
  openSheet(`<div class="grab"></div>
    <header>${compact(total)} comments<button type="button" data-action="close" aria-label="Close">×</button></header>
    <div class="comments">${rows}</div>
    <form class="composer" data-form="comment">
      <input name="text" maxlength="180" placeholder="Add comment..." autocomplete="off" />
      <button type="submit">Post</button>
    </form>`);
  sheet.querySelector("input")?.focus();
}

function commentRow(name, text, when) {
  return `<div class="comment"><div class="avatar" style="--h:${hue(name)}">${initial(name)}</div><div><b>${escapeHtml(name)}${when ? " · " + escapeHtml(when) : ""}</b><p>${escapeHtml(text)}</p></div></div>`;
}

function sendComment(text) {
  const value = text.trim();
  if (!value || !commentFor) return;
  const all = comments();
  const list = all[commentFor] || [];
  list.unshift({ text: value, t: Date.now() });
  all[commentFor] = list.slice(0, 30);
  save("tt-comments", all);
  const video = videoById(commentFor);
  if (video) pushActivity(`You commented on @${video.handle}`);
  paintSlide(commentFor);
  openComments(commentFor);
}

function openShare(id) {
  const url = `https://www.youtube.com/shorts/${id}`;
  openSheet(`<div class="grab"></div>
    <header>Share<button type="button" data-action="close" aria-label="Close">×</button></header>
    <div class="menu">
      <button type="button" data-action="native-share" data-url="${url}">Share to...</button>
      <button type="button" data-action="copy" data-url="${url}">Copy link</button>
      <button type="button" data-action="youtube" data-url="${url}">Open on YouTube</button>
    </div>`);
}

async function nativeShare(url) {
  const video = videoById(activeId());
  if (navigator.share) {
    try {
      await navigator.share({ title: video?.caption || "Short", url });
      closeSheet();
      return;
    } catch { /* cancelled */ }
  }
  copyLink(url);
}

function copyLink(url) {
  const done = () => toast("Link copied");
  if (navigator.clipboard?.writeText) navigator.clipboard.writeText(url).then(done).catch(done);
  else done();
  closeSheet();
}

function creatorSheet(handle, name, description, avatar, followed, videos) {
  const photo = avatar ? ` has-photo" style="--h:${hue(handle)};background-image:url('${cssUrl(avatar)}')` : `" style="--h:${hue(handle)}`;
  const bio = description ? `<p class="bio">${escapeHtml(description)}</p>` : "";
  const grid = videos.length
    ? `<div class="grid">${videos.map((video) => `<button type="button" data-action="open" data-id="${video.id}" style="background-image:url('${poster(video.id)}')" aria-label="${escapeHtml(video.caption)}"></button>`).join("")}</div>`
    : "";
  return `<div class="grab"></div>
    <header>@${escapeHtml(handle)}<button type="button" data-action="close" aria-label="Close">×</button></header>
    <div class="body">
      <div class="profile-head">
        <div class="avatar${photo}">${initial(name)}</div>
        <h2 style="margin:0">${escapeHtml(name)}</h2>
        <p class="muted">@${escapeHtml(handle)}</p>
        ${bio}
        <button class="follow${followed ? " on" : ""}" type="button" data-action="follow" data-handle="${escapeHtml(handle)}">${followed ? "Following" : "Follow"}</button>
      </div>
      ${grid}
    </div>`;
}

async function openCreator(handle) {
  const known = everyVideo().filter((video) => video.handle === handle);
  const person = known[0] || { name: handle, avatar: "" };
  const saved = follows()[handle];
  const savedMeta = saved && saved !== true ? saved : null;
  const token = ++creatorToken;
  openSheet(creatorSheet(handle, savedMeta?.name || person.name, savedMeta?.description || "", savedMeta?.avatar || person.avatar || "", !!saved, known));
  const meta = await resolveChannel(handle);
  if (!meta || token !== creatorToken || !sheetOpen) return;
  let shorts = known;
  try {
    const data = await fetchJson(`${SHORTS_API}/api/v1/channels/${meta.authorId}/shorts`);
    const extra = (data.videos || []).slice(0, 18).filter((item) => isId(item.videoId)).map((item) => asVideo({
      id: item.videoId,
      handle,
      name: meta.name,
      caption: item.title,
      authorId: meta.authorId,
      avatar: meta.avatar,
    }));
    if (extra.length) shorts = extra;
  } catch { /* keep the videos already on screen */ }
  if (token !== creatorToken || !sheetOpen) return;
  openSheet(creatorSheet(handle, meta.name || person.name, meta.description || "", meta.avatar || "", !!follows()[handle], shorts));
}

function openSignIn(kind) {
  showLoginError();
}

function gateHtml(kind) {
  const icons = { friends: GATE_FRIENDS, inbox: GATE_INBOX, profile: GATE_PROFILE };
  return `<div class="gate"><div class="gate-center"><span class="gate-ico">${icons[kind] || GATE_PROFILE}</span><p class="gate-login-copy">Login into TikTok</p><button class="signup" type="button" data-action="fake-login">Log in</button></div></div>`;
}

function openMenu() {
  menuOpen = true;
  menuPanel.hidden = false;
  menuBackdrop.hidden = false;
  requestAnimationFrame(() => menuPanel.classList.add("open"));
}

function closeMenu() {
  if (!menuOpen) return;
  menuOpen = false;
  menuPanel.classList.remove("open");
  menuBackdrop.hidden = true;
  setTimeout(() => {
    if (!menuOpen) menuPanel.hidden = true;
  }, 220);
}

function showLoginError() {
  closeMenu();
  closeSheet();
  loginErr.hidden = false;
  clearTimeout(loginErrTimer);
  loginErrTimer = setTimeout(() => {
    loginErr.hidden = true;
  }, 1000);
}

async function refreshStarter() {
  // Boot Short is already chosen from the fixed pool of 10 so the first
  // paint never flashes an old Short like Fawlty Towers.
  await loadYt();
}

function parseId(input) {
  const text = String(input).trim();
  const match = text.match(/(?:shorts\/|watch\?v=|youtu\.be\/|embed\/|v\/)([A-Za-z0-9_-]{11})/);
  if (match) return match[1];
  if (isId(text)) return text;
  return null;
}

async function addShort(raw) {
  const id = parseId(raw);
  if (!id) {
    toast("Paste a YouTube Shorts link");
    return;
  }
  if (currentList().some((video) => video.id === id) || manual.some((video) => video.id === id)) {
    closeSheet();
    openVideo(id);
    toast("Already in your feed");
    return;
  }
  let title = "YouTube Short";
  let author = "YouTube";
  let handle = "youtube";
  try {
    const response = await fetch("https://www.youtube.com/oembed?url=" + encodeURIComponent("https://www.youtube.com/shorts/" + id) + "&format=json");
    if (response.ok) {
      const data = await response.json();
      title = data.title || title;
      author = data.author_name || author;
      const slug = String(data.author_url || "").split("/").filter(Boolean).pop() || handle;
      handle = slug.replace(/^@/, "");
    }
  } catch { /* keep the fallback label */ }
  const video = asVideo({ id, handle, name: author, caption: title });
  holdId(id);
  manual.unshift(video);
  closeSheet();
  feedMode = "foryou";
  screen = "feed";
  paintScreens();
  renderFeed(false);
  toast("Added to your feed");
}

function openVideo(id) {
  const video = videoById(id);
  if (!video) return;
  if (!currentList().some((item) => item.id === id)) {
    holdId(id);
    manual.unshift(video);
    feedMode = "foryou";
  }
  closeSheet();
  closeSearch();
  showScreen("feed");
  renderFeed(false);
  const index = currentList().findIndex((item) => item.id === id);
  if (index >= 0) {
    jumpTo(index);
    setActive(index, true);
  }
}

function asVideo(raw) {
  const video = {
    ...hashStats(raw.id),
    id: raw.id,
    handle: String(raw.handle || "youtube").replace(/^@/, ""),
    name: decodeText(raw.name || "YouTube"),
    caption: decodeText(raw.caption || "Short"),
    authorId: raw.authorId || "",
    avatar: raw.avatar || "",
  };
  const prior = knownVideos.get(video.id);
  if (prior) {
    prior.name = video.name || prior.name;
    prior.caption = video.caption || prior.caption;
    prior.authorId = prior.authorId || video.authorId;
    prior.avatar = prior.avatar || video.avatar;
    if (video.handle && video.handle !== "youtube") prior.handle = video.handle;
    return prior;
  }
  knownVideos.set(video.id, video);
  return video;
}

function bestThumb(list) {
  if (!Array.isArray(list) || !list.length) return "";
  return [...list].sort((a, b) => (b.width || 0) - (a.width || 0))[0]?.url || "";
}

function paintAvatar(handle, meta) {
  if (!meta?.avatar) return;
  document.querySelectorAll(".avatar").forEach((node) => {
    if (node.dataset.handle !== handle) return;
    node.classList.add("has-photo");
    node.style.backgroundImage = `url("${cssUrl(meta.avatar)}")`;
  });
}

function normHandle(value) {
  return String(value || "").toLowerCase().replace(/[^a-z0-9]/g, "");
}

async function resolveChannel(handle) {
  if (!handle) return null;
  if (channelCache.has(handle)) return channelCache.get(handle);
  const job = fetchChannel(handle);
  channelCache.set(handle, job);
  return job;
}

async function fetchChannel(handle) {
  try {
    const video = everyVideo().find((item) => item.handle === handle && item.authorId);
    const saved = follows()[handle];
    let authorId = (saved && saved.authorId) || video?.authorId || "";
    if (!authorId) {
      const list = await fetchJson(`${SHORTS_API}/api/v1/search?q=${encodeURIComponent(handle)}&type=channel`);
      const items = Array.isArray(list) ? list : [];
      const wanted = normHandle(handle);
      const hit = items.find((item) => normHandle(item.author) === wanted || normHandle(item.authorUrl).includes(wanted)) || items[0];
      authorId = hit?.authorId || "";
    }
    if (!authorId) return null;
    const full = await fetchJson(`${SHORTS_API}/api/v1/channels/${authorId}`);
    const record = {
      handle,
      authorId,
      name: decodeText(full.author || handle),
      description: decodeText(full.description || ""),
      avatar: bestThumb(full.authorThumbnails),
    };
    const map = follows();
    if (map[handle]) {
      map[handle] = record;
      save("tt-follows", map);
    }
    everyVideo().forEach((item) => {
      if (item.handle === handle && record.avatar) item.avatar = record.avatar;
    });
    paintAvatar(handle, record);
    return record;
  } catch {
    channelCache.delete(handle);
    return null;
  }
}

function bytesToB64(bytes) {
  let bin = "";
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function b64ToBytes(value) {
  const pad = value.length % 4 === 0 ? "" : "=".repeat(4 - (value.length % 4));
  const bin = atob(value.replace(/-/g, "+").replace(/_/g, "/") + pad);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

async function verifyFingerprint() {
  if (!window.PublicKeyCredential || !navigator.credentials) return "unsupported";
  const available = await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
  if (!available) return "unsupported";
  const saved = localStorage.getItem(CRED_KEY);
  if (!saved) {
    const cred = await navigator.credentials.create({
      publicKey: {
        challenge: crypto.getRandomValues(new Uint8Array(32)),
        rp: { name: "TikTok" },
        user: {
          id: crypto.getRandomValues(new Uint8Array(16)),
          name: "phone",
          displayName: "Phone",
        },
        pubKeyCredParams: [
          { type: "public-key", alg: -7 },
          { type: "public-key", alg: -257 },
        ],
        authenticatorSelection: {
          authenticatorAttachment: "platform",
          userVerification: "required",
          residentKey: "preferred",
        },
        timeout: 60000,
        attestation: "none",
      },
    });
    if (!cred) return false;
    localStorage.setItem(CRED_KEY, bytesToB64(new Uint8Array(cred.rawId)));
    return true;
  }
  const assertion = await navigator.credentials.get({
    publicKey: {
      challenge: crypto.getRandomValues(new Uint8Array(32)),
      allowCredentials: [{ type: "public-key", id: b64ToBytes(saved) }],
      userVerification: "required",
      timeout: 60000,
    },
  });
  return Boolean(assertion);
}

async function loadPool() {
  if (poolReady) return;
  try {
    const response = await fetch("./shorts.json");
    if (response.ok) pool = await response.json();
  } catch { /* The live Shorts source can still continue the feed. */ }
  poolReady = true;
}

function takePool(count) {
  const out = [];
  while (out.length < count && poolCursor < pool.length) {
    const raw = pool[poolCursor++];
    if (skipFetched(raw.id)) continue;
    holdId(raw.id);
    out.push(asVideo(raw));
  }
  return out;
}

async function fetchJson(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(12000) });
  if (response.status === 429) apiHoldUntil = Date.now() + 20000;
  if (!response.ok) throw new Error(String(response.status));
  return response.json();
}

function loadYt() {
  if (yt) return Promise.resolve();
  if (ytJob) return ytJob;
  ytJob = (async () => {
    for (const url of FEED_URLS) {
      try {
        const response = await fetch(url, { signal: AbortSignal.timeout(7000) });
        if (!response.ok) continue;
        const data = await response.json();
        if (!data || typeof data.videos !== "object" || !Array.isArray(data.start) || !data.start.length) continue;
        yt = data;
        ytIds = Object.keys(data.videos);
        ytStartAt = 0;
        ytDry = false;
        return;
      } catch { /* try the copy that ships with the app */ }
    }
    ytJob = null;
  })();
  return ytJob;
}

function ytRow(id) {
  const row = yt?.videos[id];
  return Array.isArray(row) ? row : null;
}

function ytNext(id) {
  const row = ytRow(id);
  return row && Array.isArray(row[6]) ? row[6] : [];
}

function ytPeek(id) {
  const row = ytRow(id);
  return { handle: row?.[2] || "", caption: row?.[0] || "" };
}

function ytVideo(id) {
  const row = ytRow(id);
  if (!row) return null;
  const avatar = String(row[4] || "");
  return asVideo({
    id,
    caption: row[0],
    name: row[1],
    handle: row[2] || String(row[1] || "youtube").replace(/\s+/g, ""),
    authorId: row[3],
    avatar: avatar && !avatar.startsWith("http") ? AVATAR_HOST + avatar : avatar,
  });
}

function ytFresh(id) {
  return Boolean(ytRow(id)) && !skipFetched(id);
}

function interest() {
  const list = load("tt-interest", []);
  return Array.isArray(list) ? list.filter((item) => item && isId(item.id)) : [];
}

function decayInterest() {
  const list = interest();
  if (!list.length) return;
  const now = Date.now();
  const next = list
    .map((item) => {
      const days = (now - (item.t || now)) / 86400000;
      // Interests cool off and sometimes get randomly nudged so the feed
      // does not stay locked on the same pocket of creators.
      let w = (item.w || 0) * (0.92 + Math.random() * 0.1) / (1 + days / 10);
      if (Math.random() < 0.08) w *= 0.55;
      if (Math.random() < 0.05) w += 0.8;
      return { ...item, w };
    })
    .filter((item) => item.w > 0.35)
    .sort((a, b) => b.t - a.t)
    .slice(0, 80);
  save("tt-interest", next);
}

function pushTrending(count = 2) {
  if (!yt?.start?.length) return;
  let added = 0;
  const start = Math.floor(Math.random() * Math.min(40, yt.start.length));
  for (let i = 0; i < 40 && added < count; i++) {
    const id = yt.start[(start + i) % yt.start.length];
    if (!ytFresh(id) || ytNear.includes(id)) continue;
    ytNear.unshift(id);
    added += 1;
  }
}

function engage(video, weight) {
  if (!unlocked || !video || video.id === STARTER.id) return;
  const list = interest();
  const next = ytNext(video.id).slice(0, 8);
  const prior = list.find((item) => item.id === video.id);
  if (prior) {
    prior.w = Math.min(12, (prior.w || 0) + weight * (0.7 + Math.random() * 0.6));
    prior.t = Date.now();
    if (next.length) prior.n = next;
  } else if (weight > 0) {
    list.push({ id: video.id, w: weight, t: Date.now(), n: next });
  }
  const kept = list.filter((item) => item.w > 0).sort((a, b) => b.t - a.t).slice(0, 80);
  save("tt-interest", kept);
  if (weight <= 0) return;
  const follow = next.filter((id) => ytFresh(id) && !ytNear.includes(id));
  if (!follow.length) return;
  if (weight < 5) {
    ytNear.push(follow[0]);
    return;
  }
  ytNear.unshift(...follow.slice(2, 5));
  showSoon(follow.slice(0, 2));
}

function ytRelated() {
  const scores = new Map();
  const add = (id, value) => {
    if (ytFresh(id)) scores.set(id, (scores.get(id) || 0) + value);
  };
  const now = Date.now();
  for (const seed of interest()) {
    const days = (now - (seed.t || 0)) / 86400000;
    const pull = (seed.w || 1) / (1 + days / 7);
    const first = ytNext(seed.id).length ? ytNext(seed.id) : (Array.isArray(seed.n) ? seed.n : []);
    first.forEach((id, rank) => {
      const value = pull * (1 - rank * 0.06);
      add(id, value);
      ytNext(id).forEach((far, at) => add(far, value * 0.35 * (1 - at * 0.06)));
    });
  }
  return scores;
}

function drawYt(count) {
  if (!yt || ytDry) return [];
  decayInterest();
  if (Math.random() < 0.35) pushTrending(1 + (Math.random() < 0.4 ? 1 : 0));
  const data = taste();
  const out = [];
  const ranked = [...ytRelated()]
    .map(([id, score]) => [id, score * (0.45 + Math.random() * 0.9) + tasteBoost(ytPeek(id), data) * (0.6 + Math.random() * 0.8)])
    .sort((a, b) => b[1] - a[1])
    .map(([id]) => id);
  // Sometimes shuffle the top of the ranked list so a "locked in" interest
  // does not keep winning every draw.
  if (ranked.length > 4 && Math.random() < 0.45) {
    const slice = ranked.splice(0, Math.min(8, ranked.length));
    for (let i = slice.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [slice[i], slice[j]] = [slice[j], slice[i]];
    }
    ranked.unshift(...slice);
  }
  const pick = (ids) => {
    let spare = "";
    for (const id of ids) {
      if (!ytFresh(id)) continue;
      if (!recentHandles.includes(ytPeek(id).handle)) return id;
      spare = spare || id;
    }
    return spare;
  };
  const pickStart = () => {
    const offset = Math.floor(Math.random() * Math.min(80, yt.start.length));
    return pick([...yt.start.slice(offset, offset + 40), ...yt.start.slice(0, 20)]);
  };
  let matched = null;
  const pickMatched = () => {
    if (!matched) {
      matched = ytIds
        .filter(ytFresh)
        .map((id) => [id, tasteBoost(ytPeek(id), data) * (0.5 + Math.random())])
        .filter(([, score]) => score >= 0.12)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 50)
        .map(([id]) => id);
      if (matched.length > 3 && Math.random() < 0.5) {
        const top = matched.splice(0, Math.min(10, matched.length));
        for (let i = top.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [top[i], top[j]] = [top[j], top[i]];
        }
        matched.unshift(...top);
      }
    }
    return pick(matched);
  };
  const pickAny = () => {
    let best = "";
    let bestScore = -1;
    for (let i = 0; i < 40 && ytIds.length; i++) {
      const id = ytIds[Math.floor(Math.random() * ytIds.length)];
      if (!ytFresh(id)) continue;
      const peek = ytPeek(id);
      const score = Math.random() * 1.4 + tasteBoost(peek, data) * 0.7 - (recentHandles.includes(peek.handle) ? 1.2 : 0);
      if (score > bestScore) {
        bestScore = score;
        best = id;
      }
    }
    return best || ytIds.find(ytFresh) || "";
  };
  while (out.length < count) {
    const roll = Math.random();
    // More often push trending / start-order Shorts so the feed keeps moving.
    const explore = roll < 0.42 || ytTurn % 2 === 0;
    ytTurn += 1;
    let id = "";
    if (explore) id = pickStart() || pickAny();
    else id = pick(ytNear) || pick(ranked) || pickMatched();
    if (!id) id = pickStart();
    if (!id) id = pick(ranked) || pickMatched() || pickAny();
    if (!id) {
      ytDry = true;
      break;
    }
    const video = ytVideo(id);
    serveId(id);
    const nearAt = ytNear.indexOf(id);
    if (nearAt >= 0) ytNear.splice(nearAt, 1);
    if (!video) continue;
    recentHandles.push(video.handle);
    if (recentHandles.length > 3) recentHandles.shift();
    out.push(video);
  }
  return out;
}

function showSoon(ids) {
  if (!unlocked || screen !== "feed" || feedMode !== "foryou" || activeIndex < 0) return;
  const videos = [];
  for (const id of ids) {
    if (!ytFresh(id)) continue;
    const video = ytVideo(id);
    serveId(id);
    if (video) videos.push(video);
  }
  if (!videos.length) return;
  const before = slideAt(activeIndex + 3);
  if (!before) {
    live.push(...videos);
    appendSlides(videos);
    return;
  }
  const at = live.findIndex((video) => video.id === before.dataset.id);
  if (at >= 0) live.splice(at, 0, ...videos);
  else live.push(...videos);
  const chunk = document.createElement("div");
  chunk.innerHTML = videos.map((video) => slideHtml(video)).join("");
  [...chunk.children].forEach((slide) => scroller.insertBefore(slide, before));
  bindPosters();
  sizeSlides();
  fillPlayers();
  syncPlayers(false);
}

function tagMemory() {
  const data = load("tt-tags", {});
  return data && typeof data === "object" ? data : {};
}

function bankVideo(video) {
  bank.push(video);
  banked += 1;
}

function addTagJob(tag, front) {
  if (!tag || tagJobs.some((job) => job.tag === tag)) return;
  const saved = tagMemory()[tag] || {};
  if (saved.cold > Date.now()) return;
  const job = { tag, page: Math.max(1, saved.page || 1), good: Boolean(saved.good), misses: 0, fails: 0 };
  if (front) tagJobs.unshift(job);
  else tagJobs.push(job);
}

function addChannelJob(authorId, name, front) {
  if (!authorId || channelJobs.some((job) => job.id === authorId)) return;
  const job = { id: authorId, name: name || "", continuation: "", queue: [], done: false, fails: 0 };
  if (front) channelJobs.unshift(job);
  else channelJobs.push(job);
}

function seedFeed() {
  if (feedReady) return;
  feedReady = true;
  const data = taste();
  const liked = Object.entries(data.tags).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([tag]) => tag);
  const tail = FEED_TAGS.slice(6).sort(() => Math.random() - 0.5);
  const base = [...FEED_TAGS.slice(0, 6), ...tail];
  while (base.length || liked.length) {
    if (base.length) addTagJob(base.shift());
    if (liked.length) addTagJob(liked.shift());
  }
  if (!tagJobs.length) {
    save("tt-tags", {});
    FEED_TAGS.forEach((tag) => addTagJob(tag));
  }
  const creators = Object.entries(data.handles)
    .filter(([, info]) => (info.score || 0) >= 5)
    .sort((a, b) => (b[1].score || 0) - (a[1].score || 0))
    .slice(0, 5);
  for (const [handle, info] of creators) addChannelJob(info.authorId, info.name || handle);
}

function feedFromLike(video) {
  if (!unlocked || !video) return;
  captionTags(video.caption).slice(0, 2).forEach((tag) => addTagJob(tag, true));
  if (video.authorId) {
    addChannelJob(video.authorId, video.name, true);
    return;
  }
  resolveChannel(video.handle).then((meta) => {
    if (!meta?.authorId) return;
    video.authorId = meta.authorId;
    const data = taste();
    if (data.handles[video.handle]) {
      data.handles[video.handle].authorId = meta.authorId;
      save("tt-taste", data);
    }
    addChannelJob(meta.authorId, meta.name, true);
  });
}

function pickTagJob() {
  const proven = tagJobs.filter((job) => job.good);
  const untried = tagJobs.filter((job) => !job.good);
  const explore = untried.length && (!proven.length || refillTurn % 4 === 3);
  const job = explore ? untried[0] : proven[0];
  if (!job) return null;
  tagJobs.splice(tagJobs.indexOf(job), 1);
  tagJobs.push(job);
  return job;
}

async function fetchTagPage(job) {
  let data;
  try {
    data = await fetchJson(`${SHORTS_API}/api/v1/hashtag/${encodeURIComponent(job.tag)}?page=${job.page}`);
  } catch (error) {
    if (Date.now() >= apiHoldUntil) job.fails += 1;
    if (job.fails >= 3) tagJobs.splice(tagJobs.indexOf(job), 1);
    throw error;
  }
  const items = Array.isArray(data) ? data : (Array.isArray(data.results) ? data.results : []);
  job.page += 1;
  job.fails = 0;
  const perCreator = new Map();
  let shorts = 0;
  for (const item of items) {
    const seconds = item.lengthSeconds || 0;
    if (!isId(item.videoId) || item.liveNow || item.isUpcoming || seconds <= 0 || seconds > 70) continue;
    shorts += 1;
    if (skipFetched(item.videoId)) continue;
    const creator = item.authorId || item.author || "";
    const count = perCreator.get(creator) || 0;
    if (count >= 2) continue;
    perCreator.set(creator, count + 1);
    holdId(item.videoId);
    bankVideo(asVideo({
      id: item.videoId,
      handle: String(item.author || "youtube").replace(/\s+/g, "").slice(0, 28),
      name: item.author || "YouTube",
      caption: item.title || "Short",
      authorId: item.authorId || "",
      avatar: bestThumb(item.authorThumbnails),
    }));
  }
  const memory = tagMemory();
  if (shorts >= 4) {
    job.good = true;
    job.misses = 0;
    memory[job.tag] = { page: job.page, good: true };
  } else {
    job.misses += 1;
    if (!job.good || job.misses >= 2) {
      tagJobs.splice(tagJobs.indexOf(job), 1);
      memory[job.tag] = { page: 1, cold: Date.now() + 86400000 * (job.good ? 1 : 3) };
    }
  }
  save("tt-tags", memory);
}

async function fetchChannelPage(job) {
  const path = job.continuation
    ? `${SHORTS_API}/api/v1/channels/${job.id}/shorts?continuation=${encodeURIComponent(job.continuation)}`
    : `${SHORTS_API}/api/v1/channels/${job.id}/shorts`;
  let data;
  try {
    data = await fetchJson(path);
  } catch (error) {
    if (Date.now() >= apiHoldUntil) job.fails += 1;
    if (job.fails >= 2) job.done = true;
    throw error;
  }
  const videos = Array.isArray(data.videos) ? data.videos : [];
  if (data.continuation && data.continuation !== job.continuation) job.continuation = data.continuation;
  else job.done = true;
  for (const item of videos) {
    const seconds = item.lengthSeconds || 0;
    if (skipFetched(item.videoId) || item.liveNow || seconds > 70) continue;
    job.queue.push(asVideo({
      id: item.videoId,
      handle: String(item.author || job.name || "youtube").replace(/\s+/g, "").slice(0, 28),
      name: item.author || job.name || "YouTube",
      caption: item.title || "Short",
      authorId: item.authorId || job.id,
      avatar: bestThumb(item.authorThumbnails),
    }));
  }
}

function releaseChannels() {
  for (let i = channelJobs.length - 1; i >= 0; i--) {
    const job = channelJobs[i];
    let given = 0;
    while (given < 2 && job.queue.length) {
      const video = job.queue.shift();
      if (skipFetched(video.id)) continue;
      holdId(video.id);
      bankVideo(video);
      given += 1;
    }
    if (job.done && !job.queue.length) channelJobs.splice(i, 1);
  }
}

const captionBits = new Map();

function bitsOf(caption) {
  let bits = captionBits.get(caption);
  if (!bits) {
    if (captionBits.size > 8000) captionBits.clear();
    const text = decodeText(caption || "").toLowerCase();
    bits = { tags: captionTags(text), words: [...new Set(text.split(/[^a-z0-9]+/))].filter(Boolean) };
    captionBits.set(caption, bits);
  }
  return bits;
}

function tasteBoost(video, data) {
  let boost = 0;
  const creator = data.handles[video.handle];
  if (creator) boost += Math.min(0.5, (Number(creator.score) || 0) / 20);
  const bits = bitsOf(video.caption);
  let match = 0;
  for (const tag of bits.tags) match += Math.min(0.2, (Number(data.tags[tag]) || 0) / 25);
  for (const word of bits.words) match += Math.min(0.1, (Number(data.words[word]) || 0) / 50);
  return boost + Math.min(0.5, match);
}

function drawFeed(count) {
  const out = drawYt(count);
  if (out.length < count) out.push(...drawBank(count - out.length));
  return out;
}

function drawBank(count) {
  const data = taste();
  const out = [];
  while (out.length < count && bank.length) {
    const spaced = bank.some((video) => !recentHandles.includes(video.handle));
    let best = -1;
    let bestScore = -1;
    bank.forEach((video, index) => {
      if (spaced && recentHandles.includes(video.handle)) return;
      const score = Math.random() + tasteBoost(video, data);
      if (score > bestScore) {
        bestScore = score;
        best = index;
      }
    });
    if (best < 0) break;
    const [video] = bank.splice(best, 1);
    if (!video || taken(video.id) || out.some((item) => item.id === video.id)) continue;
    serveId(video.id);
    recentHandles.push(video.handle);
    if (recentHandles.length > 4) recentHandles.shift();
    out.push(video);
  }
  return out;
}

async function refillBank() {
  if (refilling || !unlocked) return;
  refilling = true;
  const before = banked;
  let errors = 0;
  try {
    for (let round = 0; round < 3 && bank.length < BANK_LOW && errors < 2; round++) {
      releaseChannels();
      if (bank.length >= BANK_LOW || Date.now() < apiHoldUntil) break;
      if (!tagJobs.length) {
        save("tt-tags", {});
        FEED_TAGS.forEach((tag) => addTagJob(tag));
      }
      const channel = channelJobs.find((job) => !job.queue.length && !job.done);
      const useChannel = Boolean(channel) && refillTurn % 3 === 1;
      const tagJob = useChannel ? null : pickTagJob();
      refillTurn += 1;
      try {
        if (useChannel) await fetchChannelPage(channel);
        else if (tagJob) await fetchTagPage(tagJob);
        else break;
      } catch {
        errors += 1;
      }
    }
    if (bank.length < 6) takePool(8).forEach(bankVideo);
  } finally {
    refilling = false;
  }
  if (!unlocked) return;
  const stalled = banked <= before || errors >= 2 || Date.now() < apiHoldUntil;
  if (!stalled) {
    refillMisses = 0;
  } else {
    refillMisses += 1;
    const wait = Math.max(Math.min(60000, 6000 * 2 ** (refillMisses - 1)), apiHoldUntil - Date.now() + 500);
    refillAfter = Date.now() + wait;
    clearTimeout(refillTimer);
    refillTimer = setTimeout(pumpLive, wait + 200);
  }
  pumpLive();
}

function appendSlides(videos) {
  if (!videos.length || !scroller.querySelector(".slide")) return;
  const chunk = document.createElement("div");
  chunk.innerHTML = feedHtml(videos);
  const slides = [...chunk.children];
  slides.forEach((slide) => scroller.appendChild(slide));
  bindPosters();
  sizeSlides(slides);
  paintAds(scroller);
  fillPlayers();
  syncPlayers(false);
  scroller.querySelectorAll(".slide[data-dead]").forEach((slide) => dropSlide(slide));
}

function pumpLive() {
  if (!unlocked || screen !== "feed" || feedMode !== "foryou") return;
  const hasSlides = Boolean(scroller.querySelector(".slide"));
  const ahead = hasSlides ? slideCount() - 1 - Math.max(activeIndex, 0) : -1;
  if (ahead < FEED_AHEAD) {
    const fresh = drawFeed(FEED_AHEAD);
    if (fresh.length) {
      live.push(...fresh);
      const moveOn = leaveStarter && hasSlides && activeId() === STARTER.id;
      leaveStarter = false;
      if (hasSlides) appendSlides(fresh);
      else renderFeed(false);
      if (moveOn) go(1);
    }
  }
  if (!yt) loadYt().then(() => { if (yt) pumpLive(); });
  const needBank = !yt || ytDry;
  if (needBank && bank.length < BANK_LOW && !refilling && Date.now() >= refillAfter) refillBank();
}

let unlockBoot = null;

async function startUnlimited(opts = {}) {
  const fresh = !!opts.fresh;
  const inPlace = !fresh && feedMode === "foryou" && Boolean(scroller.querySelector(".slide"));
  unlocked = true;
  feedMode = "foryou";
  // Same clean scroll state for fingerprint, slider, and auto open-feed.
  swipeActive = false;
  swipeOrigin = 0;
  snapLock = false;
  unlockDrag = null;
  userPaused = false;
  soundOn = true;
  scroller.classList.add("live");
  seedFeed();
  await Promise.all([loadYt(), loadPool()]);
  if (!yt) takePool(10).forEach(bankVideo);
  if (searchOpen) closeSearch();
  if (!inPlace) {
    live.splice(0);
    live.push(...drawFeed(FEED_AHEAD));
    renderFeed(false);
    leaveStarter = false;
  } else {
    leaveStarter = activeId() === STARTER.id;
  }
  showScreen("feed");
  // Wait for layout so slide heights are real before arming scroll.
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  sizeSlides();
  swipeActive = false;
  swipeOrigin = 0;
  snapLock = false;
  jumpTo(0);
  setActive(0, true);
  armAutoplay();
}

async function openUnlockedFeed() {
  if (unlockBoot) return unlockBoot;
  unlockBoot = (async () => {
    ensurePlayersLayer();
    await startUnlimited({ fresh: true });
  })().finally(() => { unlockBoot = null; });
  return unlockBoot;
}

async function fetchFollowBatch(want) {
  const handles = Object.keys(follows());
  for (const handle of handles) {
    if (followJobs.some((job) => job.handle === handle)) continue;
    const saved = follows()[handle];
    const authorId = saved && saved.authorId;
    if (authorId) {
      followJobs.push({ handle, authorId, name: saved.name || handle, continuation: "", stall: 0 });
    } else {
      const meta = await resolveChannel(handle);
      if (meta?.authorId) followJobs.push({ handle, authorId: meta.authorId, name: meta.name || handle, continuation: "", stall: 0 });
    }
  }
  for (let i = followJobs.length - 1; i >= 0; i--) {
    if (!follows()[followJobs[i].handle]) followJobs.splice(i, 1);
  }
  const found = [];
  let guard = 0;
  while (found.length < want && followJobs.length && guard < 8) {
    guard += 1;
    const job = followJobs[followTurn % followJobs.length];
    followTurn += 1;
    const path = job.continuation
      ? `${SHORTS_API}/api/v1/channels/${job.authorId}/shorts?continuation=${encodeURIComponent(job.continuation)}`
      : `${SHORTS_API}/api/v1/channels/${job.authorId}/shorts`;
    let data;
    try {
      data = await fetchJson(path);
    } catch {
      job.dead = true;
      continue;
    }
    const videos = Array.isArray(data.videos) ? data.videos : [];
    const previous = job.continuation;
    if (data.continuation && data.continuation !== previous) job.continuation = data.continuation;
    else if (!data.continuation) job.dead = true;
    let added = 0;
    for (const item of videos) {
      const seconds = item.lengthSeconds || 0;
      if (skipFetched(item.videoId) || seconds > 70) continue;
      holdId(item.videoId);
      added += 1;
      found.push(asVideo({
        id: item.videoId,
        handle: job.handle,
        name: item.author || job.name,
        caption: item.title || "Short",
        authorId: item.authorId || job.authorId,
        avatar: follows()[job.handle]?.avatar || "",
      }));
      if (found.length >= want) break;
    }
    job.stall = added ? 0 : (job.stall || 0) + 1;
    if (job.stall >= 2) job.dead = true;
  }
  for (let i = followJobs.length - 1; i >= 0; i--) {
    if (followJobs[i].dead) followJobs.splice(i, 1);
  }
  return found;
}

async function pumpFollowing() {
  if (!unlocked || pumping) return;
  pumping = true;
  try {
    const fresh = await fetchFollowBatch(8);
    if (!fresh.length) return;
    followingVideos.push(...fresh);
    if (screen === "feed" && feedMode === "following" && scroller.querySelector(".slide")) appendSlides(fresh);
  } catch {
    toast("Couldn't load Shorts from people you follow");
  } finally {
    pumping = false;
  }
}

async function fetchSearchBatch(want) {
  const found = [];
  let guard = 0;
  while (found.length < want && !searchDone && guard < 5) {
    guard += 1;
    let data;
    try {
      data = await fetchJson(`${SHORTS_API}/api/v1/search?q=${encodeURIComponent(searchTerm)}&type=video&duration=short&page=${searchPage}`);
    } catch {
      searchDone = true;
      break;
    }
    searchPage += 1;
    const items = Array.isArray(data) ? data : [];
    if (!items.length) {
      searchDone = true;
      break;
    }
    for (const item of items) {
      const seconds = item.lengthSeconds || 0;
      if (skipFetched(item.videoId) || seconds > 70) continue;
      holdId(item.videoId);
      found.push(asVideo({
        id: item.videoId,
        handle: String(item.author || "youtube").replace(/\s+/g, "").slice(0, 28),
        name: item.author || "YouTube",
        caption: item.title || "Short",
        authorId: item.authorId || "",
        avatar: bestThumb(item.authorThumbnails),
      }));
      if (found.length >= want) break;
    }
    if (searchPage > 12) searchDone = true;
  }
  return found;
}

async function pumpSearch() {
  if (pumping || searchDone || !searchTerm) return;
  pumping = true;
  try {
    const fresh = await fetchSearchBatch(8);
    if (!fresh.length) return;
    searchVideos.push(...fresh);
    if (screen === "feed" && feedMode === "search" && scroller.querySelector(".slide")) appendSlides(fresh);
  } catch {
    toast("Couldn't load more Shorts");
  } finally {
    pumping = false;
  }
}

async function runSearch(term) {
  const clean = decodeText(term).trim();
  if (!clean) return;
  searchTerm = clean;
  searchPage = 1;
  searchDone = false;
  searchVideos.splice(0);
  feedMode = "search";
  closeSearch();
  showScreen("feed");
  document.querySelectorAll("[data-mode]").forEach((button) => button.classList.remove("on"));
  clearFeed(`<div class="empty"><h2>Searching</h2><p>${escapeHtml(clean)}</p></div>`);
  const fresh = await fetchSearchBatch(8);
  if (feedMode !== "search" || searchTerm !== clean) return;
  searchVideos.push(...fresh);
  renderFeed(false);
  if (!fresh.length) toast("No Shorts for that");
}

async function setFeedMode(mode) {
  feedMode = mode;
  showScreen("feed");
  if (mode === "following" && unlocked && !followingVideos.length) {
    document.querySelectorAll("[data-mode]").forEach((button) => {
      button.classList.toggle("on", button.dataset.mode === "following");
    });
    clearFeed(`<div class="empty"><h2>Loading Shorts</h2><p>From people you follow.</p></div>`);
    await pumpFollowing();
    if (feedMode !== "following") return;
  }
  renderFeed(false);
}

function setOpenFeed(on) {
  openFeed = !!on;
  try { localStorage.setItem("tt-open-feed", openFeed ? "1" : "0"); } catch {}
}

function paintUnlockGate() {
  const title = document.querySelector("#unlock-title");
  const copy = document.querySelector("#unlock-copy");
  const hint = document.querySelector("#unlock-hint");
  if (unlockMode === "lock") {
    if (title) title.textContent = "Slide to lock feed";
    if (copy) copy.textContent = "Turn fingerprint unlock back on";
    if (hint) hint.textContent = "lock";
  } else {
    if (title) title.textContent = "Slide to unlock feed";
    if (copy) copy.textContent = "Skip fingerprint and open your For You feed";
    if (hint) hint.textContent = "slide";
  }
  resetUnlockSlider();
}

function resetUnlockSlider() {
  const thumb = document.querySelector("#unlock-thumb");
  const fill = document.querySelector("#unlock-fill");
  if (thumb) thumb.style.left = "4px";
  if (fill) fill.style.width = "52px";
  unlockGate?.classList.remove("done");
}

function openUnlockGate(mode) {
  unlockMode = mode === "lock" ? "lock" : "unlock";
  paintUnlockGate();
  unlockGate.hidden = false;
  closeMenu();
}

unlockGate?.addEventListener("click", (event) => {
  if (event.target === unlockGate) closeUnlockGate();
});

function closeUnlockGate() {
  unlockGate.hidden = true;
  unlockDrag = null;
  resetUnlockSlider();
}

async function finishUnlockSlide() {
  unlockGate.classList.add("done");
  if (navigator.vibrate) navigator.vibrate(18);
  await new Promise((r) => setTimeout(r, 220));
  if (unlockMode === "lock") {
    setOpenFeed(false);
    unlocked = false;
    live.splice(0);
    stopSpeed();
    scroller.classList.remove("live");
    closeUnlockGate();
    showScreen("feed");
    renderFeed(false);
    syncPlayers(true);
    toast("Feed locked");
    return;
  }
  setOpenFeed(true);
  closeUnlockGate();
  // Use the exact same feed boot as fingerprint unlock.
  try {
    await openUnlockedFeed();
    toast("Feed unlocked");
  } catch (err) {
    unlocked = false;
    console.error(err);
    toast("Couldn't start the feed");
  }
}

function bindUnlockSlider() {
  const track = document.querySelector("#unlock-track");
  const thumb = document.querySelector("#unlock-thumb");
  const fill = document.querySelector("#unlock-fill");
  if (!track || !thumb || track.dataset.bound) return;
  track.dataset.bound = "1";
  const maxFor = () => Math.max(0, track.clientWidth - thumb.clientWidth - 8);
  const setX = (x) => {
    const max = maxFor();
    const next = Math.max(0, Math.min(max, x));
    thumb.style.left = 4 + next + "px";
    fill.style.width = 52 + next + "px";
    thumb.setAttribute("aria-valuenow", String(Math.round((next / (max || 1)) * 100)));
    return next / (max || 1);
  };
  const onDown = (event) => {
    if (event.button) return;
    event.preventDefault();
    const startX = event.clientX;
    const origin = parseFloat(thumb.style.left || "4") - 4;
    unlockDrag = { startX, origin };
    thumb.setPointerCapture?.(event.pointerId);
  };
  const onMove = (event) => {
    if (!unlockDrag) return;
    setX(unlockDrag.origin + (event.clientX - unlockDrag.startX));
  };
  const onUp = async (event) => {
    if (!unlockDrag) return;
    const ratio = setX(unlockDrag.origin + (event.clientX - unlockDrag.startX));
    unlockDrag = null;
    if (ratio >= 0.92) await finishUnlockSlide();
    else resetUnlockSlider();
  };
  thumb.addEventListener("pointerdown", onDown);
  track.addEventListener("pointerdown", (event) => {
    if (event.target === thumb) return;
    const rect = track.getBoundingClientRect();
    const ratio = setX(event.clientX - rect.left - thumb.clientWidth / 2);
    if (ratio >= 0.92) finishUnlockSlide();
  });
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", () => { unlockDrag = null; resetUnlockSlider(); });
}

async function unlockFromHold() {
  if (fingerBusy) return;
  if (unlocked) {
    toast("Feed unlocked");
    return;
  }
  fingerBusy = true;
  if (navigator.vibrate) navigator.vibrate(20);
  toast("Use your fingerprint");
  try {
    const ok = await verifyFingerprint();
    if (ok === "unsupported") {
      toast("This phone has no fingerprint or face unlock");
      return;
    }
    if (!ok) {
      toast("Fingerprint didn't unlock the feed");
      return;
    }
  } catch {
    toast("Fingerprint didn't unlock the feed");
    fingerBusy = false;
    return;
  }
  try {
    await openUnlockedFeed();
    toast("Feed unlocked");
  } catch (err) {
    unlocked = false;
    console.error(err);
    toast("Couldn't start the feed");
  } finally {
    fingerBusy = false;
  }
}

function renderFriends() {
  document.querySelector("#friends").innerHTML = gateHtml("friends");
}

function renderInbox() {
  document.querySelector("#inbox").innerHTML = gateHtml("inbox");
}

function renderProfile() {
  document.querySelector("#profile").innerHTML = gateHtml("profile");
}

function installedAlready() {
  return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
}

async function installApp() {
  if (installedAlready()) {
    toast("Already on your home screen");
    return;
  }
  if (installPrompt) {
    installPrompt.prompt();
    try { await installPrompt.userChoice; } catch { /* The prompt was dismissed. */ }
    installPrompt = null;
    paintInstall();
    return;
  }
  if (/iphone|ipad|ipod/i.test(navigator.userAgent)) {
    openSheet(`<div class="grab"></div><header>Install<button type="button" data-action="close" aria-label="Close">×</button></header><div class="body"><p>In Safari, tap Share, then <b>Add to Home Screen</b>.</p></div>`);
    return;
  }
  toast("Open the browser menu and choose Install app");
}

function openEditProfile() {
  const me = profile();
  openSheet(`<div class="grab"></div>
    <header>Edit profile<button type="button" data-action="close" aria-label="Close">×</button></header>
    <form class="stack" data-form="profile">
      <input name="name" maxlength="24" value="${escapeHtml(me.name)}" placeholder="Name" />
      <input name="handle" maxlength="24" value="${escapeHtml(me.handle)}" placeholder="username" />
      <button class="primary wide" type="submit">Save</button>
    </form>`);
}

function paintScreens() {
  document.querySelectorAll(".screen").forEach((el) => el.classList.toggle("on", el.id === screen));
  document.querySelectorAll("[data-screen]").forEach((button) => {
    button.classList.toggle("on", button.dataset.screen === screen);
  });
}

function showScreen(name) {
  screen = name;
  paintScreens();
  if (name === "friends") renderFriends();
  if (name === "inbox") renderInbox();
  if (name === "profile") renderProfile();
  if (name === "feed") {
    if (activeSince) activeSince = Date.now();
    fillPlayers();
    syncPlayers(true);
    pumpIfNeeded(Math.max(activeIndex, 0));
  } else {
    stopSpeed();
    syncPlayers(true);
  }
}

function resultRow(video) {
  return `<button class="row" type="button" data-action="open" data-id="${video.id}"><span class="avatar" style="--h:${hue(video.handle)}">${initial(video.name)}</span><span><b>@${escapeHtml(video.handle)}</b><small>${escapeHtml(video.caption)}</small></span></button>`;
}

function openSearch() {
  searchOpen = true;
  searchLayer.hidden = false;
  searchLayer.innerHTML = `<div class="search-bar"><input type="search" placeholder="Search Shorts" autocomplete="off" enterkeyhint="search" /><button type="button" data-action="close-search">Cancel</button></div><div class="results"></div>`;
  const input = searchLayer.querySelector("input");
  const results = searchLayer.querySelector(".results");
  const paint = async () => {
    const token = ++searchToken;
    const query = input.value.trim();
    const id = parseId(query);
    if (!query) {
      results.innerHTML = `<div class="blank">Search for a sound, a creator, or a topic.</div>`;
      return;
    }
    if (id) {
      results.innerHTML = `<button class="row" type="button" data-action="add-query"><span class="avatar" style="--h:330">+</span><span><b>Add this Short</b><small>${escapeHtml(id)}</small></span></button>`;
      return;
    }
    results.innerHTML = `<div class="blank">Looking for “${escapeHtml(query)}”…</div>`;
    let suggestions = [query];
    try {
      const data = await fetchJson(`${SHORTS_API}/api/v1/search/suggestions?q=${encodeURIComponent(query)}`);
      if (Array.isArray(data.suggestions) && data.suggestions.length) suggestions = data.suggestions.slice(0, 12);
    } catch { /* The typed words are still a search. */ }
    if (token !== searchToken) return;
    results.innerHTML = suggestions.map((item) => `<button class="suggest" type="button" data-action="suggest" data-q="${escapeHtml(item)}"><b>${escapeHtml(item)}</b><small>Shorts</small></button>`).join("");
  };
  input.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(paint, 180);
  });
  input.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    const id = parseId(input.value);
    if (id) addShort(input.value);
    else runSearch(input.value);
  });
  paint();
  input.focus();
  syncPlayers(true);
}

function closeSearch() {
  searchOpen = false;
  searchLayer.hidden = true;
  searchLayer.innerHTML = "";
  syncPlayers(true);
}

function indexFromScroll() {
  const height = scroller.clientHeight || 1;
  return Math.max(0, Math.min(slideCount() - 1, Math.round(scroller.scrollTop / height)));
}

function slideHeight() {
  return scroller.clientHeight || 1;
}

function markLive(index) {
  if (index < 0 || index >= slideList.length || index === liveIndex) return;
  liveIndex = index;
  for (let i = 0; i < slideList.length; i++) slideList[i].classList.toggle("is-live", i === index);
  const slide = slideList[index];
  for (const player of players) player.box.classList.toggle("is-lead", player.slide === slide);
  const player = playerFor(slide);
  if (!player || !shouldPlay() || userPaused) return;
  playCmd(player.frame);
  showReady(player, slide);
}

function beginSwipe() {
  if (!slideList.length) return;
  clearTimeout(settleTimer);
  clearTimeout(thinTimer);
  swipeOrigin = Math.max(0, activeIndex < 0 ? 0 : activeIndex);
  swipeActive = true;
  liveIndex = -1;
  warmNeighbors(true);
  markLive(swipeOrigin);
}

function clampToOne() {
  if (!swipeActive || snapLock || !slideList.length) return;
  const height = slideHeight();
  const min = Math.max(0, swipeOrigin - 1) * height;
  const max = Math.min(slideList.length - 1, swipeOrigin + 1) * height;
  const top = scroller.scrollTop;
  if (top <= max + 0.5 && top >= min - 0.5) return;
  snapLock = true;
  scroller.scrollTop = top > max ? max : min;
  requestAnimationFrame(() => { snapLock = false; });
}

function committedIndex() {
  const height = slideHeight();
  const pos = scroller.scrollTop / height;
  let index = swipeOrigin;
  if (pos >= swipeOrigin + 0.08) index = swipeOrigin + 1;
  else if (pos <= swipeOrigin - 0.08) index = swipeOrigin - 1;
  index = Math.max(0, Math.min(slideList.length - 1, index));
  return Math.max(swipeOrigin - 1, Math.min(swipeOrigin + 1, index));
}

// Scrolling itself is native. This only pins a fling that has already passed
// the next Short, and it reveals that Short while the finger is still moving.
function releaseSwipe() {
  if (snapLock || !slideList.length) return;
  const origin = swipeOrigin;
  swipeActive = false;
  scroller.classList.remove("is-swiping");
  let index = indexFromScroll();
  if (Math.abs(index - origin) > 1) {
    index = origin + (index > origin ? 1 : -1);
    index = Math.max(0, Math.min(slideList.length - 1, index));
    jumpTo(index);
  }
  swipeOrigin = index;
  liveIndex = -1;
  for (let i = 0; i < slideList.length; i++) slideList[i].classList.remove("is-live");
  if (index !== activeIndex) setActive(index, true);
  else settle();
}

scroller.addEventListener("scroll", () => {
  if (snapLock || !slideList.length) return;
  const height = slideHeight();
  const moved = Math.abs(scroller.scrollTop - Math.max(activeIndex, 0) * height) > 2;
  if (!swipeActive && moved) {
    swipeOrigin = Math.max(0, activeIndex < 0 ? 0 : activeIndex);
    swipeActive = true;
    liveIndex = -1;
  }
  if (swipeActive || moved) scroller.classList.add("is-swiping");
  if (swipeActive) {
    clampToOne();
    markLive(committedIndex());
  }
  clearTimeout(swipeEndTimer);
  swipeEndTimer = setTimeout(releaseSwipe, 50);
}, { passive: true });

scroller.addEventListener("scrollend", () => {
  clearTimeout(swipeEndTimer);
  releaseSwipe();
});

scroller.addEventListener("wheel", (event) => {
  event.preventDefault();
  if (performance.now() < wheelLockUntil) return;
  if (Math.abs(event.deltaY) < 8) return;
  wheelLockUntil = performance.now() + 480;
  go(event.deltaY > 0 ? 1 : -1);
}, { passive: false });

window.addEventListener("resize", () => {
  if (swipeActive || scroller.classList.contains("is-swiping")) return;
  const index = activeIndex;
  sizeSlides();
  if (index >= 0) jumpTo(index);
  syncPlayers(false);
  if (window.visualViewport && sheetOpen) {
    const inset = Math.max(0, window.innerHeight - visualViewport.height - visualViewport.offsetTop);
    sheet.style.paddingBottom = inset ? inset + "px" : "";
  }
});

document.addEventListener("visibilitychange", () => {
  stopSpeed();
  if (activeSince) activeSince = Date.now();
  if (document.hidden) saveSeen();
  syncPlayers(true);
});

window.addEventListener("pagehide", saveSeen);

let pointerStart = null;

scroller.addEventListener("pointerdown", (event) => {
  if (event.button) return;
  beginSwipe();
  if (!event.target.closest("[data-action='hit']")) return;
  pointerStart = { x: event.clientX, y: event.clientY };
  stopSpeed();
  speedTimer = setTimeout(startSpeed, 420);
});

scroller.addEventListener("pointermove", (event) => {
  if (!pointerStart || !speedTimer) return;
  const dx = Math.abs(event.clientX - pointerStart.x);
  const dy = Math.abs(event.clientY - pointerStart.y);
  if (dx > 14 || dy > 14) {
    clearTimeout(speedTimer);
    speedTimer = 0;
  }
});

scroller.addEventListener("contextmenu", (event) => {
  if (event.target.closest("[data-action='hit']")) event.preventDefault();
});

app.addEventListener("pointerdown", () => {
  heardGesture = true;
  if (!soundOn) soundOn = true;
  const lead = players.find((player) => player.slide === slideList[activeIndex]);
  if (lead) playCmd(lead.frame);
}, { passive: true });

app.addEventListener("pointerup", (event) => {
  const wasFast = stopSpeed();
  const start = pointerStart;
  pointerStart = null;
  if (start) {
    const dx = Math.abs(event.clientX - start.x);
    const dy = Math.abs(event.clientY - start.y);
    const moved = dx > 14 || dy > 14;
    if (!moved) {
      swipeActive = false;
      scroller.classList.remove("is-swiping");
    }
    if (!wasFast && !moved && event.target.closest("[data-action='hit']")) onHit(event);
  }
});

app.addEventListener("pointercancel", () => {
  stopSpeed();
  pointerStart = null;
  if (swipeActive) {
    clearTimeout(swipeEndTimer);
    swipeEndTimer = setTimeout(releaseSwipe, 400);
  }
});
window.addEventListener("pointerup", stopSpeed);
window.addEventListener("blur", stopSpeed);

app.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action]");
  if (!target || target.dataset.action === "hit") return;
  const action = target.dataset.action;
  const slide = target.closest(".slide");
  const id = target.dataset.id || slide?.dataset.id || activeId();
  if (action === "mode") {
    if (target.dataset.mode !== "foryou") return;
    setFeedMode(target.dataset.mode);
  } else if (action === "screen") {
    if (target.dataset.screen === "profile" && holdFired) return;
    closeSearch();
    if (target.dataset.screen === "feed" && screen === "feed") {
      jumpTo(0);
      setActive(0, true);
      return;
    }
    showScreen(target.dataset.screen);
  } else if (action === "search") {
    /* Search is intentionally disabled. */
  } else if (action === "close-search") {
    closeSearch();
  } else if (action === "menu") {
    openMenu();
  } else if (action === "close-menu") {
    closeMenu();
  } else if (action === "menu-foryou") {
    closeMenu();
    showScreen("feed");
    setFeedMode("foryou");
  } else if (action === "menu-login") {
    /* Drawer login is intentionally a no-op. */
  } else if (action === "noop") {
    /* Static menu links do nothing. */
  } else if (action === "transparency") {
    /* Hold Transparency for 2s to open the unlock slider. */
  } else if (action === "fake-login") {
    showLoginError();
  } else if (action === "like" && id) {
    toggleLike(id, false);
  } else if (action === "comment") {
    /* Comments are intentionally disabled. */
  } else if (action === "save" && id) {
    toggleSave(id);
  } else if (action === "share") {
    /* Share is intentionally disabled. */
  } else if (action === "follow") {
    toggleFollow(target.dataset.handle);
  } else if (action === "creator") {
    /* Creator profile taps are intentionally disabled. */
  } else if (action === "caption") {
    target.classList.toggle("open");
  } else if (action === "close") {
    closeSheet();
  } else if (action === "copy") {
    copyLink(target.dataset.url);
  } else if (action === "youtube") {
    window.open(target.dataset.url, "_blank", "noopener");
    closeSheet();
  } else if (action === "native-share") {
    nativeShare(target.dataset.url);
  } else if (action === "add") {
    if (holdFired) return;
    openSignIn("create");
  } else if (action === "signin") {
    showLoginError();
  } else if (action === "signin-method") {
    showLoginError();
  } else if (action === "add-query") {
    addShort(searchLayer.querySelector("input")?.value || "");
  } else if (action === "suggest") {
    runSearch(target.dataset.q || "");
  } else if (action === "open" && id) {
    openVideo(id);
  } else if (action === "install") {
    installApp();
  } else if (action === "inbox-tab") {
    inboxTab = target.dataset.tab;
    renderInbox();
  } else if (action === "profile-tab") {
    profileTab = target.dataset.tab;
    renderProfile();
  } else if (action === "edit-profile") {
    openEditProfile();
  }
});

app.addEventListener("submit", (event) => {
  const form = event.target;
  event.preventDefault();
  if (form.dataset.form === "comment") sendComment(form.elements.text.value);
  if (form.dataset.form === "add") addShort(form.elements.url.value);
  if (form.dataset.form === "profile") {
    const name = form.elements.name.value.trim() || "You";
    const handle = (form.elements.handle.value.trim() || "you").replace(/^@/, "").replace(/\s+/g, "");
    save("tt-profile", { name, handle });
    closeSheet();
    renderProfile();
    toast("Profile saved");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (searchOpen) closeSearch();
    else if (sheetOpen) closeSheet();
  }
  const typing = document.activeElement && /input|textarea/i.test(document.activeElement.tagName);
  if (typing || screen !== "feed") return;
  if (event.key === "ArrowDown") { event.preventDefault(); go(1); }
  if (event.key === "ArrowUp") { event.preventDefault(); go(-1); }
  if (event.key === " ") { event.preventDefault(); togglePause(); }
  if (event.key === "l" || event.key === "L") { const id = activeId(); if (id) toggleLike(id, false); }
});

window.addEventListener("message", (event) => {
  if (!String(event.origin).includes("youtube.com")) return;
  const player = players.find((item) => item.frame.contentWindow === event.source);
  if (!player) return;
  let data = event.data;
  if (typeof data === "string") {
    try { data = JSON.parse(data); } catch { return; }
  }
  if (!data || typeof data !== "object") return;
  const info = data.info && typeof data.info === "object" ? data.info : null;
  if (info && (data.event === "infoDelivery" || data.event === "initialDelivery")) {
    const shown = info.videoData && info.videoData.video_id;
    if (shown) player.shown = shown;
    if (info.currentTime != null) player.time = Number(info.currentTime) || 0;
    const duration = info.duration ?? info.videoData?.durationSeconds ?? info.videoData?.lengthSeconds;
    if (duration != null && Number(duration) > 0) player.duration = Number(duration);
    if (info.playerState != null) onPlayerState(player, Number(info.playerState));
    paintProgress(player);
  } else if (data.event === "onStateChange") {
    onPlayerState(player, Number(data.info));
  } else if (data.event === "onError" && Number(data.info) !== 5) {
    if (player.slide && playerCurrent(player)) dropSlide(player.slide);
  }
});

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  paintInstall();
});

window.addEventListener("appinstalled", () => {
  installPrompt = null;
  paintInstall();
  toast("Installed");
});

function paintInstall() {
  const button = document.querySelector("#install-over");
  if (button) button.hidden = installedAlready();
}

const createBtn = document.querySelector(".create");
let holdTimer = 0;
let holdFired = false;

function clearHold() {
  clearTimeout(holdTimer);
  holdTimer = 0;
}

createBtn.addEventListener("pointerdown", (event) => {
  if (event.button) return;
  holdFired = false;
  clearHold();
  holdTimer = setTimeout(() => {
    holdFired = true;
    unlockFromHold();
  }, 2000);
});
window.addEventListener("pointerup", clearHold);
window.addEventListener("pointercancel", clearHold);
createBtn.addEventListener("contextmenu", (event) => event.preventDefault());

const profileBtn = document.querySelector(".profile-tab");
profileBtn.addEventListener("pointerdown", (event) => {
  if (event.button) return;
  holdFired = false;
  clearHold();
  holdTimer = setTimeout(() => {
    holdFired = true;
    const button = document.querySelector("#install-hold");
    if (button) {
      button.hidden = !button.hidden;
      if (!button.hidden && navigator.vibrate) navigator.vibrate(20);
    }
  }, 2000);
});
profileBtn.addEventListener("contextmenu", (event) => event.preventDefault());

const transparencyBtn = document.querySelector("#transparency-btn");
if (transparencyBtn) {
  transparencyBtn.addEventListener("pointerdown", (event) => {
    if (event.button) return;
    clearTimeout(transparencyHold);
    transparencyHold = setTimeout(() => {
      openUnlockGate(openFeed || unlocked ? "lock" : "unlock");
      if (navigator.vibrate) navigator.vibrate(20);
    }, 2000);
  });
  const clearTransparency = () => {
    clearTimeout(transparencyHold);
    transparencyHold = 0;
  };
  transparencyBtn.addEventListener("pointerup", clearTransparency);
  transparencyBtn.addEventListener("pointerleave", clearTransparency);
  transparencyBtn.addEventListener("pointercancel", clearTransparency);
  transparencyBtn.addEventListener("contextmenu", (event) => event.preventDefault());
}
bindUnlockSlider();

if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js");

window.addEventListener("pageshow", (event) => {
  if (!event.persisted) return;
  unlocked = false;
  sessionFriends.splice(0);
  manual.splice(0);
  live.splice(0);
  followingVideos.splice(0);
  searchVideos.splice(0);
  followJobs.splice(0);
  bank.splice(0);
  tagJobs.splice(0);
  channelJobs.splice(0);
  recentHandles.splice(0);
  ytNear.splice(0);
  ytStartAt = 0;
  ytDry = false;
  activeSince = 0;
  watchingId = "";
  feedDir = 1;
  backSteps = 0;
  stopSpeed();
  feedReady = false;
  leaveStarter = false;
  refillAfter = 0;
  refillMisses = 0;
  clearTimeout(refillTimer);
  poolCursor = 0;
  sessionIds.clear();
  feedMode = "foryou";
  searchTerm = "";
  scroller.classList.remove("live");
  renderFeed(false);
  paintInstall();
  try { openFeed = localStorage.getItem("tt-open-feed") === "1"; } catch {}
  if (openFeed) openUnlockedFeed().catch(() => {});
});

ensurePlayersLayer();
paintInboxDot();
renderFeed(false);
paintScreens();
paintInstall();
refreshStarter();
if (openFeed) {
  // Defer until layout is ready — immediate boot was sizing slides to 0 and
  // scrollend-locking the feed so open-on-launch could not scroll.
  requestAnimationFrame(() => {
    openUnlockedFeed().catch((err) => console.error(err));
  });
} else {
  userPaused = false;
  soundOn = true;
  armAutoplay();
}
