/* Concept A — Living Brand.

   The lockup behaves like something alive: a soft violet aura breathes behind
   the icon, the mark floats a hair above its own shadow, and a slow band of
   light crosses the glass once per cycle. The wordmark rises out of that light
   and clears again, so the loop has a beginning, a middle and an end. */

import { art, halo, SPARK, stage } from './kit.js';

export default {
  id: 'living',
  letter: 'A',
  name: 'Living Brand',
  fa: 'برند زنده',
  cycle: 6.4,
  desc: 'نشان نفس می‌کشد: هالهٔ نرم بنفش پشت آن باز و بسته می‌شود، نور آرام روی شیشه می‌گذرد و واژه‌نشان همراه همان نور بالا می‌آید.',
  tags: ['هالهٔ نرم', 'نور روی شیشه', 'نفس پیوسته'],

  build(uid, { mode = 'lockup' } = {}) {
    const layers = `
      ${halo(uid, { r: 118, cls: 'aura' })}
      <ellipse class="floor" cx="100" cy="174" rx="58" ry="6" fill="url(#${uid}-halo)"/>
      <g class="body">
        ${art(uid)}
        <g class="fx" mask="url(#${uid}-clip)">
          <g transform="rotate(-30 100 100)">
            <rect class="sh" x="-150" y="-90" width="54" height="380" fill="url(#${uid}-shine)"/>
          </g>
        </g>
        <circle class="glint" cx="${SPARK.x}" cy="${SPARK.y}" r="19" fill="url(#${uid}-glint)"/>
      </g>`;

    const css = `
      & .aura{opacity:.7;transform-box:view-box;transform-origin:100px 100px;
        animation:${uid}-breath 6.4s ease-in-out infinite;animation-fill-mode:backwards}
      & .floor{opacity:.45;transform-box:view-box;transform-origin:100px 174px;
        animation:${uid}-floor 6.4s ease-in-out infinite;animation-fill-mode:backwards}
      & .body{transform-box:view-box;transform-origin:100px 100px;
        animation:${uid}-lift 6.4s ease-in-out infinite;animation-fill-mode:backwards}
      & .sh{animation:${uid}-sweep 6.4s cubic-bezier(.45,0,.25,1) infinite;animation-fill-mode:backwards}
      & .glint{opacity:0;animation:${uid}-glint 6.4s ease-in-out infinite;animation-fill-mode:backwards}
      & .wordtext{opacity:1;animation:${uid}-name 1.2s ease-out 1.3s 1 both}
      & .wipe{transform-box:fill-box;transform-origin:left center;transform:scaleX(1);
        animation:${uid}-wipe 1.3s cubic-bezier(.62,0,.24,1) 1.1s 1 both}

      @keyframes ${uid}-breath{0%,100%{opacity:.5;transform:scale(1)}46%{opacity:.95;transform:scale(1.08)}}
      @keyframes ${uid}-floor{0%,100%{opacity:.32;transform:scaleX(.92)}50%{opacity:.58;transform:scaleX(1.06)}}
      @keyframes ${uid}-lift{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-3px) scale(1.015)}}
      @keyframes ${uid}-sweep{0%,24%{transform:translateX(0)}64%,100%{transform:translateX(430px)}}
      @keyframes ${uid}-glint{0%,28%{opacity:0}36%{opacity:.95}48%{opacity:0}100%{opacity:0}}
      @keyframes ${uid}-name{from{opacity:0}to{opacity:1}}
      @keyframes ${uid}-wipe{from{transform:scaleX(0)}to{transform:scaleX(1)}}`;

    return stage(uid, { mode, layers, css });
  },
};
