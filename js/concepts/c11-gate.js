import { compose, word, BARS } from '../core.js';

export default {
  id: 'gate',
  n: '۱۱',
  name: 'دروازه',
  en: 'Gate',
  explode: false,
  desc: 'X مثل یک دروازهٔ نوری از هم باز می‌شود؛ از دل شکاف، «Xdars» کوچک بیرون می‌آید، رشد می‌کند و جای می‌گیرد، بعد دروازه آرام بسته می‌شود.',
  build(uid, mode) {
    const halves = BARS.map(
      (b, i) =>
        `<g class="half h${i + 1}">
          <line x1="${b.x1}" y1="${b.y1 + 8}" x2="${b.x2}" y2="${b.y2 + 8}"
            style="stroke:var(--xd-cast,#190A2C)" stroke-width="27" stroke-linecap="round"/>
          <line x1="${b.x1}" y1="${b.y1}" x2="${b.x2}" y2="${b.y2}"
            stroke="url(#${uid}-gu${i ? '2' : ''})" stroke-width="27" stroke-linecap="round"/>
          <line x1="${b.x1}" y1="${b.y1 - 6}" x2="${b.x2}" y2="${b.y2 - 6}"
            style="stroke:var(--xd-gloss,rgba(255,255,255,.42))" stroke-width="9" stroke-linecap="round"/>
          <line x1="${b.x1 + 5}" y1="${b.y1 - 8.5}" x2="${b.x2 - 5}" y2="${b.y2 - 8.5}"
            stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".85"/>
        </g>`
    ).join('');

    const mark = `
      <circle class="halo" cx="100" cy="100" r="94" fill="url(#${uid}-halo)"/>
      <line class="seam" x1="100" y1="26" x2="100" y2="174"/>
      <g class="doors">${halves}</g>`;

    const w = mode === 'mark' ? '' : `<g class="wmove">${word(uid)}</g>`;

    const css = `
      & .h1{animation:${uid}-open1 7.2s cubic-bezier(.55,0,.25,1) infinite}
      & .h2{animation:${uid}-open2 7.2s cubic-bezier(.55,0,.25,1) infinite}
      & .seam{stroke:url(#${uid}-g);stroke-width:2;opacity:0;animation:${uid}-seam 7.2s ease-out infinite}
      & .halo{opacity:0;transform-box:view-box;transform-origin:100px 100px;animation:${uid}-halo 7.2s ease-out infinite}
      & .wmove{transform-box:view-box;transform-origin:300px 118px;animation:${uid}-w 7.2s cubic-bezier(.3,1.06,.4,1) infinite}
      & .scene{transform-box:view-box;transform-origin:50% 50%;animation:${uid}-cyc 7.2s linear infinite}
      .rm & .wmove{transform:none}

      @keyframes ${uid}-open1{
        0%,10%{transform:translate(0,0)}
        26%,58%{transform:translateX(-27px)}
        82%,100%{transform:translate(0,0)}
      }
      @keyframes ${uid}-open2{
        0%,10%{transform:translate(0,0)}
        26%,58%{transform:translateX(27px)}
        82%,100%{transform:translate(0,0)}
      }
      @keyframes ${uid}-seam{
        0%,14%{opacity:0}
        24%,50%{opacity:.9}
        64%,100%{opacity:0}
      }
      @keyframes ${uid}-halo{
        0%,16%{opacity:0;transform:scale(.7)}
        30%{opacity:1;transform:scale(1.05)}
        70%{opacity:.45}
        94%,100%{opacity:0}
      }
      @keyframes ${uid}-w{
        0%,16%{opacity:0;transform:translate(-200px,-18px) scale(.22);filter:blur(7px)}
        30%{opacity:1}
        58%{transform:translate(0,0) scale(1);filter:blur(0);opacity:1}
        86%{opacity:1;transform:none}
        96%,100%{opacity:0}
      }
      @keyframes ${uid}-cyc{0%,92%{opacity:1}98%,100%{opacity:0}}
    `;

    return compose(uid, { mark, w, mode, css });
  },
};
