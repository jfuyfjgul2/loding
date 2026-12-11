import { compose, chiselMark } from '../core.js';
import { wordBlock, progressBar, letterReveal, faReveal } from '../type.js';

export default {
  id: 'signal',
  n: '۱۰',
  name: 'سیگنال',
  en: 'Signal',
  tags: ['اسکن', 'ترسیم داده'],
  desc: 'یک خط اسکن از بالا تا پایین حرکت می‌کند و نشان را خط‌به‌خط آشکار می‌کند؛ بعد یک نقطهٔ نورانی مسیر حروف را می‌پیماید و «درس» مثل خروجی یک دستگاه، حرف‌به‌حرف چاپ می‌شود.',
  build(uid, mode) {
    const mark = `
      <defs>
        <mask id="${uid}-scan" maskUnits="userSpaceOnUse" x="-10" y="-10" width="480" height="220">
          <rect class="scanwin" x="-10" y="-210" width="480" height="210" fill="#fff"/>
        </mask>
        <linearGradient id="${uid}-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#C026D3" stop-opacity="0"/>
          <stop offset=".5" stop-color="#F0ABFC" stop-opacity=".95"/>
          <stop offset="1" stop-color="#8B5CF6" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <circle class="halo fx" cx="100" cy="100" r="98" fill="url(#${uid}-halo)"/>
      <g mask="url(#${uid}-scan)">${chiselMark(uid)}</g>
      <rect class="beam fx" x="10" y="-2" width="180" height="2" fill="url(#${uid}-beam)"/>`;

    const w = mode === 'mark' ? '' :
      wordBlock(uid, { variant: 'row', faSize: 32, split: true, light: true }).html +
      progressBar(uid, { x: 196, y: 188, w: 68 });

    const css = `
      & .scanwin{animation:${uid}-scan 7.6s cubic-bezier(.45,0,.2,1) infinite;animation-fill-mode:backwards}
      & .beam{animation:${uid}-beam 7.6s cubic-bezier(.45,0,.2,1) infinite;animation-fill-mode:backwards}
      & .halo{opacity:0;animation:${uid}-halo 7.6s ease-out infinite}
      & .wlight{opacity:0;animation:${uid}-light 7.6s linear infinite}
      & .wlight path{stroke-dasharray:9 91;stroke-dashoffset:0;animation:${uid}-spark 7.6s linear infinite;animation-fill-mode:backwards}
      & .wlight .g-d path{animation-delay:.0s}
      ${letterReveal(uid, { dur: 7.6, from: 48, step: 3.6, span: 15, hold: 92 })}
      ${faReveal(uid, { dur: 7.6, from: 68, step: 3.4, span: 9, hold: 92 })}
      & .rule{stroke-dasharray:100;stroke-dashoffset:0;animation:${uid}-rule 7.6s cubic-bezier(.5,0,.2,1) infinite;animation-fill-mode:backwards}
      & .prog-fill{transform-box:fill-box;transform-origin:right;transform:scaleX(1);animation:${uid}-prog 7.6s linear infinite;animation-fill-mode:backwards}
      & .prog-dot{opacity:1;animation:${uid}-dot 7.6s linear infinite;animation-fill-mode:backwards}
      & .scene{animation:${uid}-fade 7.6s linear infinite}

      @keyframes ${uid}-scan{0%,6%{transform:translateY(0)}34%,90%{transform:translateY(212px)}100%{transform:translateY(0)}}
      @keyframes ${uid}-beam{0%,6%{opacity:0;transform:translateY(0)}10%{opacity:.95}34%{opacity:0;transform:translateY(212px)}100%{opacity:0;transform:translateY(212px)}}
      @keyframes ${uid}-light{0%,44%{opacity:0}48%,64%{opacity:1}68%,100%{opacity:0}}
      @keyframes ${uid}-spark{0%,44%{stroke-dashoffset:100}64%,100%{stroke-dashoffset:-100}}
      @keyframes ${uid}-halo{0%,24%{opacity:0}44%,88%{opacity:.55}100%{opacity:0}}
      @keyframes ${uid}-rule{0%,56%{stroke-dashoffset:100}68%,92%{stroke-dashoffset:0}100%{stroke-dashoffset:100}}
      @keyframes ${uid}-prog{0%{transform:scaleX(0)}90%{transform:scaleX(1)}92%,100%{transform:scaleX(0)}}
      @keyframes ${uid}-dot{0%{opacity:0;transform:translateX(0)}5%{opacity:1}90%{opacity:1;transform:translateX(-68px)}92%,100%{opacity:0;transform:translateX(-68px)}}
      @keyframes ${uid}-fade{0%,92%{opacity:1}99%,100%{opacity:0}}
    `;

    return compose(uid, { mark, w, mode, css });
  },
};
