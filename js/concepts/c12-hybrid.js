import { composeArt, art, halo, ink, sheen, bloom, wordLayer, wordCss, fadeOut, SPARK, CROSS } from '../official.js';

export default {
  id: 'hybrid',
  n: '۱۲',
  name: 'ترکیبی',
  en: 'Hybrid',
  tags: ['ترکیب', 'لودینگ کامل'],
  desc: 'نسخهٔ نهایی و کامل: جرقه روشن می‌شود، پردهٔ نور نشان را از یک سو باز می‌کند، یک موج انرژی از تقاطع می‌گذرد و در پایان واژه‌نشان و «درس» می‌نشینند. چهار تکنیک در یک خط زمانی واحد و بی‌درز.',
  build(uid, mode) {
    const layers = `${halo(uid)}
      <mask id="${uid}-rv" maskUnits="userSpaceOnUse" x="-80" y="0" width="360" height="200">
        <rect class="wa" x="-60" y="-60" width="320" height="320" fill="#fff" transform="rotate(-38 100 100)"/>
        <rect class="all" x="-80" y="0" width="360" height="200" fill="#fff"/>
      </mask>
      <g class="mark" mask="url(#${uid}-rv)">${art(uid)}${ink(uid)}</g>
      ${sheen(uid, { cls: 's12', angle: -38 })}
      ${bloom(uid, { cls: 'b12' })}
      <circle class="glint" cx="${SPARK.x}" cy="${SPARK.y}" r="28" fill="url(#${uid}-glint)"/>`;

    const w = wordLayer(uid, mode, { faSize: 32 });

    const css = `
      & .halo{opacity:.85;animation:${uid}-halo 7.6s ease-out infinite;animation-fill-mode:backwards}
      & .wa{transform-box:fill-box;transform-origin:0 50%;transform:scaleX(1);
        animation:${uid}-wa 7.6s cubic-bezier(.62,0,.24,1) infinite;animation-fill-mode:backwards}
      & .all{opacity:1;animation:${uid}-all 7.6s linear infinite;animation-fill-mode:backwards}
      & .b12{transform-box:fill-box;transform-origin:50% 50%;opacity:0;
        animation:${uid}-b12 7.6s cubic-bezier(.2,0,.3,1) infinite;animation-fill-mode:backwards}
      & .glint{opacity:0;animation:${uid}-glint 7.6s ease-out infinite;animation-fill-mode:backwards}
      & .sh{transform:translateX(640px)}
      & .s12 .sh{animation:${uid}-s12 7.6s cubic-bezier(.45,0,.25,1) infinite;animation-fill-mode:backwards}
      & .mark{animation:${uid}-settle 7.6s cubic-bezier(.3,0,.2,1) infinite;animation-fill-mode:backwards;
        transform-box:fill-box;transform-origin:50% 50%}
      ${wordCss(uid, 7.6, { from: 52, hold: 94 })}
      ${fadeOut(uid, 7.6, 94)}

      @keyframes ${uid}-wa{0%,4%{transform:scaleX(0)}28%,100%{transform:scaleX(1)}}
      @keyframes ${uid}-all{0%,26%{opacity:0}30%,100%{opacity:1}}
      @keyframes ${uid}-glint{0%,1%{opacity:0;transform:scale(.5)}5%{opacity:1;transform:scale(1.1)}14%{opacity:0;transform:scale(1.4)}100%{opacity:0}}
      @keyframes ${uid}-s12{0%,34%{transform:translateX(0)}62%{transform:translateX(640px)}100%{transform:translateX(640px)}}
      @keyframes ${uid}-b12{0%,44%{transform:scale(.05);opacity:.9}68%{transform:scale(1);opacity:0}100%{opacity:0}}
      @keyframes ${uid}-settle{0%,30%{transform:scale(1.03)}44%,100%{transform:scale(1)}}
      @keyframes ${uid}-halo{0%,6%{opacity:0}28%,90%{opacity:.85}100%{opacity:0}}
    `;

    return composeArt(uid, { mode, layers, w, css });
  },
};
