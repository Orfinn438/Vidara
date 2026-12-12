/* DARA.EXE v2 — game logic. Words are in config.js, drawings in scenes.js. */
(() => {
"use strict";
const CFG = window.DARA_CONFIG, SC = window.DARA_SCENES;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
const game = $("#game"), room = $("#room"), wrap = $("#stagewrap"), hud = $("#hud");
const SAVE_KEY = "dara.exe.v2";
const SPEEDS = { slow: 40, normal: 26, fast: 12 };
const fmt = (s, v = {}) => String(s).replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m));
const pick = a => a[(Math.random() * a.length) | 0];
const contactOK = () => !!CFG.CONTACT_URL && !/example\.com/i.test(CFG.CONTACT_URL);

let phase = "boot"; // boot | intro | hub | outro | promise | choice | transition | end
let place = "bedroom";
let save = { intro: false, found: [], stars: [], speed: "normal", hints: false, sweater: "", ribbon: "" };
const found = new Set(), stars = new Set(), noteIdx = {};
let lastAct = Date.now();

/* ---------- saved progress ---------- */
function loadSave() {
  try { const s = JSON.parse(localStorage.getItem(SAVE_KEY) || "null"); if (s && typeof s === "object") save = Object.assign(save, s); } catch (e) {}
  (save.found || []).forEach(f => CFG.memories[f] && found.add(f));
  (save.stars || []).forEach(s => stars.add(s));
}
function writeSave() {
  save.found = [...found]; save.stars = [...stars];
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) {}
}
function clearSave() {
  try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
  save = { intro: false, found: [], stars: [], speed: "normal", hints: false };
  found.clear(); stars.clear();
}

/* ---------- music: main / star room / after-CONTINUE (fails silently if a file is missing) ---------- */
const Music = (() => {
  const S = CFG.songs || {};
  let a = null, ok = true, fadeT = null, swT = null, muted = false, paused = false, cur = "main", target = 0;
  const failed = new Set();
  function ensure() {
    if (a || !S.main) return;
    a = new Audio(); a.loop = true; a.preload = "auto"; a.volume = 0; a.muted = muted;
    a.addEventListener("error", () => {
      if (cur !== "main") { failed.add(cur); cur = "main"; a.src = S.main; play(); fade(target, 1200); }
      else ok = false;
    });
    a.src = S.main;
  }
  function fade(v, ms) {
    if (!a) return;
    target = v;
    clearInterval(fadeT);
    const from = a.volume, t0 = performance.now();
    fadeT = setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / ms);
      try { a.volume = Math.max(0, Math.min(1, from + (v - from) * k)); } catch (e) {}
      if (k >= 1) clearInterval(fadeT);
    }, 50);
  }
  const play = () => { if (paused) return; const p = a.play(); if (p && p.catch) p.catch(() => {}); };
  return {
    start() { ensure(); if (!a || !ok) return; paused = false; cur = "main"; a.src = S.main; play(); fade(CFG.VOL_MAIN, 3000); },
    fadeTo(v, ms = 2500) { if (a && ok) fade(v, ms); },
    stop() { if (!a) return; clearInterval(fadeT); clearTimeout(swT); a.pause(); cur = "main"; try { a.currentTime = 0; a.volume = 0; } catch (e) {} },
    toggle() { muted = !muted; if (a) a.muted = muted; return muted; },
    switchTo(key) {
      if (!a || !ok || key === cur || !S[key] || failed.has(key)) return;
      cur = key; const v = target || CFG.VOL_MAIN;
      fade(0, 700); clearTimeout(swT);
      swT = setTimeout(() => { a.src = S[key]; play(); fade(v, 1500); }, 750);
    },
    pauseToggle() { if (!a) return null; paused = !paused; if (paused) a.pause(); else play(); return paused; }
  };
})();

/* ---------- pictures (drawn fallbacks if a file is missing) ---------- */
const OUT = 'stroke="#3a2447" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
const FALLBACK = {
  yes: `<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="#ffe5b4"/><path d="M50 80 L23 53 C11 40 21 19 38 23 C44 25 48 29 50 33 C52 29 56 25 62 23 C79 19 89 40 77 53 Z" fill="#ff6b81" ${OUT}/><path d="M18 82h5M20.5 79.5v5M80 16h5M82.5 13.5v5M12 34h4M14 32v4" ${OUT} stroke-width="2"/></svg>`,
  talk: `<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="#d4f5e6"/><path d="M14 22h46a6 6 0 0 1 6 6v22a6 6 0 0 1-6 6H34l-12 10V56h-8a6 6 0 0 1-6-6V28a6 6 0 0 1 6-6z" fill="#fff8ee" ${OUT}/><path d="M44 50h40a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6h-6v10L66 82H44a6 6 0 0 1-6-6V56a6 6 0 0 1 6-6z" fill="#ffd1dc" ${OUT} transform="translate(-2 -4)"/><path d="M24 36h28M24 44h16" ${OUT} stroke-width="2.5"/></svg>`,
  later: `<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="#d9ccf6"/><path d="M62 18a32 32 0 1 0 22 56A26 26 0 0 1 62 18z" fill="#fff3b0" ${OUT}/><path d="M24 26l3 7 7 3-7 3-3 7-3-7-7-3 7-3zM78 50l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#ffd86b" ${OUT} stroke-width="2"/></svg>`,
  no: `<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="#cfd9ea"/><path d="M26 56a14 14 0 0 1 3-27a20 20 0 0 1 38 5a12 12 0 0 1 3 22z" fill="#fff8ee" ${OUT}/><path d="M36 66v10M50 70v12M64 66v10" stroke="#6f93c4" stroke-width="3.5" stroke-linecap="round"/></svg>`,
  photo: `<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="#ffd1dc"/><path d="M50 78 L24 52 C13 40 22 21 38 25 C44 27 48 31 50 35 C52 31 56 27 62 25 C78 21 87 40 76 52 Z" fill="#ff6b81" ${OUT}/></svg>`
};
function loadImg(src, alt) {
  return new Promise(res => { const im = new Image(); im.alt = alt || ""; im.decoding = "async"; im.onload = () => res(im); im.onerror = () => res(null); im.src = src; });
}
async function fillPicture(el, src, alt, fb) {
  el.innerHTML = FALLBACK[fb] || FALLBACK.photo;
  if (!src) return;
  const im = await loadImg(src, alt);
  if (im) { el.innerHTML = ""; el.appendChild(im); }
}

