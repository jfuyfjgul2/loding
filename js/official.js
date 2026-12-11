/* The official Xdars icon, wired for motion.

   The supplied artwork is a flattened PNG, so its ribbons, gloss, orbit and
   sparkle are pixels, not separate objects. We never redraw them: every concept
   animates around the real artwork — masks built from the icon's own alpha,
   light layers clipped by that alpha, and moving copies of the same image.
   The silhouette is therefore identical in all twelve concepts.

   Mark space is 200 × 200; the artwork occupies y 32.8…167.2. */

import { defs as coreDefs, scoped } from './core.js';
import { wordBlock, progressBar, progressRing, letterReveal } from './type.js';

export const ART_SRC = './assets/brand/xdars-mark.png';
export const MASK_SRC = './assets/brand/xdars-mask.png';
export const ART = { x: 0, y: 32.8, w: 200, h: 134.4 };

/** Sparkle centre and ribbon crossing, in mark space. */
export const SPARK = { x: 183, y: 43 };
export const CROSS = { x: 104, y: 103 };

const ATTRS = `x="${ART.x}" y="${ART.y}" width="${ART.w}" height="${ART.h}"`;

/** The official artwork. `cls` lets a concept animate its own copy. */
export const art = (uid, { cls = '', style = '', extra = '' } = {}) =>
  `<image class="art ${cls}" href="${ART_SRC}" ${ATTRS} ${style ? `style="${style}"` : ''} ${extra}/>`;

/** Mask of the icon's exact alpha — used to clip every light effect. */
export const silhouette = (uid) =>
  `<mask id="${uid}-clip" maskUnits="userSpaceOnUse" x="-80" y="0" width="360" height="200">
     <image href="${MASK_SRC}" ${ATTRS}/>
   </mask>`;

/** Flat one-ink silhouette for the monochrome proof. */
export const ink = (uid) =>
  `<rect class="ink" x="-80" y="0" width="360" height="200" fill="var(--ink)" mask="url(#${uid}-clip)"/>`;

export const halo = (uid, { cls = '', cx = 100, cy = 100, r = 98 } = {}) =>
  `<circle class="halo fx ${cls}" cx="${cx}" cy="${cy}" r="${r}" fill="url(#${uid}-halo)"/>`;

/** A soft light band travelling across the icon. */
export const sheen = (uid, { cls = '', angle = -38, w = 150, h = 340, x = -300, y = -70 } = {}) =>
  `<g class="sheen fx ${cls}" mask="url(#${uid}-clip)">
     <g transform="rotate(${angle} 100 100)">
       <rect class="sh" x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${uid}-sheen)"/>
     </g>
   </g>`;

/** Radial energy bloom, clipped to the icon. */
export const bloom = (uid, { cls = '', cx = CROSS.x, cy = CROSS.y, r = 170 } = {}) =>
  `<g class="fx" mask="url(#${uid}-clip)">
     <circle class="bloom ${cls}" cx="${cx}" cy="${cy}" r="${r}" fill="url(#${uid}-pulse)"/>
   </g>`;

export function officialDefs(uid) {
  return `<defs>
    <linearGradient id="${uid}-sheen" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity="0"/>
      <stop offset=".36" stop-color="#FFFFFF" stop-opacity=".08"/>
      <stop offset=".5" stop-color="#FFFFFF" stop-opacity=".58"/>
      <stop offset=".64" stop-color="#FFFFFF" stop-opacity=".08"/>
      <stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="${uid}-pulse">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity=".95"/>
      <stop offset=".34" stop-color="#F5D0FE" stop-opacity=".62"/>
      <stop offset=".68" stop-color="#C026D3" stop-opacity=".26"/>
      <stop offset="1" stop-color="#7C3AED" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${uid}-glint">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity="1"/>
      <stop offset=".34" stop-color="#F5D0FE" stop-opacity=".72"/>
      <stop offset="1" stop-color="#E879F9" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${uid}-edge" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#F5D0FE" stop-opacity=".9"/>
      <stop offset=".5" stop-color="#E879F9" stop-opacity=".25"/>
      <stop offset="1" stop-color="#7C3AED" stop-opacity=".9"/>
    </linearGradient>
  </defs>`;
}

