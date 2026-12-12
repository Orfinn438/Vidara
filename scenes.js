/* DARA.EXE v2 — the drawings. Every place is plain SVG; clickable things are <g class="hs"> groups
   with data-type / data-ref that script.js reads. (Words live in config.js, not here.) */
window.DARA_SCENES = (() => {
const P = "#3a2447";
const st = (w = 2.5) => `stroke="${P}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

/* a clickable thing: art + invisible hit area + a ring that shows when hints are on */
function hs(id, type, ref, label, hit, art = "") {
  const [x, y, w, h] = hit;
  return `<g class="hs" tabindex="0" role="button" data-id="${id}" data-type="${type}" data-ref="${ref}" aria-label="${label}">${art}` +
    `<rect class="hit" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>` +
    `<circle class="ring" cx="${x + w / 2}" cy="${y + h / 2}" r="11"/></g>`;
}
function star(id, ref, cx, cy) {
  return hs(id, "star", ref, "A tiny star", [cx - 17, cy - 17, 34, 34],
    `<g transform="translate(${cx} ${cy})"><g class="twk"><polygon points="0,-12 3.5,-4 12,-3.7 5.3,1.5 7.6,9.8 0,5.1 -7.6,9.8 -5.3,1.5 -12,-3.7 -3.5,-4" fill="#ffd86b" ${st(1.8)}/></g></g>`);
}
const floor = (y, c, lines) => `<rect x="-800" y="${y}" width="2000" height="1200" fill="${c}"/>` +
  lines.map(l => `<path d="M-800 ${l}H1200" stroke="${P}" stroke-opacity=".16" stroke-width="2"/>`).join("");

/* ---------- Dara (original character) ---------- */
const DARA = `<g transform="translate(200 0)">
  <ellipse cx="0" cy="437" rx="42" ry="7" fill="${P}" opacity=".22"/>
  <g class="dara">
    <path d="M-45 256C-52 190 52 190 45 256L54 398Q0 416-54 398Z" fill="#2a1a38" ${st()}/>
    <rect x="-17" y="398" width="13" height="28" rx="5" fill="#ffe3d0" ${st(2.2)}/>
    <rect x="4" y="398" width="13" height="28" rx="5" fill="#ffe3d0" ${st(2.2)}/>
    <ellipse cx="-11" cy="431" rx="15" ry="6.5" fill="#ff6b81" ${st(2.2)}/>
    <ellipse cx="11" cy="431" rx="15" ry="6.5" fill="#ff6b81" ${st(2.2)}/>
    <rect x="-7" y="284" width="14" height="18" fill="#ffe3d0" ${st(2.2)}/>
    <path d="M-30 300Q0 291 30 300L47 404Q0 417-47 404Z" style="fill:var(--d-sweater,#d9c8ff)" ${st()}/>
    <path d="M-45 396Q0 409 45 396" fill="none" stroke="#fff8ee" stroke-width="3" stroke-dasharray="6 5"/>
    <path d="M-14 296L0 310L14 296Q0 291-14 296Z" fill="#fff8ee" ${st(2)}/>
    <path d="M0 308L-12 301V315ZM0 308L12 301V315Z" style="fill:var(--d-ribbon,#ff6b81)" ${st(2)}/>
    <circle cx="0" cy="308" r="3.4" style="fill:var(--d-ribbon,#ff6b81)" ${st(2)}/>
    <path d="M-30 306C-45 318-49 340-45 356" stroke="${P}" stroke-width="15" stroke-linecap="round" fill="none"/>
    <path d="M-30 306C-45 318-49 340-45 356" style="stroke:var(--d-sweater,#d9c8ff)" stroke-width="10" stroke-linecap="round" fill="none"/>
    <path d="M30 306C45 318 49 340 45 356" stroke="${P}" stroke-width="15" stroke-linecap="round" fill="none"/>
    <path d="M30 306C45 318 49 340 45 356" style="stroke:var(--d-sweater,#d9c8ff)" stroke-width="10" stroke-linecap="round" fill="none"/>
    <circle cx="-45" cy="360" r="6.5" fill="#ffe3d0" ${st(2.2)}/>
    <circle cx="45" cy="360" r="6.5" fill="#ffe3d0" ${st(2.2)}/>
    <circle cx="0" cy="252" r="38" fill="#ffe3d0" ${st()}/>
    <path d="M-40 248C-46 270-44 292-34 304C-30 290-30 270-32 252Z" fill="#2a1a38" ${st(2.2)}/>
    <path d="M40 248C46 270 44 292 34 304C30 290 30 270 32 252Z" fill="#2a1a38" ${st(2.2)}/>
    <path d="M-40 250C-42 206 42 206 40 250C32 236 20 228 8 236C0 226-10 232-18 240C-26 234-34 240-40 250Z" fill="#2a1a38" ${st()}/>
    <g class="eyes">
      <ellipse cx="-14" cy="258" rx="6" ry="8.5" fill="#2a1a38"/><ellipse cx="14" cy="258" rx="6" ry="8.5" fill="#2a1a38"/>
      <circle cx="-12" cy="254.5" r="2.4" fill="#fff"/><circle cx="-16.5" cy="261" r="1.1" fill="#fff"/>
      <circle cx="16" cy="254.5" r="2.4" fill="#fff"/><circle cx="11.5" cy="261" r="1.1" fill="#fff"/>
    </g>
    <ellipse cx="-25" cy="268" rx="6.5" ry="3.6" fill="#ff6b81" opacity=".4"/>
    <ellipse cx="25" cy="268" rx="6.5" ry="3.6" fill="#ff6b81" opacity=".4"/>
    <path d="M-5 271Q0 276.5 5 271" fill="none" stroke="${P}" stroke-width="2" stroke-linecap="round"/>
    <g transform="rotate(-22 27 234)"><rect x="17" y="231" width="20" height="7" rx="3.5" style="fill:var(--d-ribbon,#ff6b81)" ${st(1.8)}/><circle cx="33" cy="234.5" r="2.4" fill="#ffd86b" ${st(1.2)}/></g>
  </g></g>`;

/* a small memory card pinned to the wall (text lives in config.js: card_<place>) */
function card(place, x, y) {
  return hs("card-" + place, "mem", "card_" + place, "A pinned card", [x - 20, y - 4, 40, 54],
    `<g transform="translate(${x} ${y}) rotate(-4)"><circle cx="0" cy="2" r="3.2" fill="#ff6b81" ${st(1.6)}/>` +
    `<rect x="-17" y="6" width="34" height="42" rx="3" fill="#fff8ee" ${st(2)}/>` +
    `<path d="M-10 18h20M-10 25h20M-10 32h12" stroke="${P}" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/>` +
    `<path d="M9 44l-5-5c-2-2 0-5 3-4c1 .3 2 1 2 2c1-1 1-1.700 2-2c3-1 5 2 3 4z" fill="#ff6b81" ${st(1.2)}/></g>`);
}

/* a framed film poster (picture from config.filmPosters[i], drawn film icon if the picture is missing) */
function filmPoster(i, cx, cy, cfg) {
  const f = (cfg.filmPosters || [])[i] || {}, w = 44, h = 62;
  return hs("film" + i, "filmposter", String(i), f.label || "Her favorite film", [cx - w / 2 - 4, cy - h / 2 - 4, w + 8, h + 8],
    `<g transform="translate(${cx} ${cy})"><rect x="${-w/2-4}" y="${-h/2-4}" width="${w+8}" height="${h+8}" rx="3" fill="#3a2447" ${st(2)}/>` +
    `<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="#26495a"/>` +
    (f.kind === "game"
      ? `<rect x="-17" y="-18" width="34" height="22" rx="10" fill="#fff8ee"/><path d="M-9 -12v10M-14 -7h10" stroke="#26495a" stroke-width="3" stroke-linecap="round"/><circle cx="8" cy="-10" r="2.4" fill="#ff6b81"/><circle cx="13" cy="-5" r="2.4" fill="#ffd86b"/>`
      : `<circle cx="0" cy="-8" r="13" fill="none" stroke="#fff8ee" stroke-width="2.4"/><circle cx="0" cy="-8" r="3" fill="#fff8ee"/><path d="M-9 -14h0M9 -14h0M-9 -2h0M9 -2h0M0 -21h0M0 5h0" stroke="#fff8ee" stroke-width="4" stroke-linecap="round"/>`) +
    `<path d="M-14 22h28M-10 28h20" stroke="#fff8ee" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"/>` +
    (f.src ? `<image href="${f.src}" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/>` : "") +
    `<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="none" stroke="#fff8ee" stroke-opacity=".5" stroke-width="1"/></g>`);
}
const daraHS = () => hs("dara", "dara", "dara", "Dara", [150, 206, 100, 232]);

/* ---------- bed (shared by bedroom and night room) ---------- */
const bed = (blanket) => `
  <rect x="-24" y="236" width="34" height="108" rx="9" fill="#d9c8ff" ${st()}/>
  <rect x="-8" y="338" width="10" height="26" rx="3" fill="#e0a877" ${st()}/>
  <rect x="124" y="338" width="10" height="26" rx="3" fill="#e0a877" ${st()}/>
  <rect x="-24" y="300" width="164" height="38" rx="9" fill="#fff8ee" ${st()}/>
  <rect x="128" y="288" width="12" height="62" rx="5" fill="#d9c8ff" ${st()}/>
  <rect x="2" y="276" width="52" height="28" rx="13" fill="#fff8ee" ${st()}/>
  <path d="M-24 296H122a10 10 0 0 1 10 10V332H-24Z" fill="${blanket}" ${st()}/>
  <path d="M-24 312H132" stroke="${P}" stroke-opacity=".3" stroke-width="2" stroke-dasharray="6 5"/>`;

