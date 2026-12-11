import { compose, word } from '../core.js';

const TIP = 96;
const DIRS = [
  [1, 1],
  [-1, 1],
  [1, -1],
  [-1, -1],
];

function beam([dx, dy]) {
  const L = Math.hypot(dx, dy);
  const ux = dx / L;
  const uy = dy / L;
  const px = -uy;
  const py = ux;
  const inner = 3.4;
  const outer = 13.5;
  const tx = 100 + ux * TIP;
  const ty = 100 + uy * TIP;
  const pts = [
    [100 + px * inner, 100 + py * inner],
    [100 - px * inner, 100 - py * inner],
    [tx - px * outer, ty - py * outer],
    [tx + px * outer, ty + py * outer],
  ];
  const d = 'M' + pts.map((p) => p.map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
  return { d, tx: tx.toFixed(1), ty: ty.toFixed(1) };
}

export default {
  id: 'kaleido',
  n: '۰۹',
  name: 'کالیدوسکوپ',
  en: 'Kaleidoscope',
  explode: true,
  desc: 'چهار گوهٔ نورانی مثل تیغه‌های یک کالیدوسکوپ دور مرکز می‌چرخند، در یک لحظه هم‌راستا می‌شوند و با هم یک X تُنُک و کشیده می‌سازند.',
  build(uid, mode) {
    const angles = ['118deg', '-72deg', '86deg', '-124deg'];
    const beams = DIRS.map((d, i) => {
      const b = beam(d);
      return `<g class="beam" style="--a:${angles[i]};--i:${i}">
        <path class="wing" d="${b.d}"/>
        <circle class="tip" cx="${b.tx}" cy="${b.ty}" r="13.5"/>
      </g>`;
    }).join('');

    const mark = `
      <circle class="halo" cx="100" cy="100" r="92" fill="url(#${uid}-halo)"/>
      <g class="beams" fill="url(#${uid}-gu)">${beams}</g>
      <circle class="lockring" cx="100" cy="100" r="58" fill="none" stroke="url(#${uid}-g)" stroke-width="1.2"/>
      <circle class="core" cx="100" cy="100" r="2.6" fill="#FDF4FF"/>`;

    const w = mode === 'mark' ? '' : word(uid);

    const css = `
      & .beam{
        transform-box:view-box;transform-origin:100px 100px;
        animation:${uid}-lock 6.6s cubic-bezier(.18,1.06,.3,1) infinite;
      }
      & .beam:nth-child(2){animation-delay:.05s}
      & .beam:nth-child(3){animation-delay:.1s}
      & .beam:nth-child(4){animation-delay:.15s}
      & .halo{opacity:0;transform-box:view-box;transform-origin:100px 100px;animation:${uid}-halo 6.6s ease-out infinite}
      & .lockring{opacity:0;transform-box:view-box;transform-origin:100px 100px;animation:${uid}-ring 6.6s cubic-bezier(.2,.9,.2,1) infinite}
      & .core{opacity:0;transform-box:view-box;transform-origin:100px 100px;animation:${uid}-core 6.6s ease-out infinite}
      & .glyph{animation:${uid}-w 6.6s cubic-bezier(.2,.8,.2,1) infinite;animation-delay:calc(.15s + var(--i) * .075s);animation-fill-mode:backwards;transform-box:fill-box;transform-origin:50% 100%}
      & .scene{transform-box:view-box;transform-origin:50% 50%;animation:${uid}-cyc 6.6s linear infinite}

      @keyframes ${uid}-lock{
        0%{transform:rotate(var(--a)) scale(1.45);opacity:0}
        10%{opacity:1}
        46%{transform:rotate(0deg) scale(1);opacity:1}
        86%{transform:rotate(0deg) scale(1);opacity:1}
        97%,100%{opacity:0;transform:rotate(0deg) scale(1.05)}
      }
      @keyframes ${uid}-halo{
        0%,40%{opacity:0;transform:scale(.7)}
        50%{opacity:.95;transform:scale(1)}
        80%{opacity:.35}
        96%,100%{opacity:0}
      }
      @keyframes ${uid}-ring{
        0%,44%{opacity:0;transform:scale(.6)}
        50%{opacity:.85;transform:scale(1)}
        70%{opacity:0;transform:scale(1.7)}
        100%{opacity:0}
      }
      @keyframes ${uid}-core{
        0%,44%{opacity:0;transform:scale(.3)}
        50%{opacity:1;transform:scale(1.5)}
        64%,92%{opacity:.55;transform:scale(1)}
        98%,100%{opacity:0}
      }
      @keyframes ${uid}-w{
        0%,50%{opacity:0;transform:translateY(10px);filter:blur(7px)}
        64%,88%{opacity:1;transform:none;filter:blur(0)}
        96%,100%{opacity:0}
      }
      @keyframes ${uid}-cyc{0%,90%{opacity:1}97%,100%{opacity:0}}
    `;

    return compose(uid, { mark, w, mode, css });
  },
};
