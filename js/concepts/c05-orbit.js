import { compose, dotsMark, armPath } from '../core.js';
import { wordBlock, progressRing, letterReveal } from '../type.js';

export default {
  id: 'orbit',
  n: '۰۵',
  name: 'مدار',
  en: 'Orbit',
  tags: ['شبکه', 'هم‌ترازی'],
  desc: 'بیست‌وشش نقطه در مدارهای پراکنده می‌گردند و در یک لحظه به جای خودشان می‌رسند؛ کمان‌ها آن‌ها را به هم وصل می‌کنند و نشان از دل یک شبکهٔ در حال شکل‌گیری بیرون می‌آید.',
  build(uid, mode) {
    const mark = `
      <circle class="halo fx" cx="100" cy="100" r="96" fill="url(#${uid}-halo)"/>
      <g class="arcs">
        <path class="arc a0" d="${armPath(0)}" pathLength="100"/>
        <path class="arc a1" d="${armPath(1)}" pathLength="100"/>
      </g>
      ${dotsMark(uid)}
      ${progressRing(uid, { r: 92 })}`;

    const w = mode === 'mark' ? '' :
      wordBlock(uid, { variant: 'spine', size: 0.85, faSize: 24 }).html;

    const css = `
      & .nd{transform-box:view-box;opacity:1}
      & .q0{animation:${uid}-n0 7.8s cubic-bezier(.42,0,.18,1) infinite;animation-fill-mode:backwards}
      & .q1{animation:${uid}-n1 7.8s cubic-bezier(.42,0,.18,1) infinite;animation-fill-mode:backwards}
      & .q2{animation:${uid}-n2 7.8s cubic-bezier(.42,0,.18,1) infinite;animation-fill-mode:backwards}
      & .q3{animation:${uid}-n3 7.8s cubic-bezier(.42,0,.18,1) infinite;animation-fill-mode:backwards}
      & .arc{stroke:url(#${uid}-a0);stroke-width:1.1;fill:none;opacity:.34;stroke-dasharray:100;stroke-dashoffset:0}
      & .a0{animation:${uid}-arc0 7.8s cubic-bezier(.5,0,.2,1) infinite;animation-fill-mode:backwards}
      & .a1{animation:${uid}-arc1 7.8s cubic-bezier(.5,0,.2,1) infinite;animation-fill-mode:backwards}
      & .ring-fill{stroke-dasharray:100;stroke-dashoffset:0;animation:${uid}-ring 7.8s linear infinite;animation-fill-mode:backwards}
      & .ring-track{opacity:1}
      & .halo{opacity:0;animation:${uid}-halo 7.8s ease-out infinite}
      ${letterReveal(uid, { dur: 7.8, from: 54, step: 3.6, span: 16, hold: 92, rise: 8 })}
      & .fa-wrap{opacity:1;animation:${uid}-fa 7.8s cubic-bezier(.4,0,.2,1) infinite;animation-fill-mode:backwards}
      & .scene{animation:${uid}-fade 7.8s linear infinite}

      @keyframes ${uid}-n0{0%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.15)}8%{opacity:1}38%,100%{opacity:1;transform:none}}
      @keyframes ${uid}-n1{0%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.15)}14%{opacity:1}44%,100%{opacity:1;transform:none}}
      @keyframes ${uid}-n2{0%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.15)}20%{opacity:1}50%,100%{opacity:1;transform:none}}
      @keyframes ${uid}-n3{0%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.15)}26%{opacity:1}56%,100%{opacity:1;transform:none}}
      @keyframes ${uid}-arc0{0%,30%{stroke-dashoffset:100}48%,100%{stroke-dashoffset:0}}
      @keyframes ${uid}-arc1{0%,34%{stroke-dashoffset:100}52%,100%{stroke-dashoffset:0}}
      @keyframes ${uid}-ring{0%{stroke-dashoffset:100}90%{stroke-dashoffset:0}100%{stroke-dashoffset:0}}
      @keyframes ${uid}-halo{0%,34%{opacity:0}52%,88%{opacity:.6}100%{opacity:0}}
      @keyframes ${uid}-fa{0%,62%{opacity:0;transform:translateY(-10px)}74%,90%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-10px)}}
      @keyframes ${uid}-fade{0%,92%{opacity:1}99%,100%{opacity:0}}
    `;

    return compose(uid, { mark, w, mode, css });
  },
};
