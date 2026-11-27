// Uudelleenkäytettävät piirrospalat kysymyskuviin (koordinaatisto 640x360).
export const ground = (fill = 'url(#grass)') =>
  `<path d="M0 270 Q160 245 320 262 T640 255 V360 H0 Z" fill="${fill}"/>`;
export const floor = (fill = '#6b4a2a', y = 275) => `<rect x="0" y="${y}" width="640" height="${360 - y}" fill="${fill}"/>`;
export const sand = () => ground('#d9b26a');
export const snow = () => ground('#eef2f5');
export const sea = (y = 250, fill = '#4f86a6') =>
  `<path d="M0 ${y} Q80 ${y - 10} 160 ${y} T320 ${y} T480 ${y} T640 ${y} V360 H0 Z" fill="${fill}"/>
   <path d="M40 ${y + 30} q20 -8 40 0 M220 ${y + 50} q20 -8 40 0 M420 ${y + 35} q20 -8 40 0" fill="none" stroke="#cfe6f2" stroke-width="3"/>`;
export const sun = (x = 540, y = 80, r = 34, fill = '#ffd66b') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
export const cloud = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="#fbf6ea"><path d="M0 0 q0 -24 26 -22 q10 -22 38 -12 q26 -6 30 18 q20 4 14 18 H-6 q-14 -2 6 -2 Z"/></g>`;

export const person = (x, y, s = 1, tunic = '#8a3a2a', skin = '#e8b98a', armsUp = false) =>
  `<g transform="translate(${x} ${y}) scale(${s})">
    ${armsUp ? `<path d="M-12 -55 L-26 -95 M12 -55 L26 -95" stroke-width="7"/>` : ''}
    <path d="M-18 0 L-14 -58 Q0 -68 14 -58 L18 0 Z" fill="${tunic}"/>
    <circle cx="0" cy="-78" r="14" fill="${skin}"/>
  </g>`;

export const column = (x, y, h, w = 26) =>
  `<g><rect x="${x - w / 2 - 6}" y="${y - h}" width="${w + 12}" height="10" fill="#efe6d2"/>
   <rect x="${x - w / 2}" y="${y - h + 10}" width="${w}" height="${h - 20}" fill="#e4d8bd"/>
   <path d="M${x - 5} ${y - h + 14} v${h - 28} M${x + 5} ${y - h + 14} v${h - 28}" stroke="#b9a983" stroke-width="2"/>
   <rect x="${x - w / 2 - 6}" y="${y - 10}" width="${w + 12}" height="10" fill="#efe6d2"/></g>`;

export const temple = (x, y, w = 200, h = 110) => {
  const n = 5;
  const cols = Array.from({ length: n }, (_, i) => column(x + 22 + (i * (w - 44)) / (n - 1), y, h - 10, 18)).join('');
  return `<g><path d="M${x - 10} ${y - h + 10} L${x + w / 2} ${y - h - 35} L${x + w + 10} ${y - h + 10} Z" fill="#efe6d2"/>
    <rect x="${x - 10}" y="${y - h + 4}" width="${w + 20}" height="10" fill="#d9ccae"/>${cols}
    <rect x="${x - 16}" y="${y}" width="${w + 32}" height="12" fill="#d9ccae"/></g>`;
};

export const castle = (x, y, s = 1, flag = '#b03a2e') =>
  `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-110" y="-110" width="220" height="110" fill="url(#stone)"/>
    <path d="M-110 -110 v-14 h20 v14 h20 v-14 h20 v14 h20 v-14 h20 v14 h20 v-14 h20 v14 h20 v-14 h20 v14 h20 v-14 h10 v14" fill="url(#stone)"/>
    <rect x="-150" y="-170" width="60" height="170" fill="url(#stone)"/>
    <rect x="90" y="-170" width="60" height="170" fill="url(#stone)"/>
    <path d="M-158 -170 L-120 -215 L-82 -170 Z M82 -170 L120 -215 L158 -170 Z" fill="#7a3a2a"/>
    <path d="M-120 -215 v-30 M120 -215 v-30" />
    <path d="M-120 -245 l26 8 l-26 8 Z M120 -245 l26 8 l-26 8 Z" fill="${flag}"/>
    <path d="M-28 0 v-50 q28 -30 56 0 v50 Z" fill="#3a2514"/>
    <rect x="-128" y="-140" width="16" height="26" rx="8" fill="#2b1a0c"/>
    <rect x="112" y="-140" width="16" height="26" rx="8" fill="#2b1a0c"/>
  </g>`;

export const church = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-90" y="-100" width="120" height="100" fill="#e4d8bd"/>
    <path d="M-100 -100 L-30 -150 L40 -100 Z" fill="#7a3a2a"/>
    <rect x="30" y="-170" width="50" height="170" fill="#e4d8bd"/>
    <path d="M24 -170 L55 -240 L86 -170 Z" fill="#7a3a2a"/>
    <path d="M55 -240 v-30 M43 -258 h24" stroke-width="5"/>
    <path d="M-40 0 v-40 q14 -22 28 0 v40 Z M45 -120 v-24 q10 -14 20 0 v24 Z" fill="#3a2514"/>
  </g>`;

export const longship = (x, y, s = 1, sail = '#b03a2e') =>
  `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-150 -10 Q0 40 150 -10 L170 -60 Q160 -40 140 -30 L-140 -30 Q-160 -40 -170 -60 Z" fill="url(#wood)"/>
    <path d="M-170 -60 q-10 -20 6 -26 q12 4 4 16 M170 -60 q10 -20 -6 -26 q-12 4 -4 16" fill="url(#wood)"/>
    <path d="M0 -30 V-170" stroke-width="6"/>
    <path d="M-70 -160 H70 L60 -50 H-60 Z" fill="${sail}"/>
    <path d="M-40 -160 L-34 -50 M0 -160 V-50 M40 -160 L34 -50" stroke="#f0e2c4" stroke-width="10" />
    <g fill="#d9b26a">${[-110, -70, -30, 10, 50, 90].map((cx) => `<circle cx="${cx}" cy="-22" r="12"/>`).join('')}</g>
  </g>`;

export const sailship = (x, y, s = 1, cross = false) =>
  `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-120 -20 L120 -20 L95 25 L-95 25 Z" fill="url(#wood)"/>
    <path d="M-120 -20 L-130 -45 L-80 -20 M120 -20 L135 -50 L85 -20" fill="url(#wood)"/>
    <path d="M-40 -20 V-170 M40 -20 V-150" stroke-width="6"/>
    <path d="M-85 -160 Q-40 -130 5 -160 L5 -60 Q-40 -40 -85 -60 Z" fill="#f2e6cc"/>
    <path d="M0 -140 Q40 -115 80 -140 L80 -60 Q40 -45 0 -60 Z" fill="#f2e6cc"/>
    ${cross ? `<path d="M-40 -140 v60 M-62 -112 h44" stroke="#b03a2e" stroke-width="10"/>` : ''}
    <path d="M-40 -170 l24 8 l-24 8 Z" fill="#b03a2e"/>
  </g>`;

export const scroll = (x, y, w = 160, h = 110, lines = 4) =>
  `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f2e6cc"/>
   <rect x="${x - 10}" y="${y - 12}" width="${w + 20}" height="18" rx="9" fill="#d9c49a"/>
   <rect x="${x - 10}" y="${y + h - 6}" width="${w + 20}" height="18" rx="9" fill="#d9c49a"/>
   ${Array.from({ length: lines }, (_, i) => `<path d="M${x + 18} ${y + 24 + i * ((h - 36) / Math.max(1, lines - 1))} h${w - 36 - (i % 2) * 30}" stroke="#7a5a3a" stroke-width="3"/>`).join('')}</g>`;

export const book = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0 0 Q-60 -20 -120 0 V-80 Q-60 -100 0 -80 Z" fill="#f2e6cc"/>
    <path d="M0 0 Q60 -20 120 0 V-80 Q60 -100 0 -80 Z" fill="#f7eed8"/>
    <path d="M-100 -70 q40 -12 80 0 M-100 -52 q40 -12 80 0 M-100 -34 q40 -12 80 0 M20 -70 q40 -12 80 0 M20 -52 q40 -12 80 0" fill="none" stroke="#7a5a3a" stroke-width="3"/>
  </g>`;

export const quill = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s}) rotate(-35)">
    <path d="M0 0 Q20 -60 10 -140 Q-10 -70 0 0 Z" fill="#fbf6ea"/>
    <path d="M0 0 L8 -130" stroke-width="2"/>
    <path d="M-2 0 l2 20 l2 -20" fill="#2b1a0c"/>
  </g>`;

export const crown = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-50 0 L-56 -50 L-28 -22 L0 -60 L28 -22 L56 -50 L50 0 Z" fill="#f2c14e"/>
    <rect x="-52" y="0" width="104" height="14" fill="#d9a43a"/>
    <circle cx="0" cy="-30" r="7" fill="#b03a2e"/>
  </g>`;

export const shield = (x, y, s = 1, fill = '#2f5d8a', emblem = '') =>
  `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-50 -60 H50 V-10 Q50 40 0 60 Q-50 40 -50 -10 Z" fill="${fill}"/>
    <path d="M-40 -50 H40 V-10 Q40 30 0 48 Q-40 30 -40 -10 Z" fill="none" stroke="#f2c14e" stroke-width="3"/>
    ${emblem}
  </g>`;

export const house = (x, y, w = 80, h = 70, wall = '#c69a5f', roof = '#7a3a2a') =>
  `<g><rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${wall}"/>
   <path d="M${x - 10} ${y - h} L${x + w / 2} ${y - h - w / 2} L${x + w + 10} ${y - h} Z" fill="${roof}"/>
   <rect x="${x + w / 2 - 10}" y="${y - 30}" width="20" height="30" fill="#3a2514"/></g>`;

export const factory = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-120 0 V-80 L-80 -110 V-80 L-40 -110 V-80 L0 -110 V-80 L40 -110 V0 Z" fill="#9a4a32"/>
    <rect x="60" y="-200" width="26" height="200" fill="#7a3a2a"/>
    <rect x="100" y="-160" width="22" height="160" fill="#7a3a2a"/>
    ${[-100, -60, -20].map((wx) => `<rect x="${wx}" y="-60" width="22" height="26" fill="#f2c14e"/>`).join('')}
    <g fill="#6d6a66" stroke="none" opacity="0.85">
      <circle cx="80" cy="-220" r="18"/><circle cx="100" cy="-245" r="24"/><circle cx="130" cy="-270" r="28"/>
      <circle cx="115" cy="-180" r="14"/><circle cx="135" cy="-200" r="20"/>
    </g>
  </g>`;

export const tree = (x, y, s = 1, fill = '#4e6b26') =>
  `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="-40" width="12" height="40" fill="url(#wood)"/>
   <path d="M0 -130 L35 -70 L18 -70 L42 -30 L-42 -30 L-18 -70 L-35 -70 Z" fill="${fill}"/></g>`;

export const palm = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 Q10 -60 0 -120" fill="none" stroke="#8a5a2b" stroke-width="12"/>
   <path d="M0 -120 q-40 -10 -60 20 q30 -30 60 -20 q-10 -40 -50 -40 q40 0 50 40 q20 -40 60 -30 q-40 0 -60 30 q40 0 50 40 q-30 -40 -50 -40" fill="#4e6b26"/></g>`;

export const camel = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-60 -40 Q-50 -90 -20 -60 Q0 -100 25 -60 Q45 -60 50 -40 L70 -80 L85 -78 L80 -60 L60 -30 L50 -30 V0 H40 V-30 H-30 V0 H-40 V-30 Q-60 -30 -60 -40 Z" fill="#c69a5f"/>
    <rect x="-28" y="-80" width="30" height="20" fill="#b03a2e"/>
  </g>`;