/* ---------- 1. bedroom ---------- */
function bedroom(cfg) {
  const carts = [["chase", "#b8f0d8", "heart"], ["spot", "#b8e6ff", "leaf"], ["p2", "#ffd86b", "p2"], ["nights", "#d9c8ff", "moon"]];
  const icon = {
    heart: `<path d="M22 32 L14 24 C10 20 13 14 18 15 C20 15.5 21.5 17 22 18 C22.5 17 24 15.5 26 15 C31 14 34 20 30 24 Z" fill="#ff6b81" ${st(1.6)}/>`,
    leaf: `<path d="M13 32C13 21 21 14 32 14C32 25 25 32 13 32Z" fill="#6fd3a0" ${st(1.6)}/><path d="M15 30L28 18" stroke="${P}" stroke-width="1.4" stroke-linecap="round"/>`,
    p2: `<text x="22" y="30" text-anchor="middle" font-family="'Press Start 2P',monospace" font-size="10" fill="${P}">P2</text>`,
    moon: `<path d="M28 15A9.5 9.5 0 1 0 31 30A7.5 7.5 0 1 1 28 15Z" fill="#ffd86b" ${st(1.6)}/>`
  };
  const cartHS = carts.map(([ref, col, ic], i) => {
    const x = 176 + i * 50;
    return hs("cart-" + ref, "mem", ref, "Cartridge: " + ref, [x - 4, 60, 52, 66],
      `<g class="cart" transform="translate(${x} 64)"><rect class="cartbody" width="44" height="58" rx="6" fill="${col}" ${st()}/>
       <path d="M9 5.5H35M9 9H35" stroke="${P}" stroke-opacity=".35" stroke-width="1.5"/>
       <rect x="6" y="13" width="32" height="27" rx="3" fill="#fff8ee" ${st(2)}/><g transform="translate(0 2)">${icon[ic]}</g>
       <rect x="9" y="45" width="26" height="8" rx="2" fill="${P}" fill-opacity=".28"/>
       <g class="tick"><circle cx="40" cy="6" r="8" fill="#fff8ee" ${st(2)}/><path d="M36 6l3 3l5-6" fill="none" stroke="#ff6b81" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g></g>`);
  }).join("");
  return `
  <defs>
    <pattern id="bd-wall" width="26" height="26" patternUnits="userSpaceOnUse"><rect width="26" height="26" fill="#ffd1dc"/><rect width="13" height="26" fill="#ffc8d6"/><circle cx="6.5" cy="13" r="2" fill="#fff8ee" fill-opacity=".55"/></pattern>
    <linearGradient id="bd-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b0" stop-opacity=".7"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></linearGradient>
    <radialGradient id="bd-lamp"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".95"/><stop offset="1" stop-color="#ffe9a0" stop-opacity="0"/></radialGradient>
  </defs>
  <rect x="-800" y="-800" width="2000" height="1130" fill="url(#bd-wall)"/>
  <rect x="-800" y="322" width="2000" height="12" fill="#fff8ee" ${st()}/>
  ${floor(334, "#f6cfa6", [368, 408, 452, 502])}
  <rect x="6" y="34" width="152" height="7" rx="3" fill="#e0a877" ${st()}/>
  <rect x="24" y="48" width="116" height="124" rx="8" fill="#fff8ee" ${st()}/>
  <rect class="bsky" x="32" y="56" width="100" height="108" rx="3" fill="#b8e6ff"/>
  <g class="bsun"><circle cx="110" cy="82" r="11" fill="#ffd86b" ${st(2)}/></g>
  <g class="bmoon"><circle cx="106" cy="84" r="12" fill="#fff3c4"/><circle cx="112" cy="80" r="10" fill="#1b2150"/></g>
  <g class="bstars" fill="#fff3c4"><circle cx="50" cy="74" r="1.6"/><circle cx="72" cy="96" r="1.4"/><circle cx="120" cy="130" r="1.6"/><circle cx="46" cy="140" r="1.3"/></g>
  <path class="bcloud" d="M42 120a10 10 0 0 1 4-18a13 13 0 0 1 25 3a8 8 0 0 1 1 15z" fill="#fff8ee" ${st(2)}/>
  <path d="M82 56V164M32 110H132" stroke="#fff8ee" stroke-width="6"/><path d="M82 56V164M32 110H132" stroke="${P}" stroke-width="1.6" stroke-opacity=".6"/>
  <path d="M12 40H38V178Q25 170 12 178Z" fill="#d9c8ff" ${st()}/><path d="M126 40H152V178Q139 170 126 178Z" fill="#d9c8ff" ${st()}/>
  <polygon points="36,166 128,166 262,334 122,334" fill="url(#bd-beam)"/>
  <rect x="268" y="14" width="60" height="38" rx="4" fill="#fff8ee" ${st()}/><rect x="274" y="20" width="48" height="26" rx="2" fill="#b8e6ff"/>
  <path d="M298 42L286 31C282 27 286 21 291 23C294 24 296 26 298 28C300 26 302 24 305 23C310 21 314 27 310 31Z" fill="#ff6b81" ${st(1.8)}/>
  <path d="M184 132L184 148L200 132ZM356 132L356 148L372 132Z" fill="#e0a877" ${st()}/>
  <rect x="168" y="122" width="218" height="11" rx="3" fill="#e0a877" ${st()}/>
  ${bed("#b8f0d8")}
  <ellipse cx="86" cy="298" rx="14" ry="11" fill="#d9a273" ${st(2.2)}/><circle cx="86" cy="282" r="14" fill="#d9a273" ${st(2.2)}/>
  <circle cx="75" cy="271" r="5.5" fill="#d9a273" ${st(2.2)}/><circle cx="97" cy="271" r="5.5" fill="#d9a273" ${st(2.2)}/>
  <ellipse cx="86" cy="287" rx="6.5" ry="4.5" fill="#fff8ee" ${st(1.6)}/><circle cx="81" cy="280" r="1.7" fill="${P}"/><circle cx="91" cy="280" r="1.7" fill="${P}"/><circle cx="86" cy="285" r="1.8" fill="${P}"/>
  <ellipse cx="114" cy="292" rx="11" ry="10" fill="#fff0f4" ${st(2.2)}/><ellipse cx="108" cy="271" rx="4.5" ry="12" fill="#fff0f4" ${st(2.2)}/><ellipse cx="120" cy="271" rx="4.5" ry="12" fill="#fff0f4" ${st(2.2)}/>
  <ellipse cx="108" cy="273" rx="1.8" ry="7" fill="#ffd1dc"/><ellipse cx="120" cy="273" rx="1.8" ry="7" fill="#ffd1dc"/>
  <circle cx="110" cy="290" r="1.5" fill="${P}"/><circle cx="118" cy="290" r="1.5" fill="${P}"/><circle cx="114" cy="294" r="1.7" fill="#ff6b81"/>
  <rect x="318" y="344" width="9" height="18" rx="3" fill="#b78f6e" ${st()}/><rect x="368" y="344" width="9" height="18" rx="3" fill="#b78f6e" ${st()}/>
  <rect x="312" y="292" width="72" height="54" rx="5" fill="#e0a877" ${st()}/><rect x="320" y="304" width="56" height="20" rx="3" fill="#f0c196" ${st(2.2)}/>
  <circle cx="348" cy="314" r="3.4" fill="#ffd86b" ${st(1.6)}/>
  <rect x="345" y="266" width="6" height="26" fill="#b78f6e" ${st(2)}/><ellipse cx="348" cy="292" rx="13" ry="4.5" fill="#b78f6e" ${st(2.2)}/>
  <polygon class="lampshade" points="325,266 371,266 361,230 335,230" fill="#ffd86b" ${st()}/>
  <circle class="lampglow" cx="348" cy="252" r="78" fill="url(#bd-lamp)"/>
  <ellipse cx="200" cy="437" rx="130" ry="25" fill="#ffb3c6" ${st()}/><ellipse cx="200" cy="437" rx="98" ry="17" fill="none" stroke="#fff8ee" stroke-width="3" stroke-dasharray="7 6"/>
  <ellipse cx="338" cy="426" rx="17" ry="14" fill="#d9c8ff" ${st(2.4)}/><circle cx="338" cy="404" r="13" fill="#d9c8ff" ${st(2.4)}/>
  <path d="M327 397L329 383L337 394ZM349 397L347 383L339 394Z" fill="#d9c8ff" ${st(2.2)}/>
  <circle cx="333" cy="404" r="1.8" fill="${P}"/><circle cx="343" cy="404" r="1.8" fill="${P}"/><circle cx="338" cy="409" r="2" fill="#ff6b81"/>
  ${hs("record", "record", "record", "Record player", [24, 394, 80, 42],
    `<rect x="26" y="404" width="76" height="30" rx="5" fill="#fff8ee" ${st()}/><circle cx="54" cy="410" r="14" fill="${P}"/><circle cx="54" cy="410" r="4.5" fill="#ff6b81"/><path d="M84 398L68 410" stroke="${P}" stroke-width="3" stroke-linecap="round"/><circle cx="90" cy="420" r="3" fill="#ffd86b" ${st(1.4)}/>`)}
  ${DARA}
  ${cartHS}
  ${hs("window", "window", "window", "Window", [24, 48, 116, 124])}
  ${hs("lamp", "lamp", "lamp", "Lamp", [322, 222, 54, 76])}
  ${hs("bear", "note", "bear", "Teddy bear", [68, 264, 36, 46])}
  ${hs("bunny", "note", "bunny", "Bunny", [102, 258, 28, 50])}
  ${hs("cat", "note", "cat", "Cat plushie", [318, 384, 40, 52])}
  ${hs("picture", "note", "picture", "Picture", [268, 14, 60, 38])}
  ${hs("drawer", "note", "drawer", "Drawer", [312, 292, 72, 54])}
  ${star("star-bed", "s_bed", 218, 22)}
  ${filmPoster(0, 314, 184, cfg)}
  ${hs("snack", "note", "snack", "Snack pack", [234, 412, 50, 60],
     `<g transform="translate(258 418) rotate(-8)"><path d="M-9 8V-2M-3 8V-6M3 8V-3M9 8V-5" stroke="#e0a877" stroke-width="3" stroke-linecap="round"/><path d="M-13 6H13L11 46H-11Z" fill="#ffd86b" ${st(2)}/><path d="M-13 6l3-4l3 4l3-4l3 4l3-4l3 4l3-4l3 4" fill="#ffd86b" ${st(2)}/><rect x="-9" y="20" width="18" height="12" rx="3" fill="#ff6b81" ${st(1.6)}/></g>`)}
  ${daraHS()}`;
}

