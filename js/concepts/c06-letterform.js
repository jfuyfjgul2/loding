import { compose, bars, word } from '../core.js';

export default {
  id: 'letterform',
  n: '۰۶',
  name: 'دگردیسی حروف',
  en: 'Letterform',
  explode: false,
  desc: 'واژهٔ «درس» اول می‌آید؛ بعد کشیده می‌شود، از مرکز بیرون می‌خزد و همان حرکت، دو خط X را از دل حروف بیرون می‌کشد. حرف و نماد یکی می‌شوند.',
  build(uid, mode) {
    const mark = `
      <circle class="halo" cx="100" cy="100" r="92" fill="url(#${uid}-halo)"/>
      <g class="xgrp">${bars(uid)}</g>`;

    const w = mode === 'mark' ? '' : `<g class="wgrp">${word(uid)}</g>`;

    const css = `
      & .bar{stroke-dasharray:187;animation:${uid}-d1 7.2s cubic-bezier(.7,0,.25,1) infinite}
      & .b2{animation-name:${uid}-d2}
      & .wgrp{
        transform-box:view-box;transform-origin:288px 113px;
        animation:${uid}-w 7.2s cubic-bezier(.55,0,.2,1) infinite;
      }
      & .halo{opacity:0;transform-box:view-box;transform-origin:100px 100px;animation:${uid}-halo 7.2s ease-out infinite}
      & .scene{transform-box:view-box;transform-origin:50% 50%;animation:${uid}-cyc 7.2s linear infinite}
      .rm & .wgrp{transform:none}

      @keyframes ${uid}-w{
        0%{transform:translate(-188px,-13px) scale(1.58);opacity:0}
        9%{opacity:1}
        26%{transform:translate(-188px,-13px) scale(1.58);opacity:1}
        56%{transform:translate(0,0) scale(1);opacity:1}
        88%{opacity:1;transform:none}
        97%,100%{opacity:0}
      }
      @keyframes ${uid}-d1{0%,30%{stroke-dashoffset:187}56%,100%{stroke-dashoffset:0}}
      @keyframes ${uid}-d2{0%,38%{stroke-dashoffset:187}64%,100%{stroke-dashoffset:0}}
      @keyframes ${uid}-halo{
        0%,8%{opacity:0;transform:scale(.6)}
        20%{opacity:.5;transform:scale(.85)}
        64%{opacity:1;transform:scale(1)}
        86%{opacity:.45}
        96%,100%{opacity:0}
      }
      @keyframes ${uid}-cyc{0%,91%{opacity:1}98%,100%{opacity:0}}
    `;

    return compose(uid, { mark, w, mode, css });
  },
};
