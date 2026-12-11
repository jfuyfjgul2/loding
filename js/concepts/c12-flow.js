import { compose, wireMark } from '../core.js';
import { wordBlock, progressBar, letterReveal, faReveal } from '../type.js';

export default {
  id: 'flow',
  n: '۱۲',
  name: 'جریان',
  en: 'Flow',
  tags: ['جریان نور', 'ترسیم پیوسته'],
  desc: 'یک باریکهٔ نور مسیر نشان را می‌پیماید: اول خطوط سیم‌کشی X کشیده می‌شوند، بعد سطحشان از نوک‌ها پر می‌شود و همان نور به دل حروف می‌رود تا واژه و «درس» یکی پس از دیگری روشن شوند.',
  build(uid, mode) {
    const mark = `<circle class="halo fx" cx="100" cy="100" r="98" fill="url(#${uid}-halo)"/>
      ${wireMark(uid, { glass: true })}`;

    const w = mode === 'mark' ? '' :
      wordBlock(uid, { variant: 'row', faSize: 32, split: true, light: true, wipe: true }).html +
      progressBar(uid, { x: 196, y: 188, w: 68 });

    const css = `
      & .wire{stroke-dasharray:100;stroke-dashoffset:0}
      & .w0{animation:${uid}-draw0 7.8s cubic-bezier(.6,0,.2,1) infinite;animation-fill-mode:backwards}
      & .w1{animation:${uid}-draw1 7.8s cubic-bezier(.6,0,.2,1) infinite;animation-fill-mode:backwards}
      & .wire-fill{opacity:1;animation:${uid}-fill 7.8s cubic-bezier(.4,0,.2,1) infinite;animation-fill-mode:backwards}
      & .wire-core{opacity:0;animation:${uid}-core 7.8s linear infinite}
      & .halo{opacity:0;animation:${uid}-halo 7.8s ease-out infinite}
      & .wlight{opacity:0;animation:${uid}-light 7.8s linear infinite}
      & .wlight path{stroke-dasharray:12 88;stroke-dashoffset:0;animation:${uid}-spark 7.8s linear infinite;animation-fill-mode:backwards}
      ${letterReveal(uid, { dur: 7.8, from: 46, step: 3.4, span: 15, hold: 92 })}
      ${faReveal(uid, { dur: 7.8, from: 70, step: 3.2, span: 8, hold: 92 })}
      & .fa-wipe{transform:scaleX(1);animation:${uid}-wipe 7.8s cubic-bezier(.6,0,.2,1) infinite;animation-fill-mode:backwards}
      & .rule{stroke-dasharray:100;stroke-dashoffset:0;animation:${uid}-rule 7.8s cubic-bezier(.5,0,.2,1) infinite;animation-fill-mode:backwards}
      & .prog-fill{transform-box:fill-box;transform-origin:right;transform:scaleX(1);animation:${uid}-prog 7.8s linear infinite;animation-fill-mode:backwards}
      & .prog-dot{opacity:1;animation:${uid}-dot 7.8s linear infinite;animation-fill-mode:backwards}
      & .scene{animation:${uid}-fade 7.8s linear infinite}

      @keyframes ${uid}-draw0{0%,4%{stroke-dashoffset:100}26%,92%{stroke-dashoffset:0}100%{stroke-dashoffset:100}}
      @keyframes ${uid}-draw1{0%,10%{stroke-dashoffset:100}32%,92%{stroke-dashoffset:0}100%{stroke-dashoffset:100}}
      @keyframes ${uid}-fill{0%,24%{opacity:0}44%,92%{opacity:1}100%{opacity:0}}
      @keyframes ${uid}-core{0%,4%{opacity:0;stroke-dashoffset:100}8%{opacity:.9}34%{opacity:.9;stroke-dashoffset:-100}40%,100%{opacity:0;stroke-dashoffset:-100}}
      @keyframes ${uid}-light{0%,46%{opacity:0}50%,68%{opacity:.95}72%,100%{opacity:0}}
      @keyframes ${uid}-spark{0%,46%{stroke-dashoffset:100}68%,100%{stroke-dashoffset:-100}}
      @keyframes ${uid}-wipe{0%,68%{transform:scaleX(0)}80%,92%{transform:scaleX(1)}100%{transform:scaleX(0)}}
      @keyframes ${uid}-halo{0%,26%{opacity:0}46%,88%{opacity:.65}100%{opacity:0}}
      @keyframes ${uid}-rule{0%,58%{stroke-dashoffset:100}70%,92%{stroke-dashoffset:0}100%{stroke-dashoffset:100}}
      @keyframes ${uid}-prog{0%{transform:scaleX(0)}90%{transform:scaleX(1)}92%,100%{transform:scaleX(0)}}
      @keyframes ${uid}-dot{0%{opacity:0;transform:translateX(0)}5%{opacity:1}90%{opacity:1;transform:translateX(-68px)}92%,100%{opacity:0;transform:translateX(-68px)}}
      @keyframes ${uid}-fade{0%,92%{opacity:1}99%,100%{opacity:0}}
    `;

    return compose(uid, { mark, w, mode, css });
  },
};
