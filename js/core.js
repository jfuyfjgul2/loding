/* Shared geometry, X-mark constructions and SVG plumbing for the Xdars concepts.

   Everything is authored in a 200 × 200 mark box. The lockup stage is 460 × 200:
   mark 0…200, wordmark from x = 214. Each construction below is a different
   piece of design work — not the same X with a new colour. */

export const scoped = (uid, css) => css.replace(/&/g, '.' + uid);

const lerp = (a, b, t) => a + (b - a) * t;
const f2 = (n) => n.toFixed(2);
export const origin = (x, y) => `style="transform-origin:${x}px ${y}px"`;

/* ---------------------------------------------------------------- geometry */

const ARM = [
  { a: [30, 170], b: [170, 30], c: [107, 109], peak: 0.48 },
  { a: [30, 30], b: [170, 170], c: [93, 91], peak: 0.52 },
];
const N = 19;
const MAXHW = 19;

export function armPoint(i, t) {
  const { a, c, b } = ARM[i];
  const u = 1 - t;
  return [
    u * u * a[0] + 2 * u * t * c[0] + t * t * b[0],
    u * u * a[1] + 2 * u * t * c[1] + t * t * b[1],
  ];
}

export function armTangent(i, t) {
  const p = armPoint(i, Math.max(0, t - 0.01));
  const q = armPoint(i, Math.min(1, t + 0.01));
  const L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
  return [(q[0] - p[0]) / L, (q[1] - p[1]) / L];
}

function armHalf(i, t) {
  const p = ARM[i].peak;
  const u = t < p ? t / p : (1 - t) / (1 - p);
  return MAXHW * (0.24 + 0.76 * Math.pow(Math.sin((u * Math.PI) / 2), 0.92));
}

export function armPath(i) {
  const { a, b, c } = ARM[i];
  return `M${a[0]} ${a[1]}Q${c[0]} ${c[1]} ${b[0]} ${b[1]}`;
}

/** Filled tapered ribbon. `shift` slides the band across its normal, `scale` thins it. */
export function ribbonD(i, { t0 = 0, t1 = 1, n = N, shift = 0, scale = 1 } = {}) {
  const pts = Array.from({ length: n }, (_, k) => {
    const t = lerp(t0, t1, k / (n - 1));
    return { t, p: armPoint(i, t) };
  });
  const left = [];
  const right = [];
  for (let k = 0; k < pts.length; k++) {
    const { t, p } = pts[k];
    const prev = pts[Math.max(0, k - 1)].p;
    const next = pts[Math.min(pts.length - 1, k + 1)].p;
    let dx = next[0] - prev[0];
    let dy = next[1] - prev[1];
    const L = Math.hypot(dx, dy) || 1;
    dx /= L;
    dy /= L;
    const nx = -dy;
    const ny = dx;
    const hw = armHalf(i, t) * scale;
    const off = armHalf(i, t) * shift;
    const cx = p[0] + nx * off;
    const cy = p[1] + ny * off;
    left.push([cx + nx * hw, cy + ny * hw]);
    right.push([cx - nx * hw, cy - ny * hw]);
  }
  const f = (arr) => arr.map(([x, y]) => `${f2(x)} ${f2(y)}`).join('L');
  return `M${f(left)}L${f(right.reverse())}Z`;
}

/** Filled band around a polyline; same command structure for any point count. */
export function band(points, halfW) {
  const left = [];
  const right = [];
  for (let i = 0; i < points.length; i++) {
    const p = points[i];
    const prev = points[Math.max(0, i - 1)];
    const next = points[Math.min(points.length - 1, i + 1)];
    let dx = next[0] - prev[0];
    let dy = next[1] - prev[1];
    const L = Math.hypot(dx, dy) || 1;
    dx /= L;
    dy /= L;
    const w = typeof halfW === 'function' ? halfW(i / (points.length - 1)) : halfW;
    left.push([p[0] - dy * w, p[1] + dx * w]);
    right.push([p[0] + dy * w, p[1] - dx * w]);
  }
  const f = (arr) => arr.map(([x, y]) => `${f2(x)} ${f2(y)}`).join('L');
  return `M${f(left)}L${f(right.reverse())}Z`;
}

export const linePoints = (a, b, n) =>
  Array.from({ length: n }, (_, i) => [
    a[0] + ((b[0] - a[0]) * i) / (n - 1),
    a[1] + ((b[1] - a[1]) * i) / (n - 1),
  ]);