/* ---------- floating pixel hearts / stars / rain ---------- */
const FX = (() => {
  const cv = $("#fx"), ctx = cv.getContext("2d");
  let W = 0, H = 0, mode = "ambient", parts = [], acc = 0, last = 0;
  const COLS = ["#ff6b81", "#ffd1dc", "#ffd86b", "#d9c8ff", "#b8f0d8", "#b8e6ff", "#ff9db0"];
  const SPR = {
    heart: [".XX.XX.", "XXXXXXX", "XXXXXXX", ".XXXXX.", "..XXX..", "...X..."],
    star: ["..X..", "..X..", "XXXXX", "..X..", "..X.."],
    spark: [".X.", "XXX", ".X."]
  };
  const RATE = { ambient: 0.8, hearts: 9, rain: 42, stars: 3 };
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
    else if (mode === "stars")
      parts.push({ k: R() < 0.7 ? "star" : "spark", x: R() * W, y: -14, vy: 10 + R() * 14, s: 2 + ((R() * 2) | 0), c: ["#fff3b0", "#d9c8ff", "#ffffff"][(R() * 3) | 0], a: 0.75, ph: R() * 6.28, sw: 4 + R() * 6 });
    else
      parts.push({ k: "rain", x: R() * W, y: -16, vy: 240 + R() * 120, s: 2, len: 8 + ((R() * 10) | 0), c: "#a9c9ee", a: 0.55, ph: 0, sw: 0 });
  }
  function draw(p) {
    ctx.globalAlpha = Math.max(0, p.a); ctx.fillStyle = p.c;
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
    init() { if (reduce) return; resize(); window.addEventListener("resize", resize); requestAnimationFrame(frame); },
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

/* ---------- build the five places ---------- */
const stage = $("#stage");
stage.innerHTML = SC.order.map(id =>
  `<svg class="sc" id="sc-${id}" viewBox="0 -44 400 544" preserveAspectRatio="xMidYMax meet" role="group" aria-label="${CFG.places[id].name}">${SC.render(id, CFG)}</svg>`
).join("");
/* ---------- 2.5D depth: each scene is split into back / furniture / Dara layers that slide at different speeds ---------- */
function layerize(svg) {
  const kids = [...svg.children]; let cur = null, curD = 0, seenHs = false;
  kids.forEach(k => {
    const isHs = k.classList && k.classList.contains("hs");
    let d;
    if (isHs && k.dataset.type === "dara") d = 3;
    else if (!isHs && k.querySelector && k.querySelector(".dara")) d = 3;
    else if (isHs) { d = 2; seenHs = true; }
    else d = seenHs ? 2 : 1;
    if (!cur || d !== curD) { cur = document.createElementNS("http://www.w3.org/2000/svg", "g"); cur.setAttribute("class", "px d" + d); svg.insertBefore(cur, k); curD = d; }
    cur.appendChild(k);
  });
}
$$(".sc", stage).forEach(layerize);
const TOTAL_MEM = Object.keys(CFG.memories).length;
const TOTAL_STAR = $$(".hs[data-type=star]", stage).length;
$("#tMem").textContent = TOTAL_MEM; $("#tStar").textContent = TOTAL_STAR;

function refreshMarks() {
  $$(".hs", stage).forEach(el => {
    const t = el.dataset.type, ref = el.dataset.ref;
    if (t === "mem") el.classList.toggle("done", found.has(ref));
    if (t === "star") el.classList.toggle("collected", stars.has(ref));
    if (t === "chest") el.classList.toggle("done", found.has("chest"));
  });
  $("#cMem").textContent = found.size; $("#cStar").textContent = stars.size;
  refreshMap();
  hud.classList.toggle("can", found.size >= CFG.NEED_MEMORIES);
}

let parX = 0, parY = 0, parTX = 0, parTY = 0, parIn = -1e9;
const clampN = (v, a, b) => Math.max(a, Math.min(b, v));
function parAim(x, y) { parTX = x; parTY = y; parIn = performance.now(); }
addEventListener("pointermove", e => { if (phase === "boot") return; const r = game.getBoundingClientRect(); parAim(clampN(((e.clientX - r.left) / r.width - .5) * 2, -1, 1), clampN(((e.clientY - r.top) / r.height - .5) * 2, -1, 1)); }, { passive: true });
let tiltOn = false;
async function enableTilt() {
  if (tiltOn || !window.DeviceOrientationEvent) return; tiltOn = true;
  try { if (DeviceOrientationEvent.requestPermission && (await DeviceOrientationEvent.requestPermission()) !== "granted") return; } catch (e) { return; }
  addEventListener("deviceorientation", e => { if (e.gamma == null) return; parAim(clampN(e.gamma / 22, -1, 1), clampN(((e.beta || 50) - 50) / 22, -1, 1)); });
}
(function parLoop(now) {
  if (!reduce) {
    if (now - parIn > 3500) { const t = now / 1000; parTX = Math.sin(t * .5) * .55; parTY = Math.cos(t * .4) * .25; }
    parX += (parTX - parX) * .07; parY += (parTY - parY) * .07;
    const a = stage.querySelector(".sc.active");
    if (a) { a.style.setProperty("--px", (-parX).toFixed(3)); a.style.setProperty("--py", (-parY * .6).toFixed(3)); }
  }
  requestAnimationFrame(parLoop);
})(0);

/* ---------- places + time of day ---------- */
const TOD = ["day", "sunset", "night"];
function hourTod() { const h = new Date().getHours(); return h >= 6 && h < 17 ? "day" : h < 20 && h >= 17 ? "sunset" : "night"; }
wrap.dataset.tod = hourTod();
function setPlace(id) {
  place = id;
  wrap.dataset.place = id;
  $$(".sc", stage).forEach(s => s.classList.toggle("active", s.id === "sc-" + id));
  $("#photocard").hidden = true;
  lastAct = Date.now();
  if (MM.built) { MM.sel = null; $("#mmTip").classList.remove("on"); refreshMap(); }
  if (phase === "hub" || phase === "intro") Music.switchTo(id === "star" ? "star" : id === "her" ? "her" : "main");
}

/* ---------- toast ---------- */
let toastT = null;
function toast(text, ms = 3400) {
  const t = $("#toast"); t.textContent = text; t.classList.add("show");
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), ms);
}

