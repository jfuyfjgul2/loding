import { composeArt, art, halo, ink, sheen, wordLayer, wordCss, fadeOut } from '../official.js';

const N = 6;

export default {
  id: 'blinds',
  n: '۰۸',
  name: 'پرده',
  en: 'Blinds',
  tags: ['ماسک', 'پرده'],
  desc: 'شش نوار عمودی مثل پرده‌ای برقی یکی پس از دیگری باز می‌شوند و تصویر رسمی را از پشت خود بیرون می‌آورند؛ یک نور باریک لبهٔ بازشدن را همراهی می‌کند. در پایان، تصویر کامل و دست‌نخورده است.',
  build(uid, mode) {
    const bands = Array.from(
      { length: N },
      (_, k) => `<rect class="bd b${k}" x="${-40 + k * 48}" y="0" width="50" height="200" fill="#fff"/>`
    ).join('');

    let bandCss = '';
    for (let k = 0; k < N; k++) {
      const a = 6 + k * 2.6;
      const b = a + 13;
      bandCss += `& .b${k}{animation:${uid}-b${k} 7.4s cubic-bezier(.5,0,.2,1) infinite;animation-fill-mode:backwards}
      @keyframes ${uid}-b${k}{0%,${a}%{transform:scaleX(0)}${b}%,100%{transform:scaleX(1)}}`;
    }

    const layers = `${halo(uid)}
      <mask id="${uid}-rv" maskUnits="userSpaceOnUse" x="-80" y="0" width="360" height="200">
        ${bands}
        <rect class="all" x="-80" y="0" width="360" height="200" fill="#fff"/>
      </mask>
      <g class="mark" mask="url(#${uid}-rv)">${art(uid)}${ink(uid)}</g>
      ${sheen(uid, { cls: 's8', angle: -18 })}`;

    const w = wordLayer(uid, mode, { faSize: 32 });

    const css = `
      & .halo{opacity:.8;animation:${uid}-halo 7.4s ease-out infinite;animation-fill-mode:backwards}
      & .bd{transform-box:fill-box;transform-origin:0 50%;transform:scaleX(1)}
      & .all{opacity:1;animation:${uid}-all 7.4s linear infinite;animation-fill-mode:backwards}
      ${bandCss}
      & .sh{transform:translateX(640px)}
      & .s8 .sh{animation:${uid}-s8 7.4s cubic-bezier(.45,0,.25,1) infinite;animation-fill-mode:backwards}
      ${wordCss(uid, 7.4, { from: 52, hold: 94 })}
      ${fadeOut(uid, 7.4, 94)}

      @keyframes ${uid}-all{0%,36%{opacity:0}40%,100%{opacity:1}}
      @keyframes ${uid}-s8{0%,38%{transform:translateX(0)}66%{transform:translateX(640px)}100%{transform:translateX(640px)}}
      @keyframes ${uid}-halo{0%,10%{opacity:0}32%,90%{opacity:.8}100%{opacity:0}}
    `;

    return composeArt(uid, { mode, layers, w, css });
  },
};
