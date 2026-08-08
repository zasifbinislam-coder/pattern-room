/* Draws a jersey as inline SVG from a kit record. No raster assets anywhere. */

const VB_W = 400;
const VB_H = 480;

/* Silhouette. Front and back differ only in how deep the neckline drops. */
const SHOULDER_TO_HEM =
  'L34 150 C29 157 31 166 38 171 L86 202 C94 207 103 204 107 196 L120 172 ' +
  'L120 440 C120 449 127 456 136 456 L264 456 C273 456 280 449 280 440 ' +
  'L280 172 L293 196 C297 204 306 207 314 202 L362 171 C369 166 371 157 366 150 ' +
  'L295 50 C284 42 266 37 250 36 ';

const BODY_FRONT = 'M150 36 C134 37 116 42 105 50 ' + SHOULDER_TO_HEM +
  'C249 62 232 76 200 76 C168 76 151 62 150 36 Z';
const BODY_BACK = 'M150 36 C134 37 116 42 105 50 ' + SHOULDER_TO_HEM +
  'C250 50 236 62 200 62 C164 62 150 50 150 36 Z';

const COLLAR_FRONT = 'M150 36 C151 62 168 76 200 76 C232 76 249 62 250 36';
const COLLAR_BACK = 'M150 36 C150 50 164 62 200 62 C236 62 250 50 250 36';

let uid = 0;

const esc = (s) => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* Mix a hex colour toward black (t < 0) or white (t > 0). */
function shade(hex, t) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  const to = t < 0 ? 0 : 255;
  const amt = Math.abs(t);
  const ch = (v) => Math.round(v + (to - v) * amt);
  const r = ch((n >> 16) & 255), g = ch((n >> 8) & 255), b = ch(n & 255);
  return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('');
}

/* Relative luminance, used to keep text legible over whatever the base colour is. */
function luminance(hex) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  const lin = (v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
}

const readableOn = (bg) => (luminance(bg) > 0.45 ? '#141414' : '#ffffff');

/* ---- pattern fills, all drawn inside the body clip ---- */

const PATTERNS = {
  solid(c) {
    return `<rect x="0" y="0" width="${VB_W}" height="${VB_H}" fill="${c.primary}"/>` +
      `<rect x="0" y="0" width="${VB_W}" height="${VB_H}" fill="url(#weave-${uid})"/>`;
  },

  stripes(c) {
    let out = `<rect width="${VB_W}" height="${VB_H}" fill="${c.primary}"/>`;
    for (let x = 20; x < VB_W; x += 56) {
      out += `<rect x="${x}" y="0" width="26" height="${VB_H}" fill="${c.secondary}"/>`;
    }
    return out;
  },

  hoops(c) {
    let out = `<rect width="${VB_W}" height="${VB_H}" fill="${c.primary}"/>`;
    for (let y = 96; y < VB_H; y += 62) {
      out += `<rect x="0" y="${y}" width="${VB_W}" height="30" fill="${c.secondary}"/>`;
    }
    return out;
  },

  halves(c) {
    return `<rect width="200" height="${VB_H}" fill="${c.primary}"/>` +
      `<rect x="200" width="200" height="${VB_H}" fill="${c.secondary}"/>`;
  },

  sash(c) {
    return `<rect width="${VB_W}" height="${VB_H}" fill="${c.primary}"/>` +
      `<path d="M-40 300 L260 -40 L360 20 L60 360 Z" fill="${c.secondary}"/>`;
  },

  chevron(c) {
    return `<rect width="${VB_W}" height="${VB_H}" fill="${c.primary}"/>` +
      `<path d="M-20 150 L200 250 L420 150 L420 210 L200 310 L-20 210 Z" fill="${c.secondary}"/>` +
      `<path d="M-20 224 L200 324 L420 224 L420 244 L200 344 L-20 244 Z" fill="${c.accent}" opacity=".85"/>`;
  },

  pinstripe(c) {
    let out = `<rect width="${VB_W}" height="${VB_H}" fill="${c.primary}"/>`;
    for (let x = 14; x < VB_W; x += 26) {
      out += `<rect x="${x}" y="0" width="4" height="${VB_H}" fill="${c.secondary}" opacity=".9"/>`;
    }
    return out;
  },

  gradient(c) {
    return `<rect width="${VB_W}" height="${VB_H}" fill="url(#grad-${uid})"/>`;
  },

  yoke(c) {
    return `<rect width="${VB_W}" height="${VB_H}" fill="${c.primary}"/>` +
      `<path d="M-20 -20 L420 -20 L420 150 C330 190 250 205 200 205 C150 205 70 190 -20 150 Z" fill="${c.secondary}"/>`;
  },

  grid(c) {
    let out = `<rect width="${VB_W}" height="${VB_H}" fill="${c.primary}"/>`;
    for (let x = 0; x < VB_W; x += 34) {
      out += `<rect x="${x}" y="0" width="1.6" height="${VB_H}" fill="${c.secondary}"/>`;
    }
    for (let y = 0; y < VB_H; y += 34) {
      out += `<rect x="0" y="${y}" width="${VB_W}" height="1.6" fill="${c.secondary}"/>`;
    }
    out += `<circle cx="200" cy="300" r="86" fill="none" stroke="${c.secondary}" stroke-width="2"/>`;
    return out;
  },

  splash(c) {
    return `<rect width="${VB_W}" height="${VB_H}" fill="${c.primary}"/>` +
      `<path d="M-20 210 L140 176 L250 226 L420 190 L420 268 L246 296 L128 252 L-20 288 Z" fill="${c.secondary}"/>` +
      `<path d="M-20 268 L120 246 L240 292 L420 262 L420 292 L242 322 L118 278 L-20 306 Z" fill="${c.accent}" opacity=".75"/>` +
      `<path d="M300 60 L360 96 L332 150 L286 112 Z" fill="${c.secondary}" opacity=".45"/>`;
  }
};