/* ---------- dialogue engine ---------- */
const dtext = $("#dtext"), savelabel = $("#savelabel"), nametag = $("#nametag"), arrow = $("#arrow"), dlg = $("#dialogue");
let typer = null, queue = [], curDone = null, lineDone = true;
function setSave(t) {
  savelabel.textContent = t || ""; savelabel.style.visibility = t ? "visible" : "hidden";
  savelabel.classList.remove("pop"); void savelabel.offsetWidth; savelabel.classList.add("pop");
}
/* floating letters: they drift in, hang and bob, then hop and pour down when the line is done */
const rr = (a, b) => a + Math.random() * (b - a);
let crumbler = null;
function buildLetters(el, text, step) {
  el.textContent = ""; const chars = []; let d = 0;
  const words = text.split(" ");
  words.forEach((word, wi) => {
    const w = document.createElement("span"); w.className = "lw";
    [...word].forEach(ch => {
      const s = document.createElement("span"); s.className = "lc"; s.textContent = ch;
      s.style.setProperty("--x", rr(-40, 40) + "px"); s.style.setProperty("--y", rr(-30, 30) + "px");
      s.style.setProperty("--r", rr(-25, 25) + "deg"); s.style.setProperty("--b", rr(-3, 3) + "px");
      s.style.animationDelay = d + "ms," + rr(0, 2000) + "ms"; d += step;
      w.appendChild(s); chars.push(s);
    });
    el.appendChild(w);
    if (wi < words.length - 1) el.appendChild(document.createTextNode(" "));
  });
  return { chars, total: d };
}
function typeInto(el, text, done) {
  if (typer) typer.cancel();
  if (crumbler) crumbler.cancel();
  const base = { slow: 55, normal: 32, fast: 14 }[save.speed] || 32;
  const step = Math.min(base, 1800 / Math.max(1, [...text].length));
  const { chars, total } = buildLetters(el, text, step);
  let finished = false, timer = null;
  const settle = () => chars.forEach(c => { c.classList.remove("in"); c.classList.add("on"); c.style.animationDelay = rr(0, 2000) + "ms"; });
  typer = {
    finish() { if (finished) return; finished = true; clearTimeout(timer); settle(); typer = null; if (done) done(); },
    cancel() { finished = true; clearTimeout(timer); typer = null; }
  };
  if (reduce) { typer.finish(); return; }
  requestAnimationFrame(() => chars.forEach(c => c.classList.add("in")));
  timer = setTimeout(() => { if (finished) return; finished = true; typer = null; if (done) done(); }, total + 500);
}
function dustAt(x, y) {
  const d = document.createElement("i"); d.className = "ldust";
  d.style.left = x + "px"; d.style.top = y + "px"; document.body.appendChild(d);
  setTimeout(() => d.remove(), 700);
}
function crumble(el, cb) {
  if (crumbler) crumbler.cancel();
  const chars = [...el.querySelectorAll(".lc")];
  if (!chars.length || reduce) { if (cb) cb(); return; }
  const box = el.closest(".dbox"); if (box) box.classList.add("crumbling");
  const STEP = Math.min(28, 700 / chars.length);
  const items = chars.map((c, k) => {
    c.classList.remove("in", "on"); c.style.animation = "none"; c.style.opacity = 1; c.style.transform = "none"; c.style.filter = "none";
    return { c, delay: k * STEP, t: 0, x: 0, y: 0, vx: (Math.random() < .5 ? -1 : 1) * rr(.8, 3.6), vy: rr(-6.5, -3.5), rot: 0, vr: rr(-8, 8), rx: 0, vrx: rr(-5, 5), done: false };
  });
  let raf = 0, over = false, finished = 0, last = performance.now();
  const stop = () => { if (over) return; over = true; cancelAnimationFrame(raf); crumbler = null; if (box) box.classList.remove("crumbling"); chars.forEach(c => c.style.opacity = 0); };
  crumbler = { skip() { if (over) return; stop(); if (cb) cb(); }, cancel() { stop(); } };
  const LIMIT = 300;
  const step = now => {
    if (over) return;
    const dt = Math.min(40, now - last) / 16.7; last = now;
    items.forEach(o => {
      if (o.done) return;
      o.t += dt * 16.7; if (o.t < o.delay) return;
      o.vy += .6 * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.rot += o.vr * dt; o.rx += o.vrx * dt;
      o.c.style.transform = "translate(" + o.x + "px," + o.y + "px) rotate(" + o.rot + "deg) perspective(400px) rotateX(" + o.rx + "deg)";
      if (o.y > LIMIT * .5) o.c.style.opacity = Math.max(0, 1 - (o.y - LIMIT * .5) / (LIMIT * .5));
      if (o.y > LIMIT) { o.done = true; o.c.style.opacity = 0; finished++; }
      else if (Math.random() < .1) { const r = o.c.getBoundingClientRect(); dustAt(r.left + r.width / 2, r.top + r.height / 2); }
    });
    if (finished < items.length) raf = requestAnimationFrame(step); else { stop(); if (cb) cb(); }
  };
  raf = requestAnimationFrame(step);
}
function glitch() {
  if (reduce) return;
  room.classList.add("glitching");
  setTimeout(() => room.classList.remove("glitching"), 1100);
}
function playLines(lines, onDone) {
  if (crumbler) crumbler.cancel();
  queue = lines.slice(); curDone = onDone || null;
  nextLine();
}
function nextLine() {
  if (!queue.length) {
    arrow.classList.remove("on");
    const cb = curDone; curDone = null; lineDone = true;
    if (cb) cb();
    return;
  }
  const l = queue.shift();
  lineDone = false; arrow.classList.remove("on");
  if (l.save !== undefined) setSave(l.save);
  nametag.textContent = l.name || "Denno";
  if (l.photo !== undefined) showPhotoCard(l.photo); else if (l.keepPhoto !== true) $("#photocard").hidden = true;
  $("#sr").textContent = l.text;
  if (l.fx === "glitch") glitch();
  typeInto(dtext, l.text, () => { lineDone = true; if (queue.length || curDone) arrow.classList.add("on"); });
}
function advance() {
  if (!["intro", "hub", "outro"].includes(phase)) return;
  if (crumbler) { crumbler.skip(); return; }
  if (typer) { typer.finish(); return; }
  if (lineDone && (queue.length || curDone)) { arrow.classList.remove("on"); crumble(dtext, nextLine); }
}
function showPhotoCard(src) {
  const pc = $("#photocard");
  if (!src) { pc.hidden = true; return; }
  const im = new Image(); im.alt = "";
  im.onload = () => { pc.innerHTML = ""; pc.appendChild(im); pc.hidden = false; };
  im.onerror = () => { pc.hidden = true; };
  im.src = src;
}

/* ---------- HUD ---------- */
function setHud(m) { hud.dataset.mode = m; room.dataset.mode = m; }
function openOv(id) { $("#" + id).classList.add("open"); }
function closeOv(id) { $("#" + id).classList.remove("open"); }
const anyOverlay = () => $$(".overlay.open").length > 0;

/* ---------- memories ---------- */
function openCard(ref) {
  const m = CFG.memories[ref], was = found.has(ref), before = found.size;
  const idx = Object.keys(CFG.memories).filter(k => CFG.memories[k].card);
  found.add(ref); writeSave(); refreshMarks();
  $("#cardTag").textContent = m.title + "  ·  " + (idx.indexOf(ref) + 1) + "/" + idx.length;
  $("#cardText").textContent = Array.isArray(m.text) ? m.text.join(" ") : m.text;
  $("#cardSign").textContent = CFG.cardSign || ""; $("#cardTap").textContent = CFG.cardClose || "";
  const p = $(".cardpaper"); p.style.animation = "none"; void p.offsetWidth; p.style.animation = "";
  openOv("cardOv");
  if (m.fx === "fireworks") FW.start();
  if (!was && before < CFG.NEED_MEMORIES && found.size >= CFG.NEED_MEMORIES) setTimeout(() => toast(CFG.unlockToast), 900);
}
function openMemory(ref) {
  const m = CFG.memories[ref]; if (!m) return;
  if (m.card) return openCard(ref);
  const arr = Array.isArray(m.text) ? m.text : [m.text];
  const label = (m.tag || "MEMORY") + " — " + m.title;
  const wasFound = found.has(ref), before = found.size;
  found.add(ref); writeSave(); refreshMarks();
  playLines(arr.map((t, i) => (i === 0 ? { save: label, text: t, photo: m.photo || "" } : { text: t, keepPhoto: true })));
  if (!wasFound && before < CFG.NEED_MEMORIES && found.size >= CFG.NEED_MEMORIES) setTimeout(() => toast(CFG.unlockToast), 700);
}
function say(text, label) { playLines([{ save: label === undefined ? "" : label, text }]); }

/* ---------- memory-match mini-game ---------- */
const ICONS = [
  '<path d="M12 21L4 13C0 9 3 3 8 4C10 4.500 11.500 6 12 7C12.500 6 14 4.500 16 4C21 3 24 9 20 13Z" fill="#ff6b81"/>',
  '<polygon points="12,2 15,9 22,9.500 16.500,14 18.500,21.500 12,17.500 5.500,21.500 7.500,14 2,9.500 9,9" fill="#ffd86b"/>',
  '<path d="M16 3a9 9 0 1 0 5 15A7 7 0 0 1 16 3z" fill="#d9c8ff"/>',
  '<rect x="2" y="8" width="20" height="10" rx="5" fill="#b8e6ff"/><path d="M7 10v6M4 13h6" /><circle cx="16" cy="12" r="1.200" fill="#3a2447"/><circle cx="18.500" cy="14.500" r="1.200" fill="#3a2447"/>',
  '<path d="M5 20C3 10 10 4 20 4C20 14 14 21 5 20z" fill="#b8f0d8"/><path d="M5 20L14 11"/>',
  '<path d="M4 12h16v8H4z" fill="#ffd1dc"/><path d="M4 12c0-4 4-4 8-4s8 0 8 4" fill="#fff8ee"/><path d="M12 8V4" /><circle cx="12" cy="3.500" r="1.300" fill="#ff6b81"/>'
];
let miniLock = false, miniWon = false;
function openMini() {
  const grid = $("#miniGrid"); grid.innerHTML = "";
  $("#miniSub").textContent = "Find the pairs. No timer, no rush.";
  miniLock = false; miniWon = false;
  const deck = [...ICONS.keys(), ...ICONS.keys()].sort(() => Math.random() - 0.5);
  let first = null, matched = 0;
  deck.forEach((k, i) => {
    const c = document.createElement("button");
    c.type = "button"; c.className = "mcard"; c.setAttribute("aria-label", "Card " + (i + 1));
    c.innerHTML = `<span class="in"><span class="b">?</span><span class="f"><svg viewBox="0 0 24 24" fill="none" stroke="#3a2447" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${ICONS[k]}</svg></span></span>`;
    c.addEventListener("click", () => {
      if (miniLock || c.classList.contains("up") || c.classList.contains("ok")) return;
      c.classList.add("up");
      if (first === null) { first = c; return; }
      const a = first; first = null;
      if (a.dataset.k === String(k)) {
        a.classList.add("ok"); c.classList.add("ok"); matched++;
        if (matched === ICONS.length) {
          miniWon = true;
          $("#miniSub").textContent = "You cleared it!";
          setTimeout(() => { closeOv("miniOv"); openMemory("win"); }, 1100);
        }
      } else {
        miniLock = true;
        setTimeout(() => { a.classList.remove("up"); c.classList.remove("up"); miniLock = false; }, 800);
      }
    });
    c.dataset.k = k;
    grid.appendChild(c);
  });
  openOv("miniOv");
}

