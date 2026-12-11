/* Shared SVG plumbing for the Xdars gallery.

   The mark itself is the official artwork (see official.js); this module only
   carries the gradients the wordmark, halos and loaders share. */

export const scoped = (uid, css) => css.replace(/&/g, '.' + uid);

const STOPS = [
  ['0', '#5B21B6'],
  ['0.24', '#7C3AED'],
  ['0.5', '#A855F7'],
  ['0.74', '#E0399B'],
  ['1', '#F472B6'],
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

/** Freeze SMIL-driven concepts at their final attribute state. */
export function stripSMIL(svg) {
  svg.querySelectorAll('animate, animateTransform, animateMotion').forEach((n) => n.remove());
}
