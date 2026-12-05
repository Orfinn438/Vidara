/* DARA.EXE — all the logic. Edit the words and settings at the top. */
(() => {
"use strict";

/* ================= SETTINGS ================= */
// The YES ending shows a "tell me" button that opens this link (a chat, an email: "mailto:you@example.org", etc.).
// While it is empty or still contains "example.com", the button stays hidden.
const CONTACT_URL = "https://example.com";

const SONG_URL = "assets/song.mp3";
const YES_IMG  = "assets/yes.png";
const NO_IMG   = "assets/no.png";
const VOL_MAIN = 0.5;   // song volume after START
const VOL_NO   = 0.15;  // song volume in the NO ending

/* ================= WORDS ================= */
const T = {
  s1: { save: "SAVE 01 — Hi, Dara.",
        text: "I know I'm maybe the last person you expected to hear from. I won't take much of your time." },
  s2: { save: "SAVE 02 — What I'm sorry for",
        text: "A misunderstanding broke us. I let it grow into something bigger, and I didn't protect what we had the way I should have. That's on me. I'm not here to make excuses. I'm just sorry." },
  s3: { save: "SAVE 03 — What I remember",
        glitch: "It was toxic sometimes. It was beautiful too. Both are true, and I own my part in the toxic." },
  s4: { save: "SAVE 04 — What I've learned",
        text: "I've learned that when you tell someone 'I love you,' you stay loyal to that, no matter what. Not just in words, but in every choice. The girl you love should never have to wonder if she's loved or wanted. She should feel it every single day. I didn't always make you feel that, Dara. I'm sorry. I'm learning to do better." },
  s5: { save: "SAVE 05 — My promise",
        big: "But I said I'll always wait for you, no matter what.",
        small: "I meant it. I still do. Not as pressure. Just as the truth.",
        sign: "- Denno" }
};
const CARTS = [
  { title: "The Chase",   color: "#b8f0d8", icon: "heart", text: "How I chased you, until I could finally call you mine." },
  { title: "Our Spot",    color: "#b8e6ff", icon: "leaf",  text: "Our spot. The grass where we always sat, laughing, talking, holding each other." },
  { title: "Player Two",  color: "#ffd86b", icon: "p2",    text: "The first time you ever played your favorite game, because I taught you. You were so proud." },
  { title: "Late Nights", color: "#d9c8ff", icon: "moon",  text: "The late nights when we talked for hours and time stopped existing." }
];
/* ============================================ */

const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
const game = $("#game"), room = $("#room");
let state = "boot"; // boot | starting | dialogue | choice | transition | end

/* ---------- music (fails silently if the file is missing) ---------- */
const Music = (() => {
  let a = null, ok = true, fadeT = null, muted = false;
  function ensure() {
    if (a) return;
    a = new Audio(); a.loop = true; a.preload = "auto"; a.volume = 0; a.muted = muted;
    a.addEventListener("error", () => { ok = false; });
    a.src = SONG_URL;
  }
  function fadeTo(v, ms) {
    if (!a) return;
    clearInterval(fadeT);
    const from = a.volume, t0 = performance.now();
    fadeT = setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / ms);
      try { a.volume = Math.max(0, Math.min(1, from + (v - from) * k)); } catch (e) {}
      if (k >= 1) clearInterval(fadeT);
    }, 50);
  }
  return {
    start() { ensure(); if (!ok) return; const p = a.play(); if (p && p.catch) p.catch(() => {}); fadeTo(VOL_MAIN, 3000); },
    fadeTo(v, ms = 2500) { if (ok) fadeTo(v, ms); },
    stop() { if (!a) return; clearInterval(fadeT); a.pause(); try { a.currentTime = 0; a.volume = 0; } catch (e) {} },
    toggle() { muted = !muted; if (a) a.muted = muted; return muted; }
  };
})();

