import { composeArt, art, halo, ink, wordLayer, wordCss, fadeOut, SPARK } from '../official.js';

const A = 'M34 58 Q104 116 184 156';
const B = 'M182 58 Q104 104 30 152';

export default {
  id: 'construct',
  n: '۰۱',
  name: 'ساخت',
  en: 'Construct',
  tags: ['ترسیم تدریجی', 'ماسک'],
  desc: 'نشان رسمی در سه پاس ساخته می‌شود: بازوی بنفش، بازوی سرخ و در پایان جرقه. هر پاس با یک قلم نورانی همراه است؛ وقتی آخرین پاس بسته می‌شود، واژه‌نشان و «درس» از همان نور بیرون می‌آیند.',
  build(uid, mode) {
    const layers = `${halo(uid)}
      <mask id="${uid}-rv" maskUnits="userSpaceOnUse" x="-80" y="0" width="360" height="200">
        <path class="d0" d="${A}" fill="none" stroke="#fff" stroke-width="46" stroke-linecap="round" pathLength="100"/>
        <path class="d1" d="${B}" fill="none" stroke="#fff" stroke-width="46" stroke-linecap="round" pathLength="100"/>
        <circle class="sp" cx="${SPARK.x}" cy="${SPARK.y}" r="25" fill="#fff"/>
        <rect class="all" x="-80" y="0" width="360" height="200" fill="#fff"/>
      </mask>
      <g class="mark" mask="url(#${uid}-rv)">
        ${art(uid)}
        ${ink(uid)}
      </g>
      <path class="pen p0" d="${A}" pathLength="100" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
      <path class="pen p1" d="${B}" pathLength="100" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
      <circle class="glint" cx="${SPARK.x}" cy="${SPARK.y}" r="26" fill="url(#${uid}-glint)"/>`;

    const w = wordLayer(uid, mode, { faSize: 32 });

    const css = `
      & .halo{opacity:.85;animation:${uid}-halo 7.2s ease-out infinite;animation-fill-mode:backwards}
      & .d0,& .d1{stroke-dasharray:100;stroke-dashoffset:0}
      & .d0{animation:${uid}-d0 7.2s cubic-bezier(.62,0,.24,1) infinite;animation-fill-mode:backwards}
      & .d1{animation:${uid}-d1 7.2s cubic-bezier(.62,0,.24,1) infinite;animation-fill-mode:backwards}
      & .sp{transform-box:fill-box;transform-origin:50% 50%;transform:scale(1);
        animation:${uid}-sp 7.2s cubic-bezier(.3,0,.2,1) infinite;animation-fill-mode:backwards}
      & .all{opacity:1;animation:${uid}-all 7.2s linear infinite;animation-fill-mode:backwards}
      & .pen{stroke-dasharray:100;stroke-dashoffset:0;filter:drop-shadow(0 0 4px rgba(244,114,182,.95))}
      & .p0{animation:${uid}-p0 7.2s cubic-bezier(.5,0,.3,1) infinite;animation-fill-mode:backwards}
      & .p1{animation:${uid}-p1 7.2s cubic-bezier(.5,0,.3,1) infinite;animation-fill-mode:backwards}
      & .glint{opacity:0;animation:${uid}-glint 7.2s ease-out infinite;animation-fill-mode:backwards}
      ${wordCss(uid, 7.2, { from: 54, hold: 92 })}
      ${fadeOut(uid, 7.2, 93)}

      @keyframes ${uid}-d0{0%,4%{stroke-dashoffset:100}26%,100%{stroke-dashoffset:0}}
      @keyframes ${uid}-d1{0%,18%{stroke-dashoffset:100}42%,100%{stroke-dashoffset:0}}
      @keyframes ${uid}-sp{0%,40%{transform:scale(0)}48%,100%{transform:scale(1)}}
      @keyframes ${uid}-all{0%,44%{opacity:0}48%,100%{opacity:1}}
      @keyframes ${uid}-p0{0%,4%{stroke-dashoffset:100;opacity:1}26%{stroke-dashoffset:0;opacity:1}34%{opacity:0}100%{opacity:0}}
      @keyframes ${uid}-p1{0%,18%{stroke-dashoffset:100;opacity:1}42%{stroke-dashoffset:0;opacity:1}50%{opacity:0}100%{opacity:0}}
      @keyframes ${uid}-glint{0%,42%{opacity:0;transform:scale(.5)}48%{opacity:1;transform:scale(1.1)}60%{opacity:0;transform:scale(1.3)}100%{opacity:0}}
      @keyframes ${uid}-halo{0%,10%{opacity:0}34%,88%{opacity:.85}100%{opacity:0}}
    `;

    return composeArt(uid, { mode, layers, w, css });
  },
};
