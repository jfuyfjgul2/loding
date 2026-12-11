import { compose, bars, word, band, wavePoints, linePoints, BARS } from '../core.js';

const N = 7;
const HW = 13.4;

const S1 = [
  band(wavePoints(N, 0.1, 60, 32), HW),
  band(wavePoints(N, 2.3, 104, 26), HW),
  band(linePoints([BARS[0].x1, BARS[0].y1], [BARS[0].x2, BARS[0].y2], N), HW),
  band(linePoints([BARS[0].x1, BARS[0].y1], [BARS[0].x2, BARS[0].y2], N), HW),
  band(wavePoints(N, 0.1, 60, 32), HW),
];

const S2 = [
  band(wavePoints(N, 3.6, 132, 28), HW),
  band(wavePoints(N, 5.0, 92, 34), HW),
  band(linePoints([BARS[1].x1, BARS[1].y1], [BARS[1].x2, BARS[1].y2], N), HW),
  band(linePoints([BARS[1].x1, BARS[1].y1], [BARS[1].x2, BARS[1].y2], N), HW),
  band(wavePoints(N, 3.6, 132, 28), HW),
];

const morph = (values) =>
  `<animate attributeName="d" dur="7s" repeatCount="indefinite" calcMode="spline"
     keyTimes="0;.16;.46;.64;1"
     keySplines=".45 0 .25 1;.4 0 .2 1;.4 0 .2 1;.4 0 .2 1"
     values="${values.join(';')}"/>`;

export default {
  id: 'ribbons',
  n: '۰۳',
  name: 'روبان',
  en: 'Ribbons',
  explode: false,
  desc: 'دو روبان بنفش و صورتی در فضا موج می‌خورند، به هم گره می‌خورند و در اوج حرکت، در دو خط X منعقد و آرام می‌شوند.',
  build(uid, mode) {
    const mark = `
      <circle class="halo" cx="100" cy="100" r="96" fill="url(#${uid}-halo)"/>
      <g class="ribs" filter="url(#${uid}-blur2)">
        <path class="rib r1" fill="url(#${uid}-g)" d="${S1[0]}">${morph(S1)}</path>
        <path class="rib r2" fill="url(#${uid}-g2)" d="${S2[0]}">${morph(S2)}</path>
      </g>
      <g class="x">${bars(uid)}</g>`;

    const w = mode === 'mark' ? '' : word(uid);

    const css = `
      & .rib{opacity:.92;animation:${uid}-rib 7s ease-in-out infinite}
      & .r2{animation-delay:.06s}
      & .x{animation:${uid}-x 7s cubic-bezier(.2,.8,.2,1) infinite;transform-box:view-box;transform-origin:100px 100px}
      & .halo{opacity:0;transform-box:view-box;transform-origin:100px 100px;animation:${uid}-halo 7s ease-out infinite}
      & .glyph{animation:${uid}-w 7s cubic-bezier(.2,.8,.2,1) infinite;animation-delay:calc(.3s + var(--i) * .08s);animation-fill-mode:backwards;transform-box:fill-box;transform-origin:50% 100%}
      & .scene{transform-box:view-box;transform-origin:50% 50%;animation:${uid}-cyc 7s linear infinite}
      .rm & .ribs{display:none}
      .rm & .x{opacity:1}

      @keyframes ${uid}-rib{0%,46%{opacity:.92}62%,100%{opacity:0}}
      @keyframes ${uid}-x{
        0%,52%{opacity:0;transform:scale(.94)}
        64%,86%{opacity:1;transform:none}
        96%,100%{opacity:0}
      }
      @keyframes ${uid}-halo{
        0%,46%{opacity:0;transform:scale(.8)}
        60%{opacity:1;transform:scale(1)}
        84%{opacity:.4}
        96%,100%{opacity:0}
      }
      @keyframes ${uid}-w{
        0%,58%{opacity:0;transform:translateY(10px);filter:blur(8px)}
        72%,88%{opacity:1;transform:none;filter:blur(0)}
        96%,100%{opacity:0}
      }
      @keyframes ${uid}-cyc{0%,91%{opacity:1}98%,100%{opacity:0}}
    `;

    return compose(uid, { mark, w, mode, css });
  },
};