/* ---------- 2. our spot ---------- */
function spot() {
  const cloud = (x, y, s) => `<g class="cld" transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="38" ry="14" fill="#fff8ee" ${st(2)}/><ellipse cx="-18" cy="-10" rx="18" ry="13" fill="#fff8ee" ${st(2)}/><ellipse cx="14" cy="-12" rx="22" ry="15" fill="#fff8ee" ${st(2)}/><ellipse cx="0" cy="2" rx="36" ry="12" fill="#fff8ee"/></g>`;
  return `
  <defs>
    <linearGradient id="sp-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9c8ff"/><stop offset=".55" stop-color="#ffc2d1"/><stop offset="1" stop-color="#ffe0a8"/></linearGradient>
    <radialGradient id="sp-glow"><stop offset="0" stop-color="#fff3b0" stop-opacity=".95"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient>
    <pattern id="sp-check" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="#fff8ee"/><rect width="11" height="11" fill="#ff9db0"/><rect x="11" y="11" width="11" height="11" fill="#ff9db0"/></pattern>
  </defs>
  <rect x="-800" y="-800" width="2000" height="1130" fill="url(#sp-sky)"/>
  <circle cx="300" cy="262" r="120" fill="url(#sp-glow)"/>
  <circle cx="300" cy="262" r="46" fill="#ffd86b" ${st()}/>
  ${cloud(96, 78, 1)}${cloud(300, 40, .8)}${cloud(40, 170, .6)}
  <path class="bird" d="M140 100q8-9 16 0q8-9 16 0" fill="none" ${st(2)}/><path class="bird b2" d="M190 76q6-7 12 0q6-7 12 0" fill="none" ${st(2)}/>
  <path d="M-200 340Q-60 250 100 292T260 300T460 276L460 346L-200 346Z" fill="#a8e6c8" ${st()}/>
  <rect x="-800" y="332" width="2000" height="1200" fill="#8fdca8"/>
  <path d="M-800 332H1200" stroke="${P}" stroke-width="2.5"/>
  <path d="M30 380l4-10l4 10M120 400l4-10l4 10M330 372l4-10l4 10M250 392l4-10l4 10M370 430l4-10l4 10M20 440l4-10l4 10" fill="none" stroke="#5fb987" stroke-width="2.4" stroke-linecap="round"/>
  <rect x="38" y="226" width="26" height="118" rx="6" fill="#b78f6e" ${st()}/>
  <path d="M48 250l-16-14M54 270l18-16" stroke="${P}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <circle cx="52" cy="204" r="52" fill="#7fd6a4" ${st()}/><circle cx="14" cy="240" r="34" fill="#7fd6a4" ${st()}/><circle cx="98" cy="236" r="34" fill="#7fd6a4" ${st()}/>
  <circle cx="40" cy="190" r="6" fill="#a8e6c8"/><circle cx="76" cy="214" r="5" fill="#a8e6c8"/><circle cx="22" cy="232" r="4" fill="#a8e6c8"/>
  <polygon points="92,424 308,424 336,470 64,470" fill="url(#sp-check)" ${st()}/>
  <rect x="264" y="436" width="40" height="26" rx="4" fill="#e0a877" ${st()}/><path d="M268 436Q284 410 300 436" fill="none" ${st()}/>
  <g stroke="#5fb987" stroke-width="3" stroke-linecap="round"><path d="M348 420V392M362 424V384M376 420V398"/></g>
  <circle cx="348" cy="388" r="8" fill="#ff6b81" ${st(2)}/><circle cx="362" cy="380" r="8" fill="#ffd86b" ${st(2)}/><circle cx="376" cy="394" r="8" fill="#d9c8ff" ${st(2)}/>
  ${hs("tree", "mem", "tree", "The tree", [8, 160, 112, 184])}
  ${hs("sun", "mem", "sunset", "Sunset", [250, 206, 100, 96])}
  ${hs("blanket", "mem", "grass", "Picnic blanket", [80, 424, 240, 46])}
  ${hs("basket", "note", "basket", "Basket", [260, 432, 48, 32])}
  ${hs("flowers", "note", "flowers", "Flowers", [338, 372, 48, 52])}
  ${hs("birds", "note", "birds", "Birds", [132, 66, 90, 44])}
  ${star("star-spot", "s_spot", 300, 24)}
  ${hs("spotcouple", "note", "spotcouple", "Two people on the grass", [108, 360, 122, 100],
     person(146, "", "#d9c8ff", true, 3, 100) + person(202, "", "#6f93c4", false, -3, 100))}
  ${hs("spotkinder", "note", "spotkinder", "A chocolate egg", [100, 452, 40, 40],
     `<g transform="translate(120 468)"><ellipse cx="9" cy="6" rx="8" ry="9" fill="#ffd86b" ${st(1.8)}/><path d="M9 1l1.500 3l3 .4l-2.300 2l.7 3l-2.900-1.700l-2.900 1.700l.7-3l-2.300-2l3-.4Z" fill="#ff6b81" stroke="${P}" stroke-width=".8"/><ellipse cx="-4" cy="2" rx="11" ry="14" fill="#8a5a3c" ${st(2)}/><path d="M-14 4q3-5 6 0q3 5 6 0q3-5 6 0" fill="none" stroke="#fff8ee" stroke-width="3"/></g>`)}
  ${hs("spotcola", "note", "spotcola", "A can of cola zero", [142, 446, 34, 48],
     `<g transform="translate(160 448)"><rect x="-8" y="2" width="16" height="30" rx="3.500" fill="#1d1d24" ${st(2)}/><rect x="-8" y="2" width="16" height="5" rx="2" fill="#c9ced8"/><rect x="-8" y="16" width="16" height="4" fill="#c0364b"/><text x="0" y="14" text-anchor="middle" font-family="Press Start 2P,monospace" font-size="3.500" fill="#fff8ee">ZERO</text><text x="0" y="28" text-anchor="middle" font-family="Press Start 2P,monospace" font-size="3" fill="#c9ced8">COLA</text></g>`)}
  ${hs("spotcigs", "note", "spotcigs", "A pack of Sobranie", [186, 454, 44, 36],
     `<g transform="translate(192 462) rotate(-6)"><rect x="0" y="0" width="34" height="22" rx="2.500" fill="#fff8ee" ${st(2)}/><rect x="1" y="7" width="32" height="3" fill="#ffd86b"/><text x="17" y="18" text-anchor="middle" font-family="Press Start 2P,monospace" font-size="3.400" fill="#3a2447">SOBRANIE</text><path d="M-7 5h5" stroke="#fff8ee" stroke-width="3" stroke-linecap="round"/></g>`)}
  ${hs("spotcrackers", "note", "spotcrackers", "Crackers", [238, 446, 40, 46],
     `<g transform="translate(258 450)"><path d="M-8 6V-4M-3 6V-8M3 6V-5M8 6V-7" stroke="#e0a877" stroke-width="3" stroke-linecap="round"/><path d="M-12 4H12L10 28H-10Z" fill="#ffd86b" ${st(2)}/><path d="M-12 4l3-4l3 4l3-4l3 4l3-4l3 4l3-4l3 4" fill="#ffd86b" ${st(2)}/><rect x="-8" y="13" width="16" height="9" rx="3" fill="#ff6b81" ${st(1.5)}/></g>`)}
  <g class="ffs"><circle class="ff" style="animation-delay:0s" cx="40" cy="300" r="2.6" fill="#fff3a0"/><circle class="ff" style="animation-delay:0.6s" cx="120" cy="350" r="2.6" fill="#fff3a0"/><circle class="ff" style="animation-delay:1.2s" cx="200" cy="320" r="2.6" fill="#fff3a0"/><circle class="ff" style="animation-delay:0.3s" cx="260" cy="380" r="2.6" fill="#fff3a0"/><circle class="ff" style="animation-delay:1.8s" cx="330" cy="330" r="2.6" fill="#fff3a0"/><circle class="ff" style="animation-delay:2.2s" cx="90" cy="410" r="2.6" fill="#fff3a0"/><circle class="ff" style="animation-delay:0.9s" cx="310" cy="300" r="2.6" fill="#fff3a0"/><circle class="ff" style="animation-delay:1.5s" cx="180" cy="260" r="2.6" fill="#fff3a0"/></g>
  `;
}

