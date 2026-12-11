import { defs, ribbonMark, foldMark, chiselMark, moduleMark, wireMark, stackMark, discMark, dotsMark } from './core.js';
import { latin, persian, rule, wordBlock } from './type.js';

/** The static brand lockup used in the header. */
export function staticLockup() {
  const uid = 'brand';
  const w = wordBlock(uid, { variant: 'row', x: 214, baseline: 132, size: 0.95, faSize: 32 });
  return `<svg viewBox="0 0 460 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    ${defs(uid)}
    <circle cx="100" cy="100" r="98" fill="url(#${uid}-halo)"/>
    ${ribbonMark(uid, { over: 0 })}
    ${w.html}
  </svg>`;
}
