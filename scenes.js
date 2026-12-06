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
    <path d="M-30 300Q0 291 30 300L47 404Q0 417-47 404Z" fill="#d9c8ff" ${st()}/>
    <path d="M-45 396Q0 409 45 396" fill="none" stroke="#fff8ee" stroke-width="3" stroke-dasharray="6 5"/>
    <path d="M-14 296L0 310L14 296Q0 291-14 296Z" fill="#fff8ee" ${st(2)}/>
    <path d="M0 308L-12 301V315ZM0 308L12 301V315Z" fill="#ff6b81" ${st(2)}/>
    <circle cx="0" cy="308" r="3.4" fill="#ff6b81" ${st(2)}/>
    <path d="M-30 306C-45 318-49 340-45 356" stroke="${P}" stroke-width="15" stroke-linecap="round" fill="none"/>
    <path d="M-30 306C-45 318-49 340-45 356" stroke="#d9c8ff" stroke-width="10" stroke-linecap="round" fill="none"/>
    <path d="M30 306C45 318 49 340 45 356" stroke="${P}" stroke-width="15" stroke-linecap="round" fill="none"/>
    <path d="M30 306C45 318 49 340 45 356" stroke="#d9c8ff" stroke-width="10" stroke-linecap="round" fill="none"/>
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
    <g transform="rotate(-22 27 234)"><rect x="17" y="231" width="20" height="7" rx="3.5" fill="#ff6b81" ${st(1.8)}/><circle cx="33" cy="234.5" r="2.4" fill="#ffd86b" ${st(1.2)}/></g>
  </g></g>`;

/* a small memory card pinned to the wall (text lives in config.js: card_<place>) */
function card(place, x, y) {
  return hs("card-" + place, "mem", "card_" + place, "A pinned card", [x - 20, y - 4, 40, 54],
    `<g transform="translate(${x} ${y}) rotate(-4)"><circle cx="0" cy="2" r="3.2" fill="#ff6b81" ${st(1.6)}/>` +
    `<rect x="-17" y="6" width="34" height="42" rx="3" fill="#fff8ee" ${st(2)}/>` +
    `<path d="M-10 18h20M-10 25h20M-10 32h12" stroke="${P}" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/>` +
    `<path d="M9 44l-5-5c-2-2 0-5 3-4c1 .3 2 1 2 2c1-1 1-1.700 2-2c3-1 5 2 3 4z" fill="#ff6b81" ${st(1.2)}/></g>`);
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
function bedroom() {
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
  ${card("bedroom", 312, 160)}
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
  ${DARA}
  ${hs("tree", "mem", "tree", "The tree", [8, 160, 112, 184])}
  ${hs("sun", "mem", "sunset", "Sunset", [250, 206, 100, 96])}
  ${hs("blanket", "mem", "grass", "Picnic blanket", [80, 424, 240, 46])}
  ${hs("basket", "note", "basket", "Basket", [260, 432, 48, 32])}
  ${hs("flowers", "note", "flowers", "Flowers", [338, 372, 48, 52])}
  ${hs("birds", "note", "birds", "Birds", [132, 66, 90, 44])}
  ${star("star-spot", "s_spot", 300, 24)}
  ${card("spot", 340, 100)}
  ${daraHS()}`;
}

