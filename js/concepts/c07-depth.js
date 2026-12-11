import { compose, stackMark, stencilMask } from '../core.js';
import { wordBlock, progressBar, letterReveal } from '../type.js';

export default {
  id: 'depth',
  n: '۰۷',
  name: 'عمق',
  en: 'Depth',
  tags: ['عمق', 'پارالاکس'],
  desc: 'نشان از چند لایه ساخته می‌شود: اول روی هم می‌نشینند، بعد در عمق از هم جدا می‌شوند و نور روی لبه‌ها می‌لغزد. واژه کمی دیرتر و کم‌تر حرکت می‌کند تا عمق حس شود.',
  build(uid, mode) {
    const mark = `
      ${stencilMask(uid)}
      <circle class="halo fx" cx="100" cy="100" r="98" fill="url(#${uid}-halo)"/>
      <g class="stack">
        ${stackMark(uid, { n: 5 })}
        <g mask="url(#${uid}-st)"><rect class="sweep fx" x="-70" y="-30" width="52" height="260" fill="url(#${uid}-shine)" transform="rotate(18 100 100)"/></g>
      </g>`;

    const w = mode === 'mark' ? '' :
      wordBlock(uid, { variant: 'row', faSize: 32 }).html +
      progressBar(uid, { x: 196, y: 188, w: 68 });

    const css = `
      & .lay{transform:translate(calc(var(--k) * -5px),calc(var(--k) * -5px));opacity:1;
        animation:${uid}-lay 7.8s cubic-bezier(.4,0,.2,1) infinite;animation-fill-mode:backwards}
      & .stack{transform-box:view-box;transform-origin:100px 100px;animation:${uid}-sway 7.8s cubic-bezier(.45,0,.55,1) infinite}
      & .sweep{opacity:0;animation:${uid}-sweep 7.8s cubic-bezier(.4,0,.4,1) infinite}
      & .halo{opacity:0;animation:${uid}-halo 7.8s ease-out infinite}
      & .latin{animation:${uid}-word 7.8s cubic-bezier(.4,0,.2,1) infinite;animation-fill-mode:backwards;transform-box:fill-box;transform-origin:50% 100%}
      & .fa-wrap{opacity:1;animation:${uid}-fa 7.8s cubic-bezier(.4,0,.2,1) infinite;animation-fill-mode:backwards}
      & .rule{stroke-dasharray:100;stroke-dashoffset:0;animation:${uid}-rule 7.8s cubic-bezier(.5,0,.2,1) infinite;animation-fill-mode:backwards}
      & .prog-fill{transform-box:fill-box;transform-origin:right;transform:scaleX(1);animation:${uid}-prog 7.8s linear infinite;animation-fill-mode:backwards}
      & .prog-dot{opacity:1;animation:${uid}-dot 7.8s linear infinite;animation-fill-mode:backwards}
      & .scene{animation:${uid}-fade 7.8s linear infinite}

      @keyframes ${uid}-lay{
        0%{opacity:0;transform:translate(0,0)}
        30%,90%{opacity:1;transform:translate(calc(var(--k) * -5px),calc(var(--k) * -5px))}
        100%{opacity:0;transform:translate(0,0)}
      }
      @keyframes ${uid}-sway{
        0%,46%{transform:none}
        58%{transform:translate(5px,-3px) scale(1.012)}
        70%{transform:translate(-4px,3px) scale(1)}
        100%{transform:none}
      }
      @keyframes ${uid}-sweep{0%,44%{opacity:0;transform:translateX(0)}48%{opacity:.9}64%{opacity:0;transform:translateX(210px)}100%{opacity:0;transform:translateX(210px)}}
      @keyframes ${uid}-word{0%,42%{opacity:0;transform:translateY(9px) scale(.97)}56%,90%{opacity:1;transform:none}100%{opacity:0;transform:translateY(9px)}}
      @keyframes ${uid}-fa{0%,52%{opacity:0;transform:translateY(7px)}64%,90%{opacity:1;transform:none}100%{opacity:0;transform:translateY(7px)}}
      @keyframes ${uid}-rule{0%,52%{stroke-dashoffset:100}64%,90%{stroke-dashoffset:0}100%{stroke-dashoffset:100}}
      @keyframes ${uid}-prog{0%{transform:scaleX(0)}90%{transform:scaleX(1)}92%,100%{transform:scaleX(0)}}
      @keyframes ${uid}-dot{0%{opacity:0;transform:translateX(0)}5%{opacity:1}90%{opacity:1;transform:translateX(-68px)}92%,100%{opacity:0;transform:translateX(-68px)}}
      @keyframes ${uid}-halo{0%,24%{opacity:0}44%,88%{opacity:.7}100%{opacity:0}}
      @keyframes ${uid}-fade{0%,92%{opacity:1}99%,100%{opacity:0}}
    `;

    return compose(uid, { mark, w, mode, css });
  },
};
