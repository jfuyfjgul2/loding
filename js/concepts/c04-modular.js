import { compose, moduleMark } from '../core.js';
import { wordBlock, progressCells, letterReveal, faReveal } from '../type.js';

export default {
  id: 'modular',
  n: '۰۴',
  name: 'قطعه',
  en: 'Modular',
  tags: ['شبکه', 'مونتاژ'],
  desc: 'یک شبکهٔ اندازه‌گیری روشن می‌شود و چهار قطعهٔ نشان با ضربهٔ دقیق سر جایشان قفل می‌شوند؛ بعد حروف از همان شبکه بیرون می‌آیند و «درس» حرف‌به‌حرف تایپ می‌شود.',
  build(uid, mode) {
    const grid = Array.from({ length: 25 }, (_, i) => {
      const x = 18 + (i % 5) * 41;
      const y = 18 + Math.floor(i / 5) * 41;
      return `<rect class="gcell" style="--g:${i}" x="${x}" y="${y}" width="7" height="7" rx="1.4"/>`;
    }).join('');

    const mark = `<circle class="halo fx" cx="100" cy="100" r="96" fill="url(#${uid}-halo)"/>
      <g class="grid fx">${grid}</g>
      ${moduleMark(uid)}
      <circle class="snap fx" cx="100" cy="100" r="58" fill="none" stroke="url(#${uid}-a0)" stroke-width="1.2"/>`;

    const w = mode === 'mark' ? '' :
      wordBlock(uid, { variant: 'tag', faSize: 26, split: true }).html +
      progressCells(uid, { x: 198, y: 186 });

    const cells = [0, 1, 2, 3]
      .map((i) => `@keyframes ${uid}-cell${i}{0%,${i * 14}%{opacity:.16}${i * 14 + 11}%,88%{opacity:1}94%,100%{opacity:.16}}`)
      .join('');

    const css = `
      & .gcell{fill:url(#${uid}-a0);opacity:0;animation:${uid}-grid 7.4s cubic-bezier(.4,0,.2,1) infinite;animation-fill-mode:backwards;
        animation-delay:calc(var(--g) * .008s)}
      & .grid{opacity:1;animation:${uid}-gridfade 7.4s linear infinite}
      & .mod{transform-box:view-box;opacity:1}
      & .m0{animation:${uid}-snap0 7.4s cubic-bezier(.2,1.42,.36,1) infinite;animation-fill-mode:backwards}
      & .m1{animation:${uid}-snap1 7.4s cubic-bezier(.2,1.42,.36,1) infinite;animation-fill-mode:backwards}
      & .m2{animation:${uid}-snap2 7.4s cubic-bezier(.2,1.42,.36,1) infinite;animation-fill-mode:backwards}
      & .m3{animation:${uid}-snap3 7.4s cubic-bezier(.2,1.42,.36,1) infinite;animation-fill-mode:backwards}
      & .mod-core{opacity:1;animation:${uid}-core 7.4s cubic-bezier(.2,1.5,.4,1) infinite;animation-fill-mode:backwards;transform-box:fill-box;transform-origin:50% 50%}
      & .snap{opacity:0;transform-box:view-box;transform-origin:100px 100px;animation:${uid}-ring 7.4s ease-out infinite}
      & .halo{opacity:0;animation:${uid}-halo 7.4s ease-out infinite}
      ${letterReveal(uid, { dur: 7.4, from: 40, step: 3.4, span: 18, hold: 90, ease: 'cubic-bezier(.34,1.3,.5,1)' })}
      ${faReveal(uid, { dur: 7.4, from: 64, step: 4, span: 10, hold: 90 })}
      & .tagbox{animation:${uid}-tag 7.4s cubic-bezier(.4,0,.2,1) infinite;animation-fill-mode:backwards;transform-box:fill-box;transform-origin:50% 50%}
      & .rule{stroke-dasharray:100;stroke-dashoffset:0;animation:${uid}-rule 7.4s cubic-bezier(.5,0,.2,1) infinite;animation-fill-mode:backwards}
      & .cell{animation:${uid}-cell 7.4s linear infinite;animation-fill-mode:backwards}
      & .prog-cells .cell:nth-child(1){animation-name:${uid}-cell0}
      & .prog-cells .cell:nth-child(2){animation-name:${uid}-cell1}
      & .prog-cells .cell:nth-child(3){animation-name:${uid}-cell2}
      & .prog-cells .cell:nth-child(4){animation-name:${uid}-cell3}

      @keyframes ${uid}-grid{0%{opacity:0}6%,30%{opacity:.9}42%,100%{opacity:0}}
      @keyframes ${uid}-gridfade{0%,30%{opacity:1}42%,100%{opacity:0}}
      @keyframes ${uid}-snap0{0%,6%{opacity:0;transform:translate(-52px,-52px) scale(.35)}30%,100%{opacity:1;transform:none}}
      @keyframes ${uid}-snap1{0%,9%{opacity:0;transform:translate(52px,-52px) scale(.35)}34%,100%{opacity:1;transform:none}}
      @keyframes ${uid}-snap2{0%,12%{opacity:0;transform:translate(52px,52px) scale(.35)}38%,100%{opacity:1;transform:none}}
      @keyframes ${uid}-snap3{0%,15%{opacity:0;transform:translate(-52px,52px) scale(.35)}42%,100%{opacity:1;transform:none}}
      @keyframes ${uid}-core{0%,30%{opacity:0;transform:scale(0)}40%,100%{opacity:1;transform:none}}
      @keyframes ${uid}-ring{0%,34%{opacity:0;transform:scale(.4)}44%{opacity:.8}62%,100%{opacity:0;transform:scale(1.25)}}
      @keyframes ${uid}-halo{0%,26%{opacity:0}44%,84%{opacity:.7}100%{opacity:0}}
      @keyframes ${uid}-tag{0%,64%{opacity:0;transform:scale(.6)}76%,90%{opacity:1;transform:none}100%{opacity:0;transform:scale(.6)}}
      @keyframes ${uid}-rule{0%,62%{stroke-dashoffset:100}74%,90%{stroke-dashoffset:0}100%{stroke-dashoffset:100}}
      ${cells}
    `;

    return compose(uid, { mark, w, mode, css });
  },
};
