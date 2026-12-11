import { compose, ribbonMark } from '../core.js';
import { wordBlock, progressBar, letterReveal } from '../type.js';

export default {
  id: 'loom',
  n: '۰۱',
  name: 'بافت',
  en: 'Loom',
  tags: ['ترسیم تدریجی', 'بافت روبان'],
  desc: 'دو روبان از گوشه‌های مقابل کشیده می‌شوند و در نقطهٔ تلاقی روی هم می‌لغزند؛ همان لحظه حروف از دل روبان بیرون می‌آیند و «درس» زیر آن‌ها آشکار می‌شود.',
  build(uid, mode) {
    const mark = `<circle class="halo fx" cx="100" cy="100" r="98" fill="url(#${uid}-halo)"/>
      ${ribbonMark(uid, { over: 0, reveal: true })}`;

    const w = mode === 'mark' ? '' :
      wordBlock(uid, { variant: 'row', faSize: 32, wipe: true }).html +
      progressBar(uid, { x: 196, y: 188, w: 68 });

    const css = `
      & .bar{stroke-dasharray:100;stroke-dashoffset:0}
      & .b0{animation:${uid}-d0 7.2s cubic-bezier(.68,0,.24,1) infinite;animation-fill-mode:backwards}
      & .b1{animation:${uid}-d1 7.2s cubic-bezier(.68,0,.24,1) infinite;animation-fill-mode:backwards}
      & .halo{opacity:0;animation:${uid}-halo 7.2s ease-out infinite}
      & .scene{transform-box:view-box;transform-origin:50% 50%;animation:${uid}-settle 7.2s cubic-bezier(.3,0,.2,1) infinite}
      ${letterReveal(uid, { dur: 7.2, from: 34, step: 4, span: 20, hold: 90 })}
      & .fa-wipe{transform:scaleX(1);animation:${uid}-wipe 7.2s cubic-bezier(.6,0,.2,1) infinite;animation-fill-mode:backwards}
      & .rule{stroke-dasharray:100;stroke-dashoffset:0;animation:${uid}-rule 7.2s cubic-bezier(.5,0,.2,1) infinite;animation-fill-mode:backwards}
      & .prog-fill{transform-box:fill-box;transform-origin:right;transform:scaleX(1);animation:${uid}-prog 7.2s linear infinite;animation-fill-mode:backwards}
      & .prog-dot{opacity:1;animation:${uid}-dot 7.2s linear infinite;animation-fill-mode:backwards}

      @keyframes ${uid}-d0{0%{stroke-dashoffset:100}24%,86%{stroke-dashoffset:0}100%{stroke-dashoffset:100}}
      @keyframes ${uid}-d1{0%{stroke-dashoffset:100}32%,86%{stroke-dashoffset:0}100%{stroke-dashoffset:100}}
      @keyframes ${uid}-halo{0%,12%{opacity:0}30%,84%{opacity:.8}100%{opacity:0}}
      @keyframes ${uid}-settle{0%,28%{transform:scale(1)}34%{transform:scale(.972)}42%,100%{transform:scale(1)}}
      @keyframes ${uid}-wipe{0%,56%{transform:scaleX(0)}70%,90%{transform:scaleX(1)}100%{transform:scaleX(0)}}
      @keyframes ${uid}-rule{0%,54%{stroke-dashoffset:100}66%,90%{stroke-dashoffset:0}100%{stroke-dashoffset:100}}
      @keyframes ${uid}-prog{0%{transform:scaleX(0)}86%{transform:scaleX(1)}88%,100%{transform:scaleX(0)}}
      @keyframes ${uid}-dot{0%{opacity:0;transform:translateX(0)}5%{opacity:1}86%{opacity:1;transform:translateX(-68px)}88%,100%{opacity:0;transform:translateX(-68px)}}
    `;

    return compose(uid, { mark, w, mode, css });
  },
};
