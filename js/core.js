/* Shared geometry + SVG helpers for every Xdars motion concept.
   The mark is authored in a 200×200 box; the wordmark sits at x≈208…392.

   The X is the logo's X: two tapered ribbons that are widest where they cross
   and narrow to near-points at the tips, each with a gentle bow — not two
   uniform bars forming a multiplication sign. Every ribbon is a filled path;
   the stroke-driven reveals keep working because each ribbon is shown through
   a mask whose centreline carries the `.bar b{n}` classes. */

export const BARS = [
  { x1: 34, y1: 166, x2: 166, y2: 34 },
  { x1: 34, y1: 34, x2: 166, y2: 166 },
];

/** The wordmark. Latin, tracked wide, exactly like the logo lockup. */
export const WORD = 'Xdars';

/** Replace the scope token `&` with the instance class so each mount is isolated. */
export const scoped = (uid, css) => css.replace(/&/g, '.' + uid);

/* ---------- ribbon geometry ----------
   a = start tip, b = end tip, c = quadratic control point (the bow),
   peak = where the ribbon is thickest along its own length. */

const ARM = [
  { a: [34, 166], b: [166, 34], c: [108, 111], peak: 0.46 },
  { a: [34, 34], b: [166, 166], c: [92, 89], peak: 0.54 },
];

const MAXHW = 18;
const N = 17;
const lerp = (a, b, t) => a + (b - a) * t;

function armPoint(arm, t) {
  const u = 1 - t;
  return [
    u * u * arm.a[0] + 2 * u * t * arm.c[0] + t * t * arm.b[0],
    u * u * arm.a[1] + 2 * u * t * arm.c[1] + t * t * arm.b[1],
  ];
}

/** Ribbon half-width at t: thick at the peak, tapering to a near-point. */
function armHalf(i, t) {
  const p = ARM[i].peak;
  const u = t < p ? t / p : (1 - t) / (1 - p);
  return MAXHW * (0.16 + 0.84 * Math.pow(Math.sin((u * Math.PI) / 2), 0.85));
}

export function armPath(i) {
  const { a, b, c } = ARM[i];
  return `M${a[0]} ${a[1]}Q${c[0]} ${c[1]} ${b[0]} ${b[1]}`;
}