/* ---------- 3. game room ---------- */
function game(cfg) {
  const pad = (x, y, c) => `<g transform="translate(${x} ${y})"><rect width="48" height="28" rx="11" fill="${c}" ${st()}/><path d="M11 14h11M16.5 8.5v11" stroke="${P}" stroke-width="2.6" stroke-linecap="round"/><circle cx="34" cy="10" r="3.2" fill="${P}"/><circle cx="39.5" cy="17" r="3.2" fill="${P}"/></g>`;
  return `
  <defs>
    <pattern id="gm-wall" width="30" height="30" patternUnits="userSpaceOnUse"><rect width="30" height="30" fill="#d9c8ff"/><path d="M0 0H15V15H0ZM15 15H30V30H15Z" fill="#cdb9fa"/></pattern>
    <radialGradient id="gm-tv"><stop offset="0" stop-color="#b8e6ff" stop-opacity=".7"/><stop offset="1" stop-color="#b8e6ff" stop-opacity="0"/></radialGradient>
  </defs>
  <rect x="-800" y="-800" width="2000" height="1130" fill="url(#gm-wall)"/>
  <rect x="-800" y="322" width="2000" height="12" fill="#fff8ee" ${st()}/>
  ${floor(334, "#bda4ee", [368, 408, 452, 502])}
  <circle cx="200" cy="130" r="150" fill="url(#gm-tv)"/>
  <rect x="22" y="76" width="72" height="96" rx="4" fill="#fff8ee" ${st()}/><rect x="30" y="84" width="56" height="80" fill="#ffd1dc"/>
  <path d="M58 100l5 12 13 1-10 8 3 13-11-7-11 7 3-13-10-8 13-1z" fill="#fff8ee" ${st(1.8)}/><path d="M40 146h36" stroke="${P}" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M180 64L160 34M220 64L240 34" stroke="${P}" stroke-width="3" stroke-linecap="round"/>
  <rect x="112" y="64" width="176" height="132" rx="14" fill="#fff8ee" ${st()}/>
  <rect x="124" y="76" width="152" height="104" rx="10" fill="#b8e6ff" ${st(2)}/>
  <rect x="124" y="148" width="152" height="32" fill="#b8f0d8"/><path d="M124 148H276" stroke="${P}" stroke-width="2"/>
  <rect x="148" y="128" width="36" height="8" fill="#e0a877" ${st(1.6)}/><rect x="212" y="112" width="36" height="8" fill="#e0a877" ${st(1.6)}/>
  <rect x="156" y="136" width="10" height="12" fill="#ff6b81" ${st(1.6)}/><rect x="226" y="120" width="10" height="12" fill="#ffd86b" ${st(1.6)}/>
  <text x="136" y="94" font-family="'Press Start 2P',monospace" font-size="8" fill="${P}">P1</text><text x="244" y="94" font-family="'Press Start 2P',monospace" font-size="8" fill="${P}">P2</text>
  <path class="tvheart" d="M200 106l-8-8c-3-3 0-8 4-7c2 .5 3 2 4 3c1-1 2-2.500 4-3c4-1 7 4 4 7z" fill="#ff6b81" ${st(1.6)}/>
  <circle cx="262" cy="188" r="3" fill="#ff6b81"/><circle cx="272" cy="188" r="3" fill="#ffd86b"/>
  <rect x="100" y="196" width="200" height="44" rx="6" fill="#e0a877" ${st()}/><rect x="112" y="206" width="76" height="22" rx="3" fill="#f0c196" ${st(2)}/><rect x="212" y="206" width="76" height="22" rx="3" fill="#f0c196" ${st(2)}/>
  <rect x="324" y="110" width="64" height="224" rx="8" fill="#ff9db0" ${st()}/><rect x="320" y="104" width="72" height="26" rx="6" fill="#ffd86b" ${st()}/>
  <text x="356" y="122" text-anchor="middle" font-family="'Press Start 2P',monospace" font-size="7" fill="${P}">ARCADE</text>
  <rect x="334" y="140" width="44" height="42" rx="4" fill="#b8e6ff" ${st(2)}/><circle cx="356" cy="161" r="7" fill="#ff6b81" ${st(1.6)}/>
  <rect x="332" y="200" width="48" height="26" rx="5" fill="#d9c8ff" ${st(2)}/><circle cx="356" cy="213" r="6" fill="#3a2447"/><path d="M356 213V196" stroke="${P}" stroke-width="3"/><circle cx="356" cy="194" r="5" fill="#ff6b81" ${st(1.6)}/>
  <ellipse cx="200" cy="440" rx="140" ry="24" fill="#fff8ee" ${st()}/><ellipse cx="200" cy="440" rx="108" ry="16" fill="none" stroke="#ffb3c6" stroke-width="3" stroke-dasharray="7 6"/>
  <path d="M28 440Q22 380 74 372Q126 380 120 440Z" fill="#b8f0d8" ${st()}/><path d="M276 440Q272 386 324 376Q374 386 372 440Z" fill="#ff9db0" ${st()}/>
  ${DARA}
  ${pad(88, 446, "#ff6b81")}${pad(262, 446, "#b8f0d8")}
  ${hs("tv", "tv", "tv", "TV", [112, 64, 176, 132])}
  ${hs("tvcard", "mem", "card_date", "Something under the TV", [104, 226, 44, 56],
     `<g class="peekcard"><g transform="translate(126 236) rotate(-7)"><rect x="-13" y="-4" width="26" height="34" rx="2" fill="#fff8ee" ${st(2)}/><path d="M-7 8h14M-7 14h14" stroke="${P}" stroke-opacity=".4" stroke-width="2" stroke-linecap="round"/><path d="M0 26l-4-4c-2-2 0-4 2-3c1 .3 2 1 2 2c0-1 1-1.700 2-2c2-1 4 1 2 3z" fill="#ff6b81" ${st(1)}/></g></g>`)}
  ${hs("arcade", "catch", "arcade", "Arcade machine", [324, 104, 66, 230])}
  ${hs("bag1", "note", "bag1", "Mint beanbag", [24, 366, 100, 80])}
  ${hs("bag2", "note", "bag2", "Coral beanbag", [274, 372, 100, 76])}
  ${hs("ctrl1", "mem", "controllers", "Controller", [84, 440, 58, 38])}
  ${hs("ctrl2", "mem", "controllers", "Controller", [258, 440, 58, 38])}
  ${star("star-game", "s_game", 58, 124)}
  ${filmPoster(1, 296, 232, cfg)}
  ${card("game", 52, 196)}
  ${hs("mlbb", "note", "mlbb", "Her phone", [12, 276, 80, 82],
     `<g transform="translate(14 292)"><rect x="0" y="34" width="76" height="8" rx="3" fill="#e0a877" ${st(2)}/><rect x="8" y="42" width="6" height="16" fill="#b78f6e"/><rect x="62" y="42" width="6" height="16" fill="#b78f6e"/>` +
     `<g transform="rotate(-12 36 22)"><rect x="22" y="-4" width="30" height="46" rx="6" fill="${P}" ${st(2)}/><rect x="26" y="1" width="22" height="34" rx="3" fill="#7fd0ff"/><path d="M31 8l12 14M43 8L31 22" stroke="#fff8ee" stroke-width="2.4" stroke-linecap="round"/></g></g>`)}
  ${daraHS()}`;
}

