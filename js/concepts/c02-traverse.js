import { composeArt, art, halo, ink, sheen, wordLayer, wordCss, fadeOut, SPARK } from '../official.js';

export default {
  id: 'traverse',
  n: '۰۲',
  name: 'گذر نور',
  en: 'Traverse',
  tags: ['نور لغزان', 'سطح براق'],
  desc: 'نشان از ابتدا کامل است؛ تنها یک باریکهٔ نور از روی سطح روبان‌ها می‌گذرد، لبه‌های براق را بیدار می‌کند و روی جرقه می‌ایستد. هیچ جزئی از هندسه جابه‌جا نمی‌شود — فقط جنس سطح دیده می‌شود.',
  build(uid, mode) {
    const layers = `${halo(uid)}
      ${art(uid)}
      ${ink(uid)}
      ${sheen(uid, { cls: 's1', angle: -38 })}
      ${sheen(uid, { cls: 's2', angle: 38 })}
      <circle class="glint" cx="${SPARK.x}" cy="${SPARK.y}" r="30" fill="url(#${uid}-glint)"/>`;

    const w = wordLayer(uid, mode, { faSize: 32, ring: true });

    const css = `
      & .halo{opacity:.55;animation:${uid}-halo 6.8s ease-in-out infinite}
      & .sh{transform:translateX(640px)}
      & .s1 .sh{animation:${uid}-s1 6.8s cubic-bezier(.45,0,.25,1) infinite;animation-fill-mode:backwards}
      & .s2 .sh{animation:${uid}-s2 6.8s cubic-bezier(.45,0,.25,1) infinite;animation-fill-mode:backwards}
      & .glint{opacity:0;animation:${uid}-glint 6.8s ease-out infinite;animation-fill-mode:backwards}
      ${wordCss(uid, 6.8, { from: 52, hold: 96, ring: true })}
      ${fadeOut(uid, 6.8, 96)}

      @keyframes ${uid}-s1{0%{transform:translateX(0)}34%{transform:translateX(640px)}100%{transform:translateX(640px)}}
      @keyframes ${uid}-s2{0%,26%{transform:translateX(0)}62%{transform:translateX(640px)}100%{transform:translateX(640px)}}
      @keyframes ${uid}-glint{0%,42%{opacity:0;transform:scale(.55)}50%{opacity:1;transform:scale(1.12)}64%{opacity:0;transform:scale(1.35)}100%{opacity:0}}
      @keyframes ${uid}-halo{0%,100%{opacity:.35}48%{opacity:.8}}
    `;

    return composeArt(uid, { mode, layers, w, css });
  },
};