/* ---------------------------------------------------------------- palette */

const STOPS = [
  ['0', '#5B21B6'],
  ['0.24', '#7C3AED'],
  ['0.5', '#A855F7'],
  ['0.74', '#E0399B'],
  ['1', '#FB7185'],
];

const ramp = (id, x1, y1, x2, y2, flip = false) => {
  const s = flip ? [...STOPS].reverse() : STOPS;
  return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">
    ${s.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}
  </linearGradient>`;
};

export function defs(uid) {
  return `<defs>
    ${ramp(`${uid}-a0`, 26, 174, 174, 26)}
    ${ramp(`${uid}-a1`, 26, 26, 174, 174, true)}
    ${ramp(`${uid}-av`, 214, 140, 430, 40)}
    ${ramp(`${uid}-ah`, 0, 0, 1, 1)}
    <linearGradient id="${uid}-sheen" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity=".95"/>
      <stop offset=".58" stop-color="#FFFFFF" stop-opacity=".3"/>
      <stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="${uid}-edge" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2E1065" stop-opacity="0"/>
      <stop offset="1" stop-color="#2E1065" stop-opacity=".42"/>
    </linearGradient>
    <linearGradient id="${uid}-frost" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#F5F3FF" stop-opacity=".55"/>
      <stop offset=".5" stop-color="#C4B5FD" stop-opacity=".2"/>
      <stop offset="1" stop-color="#F9A8D4" stop-opacity=".42"/>
    </linearGradient>
    <linearGradient id="${uid}-shine" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity="0"/>
      <stop offset=".44" stop-color="#FFFFFF" stop-opacity=".85"/>
      <stop offset=".56" stop-color="#FFFFFF" stop-opacity=".85"/>
      <stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="${uid}-halo">
      <stop offset="0" stop-color="#C084FC" stop-opacity=".34"/>
      <stop offset=".52" stop-color="#7C3AED" stop-opacity=".12"/>
      <stop offset="1" stop-color="#7C3AED" stop-opacity="0"/>
    </radialGradient>
  </defs>`;
}

/* ---------------------------------------------------------------- marks */

/** 01 · Tapered ribbon X. `over` = which arm passes on top (0, 1 or -1).
    `reveal` wraps each arm in a mask whose centreline stroke carries `.bar b{n}`. */
export function ribbonMark(uid, { over = 0, gloss = true, cast = false, reveal = false, fill = null, cls = '' } = {}) {
  const revealDefs = reveal
    ? `<defs>${[0, 1]
        .map(
          (i) => `<mask id="${uid}-rv${i}" maskUnits="userSpaceOnUse" x="-24" y="-24" width="248" height="248">
            <path class="bar b${i}" d="${armPath(i)}" pathLength="100" fill="none"
              stroke="#fff" stroke-width="88" stroke-linecap="round"/>
          </mask>`
        )
        .join('')}</defs>`
    : '';

  const arms = [0, 1].map((i) => {
    const body = ribbonD(i);
    const layers = gloss
      ? `<path class="edge" d="${ribbonD(i, { shift: 0.52, scale: 0.13 })}" fill="url(#${uid}-edge)"/>
         <path class="gloss" d="${ribbonD(i, { shift: -0.33, scale: 0.3 })}" fill="url(#${uid}-sheen)"/>
         <path class="spec" d="${ribbonD(i, { shift: -0.6, scale: 0.085 })}" fill="#FFFFFF" opacity=".75"/>`
      : '';
    const shadow = cast
      ? `<path d="${body}" transform="translate(3 9)" fill="var(--xd-cast)" opacity=".45"/>`
      : '';
    const under = over >= 0 && over !== i;
    const inner = `<g${under ? ` mask="url(#${uid}-wv${i})"` : ''}>${shadow}<path d="${body}" fill="${fill || `url(#${uid}-a${i})`}"/>${layers}</g>`;
    return `<g class="arm a${i}"${reveal ? ` mask="url(#${uid}-rv${i})"` : ''}>${inner}</g>`;
  });

  const masks = over >= 0
    ? `<defs>${[0, 1]
        .filter((i) => i !== over)
        .map(
          (i) => `<mask id="${uid}-wv${i}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="240" height="240">
            <rect x="-20" y="-20" width="240" height="240" fill="#fff"/>
            <path d="${ribbonD(over, { t0: 0.33, t1: 0.67, scale: 1.4 })}" fill="#000"/>
          </mask>`
        )
        .join('')}</defs>`
    : '';

  return `<g class="mark mark-ribbon ${cls}">${revealDefs}${masks}${arms.join('')}</g>`;
}

/** 02 · Folded flat band: two arms, each with a crease at its centre. */
export function foldMark(uid) {
  const out = ['<g class="mark mark-fold">'];
  [0, 1].forEach((i) => {
    const pts = Array.from({ length: 9 }, (_, k) => armPoint(i, k / 8));
    const a = band(pts.slice(0, 5), 17);
    const b = band(pts.slice(4), 17);
    const [cx, cy] = armPoint(i, 0.5);
    const [tx, ty] = armTangent(i, 0.5);
    const crease = `M${f2(cx - ty * 17)} ${f2(cy + tx * 17)}L${f2(cx + ty * 17)} ${f2(cy - tx * 17)}`;
    out.push(`<g class="fold f${i}a" ${origin(cx, cy)}><path d="${a}" fill="url(#${uid}-a${i})"/></g>`);
    out.push(`<g class="fold f${i}b" ${origin(cx, cy)}>
      <path d="${b}" fill="url(#${uid}-a${1 - i})"/>
      <path class="fold-back" d="${b}" fill="#2E1065" opacity=".24"/>
    </g>`);
    out.push(`<g class="crease c${i}" ${origin(cx, cy)}>
      <path d="${crease}" stroke="#FFFFFF" stroke-opacity=".6" stroke-width="1.5" fill="none"/>
    </g>`);
  });
  out.push('</g>');
  return out.join('');
}

/** 03 · Architectural chisel X with a diamond counter at the crossing. */
export function chiselMark(uid, { hole = true, sw = 34, cls = '' } = {}) {
  const bars = `<g class="chisel-bars">
      <path class="cbar c1" d="M44 172L156 28" stroke="url(#${uid}-a0)" stroke-width="${sw}" stroke-linecap="butt" fill="none"/>
      <path class="cbar c2" d="M44 28L156 172" stroke="url(#${uid}-a1)" stroke-width="${sw}" stroke-linecap="butt" fill="none"/>
    </g>`;
  const mask = hole
    ? `<defs><mask id="${uid}-counter" maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="200">
        <rect x="0" y="0" width="200" height="200" fill="#fff"/>
        <rect x="92" y="92" width="16" height="16" transform="rotate(45 100 100)" fill="#000"/>
      </mask></defs>`
    : '';
  return `<g class="mark mark-chisel ${cls}">${mask}<g${hole ? ` mask="url(#${uid}-counter)"` : ''}>${bars}</g></g>`;
}

/** The chisel X as a stencil window over the whole stage (static + movable copy). */
export function stencilMask(uid) {
  const shape = (cls) => `<g class="${cls}" stroke="#fff" stroke-width="34" stroke-linecap="butt" fill="none">
      <path d="M44 172L156 28"/><path d="M44 28L156 172"/>
      <rect x="92" y="92" width="16" height="16" transform="rotate(45 100 100)" fill="#000" stroke="none"/>
    </g>`;
  return `<defs>
    <mask id="${uid}-st" maskUnits="userSpaceOnUse" x="-12" y="-12" width="484" height="224">${shape('')}</mask>
    <mask id="${uid}-stm" maskUnits="userSpaceOnUse" x="-12" y="-12" width="484" height="224">${shape('stmove')}</mask>
  </defs>`;
}

/** 04 · Four detached modules radiating from an open centre. */
export function moduleMark(uid, { gap = 0.16, cls = '' } = {}) {
  const mods = [0, 1, 2, 3].map((k) => {
    const i = k % 2;
    const t0 = k < 2 ? gap : 1 - gap;
    const t1 = k < 2 ? 1 : 0;
    const n = 7;
    const pts = Array.from({ length: n }, (_, j) => armPoint(i, lerp(t0, t1, j / (n - 1))));
    const d = band(pts, (u) => 13.4 * Math.pow(u, 0.72));
    return `<g class="mod m${k}" ${origin(100, 100)}><path d="${d}" fill="url(#${uid}-a${i})"/></g>`;
  });
  return `<g class="mark mark-module ${cls}">
    ${mods.join('')}
    <path class="mod-core" d="M100 92L108 100L100 108L92 100Z" fill="url(#${uid}-a1)"/>
  </g>`;
}

/** 05 · Wireframe ribbons (optionally glass-filled). */
export function wireMark(uid, { glass = false, sw = 2.6, cls = '' } = {}) {
  return `<g class="mark mark-wire ${cls}">
    ${[0, 1]
      .map(
        (i) => `${glass ? `<path class="wire-fill wf${i}" d="${ribbonD(i)}" fill="url(#${uid}-frost)"/>` : ''}
      <path class="wire w${i}" d="${ribbonD(i)}" fill="none" stroke="url(#${uid}-a${i})" stroke-width="${sw}" stroke-linejoin="round" pathLength="100"/>
      <path class="wire-core k${i}" d="${armPath(i)}" fill="none" stroke="#FFFFFF" stroke-width="1" stroke-opacity=".4" pathLength="100"/>`
      )
      .join('')}
  </g>`;
}

/** 06 · Offset stack — the mark as a dimensional object. */
export function stackMark(uid, { n = 5, cls = '' } = {}) {
  const layers = [];
  for (let k = n - 1; k >= 0; k--) {
    const fill = k === 0 ? `url(#${uid}-a0)` : `url(#${uid}-a1)`;
    layers.push(`<g class="lay l${k}" style="--k:${k}" opacity="${k === 0 ? 1 : Math.max(0.18, 0.85 - k * 0.16)}">
      <path d="M44 172L156 28" stroke="${fill}" stroke-width="34" stroke-linecap="butt" fill="none"/>
      <path d="M44 28L156 172" stroke="${fill}" stroke-width="34" stroke-linecap="butt" fill="none"/>
    </g>`);
  }
  return `<g class="mark mark-stack ${cls}">${layers.join('')}</g>`;
}

