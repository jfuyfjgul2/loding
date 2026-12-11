import { composeArt, art, halo, ink, bloom, wordLayer, wordCss, fadeOut, CROSS, SPARK } from '../official.js';

export default {
  id: 'pulse',
  n: '۰۶',
  name: 'تپش',
  en: 'Pulse',
  tags: ['انرژی', 'نور مرکزی'],
  desc: 'دو تپش نور از نقطهٔ تلاقی روبان‌ها به بیرون می‌رود و درست داخل خود نشان می‌ماند؛ لبه‌ها یک لحظه روشن می‌شوند و جرقه هم‌زمان پاسخ می‌دهد. ضربان، نشان را کامل نگه می‌دارد و فقط انرژی را جابه‌جا می‌کند.',
  build(uid, mode) {
    const layers = `${halo(uid)}
      <g class="mark">${art(uid)}${ink(uid)}</g>
      ${bloom(uid, { cls: 'b1' })}
      ${bloom(uid, { cls: 'b2' })}
      <circle class="ring" cx="${CROSS.x}" cy="${CROSS.y}" r="86" fill="none" stroke="url(#${uid}-edge)" stroke-width="1.4"/>
      <circle class="glint" cx="${SPARK.x}" cy="${SPARK.y}" r="28" fill="url(#${uid}-glint)"/>`;

    const w = wordLayer(uid, mode, { faSize: 32 });

    const css = `
      & .halo{opacity:.6;animation:${uid}-halo 6.6s ease-in-out infinite}
      & .b1,& .b2{transform-box:fill-box;transform-origin:50% 50%;opacity:0}
      & .b1{animation:${uid}-b1 6.6s cubic-bezier(.2,0,.3,1) infinite;animation-fill-mode:backwards}
      & .b2{animation:${uid}-b2 6.6s cubic-bezier(.2,0,.3,1) infinite;animation-fill-mode:backwards}
      & .ring{transform-box:fill-box;transform-origin:50% 50%;opacity:0;
        animation:${uid}-ring 6.6s cubic-bezier(.2,0,.3,1) infinite;animation-fill-mode:backwards}
      & .glint{opacity:0;animation:${uid}-glint 6.6s ease-out infinite;animation-fill-mode:backwards}
      & .mark{animation:${uid}-beat 6.6s cubic-bezier(.3,0,.2,1) infinite;animation-fill-mode:backwards;transform-box:fill-box;transform-origin:50% 50%}
      ${wordCss(uid, 6.6, { from: 46, hold: 96 })}
      ${fadeOut(uid, 6.6, 96)}

      @keyframes ${uid}-b1{0%,8%{transform:scale(.05);opacity:.95}30%{transform:scale(1);opacity:0}100%{opacity:0}}
      @keyframes ${uid}-b2{0%,36%{transform:scale(.05);opacity:.85}62%{transform:scale(1);opacity:0}100%{opacity:0}}
      @keyframes ${uid}-ring{0%,10%{transform:scale(.94);opacity:0}18%{opacity:.6}38%{transform:scale(1.06);opacity:0}100%{opacity:0}}
      @keyframes ${uid}-glint{0%,26%{opacity:0;transform:scale(.6)}34%{opacity:1;transform:scale(1.1)}48%{opacity:0;transform:scale(1.3)}100%{opacity:0}}
      @keyframes ${uid}-beat{0%,100%{transform:scale(1)}10%{transform:scale(1.014)}20%{transform:scale(1)}40%{transform:scale(1.01)}52%{transform:scale(1)}}
      @keyframes ${uid}-halo{0%,100%{opacity:.35}26%{opacity:.85}60%{opacity:.45}}
    `;

    return composeArt(uid, { mode, layers, w, css });
  },
};
