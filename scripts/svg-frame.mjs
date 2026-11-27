// Yhteinen kehys kaikille kysymyskuville: pergamenttitausta + koristereunus.
// Käyttö: node scripts/build-images.mjs
export function frame(id, body, { sky = ['#f3e3bf', '#d9b77c'] } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img">
  <defs>
    <radialGradient id="bg-${id}" cx="50%" cy="40%" r="75%">
      <stop offset="0" stop-color="${sky[0]}"/>
      <stop offset="1" stop-color="${sky[1]}"/>
    </radialGradient>
    <radialGradient id="vig-${id}" cx="50%" cy="50%" r="70%">
      <stop offset="0.6" stop-color="#000" stop-opacity="0"/>
      <stop offset="1" stop-color="#3b2410" stop-opacity="0.45"/>
    </radialGradient>
    <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#e8edf0"/><stop offset="0.5" stop-color="#9aa6ad"/><stop offset="1" stop-color="#5b666d"/>
    </linearGradient>
    <linearGradient id="bronze" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f6c77a"/><stop offset="0.5" stop-color="#c98a3c"/><stop offset="1" stop-color="#7a4a1c"/>
    </linearGradient>
    <linearGradient id="wood" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#8a5a2b"/><stop offset="0.5" stop-color="#b07a3e"/><stop offset="1" stop-color="#6b4220"/>
    </linearGradient>
    <linearGradient id="stone" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#b9b3a6"/><stop offset="0.6" stop-color="#7d776b"/><stop offset="1" stop-color="#4d483f"/>
    </linearGradient>
    <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8fae4a"/><stop offset="1" stop-color="#4e6b26"/>
    </linearGradient>
  </defs>
  <rect width="640" height="360" fill="url(#bg-${id})"/>
  <g stroke="#2b1a0c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
${body}
  </g>
  <rect width="640" height="360" fill="url(#vig-${id})"/>
  <rect x="8" y="8" width="624" height="344" rx="18" fill="none" stroke="#5a3a1a" stroke-width="6"/>
  <rect x="18" y="18" width="604" height="324" rx="12" fill="none" stroke="#c9a15a" stroke-width="2" stroke-dasharray="2 8"/>
</svg>
`;
}
