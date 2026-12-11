import { compose, bars, word } from '../core.js';

export default {
  id: 'signal',
  n: '۱۰',
  name: 'سیگنال',
  en: 'Signal',
  explode: true,
  desc: 'یک راه‌اندازی تکنولوژیک: شبکه بالا می‌آید، خط اسکن عبور می‌کند، دو خط X با گلیچ روشن می‌شوند و «Xdars» حرف‌به‌حرف تایپ می‌شود.',
  build(uid, mode) {
    const extraDefs = `<defs>
      <pattern id="${uid}-grid" width="16" height="16" patternUnits="userSpaceOnUse">
        <path d="M16 0H0V16" fill="none" stroke-width="1"/>
      </pattern>
      <linearGradient id="${uid}-scan" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#A855F7" stop-opacity="0"/>
        <stop offset=".5" stop-color="#F0ABFC" stop-opacity=".95"/>
        <stop offset="1" stop-color="#EC4899" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="${uid}-glow" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#22D3EE" stop-opacity=".85"/>
        <stop offset="1" stop-color="#22D3EE" stop-opacity=".1"/>
      </linearGradient>
      <linearGradient id="${uid}-glow2" x1="1" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#F472B6" stop-opacity=".85"/>
        <stop offset="1" stop-color="#F472B6" stop-opacity=".1"/>
      </linearGradient>
    </defs>`;

    const frame = `
      <rect class="hudgrid" x="6" y="6" width="388" height="188" rx="10" fill="url(#${uid}-grid)"/>
      <rect class="hudframe" x="6" y="6" width="388" height="188" rx="10" fill="none" stroke="url(#${uid}-g)" stroke-width="1" opacity=".35"/>
      <g class="brk" fill="none" stroke="url(#${uid}-g)" stroke-width="2" stroke-linecap="square" opacity=".85">
        <path d="M18 36V18h18"/><path d="M364 18h18v18"/><path d="M382 164v18h-18"/><path d="M36 182H18v-18"/>
      </g>
      <rect class="scan" x="6" y="6" width="388" height="2" fill="url(#${uid}-scan)"/>`;

    const ghosts = `
      <g class="ghost cy">${bars(uid, { stroke: `url(#${uid}-glow)`, width: 28, gloss: false })}</g>
      <g class="ghost pk">${bars(uid, { stroke: `url(#${uid}-glow2)`, width: 28, gloss: false })}</g>`;

    const mark = `
      ${frame}
      <circle class="halo" cx="100" cy="100" r="88" fill="url(#${uid}-halo)"/>
      ${ghosts}
      <g class="main">${bars(uid)}</g>
      <rect class="caret" x="192" y="82" width="2.6" height="42" fill="#F0ABFC"/>`;

    const w = mode === 'mark' ? '' : word(uid);

    const css = `
      & .hudgrid path{stroke:var(--grid);opacity:.85}
      & .hudgrid{animation:${uid}-fade 7s linear infinite}
      & .scan{animation:${uid}-scan 7s cubic-bezier(.42,0,.58,1) infinite;opacity:.85}
      & .main{animation:${uid}-boot 7s steps(1,end) infinite}
      & .main line{stroke-dasharray:187;animation:${uid}-draw 7s cubic-bezier(.6,0,.28,1) infinite}
      & .main .b2{animation-name:${uid}-draw2}
      & .ghost{opacity:0;mix-blend-mode:screen}
      & .cy{animation:${uid}-glitch 7s steps(1,end) infinite}
      & .pk{animation:${uid}-glitch2 7s steps(1,end) infinite}
      & .halo{opacity:0;transform-box:view-box;transform-origin:100px 100px;animation:${uid}-halo 7s ease-out infinite}
      & .caret{animation:${uid}-caret 7s steps(1,end) infinite}
      & .glyph{
        animation:${uid}-type 7s steps(1,end) infinite;
        animation-delay:calc(3.1s + var(--i) * .24s);animation-fill-mode:backwards;
      }
      & .caret{opacity:0}
      .rm & .caret,.rm & .scan{display:none}
      & .scene{transform-box:view-box;transform-origin:50% 50%;animation:${uid}-cyc 7s linear infinite}

      @keyframes ${uid}-fade{0%,8%{opacity:0}18%,92%{opacity:1}99%,100%{opacity:0}}
      @keyframes ${uid}-scan{
        0%,14%{transform:translateY(0);opacity:0}
        20%{opacity:.9}
        52%{transform:translateY(178px);opacity:.9}
        58%,100%{transform:translateY(178px);opacity:0}
      }
      @keyframes ${uid}-boot{
        0%,17%{opacity:0}
        18%{opacity:1}19%{opacity:0}21%{opacity:1}22%{opacity:.25}24%,100%{opacity:1}
      }
      @keyframes ${uid}-draw{0%,18%{stroke-dashoffset:187}44%,100%{stroke-dashoffset:0}}
      @keyframes ${uid}-draw2{0%,26%{stroke-dashoffset:187}52%,100%{stroke-dashoffset:0}}
      @keyframes ${uid}-glitch{
        0%,42%{opacity:0;transform:translateX(0)}
        44%{opacity:.6;transform:translateX(-2.5px)}
        47%{opacity:.35;transform:translateX(2px)}
        50%{opacity:.55;transform:translateX(-1px)}
        54%,100%{opacity:0;transform:translateX(0)}
      }
      @keyframes ${uid}-glitch2{
        0%,42%{opacity:0;transform:translateX(0)}
        45%{opacity:.5;transform:translateX(2.5px)}
        48%{opacity:.3;transform:translateX(-2px)}
        51%{opacity:.5;transform:translateX(1px)}
        55%,100%{opacity:0;transform:translateX(0)}
      }
      @keyframes ${uid}-halo{
        0%,30%{opacity:0;transform:scale(.7)}
        40%{opacity:.85;transform:scale(1)}
        80%{opacity:.3}
        96%,100%{opacity:0}
      }
      @keyframes ${uid}-caret{
        0%,41%{opacity:0}
        42%,46%{opacity:1}
        47%,49%{opacity:0}
        50%,54%{opacity:1}
        55%,100%{opacity:0}
      }
      @keyframes ${uid}-type{0%{opacity:0}1%,100%{opacity:1}}
      @keyframes ${uid}-cyc{0%,93%{opacity:1}99%,100%{opacity:0}}
    `;

    return compose(uid, { mark, w, mode, css, extraDefs });
  },
};