/** Filled ribbon path. `shift` slides the band across its normal, `scale` thins it. */
export function ribbonD(i, { t0 = 0, t1 = 1, n = N, shift = 0, scale = 1 } = {}) {
  const pts = Array.from({ length: n }, (_, k) => {
    const t = lerp(t0, t1, k / (n - 1));
    return { t, p: armPoint(ARM[i], t) };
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
  const f = (arr) => arr.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join('L');
  return `M${f(left)}L${f(right.reverse())}Z`;
}

export function defs(uid) {
  return `<defs>
    <linearGradient id="${uid}-g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#6D28D9"/>
      <stop offset=".34" stop-color="#9333EA"/>
      <stop offset=".62" stop-color="#C026D3"/>
      <stop offset="1" stop-color="#F472B6"/>
    </linearGradient>
    <linearGradient id="${uid}-g2" x1="1" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F472B6"/>
      <stop offset=".38" stop-color="#C026D3"/>
      <stop offset=".68" stop-color="#9333EA"/>
      <stop offset="1" stop-color="#5B21B6"/>
    </linearGradient>
    <linearGradient id="${uid}-gu" gradientUnits="userSpaceOnUse" x1="34" y1="166" x2="166" y2="34">
      <stop offset="0" stop-color="#5B21B6"/>
      <stop offset=".28" stop-color="#8B5CF6"/>
      <stop offset=".55" stop-color="#C026D3"/>
      <stop offset=".8" stop-color="#EC4899"/>
      <stop offset="1" stop-color="#FB7185"/>
    </linearGradient>
    <linearGradient id="${uid}-gu2" gradientUnits="userSpaceOnUse" x1="34" y1="34" x2="166" y2="166">
      <stop offset="0" stop-color="#F472B6"/>
      <stop offset=".26" stop-color="#EC4899"/>
      <stop offset=".54" stop-color="#C026D3"/>
      <stop offset=".8" stop-color="#9333EA"/>
      <stop offset="1" stop-color="#6D28D9"/>
    </linearGradient>
    <linearGradient id="${uid}-sh1" gradientUnits="userSpaceOnUse" x1="44" y1="156" x2="156" y2="44">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity=".08"/>
      <stop offset=".34" stop-color="#FFFFFF" stop-opacity=".78"/>
      <stop offset=".72" stop-color="#FDF4FF" stop-opacity=".42"/>
      <stop offset="1" stop-color="#FFFFFF" stop-opacity=".06"/>
    </linearGradient>
    <linearGradient id="${uid}-sh2" gradientUnits="userSpaceOnUse" x1="44" y1="44" x2="156" y2="156">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity=".7"/>
      <stop offset=".38" stop-color="#FDF4FF" stop-opacity=".42"/>
      <stop offset=".76" stop-color="#FFFFFF" stop-opacity=".12"/>
      <stop offset="1" stop-color="#FFFFFF" stop-opacity=".04"/>
    </linearGradient>
    <linearGradient id="${uid}-gsoft" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity=".9"/>
      <stop offset=".55" stop-color="#E9D5FF" stop-opacity=".35"/>
      <stop offset="1" stop-color="#A855F7" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="${uid}-halo">
      <stop offset="0" stop-color="#C084FC" stop-opacity=".5"/>
      <stop offset=".48" stop-color="#7C3AED" stop-opacity=".17"/>
      <stop offset="1" stop-color="#7C3AED" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${uid}-spark">
      <stop offset="0" stop-color="#FFFFFF"/>
      <stop offset=".55" stop-color="#F0ABFC"/>
      <stop offset="1" stop-color="#C026D3"/>
    </radialGradient>
    <filter id="${uid}-blur" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="7"/>
    </filter>
    <filter id="${uid}-blur2" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="2.4"/>
    </filter>
  </defs>`;
}

/* ---------- the mark ---------- */

/** One ribbon with its cast shadow, body, gloss band and specular edge. */
export function ribbonLayers(uid, i, { gloss = true } = {}) {
  const body = ribbonD(i);
  const cast = `<g transform="translate(2 8)" opacity=".45"><path d="${body}" style="fill:var(--xd-cast,#160825)"/></g>`;
  const sheen = `<path d="${ribbonD(i, { shift: -0.34, scale: 0.34 })}" fill="url(#${uid}-sh${i + 1})"/>`;
  const spec = `<path d="${ribbonD(i, { shift: -0.62, scale: 0.11 })}" fill="#FFFFFF" opacity=".8"/>`;
  return `${gloss ? cast : ''}<path d="${body}" fill="url(#${uid}-gu${i ? '2' : ''})"/>${gloss ? sheen + spec : ''}`;
}

/** Both ribbons as plain filled paths (for masks, ghosts and flat recolours). */
export function ribbons(uid, { fill = '#FFFFFF', extra = '', scale = 1 } = {}) {
  return ARM.map(
    (_, i) => `<path d="${ribbonD(i, { scale })}" fill="${fill}" ${extra}/>`
  ).join('');
}

/** The animated mark: each ribbon masked by a stroke that carries `.bar b{n}`,
    so a concept's own stroke animation still draws the ribbon in. */
export function bars(uid, { cls = 'bar', gloss = true } = {}) {
  return ARM.map((_, i) => {
    const n = i + 1;
    return `<mask id="${uid}-xm${n}" maskUnits="userSpaceOnUse" x="-60" y="-60" width="520" height="320">
        <path class="${cls} b${n}" d="${armPath(i)}" pathLength="187" fill="none"
          stroke="#FFFFFF" stroke-width="80" stroke-linecap="round"/>
      </mask>
      <g mask="url(#${uid}-xm${n})">${ribbonLayers(uid, i, { gloss })}</g>`;
  }).join('');
}

export function word(uid, { size = 58, x = 300, y = 118, cls = '', fill = null, weight = 800, track = 184 } = {}) {
  return `<text class="w-word ${cls}" x="${x}" y="${y}" text-anchor="middle" font-size="${size}" ` +
    `font-weight="${weight}" fill="${fill || `url(#${uid}-g)`}" ` +
    `textLength="${track}" lengthAdjust="spacing">${WORD}</text>`;
}

/** Wrap mark + word into one SVG stage. `mode: 'mark'` drops the word and crops to the mark. */
export function compose(uid, { mark = '', w = '', mode = 'lockup', css = '', cls = '', extraDefs = '' }) {
  const isMark = mode === 'mark';
  const vb = isMark ? '0 0 200 200' : '0 0 400 200';
  const html = `<svg class="stage-svg ${cls}" viewBox="${vb}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    ${defs(uid)}${extraDefs}
    <g class="scene">${mark}${isMark ? '' : w}</g>
  </svg>`;
  return { html, css: scoped(uid, css) };
}

/* ---------- geometry helpers ---------- */

/** Filled ribbon/band around a polyline. Same command structure for any point count → SMIL-morphable. */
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
  const f = (arr) => arr.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L');
  return `M${f(left)}L${f(right.reverse())}Z`;
}

export const linePoints = (a, b, n) =>
  Array.from({ length: n }, (_, i) => [
    a[0] + ((b[0] - a[0]) * i) / (n - 1),
    a[1] + ((b[1] - a[1]) * i) / (n - 1),
  ]);

export function wavePoints(n, phase, yBase, amp, x0 = 4, x1 = 196) {
  return Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1);
    return [x0 + (x1 - x0) * t, yBase + Math.sin(t * Math.PI * 2 + phase) * amp];
  });
}

