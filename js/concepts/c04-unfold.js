import { composeArt, art, halo, ink, sheen, wordLayer, wordCss, fadeOut } from '../official.js';

export default {
  id: 'unfold',
  n: '۰۴',
  name: 'دگردیسی',
  en: 'Unfold',
  tags: ['ماسک بازشو', 'فوکوس'],
  desc: 'یک شکاف باریک از مرکز باز می‌شود و تصویر رسمی را مثل بازشدن یک سطح براق بیرون می‌آورد؛ هم‌زمان فوکوس از محو به تیز می‌رسد. حرکت فقط پرده را باز می‌کند و خود نشان هرگز کشیده یا تغییرشکل نمی‌شود.',
  build(uid, mode) {
    const layers = `${halo(uid)}
      <mask id="${uid}-rv" maskUnits="userSpaceOnUse" x="-80" y="0" width="360" height="200">
        <rect class="band" x="-20" y="0" width="240" height="200" fill="#fff"/>
        <rect class="all" x="-80" y="0" width="360" height="200" fill="#fff"/>
      </mask>
      <g class="mark" mask="url(#${uid}-rv)">
        ${art(uid, { cls: 'focus' })}
        ${ink(uid)}
      </g>
      ${sheen(uid, { cls: 's4', angle: -24 })}`;

    const w = wordLayer(uid, mode, { faSize: 32 });

    const css = `
      & .halo{opacity:.8;animation:${uid}-halo 7.2s ease-out infinite;animation-fill-mode:backwards}
      & .band{transform-box:fill-box;transform-origin:50% 50%;transform:scaleX(1);
        animation:${uid}-band 7.2s cubic-bezier(.7,0,.2,1) infinite;animation-fill-mode:backwards}
      & .all{opacity:1;animation:${uid}-all 7.2s linear infinite;animation-fill-mode:backwards}
      & .focus{transform-box:fill-box;transform-origin:50% 50%;transform:scale(1);filter:blur(0);
        animation:${uid}-focus 7.2s cubic-bezier(.3,0,.2,1) infinite;animation-fill-mode:backwards}
      & .sh{transform:translateX(640px)}
      & .s4 .sh{animation:${uid}-s4 7.2s cubic-bezier(.45,0,.25,1) infinite;animation-fill-mode:backwards}
      ${wordCss(uid, 7.2, { from: 50, hold: 94 })}
      ${fadeOut(uid, 7.2, 94)}

      @keyframes ${uid}-band{0%,6%{transform:scaleX(0)}30%,100%{transform:scaleX(1)}}
      @keyframes ${uid}-all{0%,26%{opacity:0}30%,100%{opacity:1}}
      @keyframes ${uid}-focus{0%,6%{opacity:0;transform:scale(1.1);filter:blur(9px)}30%{opacity:1;transform:scale(1);filter:blur(0)}100%{opacity:1;transform:scale(1);filter:blur(0)}}
      @keyframes ${uid}-s4{0%,32%{transform:translateX(0)}58%{transform:translateX(640px)}100%{transform:translateX(640px)}}
      @keyframes ${uid}-halo{0%,8%{opacity:0}32%,90%{opacity:.8}100%{opacity:0}}
    `;

    return composeArt(uid, { mode, layers, w, css });
  },
};
