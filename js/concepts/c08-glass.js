import { compose, discMark } from '../core.js';
import { wordBlock, progressRing, letterReveal } from '../type.js';

export default {
  id: 'glass',
  n: '۰۸',
  name: 'شیشه',
  en: 'Glass',
  tags: ['شیشهٔ مات', 'بازتاب'],
  desc: 'یک مهر شیشه‌ای: لبهٔ روشن دور دایره کشیده می‌شود، بدنهٔ مات از پایین پر می‌شود و یک باریکهٔ نور روی سطح می‌لغزد. X از دل مهر بریده شده و حلقهٔ بارگذاری دور آن پر می‌شود.',
  build(uid, mode) {
    const mark = `
      <circle class="halo fx" cx="100" cy="100" r="98" fill="url(#${uid}-halo)"/>
      ${discMark(uid)}
      <g mask="url(#${uid}-knock)" opacity=".9">
        <rect class="shine gloss" x="-80" y="-20" width="46" height="240" fill="url(#${uid}-shine)" transform="rotate(22 100 100)"/>
      </g>
      ${progressRing(uid, { r: 92 })}`;

    const w = mode === 'mark' ? '' : wordBlock(uid, { variant: 'row', faSize: 32 }).html;

    const css = `
      & .disc-rim{stroke-dasharray:100;stroke-dashoffset:0;animation:${uid}-rim 7.8s cubic-bezier(.6,0,.2,1) infinite;animation-fill-mode:backwards}
      & .disc-body{opacity:1;animation:${uid}-body 7.8s cubic-bezier(.4,0,.2,1) infinite;animation-fill-mode:backwards}
      & .disc-frost{opacity:1;animation:${uid}-frost 7.8s cubic-bezier(.4,0,.2,1) infinite;animation-fill-mode:backwards}
      & .shine{animation:${uid}-shine 7.8s cubic-bezier(.42,0,.36,1) infinite;animation-fill-mode:backwards}
      & .halo{opacity:0;animation:${uid}-halo 7.8s ease-out infinite}
      & .ring-fill{stroke-dasharray:100;stroke-dashoffset:0;animation:${uid}-ring 7.8s linear infinite;animation-fill-mode:backwards}
      ${letterReveal(uid, { dur: 7.8, from: 46, step: 3.6, span: 16, hold: 92, rise: 8 })}
      & .fa-wrap{opacity:1;animation:${uid}-fa 7.8s cubic-bezier(.4,0,.2,1) infinite;animation-fill-mode:backwards}
      & .rule{stroke-dasharray:100;stroke-dashoffset:0;animation:${uid}-rule 7.8s cubic-bezier(.5,0,.2,1) infinite;animation-fill-mode:backwards}
      & .scene{animation:${uid}-fade 7.8s linear infinite}

      @keyframes ${uid}-rim{0%{stroke-dashoffset:100}26%,94%{stroke-dashoffset:0}100%{stroke-dashoffset:100}}
      @keyframes ${uid}-body{0%,8%{opacity:0}30%,92%{opacity:1}100%{opacity:0}}
      @keyframes ${uid}-frost{0%,16%{opacity:0}36%,92%{opacity:1}100%{opacity:0}}
      @keyframes ${uid}-shine{0%,34%{opacity:0;transform:translateX(0)}40%{opacity:.85}58%{opacity:0;transform:translateX(230px)}100%{opacity:0;transform:translateX(230px)}}
      @keyframes ${uid}-ring{0%{stroke-dashoffset:100}92%{stroke-dashoffset:0}100%{stroke-dashoffset:0}}
      @keyframes ${uid}-halo{0%,20%{opacity:0}40%,88%{opacity:.6}100%{opacity:0}}
      @keyframes ${uid}-fa{0%,56%{opacity:0;transform:translateY(8px)}68%,92%{opacity:1;transform:none}100%{opacity:0;transform:translateY(8px)}}
      @keyframes ${uid}-rule{0%,54%{stroke-dashoffset:100}66%,92%{stroke-dashoffset:0}100%{stroke-dashoffset:100}}
      @keyframes ${uid}-fade{0%,93%{opacity:1}99%,100%{opacity:0}}
    `;

    return compose(uid, { mark, w, mode, css });
  },
};
