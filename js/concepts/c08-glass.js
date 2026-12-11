import { compose, bars, word } from '../core.js';

export default {
  id: 'glass',
  n: '۰۸',
  name: 'شیشه',
  en: 'Glass',
  explode: true,
  desc: 'X از شیشهٔ مات ساخته می‌شود: لبهٔ روشن، بدنهٔ نیمه‌شفاف و یک باریکهٔ نور که روی سطح می‌لغزد. واژه با همان جنس شیشه، از تاری به وضوح می‌رسد.',
  build(uid, mode) {
    const extraDefs = `<defs>
      <linearGradient id="${uid}-glass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#EDE9FE" stop-opacity=".62"/>
        <stop offset=".42" stop-color="#A78BFA" stop-opacity=".34"/>
        <stop offset="1" stop-color="#F9A8D4" stop-opacity=".55"/>
      </linearGradient>
      <linearGradient id="${uid}-sheen" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#FFFFFF" stop-opacity="0"/>
        <stop offset=".42" stop-color="#FFFFFF" stop-opacity=".9"/>
        <stop offset=".58" stop-color="#FFFFFF" stop-opacity=".9"/>
        <stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>
      </linearGradient>
      <mask id="${uid}-xmask" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="200">
        <g>${bars(uid, { stroke: '#FFFFFF', gloss: false })}</g>
      </mask>
    </defs>`;

    const mark = `
      <circle class="halo" cx="100" cy="100" r="94" fill="url(#${uid}-halo)"/>
      <g class="shadow" filter="url(#${uid}-blur)" opacity=".55">${bars(uid, { stroke: '#7C3AED', width: 30, gloss: false })}</g>
      <g class="glass">
        <g class="rim">${bars(uid, { stroke: '#FFFFFF', width: 30, gloss: false, extra: 'opacity=".55"' })}</g>
        <g class="fill">${bars(uid, { stroke: `url(#${uid}-glass)`, width: 26, gloss: false })}</g>
      </g>
      <g mask="url(#${uid}-xmask)">
        <rect class="sweep" x="-140" y="-40" width="86" height="280" fill="url(#${uid}-sheen)" opacity=".9"/>
      </g>`;

    const w = mode === 'mark' ? '' : word(uid);

    const css = `
      & .glass{animation:${uid}-in 6.8s cubic-bezier(.2,.8,.2,1) infinite}
      & .rim line{stroke:var(--rim);opacity:.6}
      & .sweep{animation:${uid}-sweep 6.8s cubic-bezier(.5,0,.25,1) infinite}
      & .halo{opacity:0;transform-box:view-box;transform-origin:100px 100px;animation:${uid}-halo 6.8s ease-out infinite}
      & .glyph{
        animation:${uid}-w 6.8s cubic-bezier(.2,.8,.2,1) infinite;
        animation-delay:calc(.4s + var(--i) * .1s);animation-fill-mode:backwards;
        transform-box:fill-box;transform-origin:50% 100%;
      }
      & .scene{transform-box:view-box;transform-origin:50% 50%;animation:${uid}-cyc 6.8s linear infinite}

      @keyframes ${uid}-in{
        0%,10%{opacity:0;transform:translateY(10px) scale(.96)}
        26%,88%{opacity:1;transform:none}
        97%,100%{opacity:0}
      }
      @keyframes ${uid}-sweep{
        0%,24%{transform:translateX(0) rotate(16deg);opacity:0}
        34%{opacity:1}
        62%{transform:translateX(330px) rotate(16deg);opacity:1}
        72%,100%{opacity:0}
      }
      @keyframes ${uid}-halo{
        0%,16%{opacity:0;transform:scale(.75)}
        32%{opacity:1;transform:scale(1)}
        74%{opacity:.45}
        94%,100%{opacity:0}
      }
      @keyframes ${uid}-w{
        0%,44%{opacity:0;transform:translateY(8px);filter:blur(10px)}
        66%,90%{opacity:1;transform:none;filter:blur(0)}
        97%,100%{opacity:0}
      }
      @keyframes ${uid}-cyc{0%,91%{opacity:1}98%,100%{opacity:0}}
    `;

    return compose(uid, { mark, w, mode, css, extraDefs });
  },
};