/* ---------- photo lightbox ---------- */
const viewed = new Set();
function openPhoto(i) {
  const p = CFG.photos[i]; if (!p) return;
  viewed.add(i);
  const el = $(`.hs[data-type=photo][data-ref="${i}"]`, stage); if (el) el.classList.add("done");
  fillPicture($("#lbPh"), p.src, p.caption, "photo");
  $("#lbCap").textContent = p.caption || "";
  openOv("photoOv");
}

const PLACE_COL = { bedroom: "#ffd1dc", spot: "#b8f0d8", game: "#d9c8ff", night: "#262a63", attic: "#e8c39e", meet: "#4a3b86", her: "#8b1e2d", star: "#3a2f78" };
/* ---------- the little house map (floor plan, bottom right) ---------- */
const MM = { NS: "http://www.w3.org/2000/svg", sel: null, built: false, hidden: false };
try { MM.hidden = localStorage.getItem("dara.exe.v2.map") === "0"; } catch (e) {}
const MM_GRID = [["attic", "star"], ["bedroom", "game"], ["her", "night"], ["spot", "meet"]];
const MM_COL = { bedroom: "#ffb3cb", spot: "#8fe0b8", game: "#b99cff", night: "#3b4290", attic: "#e0b184", meet: "#6a58b8", her: "#9c2a3d", star: "#4c40a0" };
function mmShade(hx, k) { const n = parseInt(hx.slice(1), 16), f = c => Math.max(0, Math.min(255, Math.round(c * k))); return "#" + [f(n >> 16), f((n >> 8) & 255), f(n & 255)].map(v => v.toString(16).padStart(2, "0")).join(""); }
function mmEl(n, a, p) { const e = document.createElementNS(MM.NS, n); for (const k in a) e.setAttribute(k, a[k]); (p || $("#mmSvg")).appendChild(e); return e; }
function mmStarPts(cx, cy, R, r) { const a = []; for (let i = 0; i < 10; i++) { const q = i % 2 ? r : R, an = -Math.PI / 2 + i * Math.PI / 5; a.push((cx + Math.cos(an) * q).toFixed(1) + "," + (cy + Math.sin(an) * q).toFixed(1)); } return a.join(" "); }
function buildMap() {
  const W = 36, H = 24, FR = 5, CX = 40, CW = 12, rows = MM_GRID.length;
  mmEl("rect", { x: CX - 1.5, y: 2, width: CW + 3, height: rows * 33 + FR - 2, rx: 2, fill: "#2a1a3a" });
  mmEl("rect", { x: CX, y: 4, width: CW, height: rows * 33 - 4, fill: "#efe2cc" });
  for (let i = 0; i < rows * 33 - 4; i += 6) mmEl("rect", { x: CX, y: 4 + i, width: CW, height: .8, fill: "rgba(60,36,71,.18)" });
  MM_GRID.forEach((row, r) => row.forEach((id, c) => {
    const x = c ? 52 : 4, y = 4 + r * 33, col = MM_COL[id];
    const g = mmEl("g", { class: "rm", id: "rm-" + id, role: "button", tabindex: "0", "aria-label": CFG.places[id].name }), L = mmEl("g", { class: "lift" }, g);
    mmEl("rect", { x: x - 2, y: y + H, width: W + 4, height: FR + 2, rx: 1.5, fill: mmShade(col, .45) }, L);
    mmEl("rect", { x: x - 2, y: y - 2, width: W + 4, height: H + 4, rx: 2, fill: "#2a1a3a", class: "rim" }, L);
    mmEl("rect", { x, y, width: W, height: H, fill: col, class: "floor" }, L);
    mmEl("rect", { x, y, width: W, height: 4.5, fill: "rgba(0,0,0,.28)" }, L);
    mmEl("rect", { x, y, width: W, height: .8, fill: "rgba(255,255,255,.35)" }, L);
    mmEl("rect", { x: c ? x - 3 : x + W - 1, y: y + 8, width: 4, height: 9, fill: "#efe2cc" }, L);
    const cx = x + W / 2, cy = y + H / 2 + 2;
    const I = {
      bedroom: () => mmEl("path", { d: `M${cx} ${cy + 4}l-5-5c-2-2 0-5 2.5-4.5c1 .2 2 1 2.5 1.8c.5-.8 1.5-1.6 2.5-1.8c2.5-.5 4.5 2.5 2.5 4.5z`, fill: "#ff4d6d" }, L),
      game: () => { mmEl("rect", { x: cx - 6, y: cy - 3, width: 12, height: 7, rx: 3.5, fill: "#fff8ee" }, L); mmEl("circle", { cx: cx - 2.5, cy: cy + .5, r: 1, fill: "#3a2447" }, L); mmEl("circle", { cx: cx + 2.5, cy: cy + .5, r: 1, fill: "#ff6b81" }, L); },
      her: () => { mmEl("circle", { cx: cx - 4, cy: cy - 1, r: 2.8, fill: "#fff8ee" }, L); mmEl("circle", { cx: cx + 1, cy: cy + 1, r: 2.2, fill: "#ffd1dc" }, L); mmEl("circle", { cx: cx + 5, cy: cy - 1, r: 1.8, fill: "#b8e6ff" }, L); },
      night: () => mmEl("path", { d: `M${cx + 2} ${cy - 5}a5.5 5.5 0 1 0 3.5 9a4.5 4.5 0 0 1-3.5-9z`, fill: "#ffe9a8" }, L),
      attic: () => { mmEl("rect", { x: cx - 5, y: cy - 3, width: 10, height: 7, fill: "#a9744a", stroke: "#3a2447", "stroke-width": .8 }, L); mmEl("rect", { x: cx - 1.5, y: cy - 1, width: 3, height: 2, fill: "#ffd86b" }, L); },
      star: () => mmEl("polygon", { points: mmStarPts(cx, cy, 6, 2.6), fill: "#ffd86b" }, L),
      spot: () => { mmEl("rect", { x: cx - 1, y: cy, width: 2, height: 5, fill: "#7a4a2a" }, L); mmEl("circle", { cx, cy: cy - 2, r: 5, fill: "#3fae7a" }, L); },
      meet: () => { mmEl("rect", { x: cx - .8, y: cy - 4, width: 1.6, height: 10, fill: "#2a1a3a" }, L); mmEl("circle", { cx, cy: cy - 5, r: 2.8, fill: "#ffd86b" }, L); }
    };
    I[id]();
    const pin = mmEl("g", { class: "pin" }, L), pl = mmEl("g", { class: "pulse" }, pin), hx = x + W - 6, hy = y + 6;
    mmEl("circle", { cx: hx, cy: hy, r: 5, fill: "#2a1a3a" }, pl); mmEl("circle", { cx: hx, cy: hy + .5, r: 3.5, fill: "#ffe0cc" }, pl);
    mmEl("path", { d: `M${hx - 4} ${hy + .5}c0-6 8-6 8 0c-1-2-2-3-4-3s-3 1-4 3z`, fill: "#241830" }, pl);
    mmEl("circle", { cx: hx - 1.5, cy: hy + 1, r: .5, fill: "#241830" }, pl); mmEl("circle", { cx: hx + 1.5, cy: hy + 1, r: .5, fill: "#241830" }, pl);
    g.addEventListener("click", e => { e.stopPropagation(); mmSelect(id); });
    g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); mmSelect(id); } });
  }));
  $("#mmToggle").addEventListener("click", e => { e.stopPropagation(); MM.hidden = !MM.hidden; try { localStorage.setItem("dara.exe.v2.map", MM.hidden ? "0" : "1"); } catch (er) {} mmSelect(null); refreshMap(); });
  document.addEventListener("click", e => { if (MM.sel && !e.target.closest("#minimap")) mmSelect(null); });
  MM.built = true; refreshMap();
}
const mmCount = id => { const ids = Object.keys(CFG.memories).filter(k => CFG.memories[k].place === id); return [ids.filter(k => found.has(k)).length, ids.length]; };
function refreshMap() {
  if (!MM.built) return;
  const mm = $("#minimap"); mm.classList.toggle("collapsed", MM.hidden);
  $("#mmToggle").textContent = MM.hidden ? "MAP" : "–";
  MM_GRID.flat().forEach(id => {
    const g = $("#rm-" + id);
    g.classList.toggle("here", id === place); g.classList.toggle("sel", id === MM.sel);
    g.classList.toggle("locked", id === "star" && stars.size < TOTAL_STAR);
    g.classList.toggle("full", id !== "star" && mmCount(id)[0] === mmCount(id)[1] && mmCount(id)[1] > 0);
  });
  $("#mmTot").textContent = "♥ " + found.size + "/" + TOTAL_MEM + "  ★ " + stars.size + "/" + TOTAL_STAR;
}
function mmSelect(id) {
  MM.sel = id; const tip = $("#mmTip");
  if (!id) { tip.classList.remove("on"); refreshMap(); return; }
  const locked = id === "star" && stars.size < TOTAL_STAR, [n, m] = mmCount(id);
  tip.textContent = "";
  const h = document.createElement("h4"); h.textContent = locked ? "???" : CFG.places[id].name.toUpperCase(); tip.appendChild(h);
  const row = document.createElement("div"); row.className = "row";
  const l = document.createElement("span"), r = document.createElement("b");
  if (locked) { l.textContent = CFG.starLocked; r.textContent = ""; l.className = "lk"; tip.appendChild(l); const s = document.createElement("div"); s.className = "row"; s.innerHTML = "<span>Stars</span><b>" + stars.size + "/" + TOTAL_STAR + " ★</b>"; tip.appendChild(s); }
  else { l.textContent = "Memories"; r.textContent = n + "/" + m; row.append(l, r); tip.appendChild(row); }
  const b = document.createElement("button"); b.type = "button";
  if (locked) { b.textContent = "LOCKED"; b.disabled = true; }
  else if (id === place) { b.textContent = "YOU ARE HERE"; b.disabled = true; }
  else { b.textContent = "GO →"; b.addEventListener("click", e => { e.stopPropagation(); mmSelect(null); if (phase === "hub" && !anyOverlay()) goPlace(id); }); }
  tip.appendChild(b); tip.classList.add("on"); refreshMap();
}
function goPlace(id) {
  if (phase !== "hub") return;
  setPlace(id);
  say(CFG.places[id].enter, CFG.places[id].name.toUpperCase());
}

