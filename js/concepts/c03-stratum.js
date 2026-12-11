import { composeArt, art, halo, ink, sheen, wordLayer, wordCss, fadeOut } from '../official.js';

export default {
  id: 'stratum',
  n: '۰۳',
  name: 'لایه‌ها',
  en: 'Stratum',
  tags: ['ظهور لایه‌ای', 'رنگ'],
  desc: 'سه نسخه از همان تصویر رسمی روی هم می‌نشینند: یک لایهٔ بنفش، یک لایهٔ سرخ و نسخهٔ اصلی. دو لایهٔ رنگی از دو سو نزدیک می‌شوند و درست روی هم که نشستند محو می‌شوند و تصویر اصلی را تنها می‌گذارند.',
  build(uid, mode) {
    const layers = `${halo(uid)}
      <g class="lay l1">${art(uid, { cls: 'gh g1' })}</g>
      <g class="lay l2">${art(uid, { cls: 'gh g2' })}</g>
      <g class="lay l0">${art(uid)}${ink(uid)}</g>
      ${sheen(uid, { cls: 's3', angle: -38 })}`;

    const w = wordLayer(uid, mode, { faSize: 32 });

    const css = `
      & .halo{opacity:.7;animation:${uid}-halo 7s ease-out infinite;animation-fill-mode:backwards}
      & .gh{opacity:1}
      & .l1,& .l2{opacity:0}
      & .g1{filter:hue-rotate(-24deg) saturate(1.5) brightness(1.04)}
      & .g2{filter:hue-rotate(24deg) saturate(1.55) brightness(1.08)}
      & .l1{animation:${uid}-l1 7s cubic-bezier(.4,0,.2,1) infinite;animation-fill-mode:backwards}
      & .l2{animation:${uid}-l2 7s cubic-bezier(.4,0,.2,1) infinite;animation-fill-mode:backwards}
      & .l0{animation:${uid}-l0 7s cubic-bezier(.4,0,.2,1) infinite;animation-fill-mode:backwards}
      & .s3 .sh{animation:${uid}-s3 7s cubic-bezier(.45,0,.25,1) infinite;animation-fill-mode:backwards}
      & .sh{transform:translateX(640px)}
      ${wordCss(uid, 7, { from: 50, hold: 94 })}
      ${fadeOut(uid, 7, 94)}

      @keyframes ${uid}-l1{0%{opacity:.55;transform:translate(-9px,7px)}20%{opacity:.4;transform:translate(-2px,2px)}32%,100%{opacity:0;transform:translate(0,0)}}
      @keyframes ${uid}-l2{0%{opacity:.55;transform:translate(9px,-7px)}20%{opacity:.4;transform:translate(2px,-2px)}32%,100%{opacity:0;transform:translate(0,0)}}
      @keyframes ${uid}-l0{0%,14%{opacity:0;transform:scale(1.06)}32%,100%{opacity:1;transform:none}}
      @keyframes ${uid}-s3{0%,36%{transform:translateX(0)}64%{transform:translateX(640px)}100%{transform:translateX(640px)}}
      @keyframes ${uid}-halo{0%,8%{opacity:0}30%,88%{opacity:.7}100%{opacity:0}}
    `;

    return composeArt(uid, { mode, layers, w, css });
  },
};
