import { compose, bars, word, barQuads, BARS } from '../core.js';

export default {
  id: 'assembly',
  n: '۰۲',
  name: 'مونتاژ',
  en: 'Assembly',
  explode: true,
  desc: 'هشت قطعهٔ نورانی از بیرون کادر با شتاب به مرکز می‌رسند، مثل یک مکانیزم دقیق روی هم قفل می‌شوند و در همان جرقه، «Xdars» شکل می‌گیرد.',
  build(uid, mode) {
    const quads = [];
    for (let i = 0; i < 4; i++) quads.push(barQuads(BARS[0], 4)[i], barQuads(BARS[1], 4)[i]);

    const shards = quads.map((d, i) => {
      const ang = (i * 137.5 + 22) * (Math.PI / 180);
      const dist = 150 + (i % 3) * 45;
      const dx = Math.round(Math.cos(ang) * dist);
      const dy = Math.round(Math.sin(ang) * dist);
      const r = Math.round((i % 2 ? 1 : -1) * (65 + i * 11));
      return `<path class="shard" style="--dx:${dx}px;--dy:${dy}px;--r:${r}deg;--i:${i}" d="${d}" fill="url(#${uid}-gu)"/>`;
    }).join('');

    const caps = BARS.flatMap((b) => [
      `<circle class="cap" cx="${b.x1}" cy="${b.y1}" r="13.5"/>`,
      `<circle class="cap" cx="${b.x2}" cy="${b.y2}" r="13.5"/>`,
    ]).join('');

    const mark = `
      <circle class="halo" cx="100" cy="100" r="92" fill="url(#${uid}-halo)"/>
      <g class="shards">${shards}</g>
      <g class="caps" fill="url(#${uid}-gu)">${caps}</g>
      <g class="lockup">${bars(uid)}</g>
      <circle class="flash" cx="100" cy="100" r="26" fill="none" stroke="url(#${uid}-g)" stroke-width="2.5"/>
      <circle class="spark" cx="100" cy="100" r="5" fill="#F5D0FE"/>`;

    const w = mode === 'mark' ? '' : word(uid);

    const css = `
      & .shard{
        transform-box:fill-box;transform-origin:50% 50%;
        animation:${uid}-fly 6.2s cubic-bezier(.18,.86,.24,1) infinite;
        animation-delay:calc(var(--i) * .055s);
        animation-fill-mode:backwards;
      }
      & .caps{animation:${uid}-caps 6.2s linear infinite}
      & .cap{opacity:1}
      & .lockup{opacity:1;animation:${uid}-lockup 6.2s linear infinite}
      @keyframes ${uid}-lockup{0%,45%{opacity:0}49%,92%{opacity:1}97%,100%{opacity:0}}
      & .halo{opacity:0;transform-box:view-box;transform-origin:100px 100px;animation:${uid}-halo 6.2s ease-out infinite}
      & .flash{transform-box:view-box;transform-origin:100px 100px;opacity:0;animation:${uid}-flash 6.2s cubic-bezier(.2,.9,.2,1) infinite}
      & .spark{transform-box:view-box;transform-origin:100px 100px;opacity:0;animation:${uid}-spark 6.2s ease-out infinite}
      & .glyph{
        transform-box:fill-box;transform-origin:50% 100%;
        animation:${uid}-w 6.2s cubic-bezier(.2,.8,.2,1) infinite;
        animation-delay:calc(.16s + var(--i) * .075s);
        animation-fill-mode:backwards;
      }
      & .scene{transform-box:view-box;transform-origin:50% 50%;animation:${uid}-cyc 6.2s linear infinite}

      @keyframes ${uid}-fly{
        0%{opacity:0;transform:translate(var(--dx),var(--dy)) rotate(var(--r)) scale(.42)}
        9%{opacity:1}
        47%{opacity:1;transform:translate(0,0) rotate(0deg) scale(1)}
        88%{opacity:1;transform:translate(0,0) rotate(0deg) scale(1)}
        96%,100%{opacity:0;transform:scale(.94)}
      }
      @keyframes ${uid}-caps{0%,40%{opacity:0}47%,92%{opacity:1}97%,100%{opacity:0}}
      @keyframes ${uid}-halo{
        0%,42%{opacity:0;transform:scale(.7)}
        52%{opacity:.95;transform:scale(1)}
        80%{opacity:.35}
        96%,100%{opacity:0}
      }
      @keyframes ${uid}-flash{
        0%,44%{opacity:0;transform:scale(.4)}
        49%{opacity:.95;transform:scale(1)}
        66%{opacity:0;transform:scale(3.1)}
        100%{opacity:0}
      }
      @keyframes ${uid}-spark{
        0%,42%{opacity:0;transform:scale(.2)}
        47%{opacity:1;transform:scale(1.6)}
        58%,100%{opacity:0;transform:scale(.4)}
      }
      @keyframes ${uid}-w{
        0%,46%{opacity:0;transform:translateY(12px);filter:blur(7px)}
        60%,88%{opacity:1;transform:none;filter:blur(0)}
        96%,100%{opacity:0}
      }
      @keyframes ${uid}-cyc{0%,90%{opacity:1}97%,100%{opacity:0}}
    `;

    return compose(uid, { mark, w, mode, css });
  },
};