/** Wraps mark layers + wordmark in one SVG stage. */
export function composeArt(uid, { mode = 'lockup', layers = '', w = '', css = '', cls = '', vb } = {}) {
  const box = vb || (mode === 'mark' ? '0 0 200 200' : '0 0 460 200');
  return {
    html: `<svg class="stage-svg ${cls}" viewBox="${box}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      ${coreDefs(uid)}${officialDefs(uid)}${silhouette(uid)}
      <g class="scene">${layers}${mode === 'mark' ? '' : w}</g>
    </svg>`,
    css: scoped(uid, css),
  };
}

/* ------------------------------------------------------------ wordmark */

export function wordLayer(uid, mode, { faSize = 32, ring = false, variant = 'row' } = {}) {
  if (mode === 'mark') return '';
  return (
    wordBlock(uid, { variant, faSize, wipe: true }).html +
    (ring ? progressRing(uid, { r: 94 }) : progressBar(uid, { x: 196, y: 188, w: 68 }))
  );
}

/** Shared reveal for the wordmark, the rule, «درس» and the loader. */
export function wordCss(uid, dur, { from = 58, hold = 94, ring = false } = {}) {
  const css = [
    `& .rule{stroke-dasharray:100;stroke-dashoffset:0;animation:${uid}-rule ${dur}s cubic-bezier(.5,0,.2,1) infinite;animation-fill-mode:backwards}`,
    `& .fa-wipe{transform:scaleX(1);animation:${uid}-fa ${dur}s cubic-bezier(.62,0,.2,1) infinite;animation-fill-mode:backwards}`,
    `@keyframes ${uid}-rule{0%,${from - 6}%{stroke-dashoffset:100}${from + 8}%,100%{stroke-dashoffset:0}}`,
    `@keyframes ${uid}-fa{0%,${from + 6}%{transform:scaleX(0)}${from + 20}%,100%{transform:scaleX(1)}}`,
    letterReveal(uid, { dur, from, step: 3.4, span: 14, hold }),
  ];
  if (ring) {
    css.push(
      `& .ring-fill{transform-box:fill-box;transform-origin:center;stroke-dasharray:100;stroke-dashoffset:0;animation:${uid}-ring ${dur}s linear infinite;animation-fill-mode:backwards}`,
      `@keyframes ${uid}-ring{0%{stroke-dashoffset:100}${hold}%{stroke-dashoffset:0}100%{stroke-dashoffset:0}}`
    );
  } else {
    css.push(
      `& .prog-fill{transform-box:fill-box;transform-origin:right;transform:scaleX(1);animation:${uid}-prog ${dur}s linear infinite;animation-fill-mode:backwards}`,
      `& .prog-dot{opacity:1;animation:${uid}-dot ${dur}s linear infinite;animation-fill-mode:backwards}`,
      `@keyframes ${uid}-prog{0%{transform:scaleX(0)}${hold}%{transform:scaleX(1)}100%{transform:scaleX(1)}}`,
      `@keyframes ${uid}-dot{0%{opacity:0;transform:translateX(0)}4%{opacity:1}${hold}%{opacity:1;transform:translateX(-68px)}100%{opacity:1;transform:translateX(-68px)}}`
    );
  }
  return css.join('\n');
}

/** Standard dissolve at the end of the loop so 0% and 100% match. */
export const fadeOut = (uid, dur, from = 94) =>
  `& .scene{animation:${uid}-out ${dur}s linear infinite;animation-fill-mode:backwards}
   @keyframes ${uid}-out{0%{opacity:0}2.5%,${from}%{opacity:1}100%{opacity:0}}`;
