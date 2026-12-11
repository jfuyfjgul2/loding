import { compose, bars, word } from '../core.js';

const ORBITS = [
  { r: 94, dur: '5.6s', color: '#F0ABFC' },
  { r: 74, dur: '8.2s', color: '#C4B5FD' },
  { r: 56, dur: '11s', color: '#F9A8D4' },
];

export default {
  id: 'orbit',
  n: '۰۵',
  name: 'مدار',
  en: 'Orbit',
  explode: true,
  desc: 'حلقه‌های نورانی و ذرات در مدارهای گوناگون می‌گردند؛ در لحظهٔ هم‌ترازی، دو خط X از مرکز می‌جوشند و مدارها در یک انفجار نور آرام می‌گیرند.',
  build(uid, mode) {
    const rings = `
      <circle class="ring r1" cx="100" cy="100" r="94" fill="none" stroke="url(#${uid}-g)" stroke-width="1.3" stroke-dasharray="2 8" opacity=".7"/>
      <circle class="ring r2" cx="100" cy="100" r="76" fill="none" stroke="url(#${uid}-g2)" stroke-width="1.1" stroke-dasharray="16 14" opacity=".5"/>
      <ellipse class="ring r3" cx="100" cy="100" rx="98" ry="40" fill="none" stroke="url(#${uid}-g)" stroke-width="1" stroke-dasharray="1 7" opacity=".45" transform="rotate(-26 100 100)"/>`;

    const dots = ORBITS.map(
      (o, i) => `<circle class="dot d${i + 1}" r="${3.4 - i * 0.4}" fill="${o.color}" filter="url(#${uid}-blur2)">
        <animateMotion dur="${o.dur}" repeatCount="indefinite" rotate="auto"
          path="M100,100 m-${o.r},0 a${o.r},${o.r} 0 1,1 ${o.r * 2},0 a${o.r},${o.r} 0 1,1 -${o.r * 2},0"/>
      </circle>`
    ).join('');

    const mark = `
      <g class="orbits">${rings}</g>
      <g class="dots">${dots}</g>
      <circle class="halo" cx="100" cy="100" r="86" fill="url(#${uid}-halo)"/>
      <g class="bars">${bars(uid)}</g>
      <circle class="burst" cx="100" cy="100" r="46" fill="none" stroke="url(#${uid}-g)" stroke-width="1.6"/>
      <circle class="core" cx="100" cy="100" r="3.6" fill="#FDF4FF"/>`;

    const w = mode === 'mark' ? '' : word(uid);

    const css = `
      & .orbits{transform-box:view-box;transform-origin:100px 100px;animation:${uid}-fade 7s ease-out infinite}
      & .ring{transform-box:view-box;transform-origin:100px 100px}
      & .r1{animation:${uid}-spin 14s linear infinite}
      & .r2{animation:${uid}-spin 22s linear infinite reverse}
      & .r3{animation:${uid}-spin 30s linear infinite}
      & .dots{animation:${uid}-dots 7s ease-out infinite}
      & .halo{opacity:0;transform-box:view-box;transform-origin:100px 100px;animation:${uid}-halo 7s ease-out infinite}
      & .bar{stroke-dasharray:187;animation:${uid}-d1 7s cubic-bezier(.66,0,.24,1) infinite}
      & .b2{animation-name:${uid}-d2}
      & .burst{transform-box:view-box;transform-origin:100px 100px;opacity:0;animation:${uid}-burst 7s cubic-bezier(.2,.9,.2,1) infinite}
      & .core{transform-box:view-box;transform-origin:100px 100px;opacity:0;animation:${uid}-core 7s ease-out infinite}
      & .glyph{animation:${uid}-w 7s cubic-bezier(.2,.8,.2,1) infinite;animation-delay:calc(.2s + var(--i) * .08s);animation-fill-mode:backwards;transform-box:fill-box;transform-origin:50% 100%}
      & .scene{transform-box:view-box;transform-origin:50% 50%;animation:${uid}-cyc 7s linear infinite}

      @keyframes ${uid}-spin{to{transform:rotate(360deg)}}
      @keyframes ${uid}-fade{0%,58%{opacity:1}76%,100%{opacity:.5}}
      @keyframes ${uid}-dots{0%,58%{opacity:1}72%,100%{opacity:.35}}
      @keyframes ${uid}-d1{0%,26%{stroke-dashoffset:187}56%,100%{stroke-dashoffset:0}}
      @keyframes ${uid}-d2{0%,38%{stroke-dashoffset:187}66%,100%{stroke-dashoffset:0}}
      @keyframes ${uid}-halo{
        0%,34%{opacity:0;transform:scale(.55)}
        46%{opacity:.55;transform:scale(.9)}
        66%{opacity:.95;transform:scale(1)}
        86%{opacity:.4}
        96%,100%{opacity:0}
      }
      @keyframes ${uid}-burst{
        0%,48%{opacity:0;transform:scale(.2)}
        54%{opacity:.9;transform:scale(1)}
        76%{opacity:0;transform:scale(2.6)}
        100%{opacity:0}
      }
      @keyframes ${uid}-core{
        0%,44%{opacity:0;transform:scale(.4)}
        50%{opacity:1;transform:scale(1.6)}
        66%{opacity:.7;transform:scale(1)}
        92%{opacity:.3}
        97%,100%{opacity:0}
      }
      @keyframes ${uid}-w{
        0%,54%{opacity:0;transform:translateY(12px);filter:blur(7px)}
        68%,88%{opacity:1;transform:none;filter:blur(0)}
        96%,100%{opacity:0}
      }
      @keyframes ${uid}-cyc{0%,90%{opacity:1}97%,100%{opacity:0}}
    `;

    return compose(uid, { mark, w, mode, css });
  },
};
