/* Concept C — Premium Minimal.

   One hairline ring, one arc that completes a precise lap, and a single slow
   specular pass over the mark. No halo, no particles, no second accent: the
   restraint is the point. The wordmark stays still the whole time. */

import { art, stage } from './kit.js';

/* 2πr for the 105-unit ring the arc rides on. */
const R = 105;
const C = +(2 * Math.PI * R).toFixed(2);

export default {
  id: 'minimal',
  letter: 'C',
  name: 'Premium Minimal',
  fa: 'مینیمال ممتاز',
  cycle: 5.2,
  desc: 'یک حلقهٔ موی‌باریک دور نشان کامل می‌شود، نشان با تیلت و جابه‌جایی بسیار ظریف نفس می‌کشد و یک گذر نور روی شیشه تمام ماجراست.',
  tags: ['حلقهٔ دقیق', 'گذر نور', 'سکوت'],

  build(uid, { mode = 'lockup' } = {}) {
    const layers = `
      <circle class="track" cx="100" cy="100" r="${R}" fill="none" stroke="currentColor" stroke-width=".8"/>
      <circle class="arc" cx="100" cy="100" r="${R}" fill="none" stroke="url(#${uid}-ring)" stroke-width="2.2"
        stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="0" transform="rotate(-90 100 100)"/>
      <ellipse class="cast" cx="100" cy="172" rx="52" ry="5" fill="url(#${uid}-halo)"/>
      <g class="body">
        ${art(uid)}
        <g class="fx" mask="url(#${uid}-clip)">
          <g transform="rotate(-18 100 100)">
            <rect class="spec" x="-190" y="-90" width="60" height="380" fill="url(#${uid}-shine)"/>
          </g>
        </g>
      </g>`;

    const css = `
      & .track{opacity:.14}
      & .arc{animation:${uid}-arc 5.2s cubic-bezier(.42,0,.36,1) infinite;animation-fill-mode:backwards}
      & .cast{opacity:.4;transform-box:view-box;transform-origin:100px 172px;
        animation:${uid}-cast 5.2s ease-in-out infinite;animation-fill-mode:backwards}
      & .body{transform-box:view-box;transform-origin:100px 100px;
        animation:${uid}-drift 5.2s ease-in-out infinite;animation-fill-mode:backwards}
      & .spec{animation:${uid}-spec 5.2s cubic-bezier(.45,0,.3,1) infinite;animation-fill-mode:backwards}

      @keyframes ${uid}-arc{
        0%{stroke-dashoffset:${C};opacity:0}
        4%{opacity:1}
        88%{stroke-dashoffset:0;opacity:1}
        97%,100%{stroke-dashoffset:0;opacity:0}}
      @keyframes ${uid}-cast{0%,100%{opacity:.32;transform:scaleX(.96)}50%{opacity:.5;transform:scaleX(1.04)}}
      @keyframes ${uid}-drift{0%,100%{transform:rotate(-1.2deg) scale(1)}50%{transform:rotate(1.2deg) scale(1.008)}}
      @keyframes ${uid}-spec{0%,26%{transform:translateX(0)}78%,100%{transform:translateX(430px)}}`;

    return stage(uid, { mode, layers, css });
  },
};
