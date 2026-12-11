import { compose, foldMark } from '../core.js';
import { wordBlock, persian, rule, progressBar, letterReveal } from '../type.js';

export default {
  id: 'convert',
  n: '۰۶',
  name: 'دگردیسی',
  en: 'Conversion',
  tags: ['دگردیسی', 'تبدیل معنا'],
  desc: 'نشان جمع می‌شود و از دل آن، واژهٔ فارسی «درس» بیرون می‌آید؛ «درس» جای خودش را پیدا می‌کند، نشان دوباره باز می‌شود و واژهٔ لاتین از همان حرکت ساخته می‌شود. نماد، واژهٔ فارسی و واژهٔ لاتین یکی می‌شوند.',
  build(uid, mode) {
    const wb = wordBlock(uid, { variant: 'none', id: 'w' });
    const end = wb.end;

    const mark = `<g class="xwrap">
        <circle class="halo fx" cx="100" cy="100" r="96" fill="url(#${uid}-halo)"/>
        ${foldMark(uid)}
      </g>`;

    const w = mode === 'mark' ? '' : `
      ${wb.html}
      ${rule(uid, { x1: 214, x2: end, y: 142 })}
      <g class="fa-move" style="transform-origin:${end}px 180px">
        ${persian(uid, { x: end, y: 180, size: 32, align: 'right' }).html}
      </g>
      ${progressBar(uid, { x: 196, y: 188, w: 68 })}`;

    const css = `
      & .xwrap{transform-box:view-box;transform-origin:100px 100px;animation:${uid}-mark 7.8s cubic-bezier(.5,0,.2,1) infinite;animation-fill-mode:backwards}
      & .halo{opacity:0;animation:${uid}-halo 7.8s ease-out infinite}
      ${letterReveal(uid, { dur: 7.8, from: 50, step: 3.6, span: 16, hold: 92, rise: 6 })}
      & .fa-move{animation:${uid}-fa 7.8s cubic-bezier(.4,0,.18,1) infinite;animation-fill-mode:backwards}
      & .rule{stroke-dasharray:100;stroke-dashoffset:0;animation:${uid}-rule 7.8s cubic-bezier(.5,0,.2,1) infinite;animation-fill-mode:backwards}
      & .prog-fill{transform-box:fill-box;transform-origin:right;transform:scaleX(1);animation:${uid}-prog 7.8s linear infinite;animation-fill-mode:backwards}
      & .prog-dot{opacity:1;animation:${uid}-dot 7.8s linear infinite;animation-fill-mode:backwards}
      & .scene{animation:${uid}-fade 7.8s linear infinite}

      @keyframes ${uid}-mark{
        0%{opacity:0;transform:scale(.9)}
        10%,22%{opacity:1;transform:scale(1)}
        34%{opacity:0;transform:scale(.18)}
        52%,92%{opacity:1;transform:scale(1)}
        100%{opacity:0;transform:scale(.9)}
      }
      @keyframes ${uid}-fa{
        0%,24%{opacity:0;transform:translate(-268px,-54px) scale(1.5)}
        34%{opacity:1;transform:translate(-268px,-54px) scale(1.5)}
        56%,90%{opacity:1;transform:none}
        100%{opacity:0;transform:none}
      }
      @keyframes ${uid}-rule{0%,56%{stroke-dashoffset:100}68%,90%{stroke-dashoffset:0}100%{stroke-dashoffset:100}}
      @keyframes ${uid}-prog{0%{transform:scaleX(0)}90%{transform:scaleX(1)}92%,100%{transform:scaleX(0)}}
      @keyframes ${uid}-dot{0%{opacity:0;transform:translateX(0)}5%{opacity:1}90%{opacity:1;transform:translateX(-68px)}92%,100%{opacity:0;transform:translateX(-68px)}}
      @keyframes ${uid}-halo{0%,8%{opacity:0}20%,30%{opacity:.5}44%{opacity:.2}60%,86%{opacity:.6}100%{opacity:0}}
      @keyframes ${uid}-fade{0%,92%{opacity:1}99%,100%{opacity:0}}
    `;

    return compose(uid, { mark, w, mode, css });
  },
};
