import { scoped } from '../core.js';

export default {
  id: 'depth',
  n: '۰۴',
  name: 'عمق',
  en: 'Depth',
  explode: false,
  desc: 'یک X واقعاً سه‌بعدی از دوازده لایهٔ هم‌راستا ساخته می‌شود و آرام حول محور عمودی می‌چرخد؛ نور روی لبه‌ها می‌لغزد و واژه با فاصلهٔ عمقی همراهی می‌کند.',
  build(uid, mode) {
    const layers = Array.from({ length: 11 }, (_, i) =>
      `<div class="sl" style="--z:${-(i + 1) * 2.3}"><i></i><i></i></div>`
    ).join('');

    const html = `<div class="d3">
      <div class="x3">
        ${layers}
        <div class="sl face"><i></i><i></i></div>
      </div>
      ${mode === 'mark' ? '' : '<div class="w3">Xdars</div>'}
    </div>`;

    const css = `
      & .d3{
        width:100%;height:100%;display:flex;align-items:center;justify-content:center;
        gap:calc(16 * var(--u));perspective:calc(1100 * var(--u));
      }
      & .x3{
        position:relative;width:calc(200 * var(--u));height:calc(200 * var(--u));
        transform-style:preserve-3d;flex:none;
        animation:${uid}-spin 11s cubic-bezier(.45,0,.55,1) infinite;
      }
      & .sl{
        position:absolute;inset:0;transform-style:preserve-3d;
        transform:translateZ(calc(var(--z) * var(--u)));
      }
      & .sl i{
        position:absolute;left:calc(5 * var(--u));top:calc(50% - 18 * var(--u));
        width:calc(190 * var(--u));height:calc(36 * var(--u));
        clip-path:polygon(0 50%,5% 14%,18% 2%,50% 0,82% 2%,95% 14%,100% 50%,95% 86%,82% 98%,50% 100%,18% 98%,5% 86%);
        background:linear-gradient(118deg,#5B21B6,#8B5CF6 34%,#C026D3 66%,#EC4899);
        transform:rotate(45deg);
      }
      & .sl i:last-child{transform:rotate(-45deg)}
      & .sl:not(.face) i{filter:brightness(.62) saturate(1.1)}
      & .sl i::before{
        content:"";position:absolute;inset:0;border-radius:inherit;
        background:linear-gradient(180deg,rgba(255,255,255,.6),rgba(255,255,255,.06) 38%,rgba(255,255,255,0) 62%);
      }
      & .face{z-index:3}
      & .face i{
        background:linear-gradient(118deg,#8B5CF6,#B975F9 38%,#F472B6);
        box-shadow:0 0 calc(26 * var(--u)) rgba(168,85,247,.55),inset 0 calc(2 * var(--u)) calc(6 * var(--u)) rgba(255,255,255,.55);
      }
      & .w3{
        font-size:calc(54 * var(--u));font-weight:800;line-height:1;flex:none;letter-spacing:calc(1.6 * var(--u));
        background:linear-gradient(135deg,#A78BFA,#EC4899);
        -webkit-background-clip:text;background-clip:text;color:transparent;
        animation:${uid}-par 11s cubic-bezier(.45,0,.55,1) infinite;
      }
      @keyframes ${uid}-spin{
        0%{transform:rotateY(-30deg) rotateX(7deg)}
        50%{transform:rotateY(30deg) rotateX(-5deg)}
        100%{transform:rotateY(-30deg) rotateX(7deg)}
      }
      @keyframes ${uid}-par{
        0%{transform:translateX(calc(-5 * var(--u)))}
        50%{transform:translateX(calc(7 * var(--u)))}
        100%{transform:translateX(calc(-5 * var(--u)))}
      }
    `;

    return { html, css: scoped(uid, css) };
  },
};