/* ---------- fireworks (on the fireworks card) ---------- */
const FW = (() => {
  let raf = 0, parts = [], cv, ctx, W, H, t0, nextB, last;
  const COLS = ["#ff6b81", "#ffd86b", "#b8e6ff", "#d9c8ff", "#b8f0d8", "#ffffff"];
  function burst() {
    const x = W * (0.15 + Math.random() * 0.7), y = H * (0.1 + Math.random() * 0.4), col = COLS[(Math.random() * COLS.length) | 0];
    for (let i = 0; i < 48; i++) { const an = Math.random() * 6.283, sp = 50 + Math.random() * 130; parts.push({ x, y, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp, a: 1, c: col }); }
  }
  function loop(t) {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(0.05, (t - last) / 1000 || 0); last = t;
    const el = (t - t0) / 1000;
    if (el < 6 && el >= nextB) { burst(); nextB += 0.7 + Math.random() * 0.5; }
    ctx.clearRect(0, 0, W, H);
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i]; p.vy += 90 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.a -= dt * 0.6;
      if (p.a <= 0) { parts.splice(i, 1); continue; }
      ctx.globalAlpha = p.a; ctx.fillStyle = p.c; ctx.fillRect(Math.round(p.x), Math.round(p.y), 3, 3);
    }
    ctx.globalAlpha = 1;
    if (el > 8 && !parts.length) stop();
  }
  function stop() { cancelAnimationFrame(raf); raf = 0; parts = []; if (ctx) ctx.clearRect(0, 0, W, H); }
  return {
    start() {
      if (reduce) return;
      cv = $("#fwCanvas"); const r = cv.getBoundingClientRect(); W = cv.width = Math.max(1, Math.round(r.width)); H = cv.height = Math.max(1, Math.round(r.height));
      ctx = cv.getContext("2d"); parts = []; nextB = 0.3; last = performance.now(); t0 = last;
      cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
    },
    stop
  };
})();

/* ---------- then and now ---------- */
function openTN() {
  const T = CFG.thenNow, list = $("#tnList"); list.innerHTML = "";
  $("#tnTitle").textContent = T.title; $("#tnSub").textContent = T.sub;
  T.items.forEach(it => {
    const d = document.createElement("div"); d.className = "tn";
    const a = document.createElement("p"), b = document.createElement("p");
    a.className = "tn-then"; b.className = "tn-now";
    const la = document.createElement("b"), lb = document.createElement("b");
    la.textContent = "THEN"; lb.textContent = "NOW";
    a.append(la, " " + it.then); b.append(lb, " " + it.now);
    d.append(a, b); list.appendChild(d);
  });
  openOv("tnOv");
}
$("#tnClose").addEventListener("click", () => closeOv("tnOv"));

/* ---------- catch the hearts ---------- */
const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21L4 13C0 9 3 3 8 4C10 4.500 11.500 6 12 7C12.500 6 14 4.500 16 4C21 3 24 9 20 13Z" fill="currentColor" stroke="#3a2447" stroke-width="1.8" stroke-linejoin="round"/></svg>';
let catchTimer = null;
function openCatch() {
  const C = CFG.catchGame, field = $("#catchField"), GOAL = 12;
  field.innerHTML = ""; let n = 0, over = false;
  $("#catchTitle").textContent = C.title; $("#catchSub").textContent = C.sub;
  const upd = () => { $("#catchCount").textContent = fmt(C.count, { n, total: GOAL }); };
  upd(); openOv("catchOv");
  clearInterval(catchTimer);
  const colors = ["#ff6b81", "#ffd86b", "#d9c8ff", "#ff9db0"];
  const spawn = () => {
    if (over || !$("#catchOv").classList.contains("open")) { clearInterval(catchTimer); return; }
    const b = document.createElement("button"); b.type = "button"; b.className = "fh"; b.innerHTML = HEART; b.setAttribute("aria-label", "Heart");
    b.style.left = (6 + Math.random() * 80) + "%"; b.style.color = colors[(Math.random() * colors.length) | 0];
    b.style.animationDuration = (reduce ? 9 : 3.6 + Math.random() * 1.6) + "s";
    b.addEventListener("animationend", () => b.remove());
    b.addEventListener("click", () => {
      if (over) return; b.remove(); n++; upd();
      if (n >= GOAL) {
        over = true; clearInterval(catchTimer); $("#catchSub").textContent = C.won;
        setTimeout(() => { closeOv("catchOv"); openMemory("card_arcade"); }, 1100);
      }
    });
    field.appendChild(b);
  };
  spawn(); catchTimer = setInterval(spawn, 700);
}
$("#catchClose").addEventListener("click", () => { closeOv("catchOv"); clearInterval(catchTimer); });