/* ---- trims ---- */

function trims(c, pattern) {
  const cuff = c.collar;
  const hemTone = pattern === 'solid' ? c.secondary : shade(c.primary, -0.25);
  return [
    // sleeve cuffs, drawn overlong and cropped by the body clip
    `<line x1="26" y1="142" x2="96" y2="212" stroke="${cuff}" stroke-width="17"/>`,
    `<line x1="374" y1="142" x2="304" y2="212" stroke="${cuff}" stroke-width="17"/>`,
    // hem band
    `<rect x="100" y="434" width="200" height="24" fill="${hemTone}"/>`,
    `<rect x="100" y="434" width="200" height="4" fill="${cuff}" opacity=".9"/>`
  ].join('');
}

/* ---- chest / back graphics ---- */

function crest(c) {
  const ink = c.accent;
  return `<g transform="translate(146 118)">
    <path d="M0 0 L34 0 L34 22 C34 34 22 42 17 44 C12 42 0 34 0 22 Z" fill="${ink}" opacity=".95"/>
    <path d="M5 5 L29 5 L29 21 C29 29 21 35 17 37 C13 35 5 29 5 21 Z" fill="none" stroke="${readableOn(ink)}" stroke-width="1.6" opacity=".85"/>
    <circle cx="17" cy="18" r="4.5" fill="${readableOn(ink)}" opacity=".9"/>
  </g>`;
}

function makerMark(c) {
  const ink = c.accent;
  return `<g transform="translate(232 120)">
    <path d="M0 20 C10 4 24 -2 34 0 C26 8 18 20 12 26 Z" fill="${ink}" opacity=".9"/>
  </g>`;
}

function frontArt(k, c) {
  const ink = k.colors.text;
  const sponsor = k.sponsor
    ? `<text x="200" y="252" text-anchor="middle" fill="${ink}"
         font-family="Inter, 'Segoe UI', system-ui, sans-serif" font-size="27"
         font-weight="800" letter-spacing="5">${esc(k.sponsor)}</text>`
    : '';
  const smallNo = `<text x="200" y="352" text-anchor="middle" fill="${ink}" opacity=".85"
      font-family="Impact, 'Arial Narrow', 'Segoe UI', sans-serif" font-size="48"
      letter-spacing="2">${k.number}</text>`;
  return crest(c) + makerMark(c) + sponsor + smallNo;
}

