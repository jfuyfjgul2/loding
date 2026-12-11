import { compose, chiselMark, stencilMask } from '../core.js';
import { wordBlock, persian, rule, progressBar } from '../type.js';

export default {
  id: 'stencil',
  n: '۰۳',
  name: 'برش',
  en: 'Stencil',
  tags: ['ماسک', 'پنجرهٔ متحرک'],
  desc: 'شکل X مثل یک شابلون عمل می‌کند: اول با یک خط نازک کشیده می‌شود، بعد از پایین پر می‌شود و بعد مثل یک پنجره روی واژه می‌لغزد و حروف را یکی‌یکی بیرون می‌آورد؛ «درس» از دل تقاطع بیرون می‌خزد.',
  build(uid, mode) {
    const w1 = wordBlock(uid, { variant: 'none', id: 'w1' });
    const w2 = wordBlock(uid, { variant: 'none', id: 'w2' });
    const end = w1.end;

    const mark = `
      ${stencilMask(uid)}
      <circle class="halo fx" cx="100" cy="100" r="98" fill="url(#${uid}-halo)"/>
      <g class="xhair">
        <path d="M44 172L156 28" pathLength="100"/>
        <path d="M44 28L156 172" pathLength="100"/>
      </g>
      <g class="xfield" mask="url(#${uid}-st)">
        <rect class="field" x="0" y="0" width="200" height="200" fill="url(#${uid}-a0)"/>
      </g>
      <g class="xmark">${chiselMark(uid)}</g>`;

    const w = mode === 'mark' ? '' : `
      <g class="stwin" mask="url(#${uid}-stm)">${w1.html}</g>
      <mask id="${uid}-wm" maskUnits="userSpaceOnUse" x="200" y="10" width="240" height="160">
        <rect class="wwipe" x="204" y="16" width="228" height="150" fill="#fff" style="transform-origin:204px 16px"/>
      </mask>
      <g class="wsolid" mask="url(#${uid}-wm)">${w2.html}</g>
      ${rule(uid, { x1: 214, x2: end, y: 144 })}
      <g class="fa-move" style="transform-origin:${end}px 182px">
        ${persian(uid, { x: end, y: 182, size: 34, align: 'right' }).html}
      </g>
      ${progressBar(uid, { x: 196, y: 188, w: 68 })}`;

    const css = `
      & .xhair path{stroke:url(#${uid}-a0);stroke-width:1.3;stroke-dasharray:100;stroke-dashoffset:0;fill:none}
      & .xhair path:nth-child(1){animation:${uid}-hair 7.6s cubic-bezier(.6,0,.2,1) infinite;animation-fill-mode:backwards}
      & .xhair path:nth-child(2){animation:${uid}-hair2 7.6s cubic-bezier(.6,0,.2,1) infinite;animation-fill-mode:backwards}
      & .field{transform-box:fill-box;transform-origin:50% 100%;transform:scaleY(1);animation:${uid}-fill 7.6s cubic-bezier(.55,0,.2,1) infinite;animation-fill-mode:backwards}
      & .xmark{opacity:1;animation:${uid}-mark 7.6s linear infinite;animation-fill-mode:backwards}
      & .xfield{opacity:1;animation:${uid}-field 7.6s linear infinite;animation-fill-mode:backwards}
      & .stmove{animation:${uid}-sweep 7.6s cubic-bezier(.55,0,.2,1) infinite;animation-fill-mode:backwards}
      & .stwin{opacity:1;animation:${uid}-win 7.6s linear infinite;animation-fill-mode:backwards}
      & .wwipe{transform:scaleX(1);animation:${uid}-wipe 7.6s cubic-bezier(.55,0,.2,1) infinite;animation-fill-mode:backwards}
      & .wsolid{opacity:1}
      & .fa-move{transform:none;animation:${uid}-fa 7.6s cubic-bezier(.4,0,.2,1) infinite;animation-fill-mode:backwards}
      & .rule{stroke-dasharray:100;stroke-dashoffset:0;animation:${uid}-rule 7.6s cubic-bezier(.5,0,.2,1) infinite;animation-fill-mode:backwards}
      & .prog-fill{transform-box:fill-box;transform-origin:right;transform:scaleX(1);animation:${uid}-prog 7.6s linear infinite;animation-fill-mode:backwards}
      & .prog-dot{opacity:1;animation:${uid}-dot 7.6s linear infinite;animation-fill-mode:backwards}
      & .halo{opacity:0;animation:${uid}-halo 7.6s ease-out infinite}
      & .scene{animation:${uid}-fade 7.6s linear infinite}

      @keyframes ${uid}-hair{0%{stroke-dashoffset:100}8%,94%{stroke-dashoffset:0}100%{stroke-dashoffset:100}}
      @keyframes ${uid}-hair2{0%{stroke-dashoffset:100}10%,94%{stroke-dashoffset:0}100%{stroke-dashoffset:100}}
      @keyframes ${uid}-fill{0%,9%{transform:scaleY(0)}28%,40%{transform:scaleY(1)}54%,100%{transform:scaleY(0)}}
      @keyframes ${uid}-field{0%,27%{opacity:1}36%,100%{opacity:0}}
      @keyframes ${uid}-mark{0%,36%{opacity:0}44%,100%{opacity:1}}
      @keyframes ${uid}-sweep{0%,26%{transform:translateX(0)}46%,56%{transform:translateX(238px)}62%,100%{transform:translateX(0)}}
      @keyframes ${uid}-win{0%,26%{opacity:0}29%,48%{opacity:1}52%,100%{opacity:0}}
      @keyframes ${uid}-wipe{0%,26%{transform:scaleX(0)}46%,100%{transform:scaleX(1)}}
      @keyframes ${uid}-fa{0%,58%{opacity:0;transform:translate(-322px,-70px) scale(.42)}72%,90%{opacity:1;transform:none}100%{opacity:0;transform:translate(-322px,-70px) scale(.42)}}
      @keyframes ${uid}-rule{0%,60%{stroke-dashoffset:100}72%,90%{stroke-dashoffset:0}100%{stroke-dashoffset:100}}
      @keyframes ${uid}-prog{0%{transform:scaleX(0)}88%{transform:scaleX(1)}90%,100%{transform:scaleX(0)}}
      @keyframes ${uid}-dot{0%{opacity:0;transform:translateX(0)}6%{opacity:1}88%{opacity:1;transform:translateX(-68px)}90%,100%{opacity:0;transform:translateX(-68px)}}
      @keyframes ${uid}-halo{0%,20%{opacity:0}36%,80%{opacity:.55}100%{opacity:0}}
      @keyframes ${uid}-fade{0%,92%{opacity:1}99%,100%{opacity:0}}
    `;

    return compose(uid, { mark, w, mode, css });
  },
};