/* ---------- 4. the balcony at night ---------- */
/* one standing figure in profile, facing +x (the second one is mirrored); hands meet in the middle, smoke rises from the cigarette */
function balconyFigure(kind) {
  const her = kind === "her", sy = her ? 308 : 300;
  const sleeve = her ? "var(--d-sweater,#d9c8ff)" : "#6f93c4";
  const arm = (d, w, c) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${c.startsWith("var") ? ` style="stroke:${c}"` : ""}/>`;
  const armPair = d => arm(d, 14.5, P) + (her ? `<path d="${d}" fill="none" style="stroke:${sleeve}" stroke-width="9.5" stroke-linecap="round" stroke-linejoin="round"/>` : arm(d, 9.5, sleeve));
  const joined = `M8 ${sy} Q34 ${sy + 28} 59 342`;
  const cig = `M-2 ${sy} L22 ${sy + 20} L32 289`;
  const body = her
    ? `<path d="M-30 246C-46 268-44 304-32 326L-6 318Z" fill="#2a1a38" ${st(2.2)}/>
       <rect x="-8" y="400" width="13" height="30" rx="5" fill="#ffe3d0" ${st(2.2)}/><rect x="7" y="400" width="13" height="30" rx="5" fill="#ffe3d0" ${st(2.2)}/>
       <ellipse cx="0" cy="432" rx="16" ry="6.5" fill="#ff6b81" ${st(2.2)}/><ellipse cx="16" cy="432" rx="16" ry="6.5" fill="#ff6b81" ${st(2.2)}/>
       <rect x="-6" y="284" width="12" height="18" fill="#ffe3d0" ${st(2.2)}/>
       <path d="M-26 300Q0 291 26 300L40 404Q0 417-40 404Z" style="fill:var(--d-sweater,#d9c8ff)" ${st()}/>
       <path d="M-38 396Q0 409 38 396" fill="none" stroke="#fff8ee" stroke-width="3" stroke-dasharray="6 5"/>`
    : `<rect x="-14" y="388" width="14" height="42" rx="5" fill="#26304a" ${st(2.2)}/><rect x="2" y="388" width="14" height="42" rx="5" fill="#26304a" ${st(2.2)}/>
       <ellipse cx="0" cy="432" rx="16" ry="6.5" fill="#f4f0ea" ${st(2.2)}/><ellipse cx="16" cy="432" rx="16" ry="6.5" fill="#f4f0ea" ${st(2.2)}/>
       <rect x="-6" y="278" width="12" height="20" fill="#ffe3d0" ${st(2.2)}/>
       <path d="M-30 294Q0 282 30 294L36 400H-36Z" fill="#6f93c4" ${st()}/><path d="M-12 292Q0 306 12 292" fill="none" stroke="${P}" stroke-width="2.4"/>`;
  const head = her
    ? `<circle cx="2" cy="254" r="34" fill="#ffe3d0" ${st()}/><circle cx="37" cy="262" r="3.4" fill="#ffe3d0" ${st(1.8)}/>
       <path d="M-34 254C-38 210 36 206 38 250C28 238 12 232 0 238C-12 228-26 236-34 254Z" fill="#2a1a38" ${st()}/>
       <ellipse cx="24" cy="257" rx="4.5" ry="7" fill="#2a1a38"/><circle cx="25.500" cy="254" r="1.800" fill="#fff"/><ellipse cx="18" cy="268" rx="6" ry="3.400" fill="#ff6b81" opacity=".4"/>
       <path d="M27 272Q30 274 33 272" fill="none" stroke="${P}" stroke-width="1.800" stroke-linecap="round"/>
       <g transform="rotate(-22 22 232)"><rect x="12" y="229" width="20" height="7" rx="3.500" style="fill:var(--d-ribbon,#ff6b81)" ${st(1.8)}/></g>`
    : `<circle cx="2" cy="244" r="32" fill="#ffe3d0" ${st()}/><circle cx="35" cy="251" r="3.400" fill="#ffe3d0" ${st(1.8)}/>
       <path d="M-30 242C-34 206 34 204 36 240C26 228 12 224 0 230C-12 226-24 232-30 242Z" fill="#1a1426" ${st()}/>
       <ellipse cx="22" cy="246" rx="4.200" ry="6.500" fill="#2a1a38"/><circle cx="23.500" cy="243.500" r="1.700" fill="#fff"/>
       <path d="M25 261Q28 263 31 261" fill="none" stroke="${P}" stroke-width="1.800" stroke-linecap="round"/>`;
  const smoke = [[0, 5, 9, 0], [1.1, 4, -6, 1], [2.2, 6, 14, 2], [3.3, 4.5, 2, 3]].map(([d, r, dx]) =>
    `<circle class="smk" style="--dx:${dx}px;animation-delay:${d}s" cx="43" cy="262" r="${r}" fill="#f3eefa"/>`).join("");
  return `${body}${armPair(joined)}${head}${armPair(cig)}
    <circle cx="34" cy="285" r="5.600" fill="#ffe3d0" ${st(2)}/><circle cx="60" cy="342" r="6" fill="#ffe3d0" ${st(2)}/>
    <path d="M36 281L42 267" stroke="#fff8ee" stroke-width="3.400" stroke-linecap="round"/><path d="M41.500 268.500L43 265" stroke="#ff9d4a" stroke-width="3.400" stroke-linecap="round"/>
    <circle class="tw" cx="43.200" cy="264.600" r="3.400" fill="#ff9d4a" opacity=".55"/>
    ${smoke}`;
}

function night(cfg) {
  const sk = [...Array(46)].map((_, i) => `<circle class="tw" style="animation-delay:${(i % 8) * .33}s" cx="${(i * 71) % 420 - 10}" cy="${-34 + (i * 41) % 250}" r="${i % 4 ? 1.2 : 2}" fill="#fff3c4"/>`).join("");
  const city = (arr, c, wc) => arr.map(([x, y, w], i) => `<rect x="${x}" y="${y}" width="${w}" height="${340 - y}" fill="${c}"/>` +
    [0, 1, 2, 3, 4, 5, 6].map(r => y + 14 + r * 22 < 330 ? [0, 1, 2].map(cc => ((i + r + cc) % 3 ? `<rect x="${x + 7 + cc * 13}" y="${y + 14 + r * 22}" width="6" height="9" fill="${wc}" opacity=".85"/>` : "")).join("") : "").join("")).join("");
  const far = [[-20, 250, 46], [26, 220, 40], [66, 262, 52], [118, 236, 44], [162, 256, 50], [212, 226, 40], [252, 262, 46], [298, 214, 50], [348, 244, 44], [392, 228, 40]];
  const near = [[-10, 282, 60], [52, 262, 48], [100, 290, 56], [156, 272, 44], [200, 296, 60], [260, 268, 48], [308, 288, 56], [364, 262, 54]];
  const bokeh = [[40, 318, 7], [120, 326, 5], [188, 320, 8], [268, 328, 6], [330, 322, 7], [378, 330, 5]].map(([x, y, r], i) => `<circle class="tw" style="animation-delay:${i * .4}s" cx="${x}" cy="${y}" r="${r}" fill="${i % 2 ? "#ffd86b" : "#ff9db0"}" opacity=".55"/>`).join("");
  const bars = [...Array(27)].map((_, i) => `<rect x="${-30 + i * 17}" y="354" width="4" height="46" fill="#4a3f7a"/>`).join("");
  const bulbs = [[22, 40, "#ff6b81"], [70, 52, "#ffd86b"], [118, 56, "#b8f0d8"], [166, 46, "#ff9db0"], [214, 38, "#ffd86b"], [262, 48, "#b8e6ff"], [310, 54, "#ff6b81"], [358, 44, "#ffd86b"]]
    .map(([x, y, c], i) => `<circle class="tw" style="animation-delay:${(i * .5).toFixed(2)}s" cx="${x}" cy="${y}" r="5" fill="${c}" ${st(1.4)}/>`).join("");
  return `
  <defs>
    <linearGradient id="bl-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f1238"/><stop offset=".55" stop-color="#2a2a70"/><stop offset="1" stop-color="#8a5a9c"/></linearGradient>
    <radialGradient id="bl-moon"><stop offset="0" stop-color="#fff3c4" stop-opacity=".55"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient>
    <radialGradient id="bl-lan"><stop offset="0" stop-color="#ffd86b" stop-opacity=".8"/><stop offset="1" stop-color="#ffd86b" stop-opacity="0"/></radialGradient>
  </defs>
  <rect x="-800" y="-800" width="2000" height="1140" fill="url(#bl-sky)"/>
  ${sk}
  <circle cx="92" cy="72" r="70" fill="url(#bl-moon)"/>
  ${hs("nwindow", "mem", "stargaze", "The sky", [36, 18, 112, 110],
     `<circle cx="92" cy="72" r="32" fill="#fff3c4" ${st()}/><circle cx="104" cy="63" r="27" fill="#2a2a70"/>`)}
  ${city(far, "#2c2c6a", "#ffd86b")}${city(near, "#1c1c4a", "#ffe9a0")}
  ${hs("clock", "note", "clock", "A clock tower", [292, 196, 60, 70],
     `<g transform="translate(322 228)"><circle r="14" fill="#fff8ee" ${st(2)}/><path d="M0 -8V0H6" fill="none" stroke="${P}" stroke-width="2.200" stroke-linecap="round"/><circle r="1.600" fill="#ff6b81"/></g>`)}
  ${bokeh}
  <path d="M-20 330H420V352H-20Z" fill="#241f55"/>
  <rect x="-40" y="344" width="480" height="10" rx="4" fill="#5b4f93" ${st(2)}/>${bars}
  <rect x="-40" y="398" width="480" height="8" fill="#5b4f93" ${st(2)}/>
  ${floor(406, "#2d2548", [430, 462, 496])}
  <path d="M-20 24Q100 62 200 28T420 28" fill="none" stroke="#8f86a0" stroke-width="2"/>${bulbs}
  ${hs("lights", "note", "lights", "String lights", [0, 20, 400, 52])}
  ${card("night", 352, 46)}
  ${star("star-night", "s_night", 250, 108)}
  <circle cx="44" cy="392" r="54" fill="url(#bl-lan)"/>
  <rect x="14" y="394" width="64" height="8" rx="4" fill="#5b4f93" ${st(2)}/><rect x="42" y="402" width="8" height="30" fill="#4a3f7a" ${st(2)}/><ellipse cx="46" cy="434" rx="22" ry="5" fill="#4a3f7a" ${st(2)}/>
  ${hs("phone", "mem", "drafts", "Phone", [16, 372, 40, 26],
     `<g transform="translate(22 384) rotate(-8)"><rect width="30" height="14" rx="3" fill="#b8e6ff" ${st(2)}/><path d="M4 7h14" stroke="${P}" stroke-width="2" stroke-linecap="round"/></g>`)}
  ${hs("nlamp", "note", "nightlamp", "A lantern", [54, 360, 34, 40],
     `<g transform="translate(70 380)"><rect x="-8" y="-8" width="16" height="18" rx="3" fill="#ffd86b" ${st(2)}/><path d="M-4-8Q0-16 4-8" fill="none" ${st(2)}/></g>`)}
  ${hs("balconychair", "note", "balconychair", "A chair", [318, 330, 76, 108],
     `<rect x="326" y="352" width="58" height="10" rx="4" fill="#7a5b44" ${st(2.2)}/><rect x="322" y="316" width="8" height="120" fill="#7a5b44" ${st(2.2)}/><rect x="380" y="316" width="8" height="120" fill="#7a5b44" ${st(2.2)}/><rect x="322" y="316" width="66" height="8" rx="3" fill="#7a5b44" ${st(2.2)}/><rect x="330" y="360" width="50" height="8" rx="3" fill="#7a5b44" ${st(2.2)}/>`)}
  ${hs("hoodie", "note", "hoodie", "Black hoodie", [326, 322, 60, 64],
     `<g transform="translate(356 326)"><path d="M-12 0Q0 8 12 0L26 18L18 26L12 22V58H-12V22L-18 26L-26 18Z" fill="#1c1c26" ${st(2)}/></g>`)}
  <ellipse cx="120" cy="437" rx="40" ry="6" fill="${P}" opacity=".3"/><ellipse cx="262" cy="437" rx="40" ry="6" fill="${P}" opacity=".3"/>
  <g transform="translate(120 0) rotate(6 0 437)">${balconyFigure("her")}</g>
  <g transform="translate(262 0) scale(-1 1) rotate(6 0 437)">${balconyFigure("him")}</g>
  ${hs("balconycouple", "note", "balconycouple", "Two people on the balcony", [72, 196, 240, 246])}`;
}