function backArt(k) {
  const ink = k.colors.text;
  return `<path id="arc-${uid}" d="M118 178 Q200 128 282 178" fill="none"/>
    <text fill="${ink}" font-family="Inter, 'Segoe UI', system-ui, sans-serif"
      font-size="30" font-weight="800" letter-spacing="4">
      <textPath href="#arc-${uid}" startOffset="50%" text-anchor="middle">${esc(k.player)}</textPath>
    </text>
    <text x="200" y="372" text-anchor="middle" fill="${ink}"
      font-family="Impact, 'Arial Narrow', 'Segoe UI', sans-serif" font-size="168"
      letter-spacing="4">${k.number}</text>`;
}

/* ---- shading, seams, outline ---- */

function shading() {
  return `<rect width="${VB_W}" height="${VB_H}" fill="url(#shade-${uid})"/>
    <path d="M120 172 C136 200 146 240 148 300" fill="none" stroke="#000" stroke-width="9" opacity=".07"/>
    <path d="M280 172 C264 200 254 240 252 300" fill="none" stroke="#000" stroke-width="9" opacity=".07"/>
    <path d="M106 210 C112 300 112 380 108 452" fill="none" stroke="#000" stroke-width="16" opacity=".05"/>`;
}

/**
 * @param {object} kit  a record from KITS
 * @param {{view?: 'front'|'back', variant?: object}} opts
 * @returns {string} an <svg> string, self-contained
 */
function renderJersey(kit, opts) {
  opts = opts || {};
  const view = opts.view === 'back' ? 'back' : 'front';
  const c = Object.assign({}, kit.colors, opts.variant || {});
  const id = ++uid;
  const body = view === 'back' ? BODY_BACK : BODY_FRONT;
  const collar = view === 'back' ? COLLAR_BACK : COLLAR_FRONT;
  const fill = (PATTERNS[kit.pattern] || PATTERNS.solid)(c);
  const art = view === 'back' ? backArt(kit) : frontArt(kit, c);

  return `<svg class="jersey-svg" viewBox="0 0 ${VB_W} ${VB_H}" role="img"
    aria-label="${esc(kit.name)} — ${esc(kit.team)}, ${view} view" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="body-${id}"><path d="${body}"/></clipPath>
    <linearGradient id="grad-${id}" x1="0" y1="0" x2="0.35" y2="1">
      <stop offset="0%" stop-color="${c.secondary}"/>
      <stop offset="55%" stop-color="${c.primary}"/>
      <stop offset="100%" stop-color="${shade(c.primary, -0.28)}"/>
    </linearGradient>
    <linearGradient id="shade-${id}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#000" stop-opacity=".22"/>
      <stop offset="22%" stop-color="#000" stop-opacity="0"/>
      <stop offset="46%" stop-color="#fff" stop-opacity=".07"/>
      <stop offset="78%" stop-color="#000" stop-opacity="0"/>
      <stop offset="100%" stop-color="#000" stop-opacity=".18"/>
    </linearGradient>
    <pattern id="weave-${id}" width="6" height="6" patternUnits="userSpaceOnUse">
      <rect width="6" height="6" fill="none"/>
      <path d="M0 6 L6 0" stroke="#fff" stroke-width="1" opacity=".05"/>
    </pattern>
    <filter id="drop-${id}" x="-20%" y="-10%" width="140%" height="130%">
      <feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#000" flood-opacity=".28"/>
    </filter>
  </defs>

  <g filter="url(#drop-${id})">
    <path d="${body}" fill="${c.primary}"/>
  </g>
  <g clip-path="url(#body-${id})">
    ${fill}
    ${trims(c, kit.pattern)}
    ${art}
    ${shading()}
  </g>
  <path d="${body}" fill="none" stroke="${shade(c.primary, -0.45)}" stroke-width="2.5" opacity=".55"/>
  <path d="${collar}" fill="none" stroke="${c.collar}" stroke-width="15" stroke-linecap="round"/>
  <path d="${collar}" fill="none" stroke="${shade(c.collar, -0.35)}" stroke-width="2" opacity=".5"/>
</svg>`;
}

