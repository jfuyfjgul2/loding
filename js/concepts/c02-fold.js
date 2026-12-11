import { compose, foldMark } from '../core.js';
import { wordBlock, progressCells, letterReveal } from '../type.js';

export default {
  id: 'fold',
  n: '۰۲',
  name: 'تا',
  en: 'Fold',
  tags: ['تای کاغذی', 'خط تا'],
  desc: 'یک نوار تاشده باز می‌شود: هر نیم‌بازو از روی خط تا به بیرون می‌چرخد، خط تا روشن می‌شود و نشان مثل یک ورق کاغذ تا‌خورده شکل می‌گیرد؛ بعد حروف از خط زمین بالا می‌آیند.',
  build(uid, mode) {
    const mark = `<circle class="halo fx" cx="100" cy="100" r="98" fill="url(#${uid}-halo)"/>
      ${foldMark(uid)}`;

    const w = mode === 'mark' ? '' :
      wordBlock(uid, { variant: 'wide', baseline: 124, faSize: 36 }).html +
      progressCells(uid, { x: 198, y: 186 });

    const cells = [0, 1, 2, 3]
      .map(
        (i) => `@keyframes ${uid}-cell${i}{0%,${i * 15}%{opacity:.16}${i * 15 + 12}%,88%{opacity:1}94%,100%{opacity:.16}}`
      )
      .join('');

    const css = `
      & .fold{transform-box:view-box}
      & .f0a{animation:${uid}-a0 7.6s cubic-bezier(.34,1.26,.5,1) infinite;animation-fill-mode:backwards}
      & .f0b{animation:${uid}-b0 7.6s cubic-bezier(.34,1.26,.5,1) infinite;animation-fill-mode:backwards}
      & .f1a{animation:${uid}-a1 7.6s cubic-bezier(.34,1.26,.5,1) infinite;animation-fill-mode:backwards}
      & .f1b{animation:${uid}-b1 7.6s cubic-bezier(.34,1.26,.5,1) infinite;animation-fill-mode:backwards}
      & .crease{opacity:1;animation:${uid}-crease 7.6s cubic-bezier(.4,0,.2,1) infinite;animation-fill-mode:backwards}
      & .halo{opacity:0;animation:${uid}-halo 7.6s ease-out infinite}
      ${letterReveal(uid, { dur: 7.6, from: 44, step: 4, span: 22, hold: 90, rise: 10 })}
      & .fa-wrap{opacity:1;animation:${uid}-fa 7.6s cubic-bezier(.3,0,.2,1) infinite;animation-fill-mode:backwards}
      & .rule{stroke-dasharray:100;stroke-dashoffset:0;animation:${uid}-rule 7.6s cubic-bezier(.5,0,.2,1) infinite;animation-fill-mode:backwards}
      & .cell{animation:${uid}-cell 7.6s linear infinite;animation-fill-mode:backwards}
      & .prog-cells .cell:nth-child(1){animation-name:${uid}-cell0}
      & .prog-cells .cell:nth-child(2){animation-name:${uid}-cell1}
      & .prog-cells .cell:nth-child(3){animation-name:${uid}-cell2}
      & .prog-cells .cell:nth-child(4){animation-name:${uid}-cell3}

      @keyframes ${uid}-a0{0%,4%{transform:rotate(0deg)}34%,88%{transform:rotate(-45deg)}100%{transform:rotate(0deg)}}
      @keyframes ${uid}-b0{0%,4%{transform:rotate(45deg)}34%,88%{transform:rotate(-45deg)}100%{transform:rotate(45deg)}}
      @keyframes ${uid}-a1{0%,8%{transform:rotate(0deg)}40%,88%{transform:rotate(45deg)}100%{transform:rotate(0deg)}}
      @keyframes ${uid}-b1{0%,8%{transform:rotate(-45deg)}40%,88%{transform:rotate(45deg)}100%{transform:rotate(-45deg)}}
      @keyframes ${uid}-crease{0%,26%{opacity:0}38%,88%{opacity:1}100%{opacity:0}}
      @keyframes ${uid}-halo{0%,24%{opacity:0}44%,84%{opacity:.8}100%{opacity:0}}
      @keyframes ${uid}-fa{0%,64%{opacity:0;transform:translateY(8px)}76%,90%{opacity:1;transform:none}100%{opacity:0;transform:translateY(8px)}}
      @keyframes ${uid}-rule{0%,62%{stroke-dashoffset:100}74%,90%{stroke-dashoffset:0}100%{stroke-dashoffset:100}}
      ${cells}
    `;

    return compose(uid, { mark, w, mode, css });
  },
};
