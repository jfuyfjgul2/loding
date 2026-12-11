/* The dars wordmark, set six ways — the typographic study of the lockup. */

import { WORDMARKS } from './wordmarks.js';

export function renderTypography() {
  const root = document.getElementById('typeGrid');
  if (!root) return;

  root.innerHTML = WORDMARKS.map((m, i) => {
    const uid = 'tm' + i;
    const html = m.build(uid);
    return `<figure class="type-card${m.pick ? ' is-pick' : ''}">
      <div class="stage ty ${uid}">
        <svg class="stage-svg" viewBox="0 0 340 140" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${html}</svg>
      </div>
      <figcaption><b>${m.label}</b><span>${m.sub}</span></figcaption>
      ${m.pick ? '<span class="pick-badge">انتخاب برند</span>' : ''}
    </figure>`;
  }).join('');
}