/* ---------- runtime helpers ---------- */

/** Split the wordmark into per-glyph <text> nodes so each letter can animate on its own.
    Positions are measured, so the exact letterforms and the wide tracking survive. */
export function explodeWord(svg) {
  svg.querySelectorAll('text.w-word').forEach((t) => {
    try {
      const n = t.getNumberOfChars();
      if (!n || n > 8) return;
      const frag = document.createDocumentFragment();
      const y = t.getAttribute('y');
      const size = t.getAttribute('font-size');
      const weight = t.getAttribute('font-weight');
      const fill = t.getAttribute('fill');
      const text = t.textContent;
      for (let i = 0; i < n; i++) {
        const s = t.getStartPositionOfChar(i);
        const e = t.getEndPositionOfChar(i);
        const el = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        el.setAttribute('x', ((s.x + e.x) / 2).toFixed(2));
        el.setAttribute('y', y);
        el.setAttribute('text-anchor', 'middle');
        el.setAttribute('font-size', size);
        el.setAttribute('font-weight', weight);
        el.setAttribute('fill', fill);
        el.setAttribute('class', 'glyph');
        el.setAttribute('style', `--i:${i}`);
        el.textContent = text[i];
        frag.appendChild(el);
      }
      t.replaceWith(frag);
    } catch (err) {
      /* keep the whole word if metrics are unavailable */
    }
  });
}

/** Freeze SMIL-driven concepts at their final attribute state. */
export function stripSMIL(svg) {
  svg.querySelectorAll('animate, animateTransform, animateMotion').forEach((n) => n.remove());
}

/** The static brand lockup used in the header — same mark, plus the logo's sparkle. */
export function staticLockup() {
  const uid = 'brand';
  return `<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    ${defs(uid)}
    <circle cx="100" cy="100" r="94" fill="url(#${uid}-halo)" opacity=".6"/>
    ${bars(uid)}
    <path d="M170 18C171.4 28.6 175.4 32.6 186 34 175.4 35.4 171.4 39.4 170 50 168.6 39.4 164.6 35.4 154 34 164.6 32.6 168.6 28.6 170 18Z"
      fill="url(#${uid}-spark)"/>
    ${word(uid)}
  </svg>`;
}