/* ============================================================
   Technical plate — the same silhouette as a drafting drawing:
   hatched colour blocks, dimension lines, numbered callouts.
   Colours come from CSS (currentColor) so it works on paper
   and on blueprint without re-rendering.
   ============================================================ */

/* Construction notes, shared by the drawing and the plate legend so the
   numbers on the shirt always match the numbers in the list. */
const TECH_NOTES = {
  front: [
    { label: 'RIB COLLAR 2×2', note: 'Flat-knit rib, tipped in the accent, 2 cm deep.', x: 226, y: 66, tx: 430, ty: 44, anchor: 'start' },
    { label: 'CUFF BAND 17MM', note: 'Bonded sleeve band, cut on the same angle as the opening.', x: 62, y: 182, tx: -30, ty: 214, anchor: 'end' },
    { label: 'SPONSOR PRINT', note: 'Silicone transfer, 27 units tall, centred on the chest line.', x: 200, y: 252, tx: 430, ty: 268, anchor: 'start' },
    { label: 'DBL-NEEDLE HEM', note: 'Twin-needle hem over a 24-unit contrast band.', x: 150, y: 446, tx: -30, ty: 486, anchor: 'end' }
  ],
  back: [
    { label: 'NAME ARC R=140', note: 'Player name set on a fixed arc so every name sits at one height.', x: 200, y: 150, tx: 430, ty: 96, anchor: 'start' },
    { label: 'NUMBER 168U', note: 'Squad number, 168 units, shared baseline across the whole book.', x: 200, y: 320, tx: 430, ty: 300, anchor: 'start' },
    { label: 'SIDE SEAM', note: 'Straight side seam, no taper below the chest line.', x: 120, y: 300, tx: -30, ty: 258, anchor: 'end' },
    { label: 'RAGLAN NOTCH', note: 'Notch marks the sleeve join for set-in assembly.', x: 338, y: 186, tx: 430, ty: 430, anchor: 'start' }
  ]
};

/* Leader line + numbered bubble pointing at a construction detail.
   `tx` is where the label text starts; the bubble is set back from it so the
   two never collide, and the leader elbows into the bubble. */
function callout(n, x, y, tx, ty, label, anchor) {
  const right = anchor !== 'end';
  const bx = right ? tx - 18 : tx + 18;          // bubble centre
  const elbow = right ? bx - 30 : bx + 30;       // where the leader turns
  const stop = right ? bx - 10 : bx + 10;        // leader stops at the bubble edge
  return `<g class="tech-note">
    <path d="M${x} ${y} L${elbow} ${ty} L${stop} ${ty}" fill="none" stroke="currentColor"
      stroke-width="1.1" opacity=".65"/>
    <circle cx="${x}" cy="${y}" r="3.2" fill="currentColor"/>
    <circle cx="${bx}" cy="${ty}" r="9.5" fill="none" stroke="currentColor" stroke-width="1.1"/>
    <text x="${bx}" y="${ty + 4}" text-anchor="middle"
      font-size="11" font-family="ui-monospace, Consolas, monospace" fill="currentColor">${n}</text>
    <text x="${tx}" y="${ty + 4.2}" text-anchor="${anchor}" font-size="12.5"
      font-family="ui-monospace, Consolas, monospace" letter-spacing="1"
      fill="currentColor" opacity=".85">${esc(label)}</text>
  </g>`;
}

/* Dimension line with arrow terminators and a measurement caption. */
function dimension(id, x1, y1, x2, y2, label, vertical) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const cap = vertical
    ? `<text x="${mx - 8}" y="${my}" text-anchor="middle" transform="rotate(-90 ${mx - 8} ${my})"`
    : `<text x="${mx}" y="${my - 8}" text-anchor="middle"`;
  return `<g opacity=".7">
    <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="1"
      marker-start="url(#arrow-${id})" marker-end="url(#arrow-${id})"/>
    ${cap} font-size="12" font-family="ui-monospace, Consolas, monospace"
      letter-spacing="1" fill="currentColor">${esc(label)}</text>
  </g>`;
}

