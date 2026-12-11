import { compose, chiselMark } from '../core.js';
import { wordBlock, persian, rule, progressBar, letterReveal } from '../type.js';

export default {
  id: 'gate',
  n: '۱۱',
  name: 'دروازه',
  en: 'Gate',
  tags: ['گشودن', 'شکاف نوری'],
  desc: 'نشان مثل یک دروازه از هم باز می‌شود؛ از دل شکاف، واژهٔ «درس» بیرون می‌آید و همان‌جا می‌ماند — بخشی از خود نشان، نه نوشته‌ای کنار آن. بعد دروازه می‌بندد و واژهٔ لاتین از خط اتصال باز می‌شود.',
  build(uid, mode) {
    const wb = wordBlock(uid, { variant: 'none', id: 'w' });
    const end = wb.end;

    const mark = `<circle class="halo fx" cx="100" cy="100" r="98" fill="url(#${uid}-halo)"/>
      <g class="doors">
        ${chiselMark(uid, { hole: false })}
      </g>
      <g class="fa-gate">${persian(uid, { x: 100, y: 100, size: 21, align: 'center', rotate: -90 }).html}</g>`;

    const w = mode === 'mark' ? '' : `
      ${wb.html}
      ${rule(uid, { x1: 214, x2: end, y: 142 })}
      <g class="fa-side">${persian(uid, { x: end, y: 180, size: 32, align: 'right' }).html}</g>
      ${progressBar(uid, { x: 196, y: 188, w: 68 })}`;

    const css = `
      & .cbar{transform-box:view-box}
      & .c1{transform:translateX(-20px);animation:${uid}-c1 7.8s cubic-bezier(.5,0,.2,1) infinite;animation-fill-mode:backwards}
      & .c2{transform:translateX(20px);animation:${uid}-c2 7.8s cubic-bezier(.5,0,.2,1) infinite;animation-fill-mode:backwards}
      & .fa-gate{opacity:1;animation:${uid}-gate 7.8s cubic-bezier(.4,0,.2,1) infinite;animation-fill-mode:backwards}
      & .fa-side{opacity:1;animation:${uid}-side 7.8s cubic-bezier(.4,0,.2,1) infinite;animation-fill-mode:backwards}
      & .halo{opacity:0;animation:${uid}-halo 7.8s ease-out infinite}
      ${letterReveal(uid, { dur: 7.8, from: 34, step: 3.6, span: 15, hold: 88 })}
      & .rule{stroke-dasharray:100;stroke-dashoffset:0;animation:${uid}-rule 7.8s cubic-bezier(.5,0,.2,1) infinite;animation-fill-mode:backwards}
      & .prog-fill{transform-box:fill-box;transform-origin:right;transform:scaleX(1);animation:${uid}-prog 7.8s linear infinite;animation-fill-mode:backwards}
      & .prog-dot{opacity:1;animation:${uid}-dot 7.8s linear infinite;animation-fill-mode:backwards}

      @keyframes ${uid}-c1{0%,8%{transform:translateX(0)}26%,84%{transform:translateX(-20px)}96%,100%{transform:translateX(0)}}
      @keyframes ${uid}-c2{0%,8%{transform:translateX(0)}26%,84%{transform:translateX(20px)}96%,100%{transform:translateX(0)}}
      @keyframes ${uid}-gate{0%,14%{opacity:0;transform:scale(.8)}28%,84%{opacity:1;transform:none}92%,100%{opacity:0;transform:scale(.8)}}
      @keyframes ${uid}-side{0%,30%{opacity:0;transform:translateY(6px)}44%,86%{opacity:1;transform:none}96%,100%{opacity:0;transform:translateY(6px)}}
      @keyframes ${uid}-halo{0%,18%{opacity:0}36%,80%{opacity:.6}100%{opacity:0}}
      @keyframes ${uid}-rule{0%,44%{stroke-dashoffset:100}56%,88%{stroke-dashoffset:0}100%{stroke-dashoffset:100}}
      @keyframes ${uid}-prog{0%{transform:scaleX(0)}90%{transform:scaleX(1)}92%,100%{transform:scaleX(0)}}
      @keyframes ${uid}-dot{0%{opacity:0;transform:translateX(0)}5%{opacity:1}90%{opacity:1;transform:translateX(-68px)}92%,100%{opacity:0;transform:translateX(-68px)}}
    `;

    return compose(uid, { mark, w, mode, css });
  },
};