/* ---------- ending pictures (cute drawn fallbacks if a file is missing) ---------- */
const FALLBACK = {
  yes: '<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="#ffe5b4"/><path d="M50 80 L23 53 C11 40 21 19 38 23 C44 25 48 29 50 33 C52 29 56 25 62 23 C79 19 89 40 77 53 Z" fill="#ff6b81" stroke="#3a2447" stroke-width="3" stroke-linejoin="round"/><path d="M18 82h5M20.5 79.5v5M80 16h5M82.5 13.5v5M12 34h4M14 32v4" stroke="#3a2447" stroke-width="2" stroke-linecap="round"/></svg>',
  no:  '<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="#cfd9ea"/><path d="M26 56a14 14 0 0 1 3-27a20 20 0 0 1 38 5a12 12 0 0 1 3 22z" fill="#fff8ee" stroke="#3a2447" stroke-width="3" stroke-linejoin="round"/><path d="M36 66v10M50 70v12M64 66v10" stroke="#6f93c4" stroke-width="3.5" stroke-linecap="round"/></svg>'
};
function loadImg(src, alt) {
  return new Promise(res => { const im = new Image(); im.alt = alt; im.decoding = "async"; im.onload = () => res(im); im.onerror = () => res(null); im.src = src; });
}
let imgs = null;
function preloadImages() {
  if (imgs) return;
  imgs = { yes: loadImg(YES_IMG, "A happy picture of the two of us"), no: loadImg(NO_IMG, "A sad picture") };
}

/* ---------- floating pixel stars/hearts, hearts, rain ---------- */
const FX = (() => {
  const cv = $("#fx"), ctx = cv.getContext("2d");
  let W = 0, H = 0, mode = "ambient", parts = [], acc = 0, last = 0, running = false;
  const COLS = ["#ff6b81", "#ffd1dc", "#ffd86b", "#d9c8ff", "#b8f0d8", "#b8e6ff", "#ff9db0"];
  const SPR = {
    heart: [".XX.XX.", "XXXXXXX", "XXXXXXX", ".XXXXX.", "..XXX..", "...X..."],
    star:  ["..X..", "..X..", "XXXXX", "..X..", "..X.."],
    spark: [".X.", "XXX", ".X."]
  };
  const RATE = { ambient: 0.8, hearts: 9, rain: 42 };
  function resize() {
    const r = game.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.round(r.width); H = Math.round(r.height);
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function spawn() {
    const R = Math.random, col = COLS[(R() * COLS.length) | 0];
    if (mode === "ambient")
      parts.push({ k: R() < 0.55 ? "heart" : "star", x: R() * W, y: H + 12, vy: -(14 + R() * 20), s: 2 + ((R() * 2) | 0), c: col, a: 0.5, ph: R() * 6.28, sw: 6 + R() * 10 });
    else if (mode === "hearts")
      parts.push({ k: ["heart", "heart", "spark", "star"][(R() * 4) | 0], x: R() * W, y: -14, vy: 34 + R() * 50, s: 2 + ((R() * 3) | 0), c: col, a: 0.9, ph: R() * 6.28, sw: 8 + R() * 14 });
    else
      parts.push({ k: "rain", x: R() * W, y: -16, vy: 240 + R() * 120, s: 2, len: 8 + ((R() * 10) | 0), c: "#a9c9ee", a: 0.55, ph: 0, sw: 0 });
  }
  function draw(p) {
    ctx.globalAlpha = p.a; ctx.fillStyle = p.c;
    if (p.k === "rain") { ctx.fillRect(Math.round(p.x), Math.round(p.y), p.s, p.len); return; }
    const sp = SPR[p.k], x0 = Math.round(p.x + Math.sin(p.ph) * p.sw), y0 = Math.round(p.y);
    for (let r = 0; r < sp.length; r++) for (let c = 0; c < sp[r].length; c++)
      if (sp[r][c] === "X") ctx.fillRect(x0 + c * p.s, y0 + r * p.s, p.s, p.s);
  }
  function frame(t) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (t - last) / 1000 || 0); last = t;
    if (parts.length < 220) { acc += dt * RATE[mode]; while (acc >= 1) { acc -= 1; spawn(); } }
    ctx.clearRect(0, 0, W, H);
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i]; p.y += p.vy * dt; p.ph += dt * 1.6;
      if (p.die) { p.a -= dt * 0.9; if (p.a <= 0) { parts.splice(i, 1); continue; } }
      if (p.y < -40 || p.y > H + 40) { parts.splice(i, 1); continue; }
      draw(p);
    }
    ctx.globalAlpha = 1;
  }
  return {
    init() { if (reduce) return; resize(); window.addEventListener("resize", resize); running = true; requestAnimationFrame(frame); },
    // switching mood: whatever is already on screen fades out so it never clashes (no hearts in the NO ending)
    mode(m) { if (m !== mode) parts.forEach(p => { p.die = true; }); mode = m; }
  };
})();

