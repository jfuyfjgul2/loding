import { defs } from './core.js';
import { wordBlock } from './type.js';
import { art, ink, halo, silhouette, officialDefs } from './official.js';

/** The static brand lockup used in the header: the official X + the dars wordmark. */
export function staticLockup() {
  const uid = 'brand';
  const w = wordBlock(uid);
  return `<svg viewBox="0 0 460 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    ${defs(uid)}${officialDefs(uid)}${silhouette(uid)}
    ${halo(uid)}
    ${art(uid)}
    ${ink(uid)}
    ${w.html}
  </svg>`;
}