/* ---------- 5. memory attic ---------- */
function attic(cfg) {
  const ph = cfg.photos || [];
  const ts = [.1, .26, .42, .58, .74, .9], rot = [-5, 3, -3, 4, -4, 3];
  const polaroids = ts.map((t, i) => {
    const x = Math.round(400 * t), y = Math.round(62 + 116 * t * (1 - t)) + 4;
    const src = ph[i] ? ph[i].src : "";
    const art = `<g transform="translate(${x} ${y}) rotate(${rot[i]})"><path d="M0 -8V0" stroke="${P}" stroke-width="2"/>` +
      `<rect x="-22" y="0" width="44" height="56" fill="#fff8ee" ${st(2)}/><rect x="-18" y="4" width="36" height="36" fill="#ffd1dc"/>` +
      `<path d="M0 30l-9-9c-3-4 0-9 5-8c2 .5 3 2 4 3c1-1 2-2.500 4-3c5-1 8 4 5 8z" fill="#ff6b81" ${st(1.4)}/>` +
      (src ? `<image href="${src}" x="-18" y="4" width="36" height="36" preserveAspectRatio="xMidYMid slice"/>` : "") +
      `<rect x="-18" y="4" width="36" height="36" fill="none" stroke="${P}" stroke-width="1.4"/></g>`;
    return hs("photo-" + i, "photo", i, "Photo " + (i + 1), [x - 25, y - 8, 50, 66], art);
  }).join("");
  return `
  <defs>
    <linearGradient id="at-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b0" stop-opacity=".75"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></linearGradient>
    <radialGradient id="at-lant"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".9"/><stop offset="1" stop-color="#ffe9a0" stop-opacity="0"/></radialGradient>
  </defs>
  <rect x="-800" y="-800" width="2000" height="1130" fill="#e8c39e"/>
  <path d="${[...Array(40)].map((_, i) => `M${-100 + i * 28} -800V330`).join("")}" stroke="${P}" stroke-opacity=".12" stroke-width="2"/>
  <rect x="-800" y="-60" width="2000" height="44" fill="#b78f6e" ${st()}/>
  <path d="M-30 -16L120 76M430 -16L280 76" stroke="${P}" stroke-width="18" stroke-linecap="round"/><path d="M-30 -16L120 76M430 -16L280 76" stroke="#b78f6e" stroke-width="13" stroke-linecap="round"/>
  <rect x="-800" y="322" width="2000" height="12" fill="#b78f6e" ${st()}/>
  ${floor(334, "#d9a273", [368, 408, 452, 502])}
  <circle cx="344" cy="206" r="40" fill="#fff8ee" ${st()}/><circle cx="344" cy="206" r="32" fill="#b8e6ff"/><path d="M344 174V238M312 206H376" stroke="#fff8ee" stroke-width="5"/>
  <polygon points="318,236 370,236 330,334 220,334" fill="url(#at-beam)"/>
  <path d="M0 62Q200 120 400 62" fill="none" stroke="${P}" stroke-width="2"/>
  <path d="M252 -16V22" stroke="${P}" stroke-width="2.4"/><circle cx="252" cy="40" r="40" fill="url(#at-lant)"/>
  <rect x="240" y="22" width="24" height="34" rx="6" fill="#ffd86b" ${st()}/><path d="M240 34H264M240 44H264" stroke="${P}" stroke-width="1.6"/>
  <rect x="300" y="360" width="76" height="76" rx="4" fill="#e0a877" ${st()}/><path d="M338 360V436" stroke="#f0c196" stroke-width="8"/>
  <rect x="312" y="304" width="56" height="56" rx="4" fill="#f0c196" ${st()}/><path d="M340 304V360" stroke="#e0a877" stroke-width="7"/>
  <path d="M24 386V366Q24 344 50 344H102Q128 344 128 366V386Z" fill="#c99a70" ${st()}/><rect x="24" y="386" width="104" height="52" rx="6" fill="#b78f6e" ${st()}/>
  <path d="M48 344V438M104 344V438" stroke="${P}" stroke-width="3"/><rect x="66" y="372" width="20" height="26" rx="4" fill="#ffd86b" ${st()}/><circle cx="76" cy="384" r="3" fill="${P}"/>
  <ellipse cx="200" cy="437" rx="120" ry="22" fill="#fff8ee" fill-opacity=".7" ${st()}/>
  ${DARA}
  ${polaroids}
  ${hs("chest", "chest", "chest", "Chest", [24, 344, 104, 94])}
  ${hs("boxes", "note", "boxes", "Boxes", [300, 304, 76, 134])}
  ${hs("lantern", "note", "lantern", "Lantern", [234, 18, 36, 42])}
  ${star("star-att1", "s_att1", 160, 30)}
  ${star("star-att2", "s_att2", 340, 286)}
  ${card("attic", 56, 248)}
  ${daraHS()}`;
}


/* ---------- 6. secret star room (opens when all six stars are found) ---------- */
function starroom() {
  const sk = [...Array(34)].map((_, i) => { const x = (i * 97) % 400, y = -30 + (i * 53) % 330; return `<circle class="tw" style="animation-delay:${(i % 7) * .35}s" cx="${x}" cy="${y}" r="${i % 3 ? 1.4 : 2.2}" fill="#fff3c4"/>`; }).join("");
  return `
  <defs>
    <linearGradient id="sr-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14183f"/><stop offset=".6" stop-color="#3a2f78"/><stop offset="1" stop-color="#7a5fb8"/></linearGradient>
    <radialGradient id="sr-moon"><stop offset="0" stop-color="#fff3c4" stop-opacity=".8"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient>
  </defs>
  <rect x="-800" y="-800" width="2000" height="1250" fill="url(#sr-sky)"/>
  ${sk}
  <circle cx="300" cy="86" r="80" fill="url(#sr-moon)"/>
  <circle cx="300" cy="86" r="38" fill="#fff3c4" ${st()}/><circle cx="314" cy="76" r="33" fill="#3a2f78"/>
  <path d="M-800 360C-600 330-500 372-300 350S50 332 200 352S520 330 800 360V900H-800Z" fill="#e9dcff" ${st()}/>
  <path d="M-800 410C-500 390-300 428 0 404S420 392 800 414V900H-800Z" fill="#cdbfee" ${st()}/>
  ${floor(452, "#b9a6e6", [])}
  <g transform="translate(70 0)"><path d="M0 368L-26 440M0 368L26 440M0 368V440" stroke="${P}" stroke-width="5" stroke-linecap="round"/>
    <g transform="rotate(-32 0 368)"><rect x="-12" y="300" width="24" height="76" rx="8" fill="#ff9db0" ${st()}/><rect x="-16" y="292" width="32" height="14" rx="5" fill="#ffd86b" ${st()}/><rect x="-9" y="372" width="18" height="12" rx="3" fill="#d9c8ff" ${st(2)}/></g></g>
  <g transform="translate(332 0)"><rect x="-4" y="296" width="8" height="80" fill="#b78f6e" ${st(2)}/>
    <rect x="-34" y="252" width="68" height="50" rx="22" fill="#ff9db0" ${st()}/><rect x="-34" y="276" width="68" height="26" fill="#ff9db0" ${st()}/>
    <rect x="-18" y="268" width="36" height="6" rx="3" fill="${P}"/><path d="M26 252V232h14v10h-14" fill="#ffd86b" ${st(2)}/></g>
  <g transform="translate(330 0)"><rect x="-30" y="408" width="60" height="30" rx="6" fill="#b78f6e" ${st()}/>
    <rect x="-24" y="372" width="48" height="40" rx="5" fill="#ffd86b" ${st()}/><path d="M0 372V412" stroke="${P}" stroke-width="2"/>
    <path d="M-12 388h-6M12 388h6M-12 396h-6M12 396h6" stroke="${P}" stroke-width="2"/></g>
  ${DARA}
  ${card("star1", 56, 168)}
  ${card("star2", 124, 96)}
  ${hs("board", "thennow", "board", "Then and now board", [158, 18, 98, 84],
     `<g transform="translate(207 0)"><path d="M-30 18V2M30 18V2" stroke="${P}" stroke-width="2"/><rect x="-46" y="18" width="92" height="76" rx="6" fill="#b78f6e" ${st()}/><rect x="-38" y="26" width="34" height="60" fill="#fff8ee" ${st(1.6)}/><rect x="4" y="26" width="34" height="60" fill="#fff3b0" ${st(1.6)}/><text x="-21" y="38" text-anchor="middle" font-family="Press Start 2P,monospace" font-size="6" fill="${P}">THEN</text><text x="21" y="38" text-anchor="middle" font-family="Press Start 2P,monospace" font-size="6" fill="${P}">NOW</text><path d="M-33 48h24M-33 56h24M-33 64h18M9 48h24M9 56h24M9 64h18" stroke="${P}" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/></g>`)}
  ${hs("telescope", "mem", "wish", "Telescope", [34, 288, 74, 156])}
  ${hs("moon", "note", "moon", "The moon", [258, 44, 84, 84])}
  ${hs("mailbox", "mailbox", "mailbox", "Mailbox", [292, 226, 82, 120])}
  ${hs("book", "stickers", "book", "Sticker book", [296, 368, 70, 74])}
  ${daraHS()}`;
}

