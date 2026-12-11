import { compose, bars, word, BARS } from '../core.js';

export default {
  id: 'fluid',
  n: '۱۲',
  name: 'سیال',
  en: 'Fluid',
  explode: true,
  desc: 'قطره‌های نور مثل جوهر در آب شنا می‌کنند، به هم می‌چسبند و کش می‌آیند؛ در یک لحظه، سیال به دو خط صاف X منعقد می‌شود و «Xdars» از همان جنس بیرون می‌زند.',
  build(uid, mode) {
    const extraDefs = `<defs>
      <filter id="${uid}-goo" x="-25%" y="-25%" width="150%" height="150%">
        <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="b"/>
        <feColorMatrix in="b" type="matrix"
          values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -7.5"/>
      </filter>
    </defs>`;

    const blobs = [];
    BARS.forEach((b, bi) => {
      const n = 8;
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1);
        const x = b.x1 + (b.x2 - b.x1) * t;
        const y = b.y1 + (b.y2 - b.y1) * t;
        const ang = ((i * 97 + bi * 53) % 360) * (Math.PI / 180);
        const dist = 34 + ((i * 37 + bi * 61) % 64);
        const dx = Math.round(Math.cos(ang) * dist);
        const dy = Math.round(Math.sin(ang) * dist);
        blobs.push(
          `<circle class="blob" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="15" style="--dx:${dx}px;--dy:${dy}px"/>`
        );
      }
    });

    const mark = `
      <circle class="halo" cx="100" cy="100" r="94" fill="url(#${uid}-halo)"/>
      <g class="goo" fill="url(#${uid}-gu)" filter="url(#${uid}-goo)">${blobs.join('')}</g>
      <g class="x">${bars(uid)}</g>`;

    const w = mode === 'mark' ? '' : word(uid);

    const css = `
      & .goo{animation:${uid}-goo 7.2s ease-out infinite}
      & .blob{transform-box:fill-box;transform-origin:50% 50%;animation:${uid}-drift 7.2s cubic-bezier(.4,0,.25,1) infinite}
      & .x{transform-box:view-box;transform-origin:100px 100px;animation:${uid}-x 7.2s cubic-bezier(.2,.8,.2,1) infinite}
      & .halo{opacity:0;transform-box:view-box;transform-origin:100px 100px;animation:${uid}-halo 7.2s ease-out infinite}
      & .glyph{animation:${uid}-w 7.2s cubic-bezier(.2,.8,.2,1) infinite;animation-delay:calc(.35s + var(--i) * .08s);animation-fill-mode:backwards;transform-box:fill-box;transform-origin:50% 100%}
      & .scene{transform-box:view-box;transform-origin:50% 50%;animation:${uid}-cyc 7.2s linear infinite}
      .rm & .goo{display:none}

      @keyframes ${uid}-drift{
        0%{transform:translate(var(--dx),var(--dy)) scale(.55);opacity:0}
        12%{opacity:1}
        56%{transform:translate(0,0) scale(1);opacity:1}
        66%{transform:translate(0,0) scale(1.06);opacity:1}
        74%,100%{opacity:0}
      }
      @keyframes ${uid}-goo{0%,6%{opacity:0}14%,68%{opacity:1}76%,100%{opacity:0}}
      @keyframes ${uid}-x{
        0%,58%{opacity:0;transform:scale(.88)}
        70%,88%{opacity:1;transform:none}
        97%,100%{opacity:0}
      }
      @keyframes ${uid}-halo{
        0%,44%{opacity:0;transform:scale(.65)}
        60%{opacity:.95;transform:scale(1)}
        84%{opacity:.4}
        96%,100%{opacity:0}
      }
      @keyframes ${uid}-w{
        0%,64%{opacity:0;transform:translateY(10px);filter:blur(8px)}
        78%,90%{opacity:1;transform:none;filter:blur(0)}
        97%,100%{opacity:0}
      }
      @keyframes ${uid}-cyc{0%,92%{opacity:1}98%,100%{opacity:0}}
    `;

    return compose(uid, { mark, w, mode, css, extraDefs });
  },
};
