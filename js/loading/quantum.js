/* Concept B — Quantum Motion.

   A small orbital system around the official mark: three hairline orbits, a
   handful of particles that travel those orbits at different speeds, and an
   energy wave that leaves the icon every cycle and lights it from inside.
   Everything is aimed, nothing drifts at random. */

import { art, stage } from './kit.js';

export default {
  id: 'quantum',
  letter: 'B',
  name: 'Quantum Motion',
  fa: 'حرکت کوانتومی',
  cycle: 4.8,
  desc: 'مدارهای نازک دور نشان می‌چرخند، چند ذره روی همان مدارها جریان دارند و هر موج انرژی از دل نشان می‌گذرد و بیرون می‌رود.',
  tags: ['مدار', 'ذره', 'موج انرژی'],

  build(uid, { mode = 'lockup' } = {}) {
    const layers = `
      <g class="field">
        <circle class="orb o1" cx="100" cy="100" r="105" fill="none"
          stroke="url(#${uid}-ring)" stroke-width=".9" stroke-dasharray="2 10" opacity=".5"/>
        <g transform="rotate(-16 100 100)">
          <ellipse class="orb o2" cx="100" cy="100" rx="112" ry="46" fill="none"
            stroke="url(#${uid}-ring)" stroke-width=".8" stroke-dasharray="1 7" opacity=".45"/>
        </g>
        <g transform="rotate(28 100 100)">
          <ellipse class="orb o3" cx="100" cy="100" rx="70" ry="106" fill="none"
            stroke="url(#${uid}-ring)" stroke-width=".8" stroke-dasharray="1 7" opacity=".38"/>
        </g>
      </g>
      <circle class="pulse p1" cx="100" cy="100" r="52" fill="none" stroke="url(#${uid}-ring)" stroke-width="1.1"/>
      <circle class="pulse p2" cx="100" cy="100" r="52" fill="none" stroke="url(#${uid}-ring)" stroke-width=".8"/>
      ${art(uid)}
      <g class="core" mask="url(#${uid}-clip)">
        <circle cx="100" cy="100" r="96" fill="url(#${uid}-pulse)"/>
      </g>
      <g class="sat a1"><circle cx="205" cy="100" r="2.8" fill="url(#${uid}-dot)"/></g>
      <g class="sat a2"><circle cx="172" cy="100" r="2" fill="url(#${uid}-dot)"/></g>
      <g class="sat a3"><circle cx="196" cy="100" r="2.4" fill="url(#${uid}-dot)"/></g>`;

    const css = `
      & .o1{animation:${uid}-dash 9s linear infinite;animation-fill-mode:backwards}
      & .o2{animation:${uid}-dash 12s linear infinite;animation-fill-mode:backwards}
      & .o3{animation:${uid}-dash 15s linear infinite reverse;animation-fill-mode:backwards}
      & .sat{transform-box:view-box;transform-origin:100px 100px;
        animation:${uid}-spin 7.2s linear infinite;animation-fill-mode:backwards}
      & .a2{animation-duration:5.4s;animation-direction:reverse;animation-delay:-1.4s}
      & .a3{animation-duration:9s;animation-delay:-3.1s}
      & .pulse{transform-box:view-box;transform-origin:100px 100px;
        animation:${uid}-pulse 4.8s cubic-bezier(.22,.6,.3,1) infinite;animation-fill-mode:backwards}
      & .p2{animation-delay:-2.4s}
      & .core{opacity:0;animation:${uid}-core 4.8s ease-out infinite;animation-fill-mode:backwards}
      & .art{transform-box:view-box;transform-origin:100px 100px;
        animation:${uid}-beat 4.8s ease-in-out infinite;animation-fill-mode:backwards}
      & .wordtext{opacity:1;animation:${uid}-name 1s ease-out 1.5s 1 both}
      & .wipe{transform-box:fill-box;transform-origin:left center;transform:scaleX(1);
        animation:${uid}-wipe 1.1s cubic-bezier(.62,0,.24,1) 1.35s 1 both}

      @keyframes ${uid}-dash{from{stroke-dashoffset:0}to{stroke-dashoffset:-120}}
      @keyframes ${uid}-spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
      @keyframes ${uid}-pulse{0%{transform:scale(.62);opacity:0}10%{opacity:.85}64%{transform:scale(1.95);opacity:0}100%{transform:scale(1.95);opacity:0}}
      @keyframes ${uid}-core{0%,8%{opacity:0}22%{opacity:.42}44%,100%{opacity:0}}
      @keyframes ${uid}-beat{0%,100%{transform:scale(1)}26%{transform:scale(1.028)}}
      @keyframes ${uid}-name{from{opacity:0}to{opacity:1}}
      @keyframes ${uid}-wipe{from{transform:scaleX(0)}to{transform:scaleX(1)}}`;

    return stage(uid, { mode, layers, css });
  },
};