/* two seated people, seen from behind (used in "Where we met" and "Our spot") */
const person = (cx, hair, top, long, lean, dy = 0) => {
  const fillTop = top === "#d9c8ff" ? 'style="fill:var(--d-sweater,#d9c8ff)"' : `fill="${top}"`;
  return `<g transform="translate(${cx} ${dy}) rotate(${lean} 0 330)">
    <rect x="-22" y="298" width="44" height="58" rx="16" ${fillTop} ${st()}/>
    <circle cx="0" cy="272" r="22" fill="#ffe3d0" ${st()}/>
    ${long ? `<path d="M-24 270C-26 244 26 244 24 270L28 322Q0 332-28 322Z" fill="#1a1426" ${st()}/>` : `<path d="M-22 270C-24 246 24 246 22 270C12 262-12 262-22 270Z" fill="#1a1426" ${st()}/>`}</g>`;
};

/* ---------- the place where it started (real photo goes on the shop sign) ---------- */
function meet(cfg) {
  const pp = cfg.placePhoto || {};
  const bl = [[-60,150,46,190],[-6,110,56,230],[300,90,40,250],[350,140,70,200]].map(([x,y,w,h],i)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${i%2?"#2a2552":"#342d63"}"/>` + [0,1,2,3,4].map(r=>`<rect x="${x+8}" y="${y+14+r*30}" width="9" height="12" fill="${(r+i)%3?"#ffd86b":"#4a4380"}"/><rect x="${x+w-18}" y="${y+14+r*30}" width="9" height="12" fill="${(r+i)%2?"#4a4380":"#ffd86b"}"/>`).join("")).join("");
  const tws = [...Array(16)].map((_,i)=>`<circle class="tw" style="animation-delay:${(i%6)*.4}s" cx="${(i*83)%400}" cy="${-30+(i*47)%150}" r="${i%3?1.3:2}" fill="#fff3c4"/>`).join("");
  return `
  <defs>
    <linearGradient id="mt-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#171a45"/><stop offset=".55" stop-color="#4a3b86"/><stop offset="1" stop-color="#e49aa8"/></linearGradient>
    <radialGradient id="mt-lamp"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".85"/><stop offset="1" stop-color="#ffe9a0" stop-opacity="0"/></radialGradient>
  </defs>
  <rect x="-800" y="-800" width="2000" height="1130" fill="url(#mt-sky)"/>
  ${tws}${bl}
  <rect x="262" y="14" width="150" height="320" fill="#efe3f6" ${st()}/>
  <rect x="250" y="8" width="170" height="16" rx="4" fill="#ff9db0" ${st()}/>
  ${hs("placephoto", "placephoto", "place", "The place", [270, 36, 104, 90],
     `<rect x="274" y="40" width="96" height="80" rx="4" fill="#fff8ee" ${st(2.5)}/><rect x="280" y="46" width="84" height="68" fill="#ffd1dc"/><path d="M322 100l-17-17c-6-6 0-15 9-13c4 1 6 4 8 6c2-2 4-5 8-6c9-2 15 7 9 13z" fill="#ff6b81" ${st(1.6)}/>` +
     (pp.src ? `<image href="${pp.src}" x="280" y="46" width="84" height="68" preserveAspectRatio="xMidYMid slice"/>` : "") + `<rect x="280" y="46" width="84" height="68" fill="none" stroke="${P}" stroke-width="1.6"/>`)}
  <rect x="-800" y="334" width="2000" height="1200" fill="#7b74a8"/>
  <rect x="-800" y="334" width="2000" height="10" fill="#a29bc9" ${st(2)}/>
  <path d="M-800 400H1200M-800 452H1200" stroke="${P}" stroke-opacity=".18" stroke-width="2"/>
  <circle cx="62" cy="112" r="96" fill="url(#mt-lamp)"/>
  ${hs("streetlamp", "note", "streetlamp", "Street lamp", [38, 84, 50, 256],
     `<rect x="58" y="120" width="8" height="222" fill="#3a3550" ${st(2)}/><rect x="44" y="98" width="36" height="24" rx="8" fill="#ffe9a0" ${st(2.5)}/>`)}
  <rect x="96" y="352" width="208" height="14" rx="5" fill="#b78f6e" ${st()}/>
  <rect x="96" y="312" width="208" height="30" rx="6" fill="#b78f6e" ${st()}/><path d="M96 327H304" stroke="${P}" stroke-opacity=".4" stroke-width="2"/>
  <rect x="108" y="366" width="10" height="38" fill="#7a5b44" ${st(2)}/><rect x="282" y="366" width="10" height="38" fill="#7a5b44" ${st(2)}/>
  ${hs("couple", "note", "couple", "Two people on a bench", [140, 246, 130, 170],
     `<rect x="154" y="366" width="14" height="46" rx="5" fill="${P}"/><rect x="178" y="366" width="14" height="46" rx="5" fill="${P}"/><rect x="214" y="366" width="14" height="46" rx="5" fill="${P}"/><rect x="238" y="366" width="14" height="46" rx="5" fill="${P}"/>` +
     person(176, "", "#d9c8ff", true, 4) + person(232, "", "#6f93c4", false, -2))}
  ${hs("flowerbench", "note", "flowerbench", "A flower", [98, 314, 42, 40],
     `<g transform="translate(116 350)"><path d="M0 0L-4-26" stroke="#5fb987" stroke-width="3" stroke-linecap="round"/><circle cx="-5" cy="-32" r="8" fill="#ff6b81" ${st(2)}/><circle cx="-5" cy="-32" r="3" fill="#ffd86b"/></g>`)}
  ${hs("cigs", "note", "cigs", "A pack", [262, 332, 44, 38],
     `<g transform="translate(272 348)"><rect x="0" y="-6" width="20" height="16" rx="2" fill="#fff8ee" ${st(1.8)}/><rect x="1" y="0" width="18" height="2.500" fill="#ffd86b"/><path d="M24 4h12" stroke="#fff8ee" stroke-width="3" stroke-linecap="round"/><path d="M34 4h2" stroke="#ff9d4a" stroke-width="3" stroke-linecap="round"/></g>`)}
  ${hs("gift", "note", "gift", "A gift box", [308, 386, 62, 58],
     `<g transform="translate(316 394)"><rect x="0" y="12" width="46" height="36" rx="3" fill="#ffd1dc" ${st()}/><rect x="-3" y="6" width="52" height="12" rx="3" fill="#ff9db0" ${st()}/><path d="M23 6V48" stroke="#ff6b81" stroke-width="5"/><path d="M23 6Q8-12 10 2Q12 8 23 6Q34 8 36 2Q38-12 23 6" fill="#ff6b81" ${st(1.8)}/></g>`)}
  ${card("meet", 292, 178)}
  ${card("job", 344, 178)}`;
}

/* ---------- her room: black walls, red light, a ceiling of soft toys ---------- */
function herroom(cfg) {
  const R = "#c0364b", K = "#17141f";
  const toy = (id, ref, label, x, y, art) => `<path d="M${x} -2V${y - 22}" stroke="#7a6684" stroke-width="2"/>` + hs(id, "note", ref, label, [x - 24, y - 24, 48, 52], `<g transform="translate(${x} ${y})">${art}</g>`);
  const lights = [...Array(9)].map((_, i) => `<circle class="tw" style="animation-delay:${(i % 4) * .4}s" cx="${16 + i * 46}" cy="${22 + Math.sin(i) * 10}" r="3.4" fill="${i % 2 ? "#ff6b81" : "#ffd86b"}"/>`).join("");
  const card = (x, y, c, n) => hs("pc" + n, "postcard", String(n), "A postcard", [x - 3, y - 2, 34, 28],
    `<g transform="translate(${x} ${y}) rotate(${n === 1 ? -4 : n === 0 ? 5 : -2})"><rect width="30" height="22" rx="2" fill="${c}" ${st(1.8)}/><rect x="19" y="3" width="8" height="8" fill="#fff8ee" ${st(1)}/><path d="M4 13h13M4 17h10" stroke="${P}" stroke-opacity=".45" stroke-width="1.6" stroke-linecap="round"/></g>`);
  return `
  <defs>
    <pattern id="hr-wall" width="38" height="38" patternUnits="userSpaceOnUse"><rect width="38" height="38" fill="${K}"/><path d="M0 0V38" stroke="#251a2c" stroke-width="3"/></pattern>
    <radialGradient id="hr-glow"><stop offset="0" stop-color="#ff4a62" stop-opacity=".55"/><stop offset="1" stop-color="#ff4a62" stop-opacity="0"/></radialGradient>
    <linearGradient id="hr-beam" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffd8d8" stop-opacity=".7"/><stop offset="1" stop-color="#ffd8d8" stop-opacity=".12"/></linearGradient>
  </defs>
  <rect x="-800" y="-800" width="2000" height="1134" fill="url(#hr-wall)"/>
  <rect x="-800" y="-800" width="2000" height="798" fill="#0e0c14"/>
  <rect x="-20" y="-14" width="440" height="12" fill="#4a1f2c" ${st(2)}/><rect x="-20" y="-30" width="440" height="8" fill="#2a1a2e"/>
  <circle cx="200" cy="230" r="230" fill="url(#hr-glow)"/>
  <path d="M-20 22Q100 52 200 24T420 24" fill="none" stroke="#7a6684" stroke-width="2"/>${lights}
  ${toy("toybear", "toybear", "A hanging bear", 62, 40, `<circle cx="-12" cy="-14" r="7" fill="#b78f6e" ${st(2)}/><circle cx="12" cy="-14" r="7" fill="#b78f6e" ${st(2)}/><circle r="16" cy="0" fill="#b78f6e" ${st(2.4)}/><circle cx="-6" cy="-2" r="2" fill="${P}"/><circle cx="6" cy="-2" r="2" fill="${P}"/><ellipse cy="6" rx="6" ry="4" fill="#e8c9a8"/>`)}
  ${toy("toybunny", "toybunny", "A hanging bunny", 170, 96, `<ellipse cx="-7" cy="-24" rx="5" ry="14" fill="#fff8ee" ${st(2)}/><ellipse cx="7" cy="-24" rx="5" ry="14" fill="#fff8ee" ${st(2)}/><circle r="15" fill="#fff8ee" ${st(2.4)}/><circle cx="-5" cy="-2" r="2" fill="${P}"/><circle cx="5" cy="-2" r="2" fill="${P}"/><circle cy="4" r="2" fill="#ff9db0"/>`)}
  ${toy("toycat", "toycat", "A hanging black cat", 252, 66, `<path d="M-15 -8L-12 -24L-2 -14ZM15 -8L12 -24L2 -14Z" fill="#26222f" ${st(2)}/><circle r="16" fill="#26222f" ${st(2.4)}/><circle cx="-6" cy="-2" r="3" fill="${R}"/><circle cx="6" cy="-2" r="3" fill="${R}"/><path d="M-2 5H2" stroke="#ff9db0" stroke-width="2" stroke-linecap="round"/>`)}
  ${toy("toystar", "toystar", "A hanging star", 340, 104, `<polygon points="0,-18 5,-6 18,-5 8,3 11,16 0,9 -11,16 -8,3 -18,-5 -5,-6" fill="#ffd86b" ${st(2.2)}/>`)}
  ${toy("toyheart", "toyheart", "A hanging heart", 204, 22, `<path d="M0 14L-14 0C-22-8-12-20 0-10C12-20 22-8 14 0Z" fill="${R}" ${st(2.2)}/>`)}
  ${hs("poster", "note", "poster", "Poster", [10, 74, 90, 146],
     `<g transform="translate(55 146)"><rect x="-42" y="-70" width="84" height="140" fill="#0d0d14" ${st(2.5)}/><circle cx="0" cy="-8" r="30" fill="#252533"/><path d="M-42 34Q0-22 42 34V70H-42Z" fill="#06060b"/><path d="M-42 30H42" stroke="${R}" stroke-width="2.5"/><path d="M-22 4V-2M0 6V-6M18 2V-4" stroke="#3a3a4c" stroke-width="3"/>` +
     `<text x="0" y="-48" text-anchor="middle" font-family="Press Start 2P,monospace" font-size="8" fill="#e8e0f0">ERGO</text><text x="0" y="-36" text-anchor="middle" font-family="Press Start 2P,monospace" font-size="8" fill="#e8e0f0">PROXY</text>` +
     (cfg.posterImage ? `<image href="${cfg.posterImage}" x="-40" y="-68" width="80" height="136" preserveAspectRatio="xMidYMid slice"/>` : "") + `</g>`)}
  ${hs("mirror", "outfit", "mirror", "Mirror", [106, 66, 40, 128],
     `<g transform="translate(126 130)"><ellipse rx="19" ry="62" fill="#3a2a40" ${st(2.5)}/><ellipse rx="14" ry="56" fill="#cfe1f0"/><path d="M-8 -30Q-3 -40 6 -42M-6 -18Q-2 -24 4 -26" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".8"/></g>`)}
  ${hs("herroom", "mem", "herroom", "A wooden sign", [158, 120, 84, 42],
     `<g transform="translate(200 142)"><path d="M-14-18V-6M14-18V-6" stroke="#7a6684" stroke-width="2"/><rect x="-40" y="-8" width="80" height="26" rx="4" fill="#4a1f2c" ${st(2)}/><text x="0" y="9" text-anchor="middle" font-family="Press Start 2P,monospace" font-size="6" fill="#ffd1dc">DARA'S ROOM</text></g>`)}
  <rect x="270" y="150" width="124" height="7" rx="3" fill="#4a1f2c" ${st(2)}/>
  ${card(284, 128, "#ffd1dc", 0)}${card(322, 128, "#fff3b0", 1)}${card(358, 128, "#b8e6ff", 2)}
  <polygon class="beam" points="342,378 292,262 394,262" fill="url(#hr-beam)"/>
  <rect x="290" y="186" width="104" height="80" rx="3" fill="#e9e1ee" ${st(2.2)}/>
  <rect x="296" y="192" width="92" height="68" fill="#f7f1fb"/>
  ${(cfg.filmPosters && cfg.filmPosters[1] && cfg.filmPosters[1].src) ? `<image href="${cfg.filmPosters[1].src}" x="296" y="192" width="92" height="68" preserveAspectRatio="xMidYMid slice"/>` : `<circle cx="342" cy="226" r="16" fill="none" stroke="#c0b3cc" stroke-width="3"/><circle cx="342" cy="226" r="4" fill="#c0b3cc"/>`}
  <rect x="-800" y="334" width="2000" height="12" fill="#4a1f2c" ${st(2)}/>
  ${floor(346, "#2a2030", [376, 410, 450, 500])}
  <ellipse cx="200" cy="438" rx="104" ry="15" fill="#5a1622" ${st(2.4)}/><ellipse cx="200" cy="438" rx="78" ry="10" fill="none" stroke="#ff9db0" stroke-opacity=".5" stroke-width="2" stroke-dasharray="6 5"/>
  <rect x="-24" y="238" width="34" height="112" rx="9" fill="#2a2230" ${st()}/>
  <rect x="-24" y="302" width="164" height="38" rx="9" fill="#3a3040" ${st()}/><rect x="-8" y="338" width="10" height="26" rx="3" fill="#1c1824" ${st()}/><rect x="124" y="338" width="10" height="26" rx="3" fill="#1c1824" ${st()}/>
  <rect x="2" y="278" width="52" height="28" rx="13" fill="#17141f" ${st()}/><rect x="56" y="282" width="40" height="24" rx="12" fill="${R}" ${st()}/>
  <path d="M-24 298H122a10 10 0 0 1 10 10V334H-24Z" fill="#8b1e2d" ${st()}/><path d="M-24 314H132" stroke="${P}" stroke-opacity=".4" stroke-width="2" stroke-dasharray="6 5"/>
  ${hs("herbed", "note", "herbed", "Bed", [-24, 270, 166, 96])}
  ${hs("projector", "projector", "projector", "Projector", [334, 354, 62, 88],
     `<rect x="342" y="400" width="46" height="38" rx="5" fill="#2a1a2e" ${st(2.2)}/><rect x="336" y="364" width="56" height="34" rx="6" fill="#d9d2e0" ${st(2.4)}/><circle cx="346" cy="378" r="8" fill="#17141f" ${st(2)}/><circle cx="346" cy="378" r="4" fill="${R}"/><rect x="368" y="370" width="16" height="6" rx="3" fill="#8f86a0"/>`)}
  ${hs("herrecord", "record", "record", "Record player", [236, 394, 66, 46],
     `<g transform="translate(240 400)"><rect width="58" height="34" rx="6" fill="#2a2230" ${st()}/><circle cx="24" cy="17" r="12" fill="#0b0b12" ${st(2)}/><circle cx="24" cy="17" r="4" fill="${R}"/><path d="M42 6L50 20" stroke="#d9d2e0" stroke-width="3" stroke-linecap="round"/></g>`)}
  ${DARA}
  ${daraHS()}`;
}

const R = { bedroom, spot, game, night, attic, meet, her: herroom, star: starroom };
return { order: ["bedroom", "spot", "game", "night", "attic", "meet", "her", "star"], render: (id, cfg) => (R[id] || R.starroom)(cfg) };
})();
