/* Shared plumbing for the Xdars loading lab.

   The official icon is a flattened PNG, so nothing here redraws it: every
   effect sits around the artwork or is clipped by its own alpha. A concept
   returns { html, css } and the lab mounts it under a unique uid, so several
   copies of the same concept never share gradient or mask ids. */

import { defs as coreDefs, scoped } from '../core.js';
import { art, halo, officialDefs, silhouette, SPARK, ART } from '../official.js';
import { wordText } from '../type.js';

export { art, halo, silhouette, SPARK, ART };

/* The lockup gets extra head and foot room so orbits and halos can breathe
   around the wide artwork without ever touching it. */
export const VIEWBOX = { mark: '0 0 200 200', lockup: '0 -26 460 252' };

/** Gradients the loading concepts share. */
export function labDefs(uid) {
  return `<defs>
    <linearGradient id="${uid}-ring" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#7C3AED"/>
      <stop offset=".5" stop-color="#C026D3"/>
      <stop offset="1" stop-color="#F472B6"/>
    </linearGradient>
    <radialGradient id="${uid}-dot">
      <stop offset="0" stop-color="#FFFFFF"/>
      <stop offset=".42" stop-color="#F9A8D4"/>
      <stop offset="1" stop-color="#C026D3" stop-opacity="0"/>
    </radialGradient>
  </defs>`;
}

/** One stage: brand defs, the alpha mask, the concept layers and the wordmark. */
export function stage(uid, { mode = 'lockup', layers = '', css = '' } = {}) {
  return {
    html: `<svg class="lab-svg" viewBox="${VIEWBOX[mode]}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      ${coreDefs(uid)}${officialDefs(uid)}${labDefs(uid)}${silhouette(uid)}
      <g class="scene">${layers}${mode === 'mark' ? '' : wordText(uid)}</g>
    </svg>`,
    css: scoped(uid, css),
  };
}