/* ---------- screens + pixel wipe ---------- */
function setScreen(id) { $$(".screen").forEach(s => s.classList.toggle("active", s.id === id)); }
const wipeEl = $("#wipe");
for (let i = 0; i < 160; i++) wipeEl.appendChild(document.createElement("i"));
function wipe(mid) {
  return new Promise(done => {
    if (reduce) { mid(); done(); return; }
    const cells = $$("i", wipeEl), rnd = () => (Math.random() * 380) + "ms";
    wipeEl.classList.add("active");
    cells.forEach(c => c.style.transitionDelay = rnd());
    requestAnimationFrame(() => wipeEl.classList.add("on"));
    setTimeout(() => {
      mid();
      cells.forEach(c => c.style.transitionDelay = rnd());
      wipeEl.classList.remove("on");
      setTimeout(() => { wipeEl.classList.remove("active"); done(); }, 800);
    }, 850);
  });
}

/* ---------- cartridges (drawn into the shelf) ---------- */
const ICONS = {
  heart: '<path d="M22 32 L14 24 C10 20 13 14 18 15 C20 15.5 21.5 17 22 18 C22.5 17 24 15.5 26 15 C31 14 34 20 30 24 Z" fill="#ff6b81" stroke="#3a2447" stroke-width="1.6" stroke-linejoin="round"/>',
  leaf:  '<path d="M13 32C13 21 21 14 32 14C32 25 25 32 13 32Z" fill="#6fd3a0" stroke="#3a2447" stroke-width="1.6" stroke-linejoin="round"/><path d="M15 30L28 18" stroke="#3a2447" stroke-width="1.4" stroke-linecap="round"/>',
  p2:    '<text x="22" y="30" text-anchor="middle" font-family="\'Press Start 2P\',monospace" font-size="10" fill="#3a2447">P2</text>',
  moon:  '<path d="M28 15A9.5 9.5 0 1 0 31 30A7.5 7.5 0 1 1 28 15Z" fill="#ffd86b" stroke="#3a2447" stroke-width="1.6" stroke-linejoin="round"/>'
};
const shelf = $("#shelfcarts");
CARTS.forEach((c, i) => {
  shelf.insertAdjacentHTML("beforeend",
    `<g transform="translate(${176 + i * 50} 64)"><g class="cart" tabindex="0" role="button" data-i="${i}" aria-label="Cartridge ${i + 1}: ${c.title}">
      <title>${c.title}</title>
      <rect x="-4" y="-4" width="52" height="66" fill="#000" fill-opacity="0"/>
      <rect class="cartbody" x="0" y="0" width="44" height="58" rx="6" fill="${c.color}" stroke="#3a2447" stroke-width="2.5"/>
      <path d="M9 5.5H35M9 9H35" stroke="#3a2447" stroke-opacity=".35" stroke-width="1.5"/>
      <rect x="6" y="13" width="32" height="27" rx="3" fill="#fff8ee" stroke="#3a2447" stroke-width="2"/>
      <g transform="translate(0 2)">${ICONS[c.icon]}</g>
      <rect x="9" y="45" width="26" height="8" rx="2" fill="#3a2447" fill-opacity=".28"/>
      <g class="tick"><circle cx="40" cy="6" r="8" fill="#fff8ee" stroke="#3a2447" stroke-width="2"/><path d="M36 6l3 3l5-6" fill="none" stroke="#ff6b81" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>
    </g></g>`);
});
const cartEls = $$(".cart");
cartEls.forEach(el => {
  // blur afterwards so Enter / Space go back to advancing the dialogue instead of re-opening this cartridge
  const open = e => { e.stopPropagation(); openCart(+el.dataset.i); el.blur(); };
  el.addEventListener("click", open);
  el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(e); } });
});

/* ---------- dialogue engine ---------- */
const dtext = $("#dtext"), savelabel = $("#savelabel"), nametag = $("#nametag"), arrow = $("#arrow"), cont = $("#cont"),
      dialogue = $("#dialogue"), sr = $("#sr"), pbig = $("#pbig"), psmall = $("#psmall"), psign = $("#psign");
