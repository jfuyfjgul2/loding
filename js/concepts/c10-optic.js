import { composeArt, art, halo, ink, sheen, wordLayer, wordCss, fadeOut } from '../official.js';

export default {
  id: 'optic',
  n: '۱۰',
  name: 'عدسی',
  en: 'Optic',
  tags: ['فوکوس', 'نور عدسی'],
  desc: 'دوربین از یک تصویر محو و کمی بزرگ‌تر شروع می‌کند و روی نشان رسمی فوکوس می‌کشد؛ هم‌زمان یک بازتاب عدسی از روی سطح می‌گذرد. در پایان تصویر تیز، صاف و دقیقاً همان نشان اصلی است.',
  build(uid, mode) {
    const layers = `${halo(uid)}
      <g class="lens">
        ${art(uid, { cls: 'focus' })}
        ${ink(uid)}
        <g class="fx" mask="url(#${uid}-clip)">
          <circle class="flare" cx="40" cy="60" r="52" fill="url(#${uid}-glint)"/>
        </g>
      </g>
      ${sheen(uid, { cls: 's10', angle: -50 })}`;

    const w = wordLayer(uid, mode, { faSize: 32 });

    const css = `
      & .halo{opacity:.7;animation:${uid}-halo 7.4s ease-out infinite;animation-fill-mode:backwards}
      & .lens{transform-box:fill-box;transform-origin:50% 50%;animation:${uid}-lens 7.4s cubic-bezier(.3,0,.2,1) infinite;animation-fill-mode:backwards}
      & .focus{filter:blur(0);animation:${uid}-focus 7.4s cubic-bezier(.3,0,.2,1) infinite;animation-fill-mode:backwards}
      & .flare{opacity:0;animation:${uid}-flare 7.4s ease-out infinite;animation-fill-mode:backwards}
      & .sh{transform:translateX(640px)}
      & .s10 .sh{animation:${uid}-s10 7.4s cubic-bezier(.45,0,.25,1) infinite;animation-fill-mode:backwards}
      ${wordCss(uid, 7.4, { from: 50, hold: 94 })}
      ${fadeOut(uid, 7.4, 94)}

      @keyframes ${uid}-lens{0%,4%{opacity:0;transform:scale(1.14) rotate(-2.2deg)}22%{opacity:1}42%,100%{opacity:1;transform:scale(1) rotate(0deg)}}
      @keyframes ${uid}-focus{0%,4%{filter:blur(8px)}34%,100%{filter:blur(0)}}
      @keyframes ${uid}-flare{0%,18%{opacity:0;transform:translate(0,0) scale(.6)}30%{opacity:.85}46%{opacity:0;transform:translate(120px,60px) scale(1.5)}100%{opacity:0}}
      @keyframes ${uid}-s10{0%,38%{transform:translateX(0)}66%{transform:translateX(640px)}100%{transform:translateX(640px)}}
      @keyframes ${uid}-halo{0%,8%{opacity:0}30%,90%{opacity:.7}100%{opacity:0}}
    `;

    return composeArt(uid, { mode, layers, w, css });
  },
};
