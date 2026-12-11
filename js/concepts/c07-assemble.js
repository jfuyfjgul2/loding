import { composeArt, art, halo, ink, sheen, wordLayer, wordCss, fadeOut, CROSS } from '../official.js';

const Q = [
  ['q0', -80, 0, 188, 106],
  ['q1', 102, 0, 178, 106],
  ['q2', -80, 100, 188, 100],
  ['q3', 102, 100, 178, 100],
];

export default {
  id: 'assemble',
  n: '۰۷',
  name: 'مونتاژ',
  en: 'Assemble',
  tags: ['چهار قطعه', 'اسنپ'],
  desc: 'چهار تکهٔ همان تصویر رسمی از چهار سو می‌آیند و در یک لحظه دقیقاً روی هم می‌نشینند؛ یک جرقهٔ نازک محل اتصال را نشان می‌دهد. بعد از قفل‌شدن، هیچ مرزی بین قطعه‌ها نمی‌ماند.',
  build(uid, mode) {
    const masks = Q.map(
      ([n, x, y, w, h]) => `<mask id="${uid}-${n}" maskUnits="userSpaceOnUse" x="-80" y="0" width="360" height="200">
        <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff"/></mask>`
    ).join('');

    const pieces = Q.map(
      ([n]) => `<g mask="url(#${uid}-${n})"><g class="q ${n}">${art(uid)}${ink(uid)}</g></g>`
    ).join('');

    const layers = `${masks}${halo(uid)}${pieces}
      <g class="seam"><path d="M${CROSS.x} 0V200" stroke="#fff" stroke-width="1.1"/><path d="M0 ${CROSS.y}H200" stroke="#fff" stroke-width="1.1"/></g>
      <circle class="snap" cx="${CROSS.x}" cy="${CROSS.y}" r="16" fill="url(#${uid}-glint)"/>
      ${sheen(uid, { cls: 's7', angle: -38 })}`;

    const w = wordLayer(uid, mode, { faSize: 32 });

    const css = `
      & .halo{opacity:.8;animation:${uid}-halo 7.2s ease-out infinite;animation-fill-mode:backwards}
      & .q{transform-box:view-box;transform-origin:${CROSS.x}px ${CROSS.y}px}
      & .q0{animation:${uid}-q0 7.2s cubic-bezier(.3,0,.2,1) infinite;animation-fill-mode:backwards}
      & .q1{animation:${uid}-q1 7.2s cubic-bezier(.3,0,.2,1) infinite;animation-fill-mode:backwards}
      & .q2{animation:${uid}-q2 7.2s cubic-bezier(.3,0,.2,1) infinite;animation-fill-mode:backwards}
      & .q3{animation:${uid}-q3 7.2s cubic-bezier(.3,0,.2,1) infinite;animation-fill-mode:backwards}
      & .seam{opacity:0;animation:${uid}-seam 7.2s ease-out infinite;animation-fill-mode:backwards}
      & .snap{opacity:0;animation:${uid}-snap 7.2s ease-out infinite;animation-fill-mode:backwards}
      & .sh{transform:translateX(640px)}
      & .s7 .sh{animation:${uid}-s7 7.2s cubic-bezier(.45,0,.25,1) infinite;animation-fill-mode:backwards}
      ${wordCss(uid, 7.2, { from: 50, hold: 94 })}
      ${fadeOut(uid, 7.2, 94)}

      @keyframes ${uid}-q0{0%{transform:translate(-34px,-26px) rotate(-10deg);opacity:0}8%{opacity:1}24%{transform:translate(2px,1px) rotate(.7deg)}32%,100%{transform:none}}
      @keyframes ${uid}-q1{0%{transform:translate(34px,-26px) rotate(10deg);opacity:0}8%{opacity:1}24%{transform:translate(-2px,1px) rotate(-.7deg)}32%,100%{transform:none}}
      @keyframes ${uid}-q2{0%{transform:translate(-34px,26px) rotate(10deg);opacity:0}8%{opacity:1}24%{transform:translate(2px,-1px) rotate(-.7deg)}32%,100%{transform:none}}
      @keyframes ${uid}-q3{0%{transform:translate(34px,26px) rotate(-10deg);opacity:0}8%{opacity:1}24%{transform:translate(-2px,-1px) rotate(.7deg)}32%,100%{transform:none}}
      @keyframes ${uid}-seam{0%,24%{opacity:0}27%{opacity:.5}34%,100%{opacity:0}}
      @keyframes ${uid}-snap{0%,23%{opacity:0;transform:scale(.4)}27%{opacity:.95;transform:scale(1)}36%,100%{opacity:0;transform:scale(1.4)}}
      @keyframes ${uid}-s7{0%,34%{transform:translateX(0)}64%{transform:translateX(640px)}100%{transform:translateX(640px)}}
      @keyframes ${uid}-halo{0%,10%{opacity:0}30%,90%{opacity:.8}100%{opacity:0}}
    `;

    return composeArt(uid, { mode, layers, w, css });
  },
};