let step = 0, typer = null, memoryShown = false, promiseBusy = false, promiseTimers = [];
const opened = new Set();

function setSave(t) { savelabel.textContent = t; savelabel.classList.remove("pop"); void savelabel.offsetWidth; savelabel.classList.add("pop"); }

// Types text into el. The not-yet-typed rest stays in the layout (invisible) so the box never changes size mid-line.
function typeInto(el, text, done, speed = 26) {
  if (typer) typer.cancel();
  el.textContent = "";
  const a = document.createElement("span"), b = document.createElement("span");
  b.style.visibility = "hidden"; b.textContent = text; el.append(a, b);
  let i = 0, timer = null, finished = false;
  const end = () => { if (finished) return; finished = true; clearTimeout(timer); a.textContent = text; b.textContent = ""; typer = null; if (done) done(); };
  typer = { finish: end, cancel() { finished = true; clearTimeout(timer); typer = null; } };
  if (reduce) { end(); return; }
  const tick = () => {
    i++; a.textContent = text.slice(0, i); b.textContent = text.slice(i);
    if (i >= text.length) return end();
    const ch = text[i - 1];
    timer = setTimeout(tick, /[.!?]/.test(ch) ? speed * 7 : /[,;:]/.test(ch) ? speed * 3 : speed);
  };
  timer = setTimeout(tick, speed);
}

function say(save, text, o = {}) {
  setSave(save); nametag.textContent = o.tag || "Denno";
  dtext.classList.toggle("hint", !!o.hint);
  arrow.classList.remove("on"); cont.classList.remove("on");
  sr.textContent = text;
  typeInto(dtext, text, () => { if (!o.noArrow) arrow.classList.add("on"); if (o.after) o.after(); }, o.speed);
}

const steps = [
  { t: "line", save: T.s1.save, text: T.s1.text },
  { t: "line", save: T.s2.save, text: T.s2.text },
  { t: "pick" },
  { t: "line", save: T.s3.save, text: T.s3.glitch, fx: "glitch" },
  { t: "line", save: T.s4.save, text: T.s4.text },
  { t: "promise" },
  { t: "choice" }
];

function runStep() {
  const s = steps[step];
  dialogue.classList.toggle("promise", s.t === "promise");
  if (step > 2) cartEls.forEach(c => c.classList.add("locked"));
  if (s.t === "line") { if (s.fx === "glitch") glitch(); say(s.save, s.text); }
  else if (s.t === "pick") { showCarts(); showHint(); }
  else if (s.t === "promise") startPromise();
  else if (s.t === "choice") { state = "choice"; room.classList.add("choosing"); }
}
function next() { step++; runStep(); }

function showCarts() {
  cartEls.forEach((c, i) => { c.style.transitionDelay = (i * 130) + "ms"; c.classList.add("show"); });
  setTimeout(() => cartEls.forEach(c => c.style.transitionDelay = ""), 1000);
}
function showHint() {
  memoryShown = false;
  say(T.s3.save, "Pick a cartridge from the shelf. (" + opened.size + "/" + CARTS.length + ")", { hint: true, noArrow: true, tag: "SYSTEM", speed: 18 });
}
function openCart(i) {
  if (state !== "dialogue" || steps[step].t !== "pick") return;
  opened.add(i); cartEls[i].classList.add("opened"); memoryShown = true;
  const c = CARTS[i];
  say("SAVE 03 — " + c.title, c.text, { after: () => { if (opened.size === CARTS.length) cont.classList.add("on"); } });
}

function glitch() {
  if (reduce) return;
  room.classList.add("glitching");
  setTimeout(() => room.classList.remove("glitching"), 1050);
}