/** 07 · Disc with the X knocked out of it — a seal. */
export function discMark(uid, { cls = '' } = {}) {
  return `<g class="mark mark-disc ${cls}">
    <defs><mask id="${uid}-knock" maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="200">
      <circle cx="100" cy="100" r="84" fill="#fff"/>
      <g stroke="#000" stroke-width="38" stroke-linecap="butt" fill="none">
        <path d="M48 170L152 30"/><path d="M48 30L152 170"/>
      </g>
    </mask></defs>
    <circle class="disc-body" cx="100" cy="100" r="84" fill="url(#${uid}-a0)" mask="url(#${uid}-knock)"/>
    <circle class="disc-frost" cx="100" cy="100" r="84" fill="url(#${uid}-frost)" mask="url(#${uid}-knock)" opacity=".5"/>
    <circle class="disc-rim" cx="100" cy="100" r="84" fill="none" stroke="#FFFFFF" stroke-opacity=".6" stroke-width="1.3" pathLength="100"/>
  </g>`;
}

/** 08 · Dot-matrix X — nodes on the two arm paths. */
export function dotsMark(uid, { cls = '' } = {}) {
  let k = 0;
  const dots = [0, 1]
    .map((i) =>
      Array.from({ length: 13 }, (_, j) => {
        const t = 0.05 + j * 0.075;
        const [x, y] = armPoint(i, t);
        const r = 2.1 + 2.6 * (1 - Math.abs(t - 0.5) * 2);
        const ang = (k * 137.5 + i * 40) * (Math.PI / 180);
        const dist = 60 + ((k * 29) % 70);
        const s = `--i:${k};--dx:${Math.round(Math.cos(ang) * dist)}px;--dy:${Math.round(
          Math.sin(ang) * dist
        )}px`;
        k += 1;
        return `<circle class="nd q${k % 4}" cx="${f2(x)}" cy="${f2(y)}" r="${f2(r)}" fill="url(#${uid}-a${i})" style="${s}"/>`;
      }).join('')
    )
    .join('');
  return `<g class="mark mark-dots ${cls}">${dots}</g>`;
}

/* ---------------------------------------------------------------- stage */

/** Wrap mark + word into one SVG stage. */
export function compose(uid, { mark = '', w = '', mode = 'lockup', css = '', cls = '', extraDefs = '', viewBox }) {
  const vb = viewBox || (mode === 'mark' ? '0 0 200 200' : '0 0 460 200');
  const html = `<svg class="stage-svg ${cls}" viewBox="${vb}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    ${defs(uid)}${extraDefs}
    <g class="scene">${mark}${mode === 'mark' ? '' : w}</g>
  </svg>`;
  return { html, css: scoped(uid, css) };
}

/* ---------------------------------------------------------------- runtime */

/** Freeze SMIL-driven concepts at their final attribute state. */
export function stripSMIL(svg) {
  svg.querySelectorAll('animate, animateTransform, animateMotion').forEach((n) => n.remove());
}