/**
 * Line-art construction plate for a kit.
 * @param {object} kit
 * @param {{view?: 'front'|'back'}} opts
 */
function renderTechnical(kit, opts) {
  opts = opts || {};
  const view = opts.view === 'back' ? 'back' : 'front';
  const id = ++uid;
  const body = view === 'back' ? BODY_BACK : BODY_FRONT;
  const collar = view === 'back' ? COLLAR_BACK : COLLAR_FRONT;

  // Colour roles become hatch densities so the pattern still reads in line art.
  const hatched = {
    primary: 'none',
    secondary: `url(#hatchA-${id})`,
    accent: `url(#hatchB-${id})`,
    collar: `url(#hatchC-${id})`,
    text: 'currentColor'
  };
  const blocks = (PATTERNS[kit.pattern] || PATTERNS.solid)(hatched);

  const notes = TECH_NOTES[view]
    .map((n, i) => callout(i + 1, n.x, n.y, n.tx, n.ty, n.label, n.anchor))
    .join('');

  return `<svg class="tech-svg" viewBox="-165 -60 735 655" role="img"
    aria-label="Construction drawing of ${esc(kit.name)}, ${view}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="tbody-${id}"><path d="${body}"/></clipPath>
    <marker id="arrow-${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7"
      orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="currentColor"/></marker>
    <pattern id="hatchA-${id}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" stroke-width="1.1" opacity=".55"/>
    </pattern>
    <pattern id="hatchB-${id}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="currentColor" stroke-width="1" opacity=".45"/>
      <line x1="0" y1="0" x2="6" y2="0" stroke="currentColor" stroke-width="1" opacity=".45"/>
    </pattern>
    <pattern id="hatchC-${id}" width="5" height="5" patternUnits="userSpaceOnUse">
      <circle cx="1.6" cy="1.6" r="1" fill="currentColor" opacity=".5"/>
    </pattern>
    <pattern id="weave-${id}" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="none"/></pattern>
    <linearGradient id="grad-${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="currentColor" stop-opacity=".22"/>
      <stop offset="100%" stop-color="currentColor" stop-opacity=".02"/>
    </linearGradient>
  </defs>

  <g class="tech-guides" stroke="currentColor" stroke-width="1" opacity=".28" fill="none">
    <line x1="200" y1="-40" x2="200" y2="530" stroke-dasharray="12 6 3 6"/>
    <line x1="-70" y1="50" x2="470" y2="50" stroke-dasharray="6 6"/>
    <line x1="-70" y1="190" x2="470" y2="190" stroke-dasharray="6 6"/>
    <line x1="-70" y1="456" x2="470" y2="456" stroke-dasharray="6 6"/>
  </g>

  <g clip-path="url(#tbody-${id})" color="currentColor">${blocks}</g>

  <path d="${body}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="${collar}" fill="none" stroke="currentColor" stroke-width="1.6"/>
  <g fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="5 4" opacity=".75">
    <path d="M120 172 L107 196"/>
    <path d="M280 172 L293 196"/>
    <path d="M38 171 L86 202"/>
    <path d="M362 171 L314 202"/>
    <path d="M120 434 L280 434"/>
    <path d="M200 76 L200 130"/>
  </g>

  ${dimension(id, 120, 190, 280, 190, 'CHEST 52CM', false)}
  ${dimension(id, 66, 36, 66, 456, 'LENGTH 74CM', true)}
  ${notes}

  <text x="-158" y="570" font-size="12" font-family="ui-monospace, Consolas, monospace"
    letter-spacing="2" fill="currentColor" opacity=".6">${esc(kit.id.toUpperCase())} · ${esc(kit.pattern.toUpperCase())} · ${view.toUpperCase()} · SCALE 1:6</text>
</svg>`;
}