/* ---------- 3. game room ---------- */
function game() {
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
  ${hs("arcade", "note", "arcade", "Arcade machine", [324, 104, 66, 230])}
  ${hs("bag1", "note", "bag1", "Mint beanbag", [24, 366, 100, 80])}
  ${hs("bag2", "note", "bag2", "Coral beanbag", [274, 372, 100, 76])}
  ${hs("ctrl1", "mem", "controllers", "Controller", [84, 440, 58, 38])}
  ${hs("ctrl2", "mem", "controllers", "Controller", [258, 440, 58, 38])}
  ${star("star-game", "s_game", 58, 124)}
  ${card("game", 52, 196)}
  ${daraHS()}`;
}

/* ---------- 4. late night ---------- */
function night() {
  const tw = [[130, 70], [170, 52], [260, 60], [280, 130], [150, 190], [220, 200], [118, 120], [290, 86]]
    .map(([x, y], i) => `<circle class="tw" style="animation-delay:${(i * .37).toFixed(2)}s" cx="${x}" cy="${y}" r="${i % 3 ? 1.6 : 2.2}" fill="#fff3c4"/>`).join("");
  const bulbs = [[22, 42, "#ff6b81"], [64, 58, "#ffd86b"], [106, 64, "#b8f0d8"], [150, 52, "#ff9db0"], [190, 34, "#ffd86b"], [240, 34, "#b8e6ff"], [284, 52, "#ff6b81"], [326, 62, "#ffd86b"], [366, 54, "#b8f0d8"]]
    .map(([x, y, c], i) => `<circle class="tw" style="animation-delay:${(i * .5).toFixed(2)}s" cx="${x}" cy="${y}" r="5" fill="${c}" ${st(1.4)}/>`).join("");
  return `
  <defs>
    <linearGradient id="nt-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#262a63"/><stop offset="1" stop-color="#40377f"/></linearGradient>
    <radialGradient id="nt-phone"><stop offset="0" stop-color="#b8e6ff" stop-opacity=".9"/><stop offset="1" stop-color="#b8e6ff" stop-opacity="0"/></radialGradient>
    <radialGradient id="nt-moon"><stop offset="0" stop-color="#fff3c4" stop-opacity=".5"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient>
  </defs>
  <rect x="-800" y="-800" width="2000" height="1130" fill="url(#nt-wall)"/>
  <rect x="-800" y="322" width="2000" height="12" fill="#cdbfee" ${st()}/>
  ${floor(334, "#3b2f6e", [368, 408, 452, 502])}
  <path d="M-40 28Q100 80 200 30T440 30" fill="none" stroke="${P}" stroke-width="2"/>${bulbs}
  <rect x="96" y="34" width="208" height="196" rx="12" fill="#cdbfee" ${st()}/>
  <rect x="106" y="44" width="188" height="176" rx="6" fill="#1b2150"/>
  <circle cx="232" cy="104" r="64" fill="url(#nt-moon)"/>${tw}
  <circle cx="232" cy="104" r="30" fill="#fff3c4"/><circle cx="244" cy="95" r="26" fill="#1b2150"/>
  <path d="M200 44V220M106 132H294" stroke="#cdbfee" stroke-width="6"/>
  <path d="M84 36H104V232Q94 224 84 232Z" fill="#8f78c8" ${st()}/><path d="M296 36H316V232Q306 224 296 232Z" fill="#8f78c8" ${st()}/>
  <circle cx="46" cy="104" r="28" fill="#fff8ee" ${st()}/><path d="M46 104V84M46 104H62" stroke="${P}" stroke-width="3.2" stroke-linecap="round"/><circle cx="46" cy="104" r="3" fill="#ff6b81"/>
  <path d="M46 80v4M46 124v-4M22 104h4M70 104h-4" stroke="${P}" stroke-width="2"/>
  ${bed("#8fd0b8")}
  <rect x="288" y="300" width="104" height="12" rx="4" fill="#e0a877" ${st()}/><rect x="298" y="312" width="8" height="52" fill="#b78f6e" ${st(2)}/><rect x="374" y="312" width="8" height="52" fill="#b78f6e" ${st(2)}/>
  <circle cx="334" cy="292" r="46" fill="url(#nt-phone)"/>
  <rect x="320" y="290" width="30" height="12" rx="3" fill="#b8e6ff" ${st(2)}/><path d="M324 296h14" stroke="${P}" stroke-width="2" stroke-linecap="round"/>
  <rect x="366" y="270" width="5" height="30" fill="#b78f6e" ${st(1.8)}/><polygon points="356,272 382,272 376,254 362,254" fill="#ffd86b" ${st(2)}/>
  ${DARA}
  ${hs("lights", "note", "lights", "Fairy lights", [0, 24, 400, 50])}
  ${hs("nwindow", "mem", "stargaze", "Window", [96, 50, 208, 180])}
  ${hs("clock", "note", "clock", "Clock", [16, 74, 60, 60])}
  ${hs("nbed", "note", "nightbed", "Bed", [-24, 276, 164, 92])}
  ${hs("phone", "mem", "drafts", "Phone", [296, 256, 74, 52])}
  ${hs("nlamp", "note", "nightlamp", "Desk lamp", [356, 250, 32, 52])}
  ${star("star-night", "s_night", 270, 170)}
  ${card("night", 340, 112)}
  ${daraHS()}`;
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
  ${hs("telescope", "mem", "wish", "Telescope", [34, 288, 74, 156])}
  ${hs("moon", "note", "moon", "The moon", [258, 44, 84, 84])}
  ${hs("mailbox", "mailbox", "mailbox", "Mailbox", [292, 226, 82, 120])}
  ${hs("book", "stickers", "book", "Sticker book", [296, 368, 70, 74])}
  ${daraHS()}`;
}

const R = { bedroom, spot, game, night, attic, starroom };
return { order: ["bedroom", "spot", "game", "night", "attic", "star"], render: (id, cfg) => (R[id] || R.starroom)(cfg) };
})();