/* ---------- the photo of the place ---------- */
function openPlacePhoto() {
  const p = CFG.placePhoto || {};
  fillPicture($("#lbPh"), p.src, p.caption, "photo");
  $("#lbCap").textContent = p.caption || "";
  openOv("photoOv");
}

/* ---------- sticker book ---------- */
function openBook() {
  const B = CFG.stickerBook, keys = Object.keys(CFG.memories), grid = $("#bookGrid"); grid.innerHTML = "";
  $("#bookTitle").textContent = B.title;
  $("#bookSub").textContent = fmt(B.sub, { n: found.size, total: keys.length });
  keys.forEach((k, i) => {
    const m = CFG.memories[k], b = document.createElement("button"); b.type = "button";
    if (found.has(k)) {
      b.className = "stk on"; b.style.background = PLACE_COL[m.place] || "#ffd1dc"; b.setAttribute("aria-label", m.title);
      b.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="#3a2447" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${ICONS[i % ICONS.length]}</svg>`;
      b.addEventListener("click", () => { closeOv("bookOv"); openMemory(k); });
    } else { b.className = "stk"; b.textContent = "?"; b.setAttribute("aria-label", B.empty); b.disabled = true; }
    grid.appendChild(b);
  });
  openOv("bookOv");
}

/* ---------- reply box ---------- */
function openReply() {
  const R = CFG.replyBox, st = $("#replyStatus");
  $("#replyTitle").textContent = R.title; $("#replyHint").textContent = R.hint;
  $("#replyText").placeholder = R.placeholder;
  $("#replySend").textContent = R.send; $("#replyCopy").textContent = R.copy; $("#replyClose").textContent = R.close;
  $("#replySend").hidden = !CFG.REPLY_ENDPOINT;
  const o = $("#replyOpen"); o.hidden = !contactOK(); if (contactOK()) { o.href = CFG.CONTACT_URL; o.textContent = R.open; }
  st.textContent = "";
  openOv("replyOv");
}
async function sendReply() {
  const R = CFG.replyBox, txt = $("#replyText").value.trim(), st = $("#replyStatus");
  if (!txt) { st.textContent = R.empty; return; }
  try {
    const r = await fetch(CFG.REPLY_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify({ message: txt, from: "DARA.EXE" }) });
    if (!r.ok) throw new Error("bad");
    st.textContent = R.sent; $("#replyText").value = "";
  } catch (e) { st.textContent = R.failed; }
}
async function copyReply() {
  const R = CFG.replyBox, ta = $("#replyText"), st = $("#replyStatus");
  if (!ta.value.trim()) { st.textContent = R.empty; return; }
  try { await navigator.clipboard.writeText(ta.value); }
  catch (e) { ta.select(); try { document.execCommand("copy"); } catch (e2) {} }
  st.textContent = R.copied;
}
$("#replySend").addEventListener("click", sendReply);
$("#replyCopy").addEventListener("click", copyReply);
$("#replyClose").addEventListener("click", () => closeOv("replyOv"));
$("#bookClose").addEventListener("click", () => closeOv("bookOv"));
$("#replyBtn").addEventListener("click", openReply);

/* ---------- Dara reacts when tapped quickly ---------- */
let daraTaps = 0, daraLast = 0, projIdx = -1;
function daraTap() {
  const now = Date.now();
  daraTaps = now - daraLast < 1800 ? daraTaps + 1 : 1; daraLast = now;
  const names = ["hop", "wiggle", "spin", "bow"], r = names[(daraTaps - 1) % names.length];
  const d = $(".sc.active .dara");
  if (d && !reduce) { names.forEach(n => d.classList.remove("r-" + n)); void d.getBoundingClientRect(); d.classList.add("r-" + r); setTimeout(() => d.classList.remove("r-" + r), 1000); }
  say(daraTaps >= 3 ? pick(CFG.daraReact || CFG.daraLines) : pick(CFG.daraLines), "");
}

/* ---------- outfit ---------- */
function applyOutfit() {
  if (save.sweater) stage.style.setProperty("--d-sweater", save.sweater); else stage.style.removeProperty("--d-sweater");
  if (save.ribbon) stage.style.setProperty("--d-ribbon", save.ribbon); else stage.style.removeProperty("--d-ribbon");
}
function openOutfit() {
  const O = CFG.outfit;
  $("#ofTitle").textContent = O.title; $("#ofSub").textContent = O.sub; $("#ofL1").textContent = O.sweater; $("#ofL2").textContent = O.ribbon; $("#ofClose").textContent = O.done;
  const build = (el, list, key) => {
    el.innerHTML = "";
    list.forEach(col => {
      const b = document.createElement("button"); b.type = "button"; b.className = "sw" + ((save[key] || list[0]) === col ? " on" : ""); b.style.background = col; b.setAttribute("aria-label", col);
      b.addEventListener("click", () => { save[key] = col; writeSave(); applyOutfit(); build(el, list, key); });
      el.appendChild(b);
    });
  };
  build($("#swSweater"), O.sweaters, "sweater"); build($("#swRibbon"), O.ribbons, "ribbon");
  openOv("outfitOv");
}
$("#ofClose").addEventListener("click", () => closeOv("outfitOv"));
$("#mOutfit").addEventListener("click", () => { closeOv("menuOv"); if (phase === "hub") openOutfit(); });

/* ---------- postcards (kept in this browser only) ---------- */
const POST_KEY = "dara.exe.v2.post", POST_COL = ["#ffd1dc", "#fff3b0", "#b8e6ff"];
let postCur = 0;
const postLoad = () => { try { const a = JSON.parse(localStorage.getItem(POST_KEY) || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; } };
function postStore() {
  const a = postLoad(); a[postCur] = $("#postText").value;
  try { localStorage.setItem(POST_KEY, JSON.stringify(a)); } catch (e) {}
  markPostcards();
}
function markPostcards() { const a = postLoad(); $$(".hs[data-type=postcard]", stage).forEach(el => el.classList.toggle("done", !!(a[+el.dataset.ref] || "").trim())); }
function selectPost(i) {
  postCur = i; const a = postLoad();
  $$("#postTabs button").forEach((b, k) => b.classList.toggle("on", k === i));
  const t = $("#postText"); t.value = a[i] || ""; t.style.background = POST_COL[i]; $("#postStatus").textContent = "";
}
function openPost(i) {
  const P = CFG.postcards;
  $("#postTitle").textContent = P.title; $("#postHint").textContent = P.hint; $("#postText").placeholder = P.placeholder;
  $("#postSave").textContent = P.save; $("#postClose").textContent = P.close;
  const tabs = $("#postTabs"); tabs.innerHTML = "";
  POST_COL.forEach((c, k) => { const b = document.createElement("button"); b.type = "button"; b.style.background = c; b.textContent = k + 1; b.addEventListener("click", () => { postStore(); selectPost(k); }); tabs.appendChild(b); });
  selectPost(i); openOv("postOv");
}
$("#postSave").addEventListener("click", () => { postStore(); $("#postStatus").textContent = $("#postText").value.trim() ? CFG.postcards.saved : CFG.postcards.empty; });
$("#postClose").addEventListener("click", () => { postStore(); closeOv("postOv"); });

/* ---------- hotspot actions ---------- */
function useHotspot(el) {
  if (phase !== "hub" || anyOverlay()) return;
  lastAct = Date.now();
  const t = el.dataset.type, ref = el.dataset.ref;
  if (t !== "dara") { el.classList.remove("poke"); void el.getBoundingClientRect(); el.classList.add("poke"); setTimeout(() => el.classList.remove("poke"), 600); }
  if (t === "mem") {
    if (el.querySelector(".peekcard")) { el.classList.add("out"); setTimeout(() => openMemory(ref), reduce ? 0 : 550); return; }
    return openMemory(ref);
  }
  if (t === "note") {
    const lines = CFG.notes[ref] || ["..."];
    el.classList.add("done");
    const i = (noteIdx[ref] = ((noteIdx[ref] ?? -1) + 1));
    return playLines([{ save: "", text: lines[i % lines.length] }]);
  }
  if (t === "star") {
    stars.add(ref); writeSave(); refreshMarks();
    if (stars.size >= TOTAL_STAR) { toast(CFG.starsAll, 4200); setTimeout(() => toast(CFG.starOpened, 4200), 4600); }
    else toast(fmt(CFG.starFound, { n: stars.size, total: TOTAL_STAR }));
    return;
  }
  if (t === "window") {
    const next = TOD[(TOD.indexOf(wrap.dataset.tod) + 1) % TOD.length];
    wrap.dataset.tod = next;
    return say(CFG.windowLines[next], "");
  }
  if (t === "lamp") {
    const off = wrap.classList.toggle("lamp-off");
    return say(off ? CFG.lampLines.off : CFG.lampLines.on, "");
  }
  if (t === "record") {
    const p = Music.pauseToggle();
    return say(p ? CFG.recordLines.paused : CFG.recordLines.resumed, "");
  }
  if (t === "dara") return daraTap();
  if (t === "outfit") return openOutfit();
  if (t === "postcard") return openPost(+ref);
  if (t === "projector") {
    const on = !el.classList.contains("on");
    el.classList.toggle("on", on);
    const L = CFG.projectorLines || [];
    projIdx = (projIdx + 1) % Math.max(1, L.length);
    return say(L.length ? L[projIdx] : "", "");
  }
  if (t === "tv") return openMini();
  if (t === "mailbox") return openReply();
  if (t === "thennow") return openTN();
  if (t === "catch") return openCatch();
  if (t === "placephoto") return openPlacePhoto();
  if (t === "filmposter") {
    const i = +ref, f = (CFG.filmPosters || [])[i]; if (!f) return;
    el.classList.add("done");
    fillPicture($("#lbPh"), f.src, f.caption, "photo");
    $("#lbCap").textContent = f.caption || "";
    return openOv("photoOv");
  }
  if (t === "stickers") return openBook();
  if (t === "photo") return openPhoto(+ref);
  if (t === "chest") {
    const others = [...found].filter(k => k !== "chest").length;
    if (others >= CFG.NEED_MEMORIES) return openMemory("chest");
    return say(fmt(CFG.chestLocked, { n: others, need: CFG.NEED_MEMORIES }), "");
  }
}
stage.addEventListener("click", e => {
  const el = e.target.closest(".hs");
  if (phase === "hub") { if (el) { useHotspot(el); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); } return; }
  if (phase === "intro" || phase === "outro") advance();
});
stage.addEventListener("keydown", e => {
  const el = e.target.closest && e.target.closest(".hs");
  if (el && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); e.stopPropagation(); useHotspot(el); el.blur(); }
});
dlg.addEventListener("click", () => { if (phase === "promise") advancePromise(); else advance(); });

/* ---------- hub / flow ---------- */
function setHints(on) { save.hints = on; wrap.classList.toggle("hints", on); }
function enterHub(welcome) {
  phase = "hub"; setHud("hub");
  save.intro = true; writeSave();
  setPlace("bedroom");
  refreshMarks();
  playLines([{ save: CFG.hubSave, text: welcome ? CFG.welcomeBack : fmt(CFG.hubIntro, { need: CFG.NEED_MEMORIES }) }]);
}
function startIntro() { phase = "intro"; setHud("intro"); setPlace("bedroom"); playLines(CFG.intro, () => enterHub(false)); }

function startOutro() {
  if (phase !== "hub") return;
  closeAllOv();
  Music.switchTo("outro");
  phase = "outro"; setHud("outro");
  $("#photocard").hidden = true;
  playLines(CFG.outro, () => { room.classList.add("warm"); startPromise(); });
}

/* the handwritten promise */
let pStage = 0, pTimers = [];
function startPromise() {
  Music.switchTo("outro");
  phase = "promise"; setHud("promise");
  const P = CFG.promise;
  dlg.classList.add("promise");
  nametag.textContent = "Denno";
  setSave(P.save);
  $("#psmall").textContent = P.small; $("#psign").textContent = P.sign;
  $("#psmall").classList.remove("show"); $("#psign").classList.remove("show");
  pStage = 0; arrow.classList.remove("on");
  typeInto($("#pbig"), P.big, () => {
    pStage = 1;
    pTimers.push(setTimeout(() => { $("#psmall").classList.add("show"); pStage = 2; }, 1200));
    pTimers.push(setTimeout(() => { $("#psign").classList.add("show"); pStage = 3; arrow.classList.add("on"); }, 3000));
  });
}
function advancePromise() {
  if (phase !== "promise") return;
  if (pStage < 3) {
    if (typer) typer.finish();
    pTimers.forEach(clearTimeout); pTimers = [];
    $("#psmall").classList.add("show"); $("#psign").classList.add("show");
    pStage = 3; arrow.classList.add("on");
    return;
  }
  showChoice();
}
function showChoice() {
  phase = "choice"; setHud("choice");
  $("#choiceText").textContent = CFG.choice.text;
  const g = $("#choiceGrid"); g.innerHTML = "";
  CFG.choice.buttons.forEach(([kind, label]) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "menu-btn"; b.textContent = label;
    b.addEventListener("click", () => choose(kind));
    g.appendChild(b);
  });
  room.classList.add("choosing");
}
async function choose(kind) {
  if (phase !== "choice") return;
  phase = "transition";
  await wipe(() => showEnding(kind));
}

/* ---------- endings ---------- */
function showEnding(kind) {
  const e = CFG.endings[kind]; if (!e) return;
  phase = "end";
  closeAllOv();
  const end = $("#end");
  document.body.dataset.theme = e.theme || "no";
  end.dataset.kind = e.theme || "no";
  FX.mode(e.fx || "ambient");
  $("#fx").style.zIndex = "1";
  Music.fadeTo(e.vol === undefined ? 0.3 : e.vol, 3000);
  setScreen("end");
  const banner = $("#eBanner");
  banner.textContent = e.banner || ""; banner.dataset.style = e.bannerStyle || "soft";
  fillPicture($("#ePh"), e.image, e.alt, e.fallback || e.theme || "no");
  $("#eHand").textContent = e.hand || ""; $("#eSmall").textContent = e.small || "";
  const c = $("#eContact");
  const showC = !!e.contact && contactOK();
  $("#replyBtn").hidden = !e.reply;
  c.hidden = !showC; if (showC) { c.textContent = e.contact; c.href = CFG.CONTACT_URL; }
  const gb = $("#eGoodbye"); gb.hidden = !e.goodbye; gb.textContent = e.goodbye || "";
  const k = reduce ? 0.1 : 1;
  const set = (el, s) => el.style.setProperty("--dl", (s * k) + "s");
  let t = 1.4;
  set($("#ePolwrap"), t); t += 1.8;
  set($("#eHand"), t); t += 2;
  set($("#eSmall"), t); t += 2;
  if (showC) { set(c, t); t += 2; }
  if (e.goodbye) { set(gb, t); t += 2; }
  set($("#eAgain"), t + 1);
  end.classList.remove("play"); void end.offsetWidth; end.classList.add("play");
  end.scrollTop = 0;
  $("#againBtn").blur();
}
async function restart() {
  if (phase !== "end") return;
  phase = "transition";
  await wipe(() => {
    document.body.dataset.theme = ""; FX.mode("ambient"); $("#fx").style.zIndex = "";
    $("#end").classList.remove("play");
    room.classList.remove("choosing", "warm", "glitching");
    dlg.classList.remove("promise");
    pTimers.forEach(clearTimeout); pTimers = [];
    $("#psmall").classList.remove("show"); $("#psign").classList.remove("show");
    queue = []; curDone = null;
    Music.stop();
    prepBoot();
    setScreen("boot");
    phase = "boot";
  });
}
$("#againBtn").addEventListener("click", restart);
$("#creditsBtn").addEventListener("click", () => {
  const cr = CFG.credits || [];
  $("#cr1").textContent = cr[0] || ""; $("#cr2").textContent = cr[1] || ""; $("#cr3").textContent = cr[2] || "";
  const pw = $("#crPolw"); pw.hidden = true;
  if (CFG.creditsPhoto) loadImg(CFG.creditsPhoto, "").then(im => { if (im) { $("#crPh").innerHTML = ""; $("#crPh").appendChild(im); pw.hidden = false; } });
  const s = $("#crSecret"); s.hidden = stars.size < TOTAL_STAR; s.textContent = CFG.secret || "";
  openOv("creditsOv");
});
$("#creditsClose").addEventListener("click", () => closeOv("creditsOv"));

/* ---------- the "days I have been waiting" pop-up (once, the first time she starts from zero) ---------- */
const WAIT_KEY = "dara.exe.v2.wait";
function waitDays() {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(CFG.WAIT_START || ""); if (!m) return null;
  const now = new Date();
  return Math.max(0, Math.round((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(+m[1], +m[2] - 1, +m[3])) / 864e5));
}
const waitSeen = () => { try { return !!localStorage.getItem(WAIT_KEY); } catch (e) { return false; } };
function openWait(after) {
  const W = CFG.waitPopup, n = waitDays();
  $("#waitBefore").textContent = W.before; $("#waitN").textContent = n;
  $("#waitUnit").textContent = n === 1 ? W.unitOne : W.unitMany;
  $("#waitAfter").textContent = W.after; $("#waitOk").textContent = W.button;
  openOv("waitOv");
  $("#waitOk").onclick = () => { try { localStorage.setItem(WAIT_KEY, String(Date.now())); } catch (e) {} closeOv("waitOv"); after(); };
}

/* ---------- boot ---------- */
function prepBoot() {
  const has = save.intro;
  $("#startBtn").firstElementChild.textContent = has ? "CONTINUE" : "PRESS START";
  $("#newGameBtn").hidden = !has;
}
async function begin(fresh) {
  if (phase !== "boot") return;
  phase = "transition";
  if (fresh) clearSave();
  countEvent("pressed-start");
  enableTilt();
  Music.start();
  $("#startBtn").blur();
  await wipe(() => {
    setScreen("room");
    setHints(!!save.hints);
    applyOutfit(); markPostcards();
    refreshMarks();
    if (save.intro && !fresh) enterHub(true);
    else if (!waitSeen() && waitDays() !== null && CFG.waitPopup) openWait(startIntro);
    else startIntro();
  });
}
$("#startBtn").addEventListener("click", () => begin(false));
$("#newGameBtn").addEventListener("click", () => begin(true));

/* ---------- HUD buttons, menu ---------- */
function closeAllOv() { $$(".overlay.open").forEach(o => o.classList.remove("open")); }
function refreshMenu() {
  $("#mSpeed").textContent = "TEXT: " + save.speed.toUpperCase();
  $("#mHints").textContent = "HINTS: " + (save.hints ? "ON" : "OFF");
  $("#mSkip").disabled = !["intro", "hub", "outro"].includes(phase);
  $("#mSkip").style.opacity = $("#mSkip").disabled ? ".4" : "";
}
function openMenu() { if (!["intro", "hub", "outro", "promise"].includes(phase)) return; refreshMenu(); openOv("menuOv"); }
$("#menuBtn").addEventListener("click", openMenu);
$("#mResume").addEventListener("click", () => closeOv("menuOv"));
$("#mSpeed").addEventListener("click", () => {
  const o = ["slow", "normal", "fast"]; save.speed = o[(o.indexOf(save.speed) + 1) % 3]; writeSave(); refreshMenu();
});
$("#mHints").addEventListener("click", () => { setHints(!save.hints); writeSave(); refreshMenu(); });
$("#mSkip").addEventListener("click", () => {
  closeOv("menuOv");
  if (typer) typer.cancel();
  queue = []; curDone = null;
  if (phase === "intro") enterHub(false);
  else if (phase === "hub") startOutro();
  else if (phase === "outro") { room.classList.add("warm"); startPromise(); }
});
$("#mLeave").addEventListener("click", async () => {
  closeOv("menuOv");
  if (phase === "transition" || phase === "end") return;
  phase = "transition";
  if (typer) typer.cancel();
  await wipe(() => showEnding("leave"));
});
buildMap();
$("#contBtn").addEventListener("click", () => { if (phase === "hub" && !anyOverlay()) startOutro(); });
$("#miniClose").addEventListener("click", () => closeOv("miniOv"));
$("#photoOv").addEventListener("click", () => closeOv("photoOv"));
$("#cardOv").addEventListener("click", () => { closeOv("cardOv"); FW.stop(); });
$("#mute").addEventListener("click", () => {
  const m = Music.toggle(); $("#mute").setAttribute("aria-pressed", String(m));
  $("#mute").setAttribute("aria-label", m ? "Unmute music" : "Mute music");
});

/* ---------- keyboard ---------- */
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    const open = $$(".overlay.open");
    if (open.length) { open.forEach(o => o.classList.remove("open")); return; }
    openMenu(); return;
  }
  if (e.key !== "Enter" && e.key !== " ") return;
  const tg = e.target;
  if (tg && tg.closest && tg.closest("button, a, .hs, textarea")) return;
  if (anyOverlay()) return;
  e.preventDefault();
  if (phase === "promise") advancePromise(); else advance();
});

/* ---------- idle hint ---------- */
document.addEventListener("pointerdown", () => { lastAct = Date.now(); });
setInterval(() => {
  if (phase !== "hub" || anyOverlay() || Date.now() - lastAct < 14000) return;
  lastAct = Date.now();
  wrap.classList.add("hint-flash");
  setTimeout(() => wrap.classList.remove("hint-flash"), 3000);
}, 1000);

/* ---------- optional visit counter (GoatCounter, anonymous, no cookies; off unless COUNTER_CODE is set) ---------- */
if (CFG.COUNTER_CODE && /^[a-z0-9-]+$/i.test(CFG.COUNTER_CODE)) {
  const gc = document.createElement("script");
  gc.async = true; gc.src = "https://gc.zgo.at/count.js";
  gc.dataset.goatcounter = "https://" + CFG.COUNTER_CODE + ".goatcounter.com/count";
  document.head.appendChild(gc);
}
const countEvent = name => { try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: name, title: name, event: true }); } catch (e) {} };

/* ---------- go ---------- */
loadSave();
$$(".sc", stage)[0].classList.add("active");
refreshMarks();
prepBoot();
FX.init();
window.__dara = { get phase() { return phase; }, found, stars, TOTAL_MEM, TOTAL_STAR };
})();
