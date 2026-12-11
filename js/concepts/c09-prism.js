import { compose, ribbonMark } from '../core.js';
import { wordBlock, progressBar, letterReveal, faReveal } from '../type.js';

export default {
  id: 'prism',
  n: '۰۹',
  name: 'منشور',
  en: 'Prism',
  tags: ['شکست نور', 'هم‌گرایی'],
  desc: 'نور از یک منشور می‌گذرد: سه نسخهٔ رنگی از نشان با فاصله ساخته می‌شوند و بعد با هم یکی می‌شوند. همان هم‌گرایی روی واژه هم تکرار می‌شود تا رنگ‌ها آرام آرام به یک رنگ برسند.',
  build(uid, mode) {
    const mark = `
      <circle class="halo fx" cx="100" cy="100" r="98" fill="url(#${uid}-halo)"/>
      <g class="refs fx">
        <g class="ref r1">${ribbonMark(uid, { over: -1, gloss: false, fill: '#22D3EE' })}</g>
        <g class="ref r2">${ribbonMark(uid, { over: -1, gloss: false, fill: '#F0ABFC' })}</g>
      </g>
      <g class="core">${ribbonMark(uid, { over: 0 })}</g>
      <rect class="prism fx" x="92" y="-10" width="14" height="220" fill="url(#${uid}-shine)" opacity=".85"/>`;

    const w = mode === 'mark' ? '' :
      wordBlock(uid, { variant: 'row', faSize: 32, split: true }).html +
      progressBar(uid, { x: 196, y: 188, w: 68 });

    const css = `
      & .ref{transform-box:view-box;transform-origin:100px 100px;opacity:0;animation:${uid}-ref 7.8s cubic-bezier(.4,0,.2,1) infinite;animation-fill-mode:backwards}
      & .r1{animation-name:${uid}-ref1}
      & .r2{animation-name:${uid}-ref2}
      & .core{transform-box:view-box;transform-origin:100px 100px;opacity:1;animation:${uid}-core 7.8s cubic-bezier(.4,0,.2,1) infinite;animation-fill-mode:backwards}
      & .prism{animation:${uid}-prism 7.8s cubic-bezier(.42,0,.3,1) infinite;animation-fill-mode:backwards}
      & .halo{opacity:0;animation:${uid}-halo 7.8s ease-out infinite}
      ${letterReveal(uid, { dur: 7.8, from: 46, step: 3.6, span: 16, hold: 92 })}
      ${faReveal(uid, { dur: 7.8, from: 66, step: 3.4, span: 9, hold: 92 })}
      & .rule{stroke-dasharray:100;stroke-dashoffset:0;animation:${uid}-rule 7.8s cubic-bezier(.5,0,.2,1) infinite;animation-fill-mode:backwards}
      & .prog-fill{transform-box:fill-box;transform-origin:right;transform:scaleX(1);animation:${uid}-prog 7.8s linear infinite;animation-fill-mode:backwards}
      & .prog-dot{opacity:1;animation:${uid}-dot 7.8s linear infinite;animation-fill-mode:backwards}
      & .scene{animation:${uid}-fade 7.8s linear infinite}

      @keyframes ${uid}-ref1{0%{opacity:0;transform:translate(-20px,8px) scale(.9)}14%{opacity:.6}34%{opacity:0;transform:translate(0,0) scale(1)}100%{opacity:0;transform:translate(0,0) scale(1)}}
      @keyframes ${uid}-ref2{0%{opacity:0;transform:translate(18px,-10px) scale(1.06)}18%{opacity:.5}38%{opacity:0;transform:translate(0,0) scale(1)}100%{opacity:0;transform:translate(0,0) scale(1)}}
      @keyframes ${uid}-ref{0%{opacity:0}100%{opacity:0}}
      @keyframes ${uid}-core{0%,18%{opacity:0;transform:scale(.94)}34%,100%{opacity:1;transform:none}}
      @keyframes ${uid}-prism{0%,4%{opacity:0;transform:translateX(0)}10%{opacity:.9}34%{opacity:0;transform:translateX(210px)}100%{opacity:0;transform:translateX(210px)}}
      @keyframes ${uid}-halo{0%,20%{opacity:0}40%,86%{opacity:.65}100%{opacity:0}}
      @keyframes ${uid}-rule{0%,54%{stroke-dashoffset:100}66%,92%{stroke-dashoffset:0}100%{stroke-dashoffset:100}}
      @keyframes ${uid}-prog{0%{transform:scaleX(0)}90%{transform:scaleX(1)}92%,100%{transform:scaleX(0)}}
      @keyframes ${uid}-dot{0%{opacity:0;transform:translateX(0)}5%{opacity:1}90%{opacity:1;transform:translateX(-68px)}92%,100%{opacity:0;transform:translateX(-68px)}}
      @keyframes ${uid}-fade{0%,92%{opacity:1}99%,100%{opacity:0}}
    `;

    return compose(uid, { mark, w, mode, css });
  },
};
