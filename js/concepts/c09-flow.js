import { composeArt, art, halo, ink, sheen, wordLayer, wordCss, fadeOut } from '../official.js';

const RING = 'M100 10 C154 10 194 50 194 100 C194 150 154 190 100 190 C46 190 6 150 6 100 C6 50 46 10 100 10';

export default {
  id: 'flow',
  n: '۰۹',
  name: 'جریان',
  en: 'Flow',
  tags: ['جریان پیوسته', 'مدار'],
  desc: 'یک نقطهٔ نور روی مدار بیرونی می‌چرخد و هم‌زمان موجی از نور داخل خود نشان جریان می‌گیرد. حرکت، پیوسته و بی‌وقفه است؛ نشان همیشه کامل دیده می‌شود و نور فقط از روی آن می‌گذرد.',
  build(uid, mode) {
    const layers = `${halo(uid)}
      ${art(uid)}
      ${ink(uid)}
      ${sheen(uid, { cls: 's9', angle: -38 })}
      <path class="orbit" d="${RING}" fill="none" stroke="url(#${uid}-edge)" stroke-width="1.3"
        stroke-linecap="round" stroke-dasharray="14 86" pathLength="100"/>
      <circle class="comet" r="4.6" fill="url(#${uid}-glint)"/>`;

    const w = wordLayer(uid, mode, { faSize: 32, ring: true });

    const css = `
      & .halo{opacity:.6;animation:${uid}-halo 6.8s ease-in-out infinite}
      & .sh{transform:translateX(640px)}
      & .s9 .sh{animation:${uid}-s9 6.8s cubic-bezier(.42,0,.28,1) infinite;animation-fill-mode:backwards}
      & .orbit{animation:${uid}-orbit 6.8s linear infinite}
      & .comet{opacity:0;offset-path:path('${RING}');offset-rotate:0deg;
        animation:${uid}-comet 6.8s linear infinite}
      ${wordCss(uid, 6.8, { from: 40, hold: 96, ring: true })}
      ${fadeOut(uid, 6.8, 96)}

      @keyframes ${uid}-s9{0%,6%{transform:translateX(0)}46%{transform:translateX(640px)}100%{transform:translateX(640px)}}
      @keyframes ${uid}-orbit{0%{stroke-dashoffset:0}100%{stroke-dashoffset:-100}}
      @keyframes ${uid}-comet{0%{offset-distance:0%;opacity:0}4%{opacity:1}96%{opacity:1}100%{offset-distance:100%;opacity:0}}
      @keyframes ${uid}-halo{0%,100%{opacity:.4}50%{opacity:.75}}
    `;

    return composeArt(uid, { mode, layers, w, css });
  },
};
