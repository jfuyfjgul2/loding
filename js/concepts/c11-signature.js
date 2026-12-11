import { composeArt, art, halo, ink, sheen, wordLayer, wordCss, fadeOut, SPARK, CROSS } from '../official.js';

const ORBIT = 'M8 138 C40 118 72 96 106 90 C146 84 178 88 194 68';

export default {
  id: 'signature',
  n: '۱۱',
  name: 'امضا',
  en: 'Signature',
  tags: ['آشکارسازی امضا', 'جرقه'],
  desc: 'اول جرقه روشن می‌شود، بعد مدار با یک قلم نور کشیده می‌شود و درست وقتی قلم به تقاطع می‌رسد، نشان از مرکز باز می‌شود. این ترتیبِ ثابت، امضای حرکت Xdars است.',
  build(uid, mode) {
    const layers = `${halo(uid)}
      <radialGradient id="${uid}-soft">
        <stop offset="0" stop-color="#fff"/>
        <stop offset=".62" stop-color="#fff"/>
        <stop offset="1" stop-color="#fff" stop-opacity="0"/>
      </radialGradient>
      <mask id="${uid}-rv" maskUnits="userSpaceOnUse" x="-80" y="0" width="360" height="200">
        <circle class="spk" cx="${SPARK.x}" cy="${SPARK.y}" r="27" fill="#fff"/>
        <circle class="iris" cx="${CROSS.x}" cy="${CROSS.y}" r="196" fill="url(#${uid}-soft)"/>
        <rect class="all" x="-80" y="0" width="360" height="200" fill="#fff"/>
      </mask>
      <g class="mark" mask="url(#${uid}-rv)">${art(uid)}${ink(uid)}</g>
      <path class="sig" d="${ORBIT}" fill="none" stroke="#FFFFFF" stroke-width="1.9" stroke-linecap="round" pathLength="100"/>
      <circle class="glint" cx="${SPARK.x}" cy="${SPARK.y}" r="30" fill="url(#${uid}-glint)"/>
      ${sheen(uid, { cls: 's11', angle: -34 })}`;

    const w = wordLayer(uid, mode, { faSize: 32 });

    const css = `
      & .halo{opacity:.85;animation:${uid}-halo 7.4s ease-out infinite;animation-fill-mode:backwards}
      & .spk{transform-box:fill-box;transform-origin:50% 50%;transform:scale(1);
        animation:${uid}-spk 7.4s cubic-bezier(.3,0,.2,1) infinite;animation-fill-mode:backwards}
      & .iris{transform-box:fill-box;transform-origin:50% 50%;transform:scale(1.2);
        animation:${uid}-iris 7.4s cubic-bezier(.4,0,.2,1) infinite;animation-fill-mode:backwards}
      & .all{opacity:1;animation:${uid}-all 7.4s linear infinite;animation-fill-mode:backwards}
      & .sig{stroke-dasharray:100;stroke-dashoffset:0;opacity:0;filter:drop-shadow(0 0 5px rgba(240,171,252,.9));
        animation:${uid}-sig 7.4s cubic-bezier(.45,0,.3,1) infinite;animation-fill-mode:backwards}
      & .glint{opacity:0;animation:${uid}-glint 7.4s ease-out infinite;animation-fill-mode:backwards}
      & .sh{transform:translateX(640px)}
      & .s11 .sh{animation:${uid}-s11 7.4s cubic-bezier(.45,0,.25,1) infinite;animation-fill-mode:backwards}
      ${wordCss(uid, 7.4, { from: 52, hold: 94 })}
      ${fadeOut(uid, 7.4, 94)}

      @keyframes ${uid}-spk{0%{transform:scale(0)}5%,100%{transform:scale(1)}}
      @keyframes ${uid}-iris{0%,18%{transform:scale(.02)}44%,100%{transform:scale(1.2)}}
      @keyframes ${uid}-all{0%,42%{opacity:0}46%,100%{opacity:1}}
      @keyframes ${uid}-sig{0%,4%{stroke-dashoffset:100;opacity:1}22%{stroke-dashoffset:0;opacity:1}34%{opacity:0}100%{opacity:0}}
      @keyframes ${uid}-glint{0%,2%{opacity:0;transform:scale(.4)}6%{opacity:1;transform:scale(1.1)}18%{opacity:0;transform:scale(1.5)}100%{opacity:0}}
      @keyframes ${uid}-s11{0%,44%{transform:translateX(0)}70%{transform:translateX(640px)}100%{transform:translateX(640px)}}
      @keyframes ${uid}-halo{0%,6%{opacity:0}26%,90%{opacity:.85}100%{opacity:0}}
    `;

    return composeArt(uid, { mode, layers, w, css });
  },
};
