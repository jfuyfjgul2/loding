import { compose, bars, word } from '../core.js';

const N = 12;
const blob = (rFn) => {
  const pts = [];
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2 - Math.PI / 2;
    const r = rFn(a);
    pts.push([100 + Math.cos(a) * r, 100 + Math.sin(a) * r]);
  }
  return 'M' + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L') + 'Z';
};

const CIRCLE = blob(() => 56);
const FLOWER = blob((a) => 56 * (0.68 + 0.32 * Math.cos(6 * a)));
const STAR = blob((a) => 56 * (0.52 + 0.48 * Math.cos(5 * a)));
const DIAMOND = blob((a) => 58 / (Math.abs(Math.cos(a)) + Math.abs(Math.sin(a))));
const DOT = blob(() => 13);

export default {
  id: 'morph',
  n: '۰۷',
  name: 'مورف',
  en: 'Morph',
  explode: true,
  desc: 'یک فرم زنده از دایره به گل، ستاره و الماس تغییر می‌کند، در مرکز جمع می‌شود و همان‌جا دو خط X از دل آن باز می‌شوند؛ همه‌چیز یک موجود واحد است.',
  build(uid, mode) {
    const values = [CIRCLE, FLOWER, STAR, DIAMOND, DOT, CIRCLE].join(';');

    const mark = `
      <circle class="halo" cx="100" cy="100" r="88" fill="url(#${uid}-halo)"/>
      <path class="blob" d="${CIRCLE}" fill="url(#${uid}-g)">
        <animate attributeName="d" dur="7.4s" repeatCount="indefinite"
          calcMode="spline" keyTimes="0;.15;.31;.47;.66;1"
          keySplines=".45 0 .25 1;.45 0 .25 1;.45 0 .25 1;.45 0 .25 1;.45 0 .25 1"
          values="${values}"/>
      </path>
      <g class="x">${bars(uid)}</g>
      <circle class="ring" cx="100" cy="100" r="72" fill="none" stroke="url(#${uid}-g)" stroke-width="1"/>`;

    const w = mode === 'mark' ? '' : word(uid);

    const css = `
      & .blob{animation:${uid}-blob 7.4s ease-out infinite;filter:drop-shadow(0 0 14px rgba(168,85,247,.5))}
      & .x{transform-box:view-box;transform-origin:100px 100px;animation:${uid}-x 7.4s cubic-bezier(.2,.8,.2,1) infinite}
      & .ring{opacity:0;transform-box:view-box;transform-origin:100px 100px;animation:${uid}-ring 7.4s cubic-bezier(.2,.8,.2,1) infinite}
      & .halo{opacity:0;transform-box:view-box;transform-origin:100px 100px;animation:${uid}-halo 7.4s ease-out infinite}
      & .glyph{animation:${uid}-w 7.4s cubic-bezier(.2,.8,.2,1) infinite;animation-delay:calc(.3s + var(--i) * .08s);animation-fill-mode:backwards;transform-box:fill-box;transform-origin:50% 100%}
      & .scene{transform-box:view-box;transform-origin:50% 50%;animation:${uid}-cyc 7.4s linear infinite}
      .rm & .blob{display:none}

      @keyframes ${uid}-blob{0%,6%{opacity:0}14%,58%{opacity:1}72%,100%{opacity:0}}
      @keyframes ${uid}-x{
        0%,56%{opacity:0;transform:scale(.1) rotate(-22deg)}
        72%,88%{opacity:1;transform:none}
        97%,100%{opacity:0}
      }
      @keyframes ${uid}-ring{
        0%,54%{opacity:0;transform:scale(.3)}
        64%{opacity:.8;transform:scale(1)}
        82%{opacity:0;transform:scale(1.9)}
        100%{opacity:0}
      }
      @keyframes ${uid}-halo{
        0%,46%{opacity:0;transform:scale(.5)}
        64%{opacity:.9;transform:scale(1)}
        86%{opacity:.35}
        96%,100%{opacity:0}
      }
      @keyframes ${uid}-w{
        0%,62%{opacity:0;transform:translateY(10px);filter:blur(7px)}
        76%,88%{opacity:1;transform:none;filter:blur(0)}
        96%,100%{opacity:0}
      }
      @keyframes ${uid}-cyc{0%,90%{opacity:1}97%,100%{opacity:0}}
    `;

    return compose(uid, { mark, w, mode, css });
  },
};
