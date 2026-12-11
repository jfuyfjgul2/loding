import { composeArt, art, halo, ink, sheen, wordLayer, wordCss, fadeOut } from '../official.js';

export default {
  id: 'depth',
  n: '۰۵',
  name: 'عمق',
  en: 'Depth',
  tags: ['سه‌بعدی', 'پارالاکس'],
  desc: 'نشان از یک زاویهٔ سه‌بعدی آرام به جلو می‌آید: سایهٔ نرم عقب می‌ماند، لایهٔ رنگی کمی جابه‌جا می‌شود و تصویر اصلی صاف و دقیق می‌نشیند. عمق فقط از اختلاف حرکت لایه‌ها ساخته می‌شود، نه از تغییر فرم.',
  build(uid, mode) {
    const layers = `${halo(uid)}
      <g class="tilt">
        <g class="cast">
          ${art(uid, { cls: 'shadow' })}
        </g>
        <g class="tint">${art(uid, { cls: 'hue' })}</g>
        <g class="main">${art(uid)}${ink(uid)}</g>
      </g>
      ${sheen(uid, { cls: 's5', angle: -32 })}`;

    const w = wordLayer(uid, mode, { faSize: 32 });

    const css = `
      & .halo{opacity:.75;animation:${uid}-halo 7.6s ease-out infinite;animation-fill-mode:backwards}
      & .tilt{transform-box:fill-box;transform-origin:50% 50%;animation:${uid}-tilt 7.6s cubic-bezier(.36,0,.2,1) infinite;animation-fill-mode:backwards}
      & .shadow{filter:blur(7px) brightness(.45) saturate(.8);opacity:.55}
      & .cast{transform:translate(5px,9px);animation:${uid}-cast 7.6s cubic-bezier(.36,0,.2,1) infinite;animation-fill-mode:backwards}
      & .hue{filter:hue-rotate(26deg) saturate(1.5) brightness(1.1)}
      & .tint{opacity:0;animation:${uid}-tint 7.6s cubic-bezier(.36,0,.2,1) infinite;animation-fill-mode:backwards}
      & .main{animation:${uid}-main 7.6s cubic-bezier(.36,0,.2,1) infinite;animation-fill-mode:backwards}
      & .sh{transform:translateX(640px)}
      & .s5 .sh{animation:${uid}-s5 7.6s cubic-bezier(.45,0,.25,1) infinite;animation-fill-mode:backwards}
      ${wordCss(uid, 7.6, { from: 52, hold: 94 })}
      ${fadeOut(uid, 7.6, 94)}

      @keyframes ${uid}-tilt{0%{opacity:0;transform:perspective(760px) rotateX(15deg) rotateY(-19deg) scale(.9)}
        16%{opacity:1}42%,100%{opacity:1;transform:perspective(760px) rotateX(0deg) rotateY(0deg) scale(1)}}
      @keyframes ${uid}-cast{0%{transform:translate(16px,22px)}42%,100%{transform:translate(5px,9px)}}
      @keyframes ${uid}-tint{0%{transform:translate(18px,-12px);opacity:.75}30%{opacity:.55}48%,100%{transform:none;opacity:0}}
      @keyframes ${uid}-main{0%{transform:translate(-8px,6px) scale(1.04)}42%,100%{transform:none}}
      @keyframes ${uid}-s5{0%,42%{transform:translateX(0)}70%{transform:translateX(640px)}100%{transform:translateX(640px)}}
      @keyframes ${uid}-halo{0%,6%{opacity:0}30%,90%{opacity:.75}100%{opacity:0}}
    `;

    return composeArt(uid, { mode, layers, w, css });
  },
};