function startPromise() {
  setSave(T.s5.save); nametag.textContent = "Denno";
  arrow.classList.remove("on"); cont.classList.remove("on");
  room.classList.add("warm");
  psmall.textContent = T.s5.small; psign.textContent = T.s5.sign;
  psmall.classList.remove("show"); psign.classList.remove("show");
  sr.textContent = T.s5.big + " " + T.s5.small + " " + T.s5.sign;
  promiseBusy = true;
  typeInto(pbig, T.s5.big, revealRest, 34);
}
function revealRest() {
  const d = reduce ? 0 : 1;
  promiseTimers = [
    setTimeout(() => psmall.classList.add("show"), 500 * d),
    setTimeout(() => psign.classList.add("show"), 1600 * d),
    setTimeout(() => { promiseBusy = false; arrow.classList.add("on"); }, 2800 * d)
  ];
}
function finishPromise() {
  promiseTimers.forEach(clearTimeout);
  psmall.classList.add("show"); psign.classList.add("show");
  promiseBusy = false; arrow.classList.add("on");
}

function advance() {
  if (state !== "dialogue") return;
  if (typer) { typer.finish(); return; }
  if (promiseBusy) { finishPromise(); return; }
  const s = steps[step];
  if (s.t === "pick") {
    if (opened.size === CARTS.length && memoryShown) next();
    else if (memoryShown) showHint();
    return;
  }
  next();
}
room.addEventListener("click", e => {
  if (e.target.closest(".cart, #choice, #mute")) return;
  advance();
});
document.addEventListener("keydown", e => {
  if ((e.key === "Enter" || e.key === " ") && !e.target.closest("button, a, [role=button]")) { e.preventDefault(); advance(); }
});

/* ---------- start, choice, endings, restart ---------- */
$("#startBtn").addEventListener("click", () => {
  if (state !== "boot") return;
  state = "starting";
  $("#startBtn").blur();
  preloadImages(); Music.start(); setScreen("room");
  setTimeout(() => { state = "dialogue"; step = 0; runStep(); }, reduce ? 0 : 600);
});
$("#mute").addEventListener("click", () => {
  const m = Music.toggle();
  $("#mute").setAttribute("aria-pressed", m ? "true" : "false");
  $("#mute").setAttribute("aria-label", m ? "Unmute music" : "Mute music");
});
$("#yesBtn").addEventListener("click", () => choose("yes"));
$("#noBtn").addEventListener("click", () => choose("no"));

async function choose(which) {
  if (state !== "choice") return;
  state = "transition";
  await wipe(() => showEnding(which));
  state = "end";
}
function showEnding(which) {
  preloadImages();
  setScreen("end-" + which);
  document.body.dataset.theme = which;
  const sec = $("#end-" + which), ph = $(which === "yes" ? "#phYes" : "#phNo");
  sec.scrollTop = 0; ph.innerHTML = FALLBACK[which];
  imgs[which].then(im => { if (im) { ph.innerHTML = ""; ph.appendChild(im); } });
  sec.classList.add("play");
  $("#fx").style.zIndex = "1";   // hearts / rain fall behind the picture and the words
  FX.mode(which === "yes" ? "hearts" : "rain");
  if (which === "no") Music.fadeTo(VOL_NO, 3500);
}

const tell = $("#tellme");
if (CONTACT_URL && !/example\.com/i.test(CONTACT_URL)) tell.href = CONTACT_URL; else tell.hidden = true;

$("#againYes").addEventListener("click", restart);
$("#againNo").addEventListener("click", restart);
async function restart() {
  if (state !== "end") return;
  state = "transition";
  await wipe(reset);
  state = "boot";
}
function reset() {
  $$(".end").forEach(e => e.classList.remove("play"));
  document.body.dataset.theme = "";
  room.classList.remove("warm", "choosing", "glitching");
  cartEls.forEach(c => c.classList.remove("show", "opened", "locked"));
  opened.clear(); step = 0; memoryShown = false; promiseBusy = false;
  promiseTimers.forEach(clearTimeout);
  if (typer) typer.cancel();
  dialogue.classList.remove("promise");
  dtext.textContent = ""; pbig.textContent = ""; psmall.classList.remove("show"); psign.classList.remove("show");
  arrow.classList.remove("on"); cont.classList.remove("on");
  $("#fx").style.zIndex = "";
  FX.mode("ambient"); Music.stop();
  const bc = $(".bootcart"); bc.style.animation = "none"; void bc.getBoundingClientRect(); bc.style.animation = "";
  setScreen("boot");
}

FX.init();
try { $("#startBtn").focus({ preventScroll: true }); } catch (e) {}
})();
