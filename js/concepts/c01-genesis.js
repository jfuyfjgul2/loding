import { compose, bars, word } from '../core.js';

export default {
  id: 'genesis',
  n: '۰۱',
  name: 'آغاز',
  en: 'Genesis',
  explode: false,
  desc: 'حرف X از دو جهت با کشیده‌شدن نور شکل می‌گیرد؛ همان لحظه که دو خط به هم می‌رسند، واژهٔ «Xdars» از دل نور آشکار می‌شود.',
  build(uid, mode) {
    const clip = mode === 'mark' ? '' :
      `<defs><clipPath id="${uid}-clip"><rect class="wipe" x="170" y="34" width="238" height="136"/></clipPath></defs>`;

    const mark = `
      <circle class="halo" cx="100" cy="100" r="98" fill="url(#${uid}-halo)"/>
      <g class="bars">${bars(uid)}</g>`;

    const w = mode === 'mark' ? '' : `<g clip-path="url(#${uid}-clip)">${word(uid)}</g>`;

    const css = `
      & .bar{
        stroke-dasharray:187;
        filter:drop-shadow(0 0 9px rgba(168,85,247,.55));
        animation:${uid}-d1 6.4s cubic-bezier(.66,0,.24,1) infinite;
      }
      & .b2{animation-name:${uid}-d2}
      & .halo{
        opacity:0;transform-box:view-box;transform-origin:100px 100px;
        animation:${uid}-halo 6.4s cubic-bezier(.2,.8,.2,1) infinite;
      }
      & .wipe{transform-box:fill-box;transform-origin:100% 50%;animation:${uid}-wipe 6.4s cubic-bezier(.62,0,.2,1) infinite}
      & .scene{transform-box:view-box;transform-origin:50% 50%;animation:${uid}-cyc 6.4s linear infinite}

      @keyframes ${uid}-d1{0%,4%{stroke-dashoffset:187}42%,100%{stroke-dashoffset:0}}
      @keyframes ${uid}-d2{0%,17%{stroke-dashoffset:187}55%,100%{stroke-dashoffset:0}}
      @keyframes ${uid}-halo{
        0%,44%{opacity:0;transform:scale(.86)}
        58%{opacity:1;transform:scale(1)}
        82%{opacity:.42}
        96%,100%{opacity:0}
      }
      @keyframes ${uid}-wipe{0%,54%{transform:scaleX(0)}76%,100%{transform:scaleX(1)}}
      @keyframes ${uid}-cyc{0%,91%{opacity:1}98%,100%{opacity:0}}
    `;

    return compose(uid, { mark: clip + mark, w, mode, css });
  },
};
