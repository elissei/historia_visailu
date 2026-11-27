// Keksinnöt, 9. luokka (osa E): hist_9_61 – hist_9_77
import * as p from './svg-parts.mjs';

const lab = { sky: ['#eef3ee', '#a9bfb4'] };
const blue = { sky: ['#d8ecf6', '#8fbcd6'] };
const warm = { sky: ['#f6e8c8', '#d6b27a'] };
const night = { sky: ['#3a4a6a', '#141a28'] };
const winter = { sky: ['#e6eef2', '#9fb3c2'] };
const room = { sky: ['#e8e0cc', '#a8987a'] };

// Laboratoriopöytä (jalat ja pöytälevy)
const bench = (y = 270, fill = 'url(#wood)') =>
  `<rect x="40" y="${y}" width="560" height="18" fill="${fill}"/>
   <rect x="70" y="${y + 18}" width="16" height="${330 - y}" fill="${fill}"/><rect x="554" y="${y + 18}" width="16" height="${330 - y}" fill="${fill}"/>`;

// Kaksoiskierre: kaksi aaltoviivaa ja poikkipuolat
const helix = (cx, y0, h, w) => {
  const n = 9;
  const rungs = Array.from({ length: n }, (_, i) => {
    const y = y0 + (i + 0.5) * (h / n);
    const dx = Math.sin(((i + 0.5) / n) * Math.PI * 3) * w;
    const col = ['#d9534f', '#f2c14e', '#5b9bd5', '#6aa84f'][i % 4];
    return `<path d="M${(cx - dx).toFixed(1)} ${y.toFixed(1)} H${(cx + dx).toFixed(1)}" stroke="${col}" stroke-width="6"/>`;
  }).join('');
  const strand = (sgn) => {
    const pts = Array.from({ length: 31 }, (_, i) => {
      const t = i / 30;
      return `${(cx + sgn * Math.sin(t * Math.PI * 3) * w).toFixed(1)},${(y0 + t * h).toFixed(1)}`;
    });
    return `<polyline points="${pts.join(' ')}" fill="none" stroke-width="10"/>
      <polyline points="${pts.join(' ')}" fill="none" stroke="${sgn > 0 ? '#3d6fa8' : '#a84a8a'}" stroke-width="5"/>`;
  };
  return rungs + strand(1) + strand(-1);
};

export default {
  // DNA:n rakenne 1953: värikäs kaksoiskierre laboratoriopöydän yllä, mikroskooppi ja koeputket
  hist_9_61: [`
    ${p.floor('#7a6a52', 288)}
    ${bench(270)}
    ${helix(320, 40, 220, 60)}
    <g transform="translate(150 270)"><rect x="-40" y="-10" width="80" height="10" fill="#4a4a4a"/><path d="M-10 -10 L10 -90 L28 -86 L12 -10 Z" fill="#4a4a4a"/><rect x="-6" y="-120" width="22" height="50" rx="4" fill="url(#metal)" transform="rotate(15 5 -95)"/><rect x="-30" y="-48" width="50" height="8" fill="#6a6a6a"/></g>
    <g transform="translate(490 270)"><rect x="-50" y="-40" width="100" height="10" fill="url(#wood)"/>${[-30, -5, 20].map((x, i) => `<rect x="${x}" y="-80" width="16" height="70" rx="8" fill="#f7f7f2"/><rect x="${x + 2}" y="-40" width="12" height="28" rx="6" fill="${['#6aa84f', '#5b9bd5', '#d9534f'][i]}" stroke="none"/>`).join('')}</g>`, lab],

  // Poliorokote 1955: rokotepullo, ruisku ja suojaava kilpi lastenhuoneen pöydällä
  hist_9_62: [`
    ${p.floor('#a07a4a', 280)}
    ${bench(262, '#e4d8bd')}
    <g transform="translate(200 262)"><rect x="-34" y="-110" width="68" height="110" rx="10" fill="#cfe6f2"/><rect x="-34" y="-60" width="68" height="40" fill="#f7f7f2"/><rect x="-22" y="-130" width="44" height="22" fill="#9aa6ad"/><rect x="-28" y="-90" width="56" height="26" fill="#f2c14e" stroke="none" opacity="0.6"/></g>
    <g transform="translate(380 200) rotate(-25)"><rect x="-80" y="-14" width="140" height="28" rx="4" fill="#f7f7f2"/><rect x="-60" y="-10" width="70" height="20" fill="#9ec3d8" stroke="none"/><path d="M60 0 H130" stroke-width="3"/><rect x="-100" y="-6" width="20" height="12" fill="#9aa6ad"/><rect x="-108" y="-20" width="8" height="40" fill="#9aa6ad"/></g>
    ${p.shield(520, 140, 0.9, '#3d7a4a', '<path d="M-22 0 L-6 18 L24 -20" fill="none" stroke="#f7f7f2" stroke-width="9"/>')}`, blue],

  // Tarranauha 1955: koira, jonka turkissa on takiaisia, ja suurennettu kuva koukuista ja silmukoista
  hist_9_63: [`
    ${p.ground()}
    <g transform="translate(180 280)"><path d="M-90 -20 Q-100 -80 -30 -80 H50 Q70 -80 80 -100 L110 -110 Q130 -100 120 -70 Q110 -50 90 -50 L80 -20 Q70 0 60 0 V-20 H-50 V0 Q-60 0 -70 -10 Z" fill="#b07a3e"/><path d="M95 -108 L80 -130 L72 -100 Z" fill="#8a5a2b"/><circle cx="104" cy="-92" r="4" fill="#2b1a0c"/><path d="M-90 -60 Q-120 -80 -112 -100" fill="none" stroke-width="8"/>
      ${[[-40, -70], [-10, -60], [20, -72], [40, -50], [-60, -45]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#7a8a3a"/><path d="M${x - 12} ${y} h24 M${x} ${y - 12} v24" stroke-width="2"/>`).join('')}</g>
    <circle cx="460" cy="140" r="100" fill="#f7f2e2"/>
    <path d="M375 175 H545" stroke="#5b9bd5" stroke-width="8"/>
    ${[390, 420, 450, 480, 510].map((x) => `<path d="M${x} 175 V125 q0 -16 14 -16 q12 0 12 12" fill="none" stroke="#d9534f" stroke-width="5"/>`).join('')}
    ${[400, 432, 464, 496].map((x) => `<path d="M${x} 95 q14 -30 28 0 q-14 24 -28 0" fill="none" stroke="#3d7a4a" stroke-width="5"/>`).join('')}
    <path d="M530 210 L580 280" stroke-width="14"/><circle cx="460" cy="140" r="100" fill="none" stroke="url(#metal)" stroke-width="12"/>`, warm],

  // Aurinkopaneeli 1954: paneelit aurinkoisella niityllä ja satelliitti taivaalla
  hist_9_64: [`
    ${p.ground()}
    ${p.sun(540, 70, 40)}
    <g transform="translate(140 80)"><rect x="-14" y="-12" width="28" height="24" fill="url(#metal)"/><rect x="-74" y="-10" width="56" height="20" fill="#2f4f8a"/><rect x="18" y="-10" width="56" height="20" fill="#2f4f8a"/></g>
    ${[[200, 290], [400, 280]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M-10 0 V-50 M70 0 V-80" stroke-width="6"/><path d="M-90 -40 L100 -100 L130 -60 L-60 0 Z" fill="#2f4f8a"/><path d="M-27 -60 L3 -20 M35 -80 L65 -40 M-75 -20 L115 -80" stroke="#9ec3d8" stroke-width="3"/></g>`).join('')}`, blue],

  // Mikrosiru 1958: piisiru jalkoineen piirilevyllä ja suurennuslasi
  hist_9_65: [`
    <rect x="60" y="60" width="520" height="250" rx="12" fill="#3d7a4a"/>
    <path d="M90 100 H200 V160 M90 280 H180 V220 M560 90 H450 V150 M560 270 H460 V220 M240 300 V240" fill="none" stroke="#d9b26a" stroke-width="5"/>
    ${[100, 280, 90, 270].map((y, i) => `<circle cx="${i < 2 ? 90 : 560}" cy="${y}" r="8" fill="#d9b26a"/>`).join('')}
    ${Array.from({ length: 6 }, (_, i) => `<path d="M${250 + i * 28} 120 V100 M${250 + i * 28} 260 V280" stroke="#c9ccd0" stroke-width="7"/>`).join('')}
    <rect x="230" y="120" width="180" height="140" rx="6" fill="#2b2b2b"/>
    <rect x="270" y="155" width="100" height="70" fill="#6a6f74"/><path d="M285 170 h30 v20 h40 M285 210 h70" fill="none" stroke="#d9b26a" stroke-width="3"/>
    <circle cx="470" cy="190" r="50" fill="#cfe6f2" opacity="0.5"/><circle cx="470" cy="190" r="50" fill="none" stroke="url(#metal)" stroke-width="10"/><path d="M505 225 L560 290" stroke-width="16"/>`, room],

  // Laser 1960: laite ampuu kapean punaisen säteen hämärässä laboratoriossa
  hist_9_66: [`
    ${p.floor('#3a3f4a', 280)}
    ${bench(260, '#5a5f6a')}
    <rect x="70" y="190" width="170" height="70" rx="8" fill="url(#metal)"/><rect x="240" y="210" width="26" height="30" fill="#6a6f74"/><circle cx="110" cy="225" r="12" fill="#d9534f"/><rect x="140" y="215" width="70" height="20" fill="#2b2b2b"/>
    <path d="M266 225 H500" stroke="#ff3b2f" stroke-width="6"/><path d="M266 225 H500" stroke="#ffb0a8" stroke-width="2"/>
    <rect x="500" y="150" width="20" height="110" fill="#d8d0bc"/>
    <circle cx="510" cy="225" r="16" fill="#ff7a6a" stroke="none" opacity="0.6"/><circle cx="510" cy="225" r="7" fill="#fff" stroke="none"/>`, night],

  // Sydämensiirto 1967: leikkaussali, leikkauslamppu, potilaspöytä ja monitori, jossa sydän ja sykekäyrä
  hist_9_67: [`
    ${p.floor('#9ab0a8', 285)}
    <path d="M250 40 V80" stroke-width="6"/><path d="M200 80 H300 L280 115 H220 Z" fill="url(#metal)"/><path d="M225 118 L180 240 H320 L275 118 Z" fill="#fff6c8" stroke="none" opacity="0.45"/>
    <rect x="120" y="230" width="260" height="22" rx="6" fill="#cfe6f2"/><path d="M150 252 V300 M350 252 V300" stroke-width="8"/>
    <path d="M140 230 Q250 200 370 230 Z" fill="#7ab08a"/>
    <rect x="430" y="110" width="150" height="110" rx="8" fill="#4a4a4a"/><rect x="442" y="122" width="126" height="86" fill="#1e2a2a"/>
    <path d="M448 185 H475 L485 160 L495 200 L505 175 H562" fill="none" stroke="#5fe08a" stroke-width="3"/>
    <path d="M505 160 q-10 -16 -20 -4 q-6 10 20 26 q26 -16 20 -26 q-10 -12 -20 4 Z" fill="#d9534f" stroke-width="2"/>
    <path d="M505 220 V300 M470 300 H540" stroke-width="6"/>`, lab],

  // Oranssikahvaiset sakset 1967: sakset askartelupöydällä paperisilppujen keskellä
  hist_9_68: [`
    ${p.floor('#8a5a2b', 250)}
    <rect x="60" y="230" width="520" height="90" fill="url(#wood)"/>
    <rect x="80" y="70" width="200" height="150" fill="#f7f2e2" transform="rotate(-6 180 145)"/>
    <path d="M120 120 l30 -30 l30 30 l-30 30 Z M200 160 h40 v30 h-40 Z" fill="#9ec3d8" transform="rotate(-6 180 145)"/>
    <g transform="translate(400 190) rotate(-20)">
      <path d="M-10 -6 L170 -30 L176 -22 L-4 6 Z" fill="url(#metal)"/><path d="M-10 6 L170 30 L176 22 L-4 -6 Z" fill="url(#metal)"/>
      <circle cx="0" cy="0" r="6" fill="#4a4a4a"/>
      <path d="M-20 -6 Q-60 -60 -110 -40 Q-130 -10 -90 0 Q-50 6 -20 -6 Z" fill="#f08a24"/><ellipse cx="-80" cy="-24" rx="22" ry="12" fill="#f7f2e2"/>
      <path d="M-20 6 Q-50 50 -100 50 Q-120 30 -90 12 Q-50 0 -20 6 Z" fill="#f08a24"/><ellipse cx="-78" cy="28" rx="18" ry="10" fill="#f7f2e2"/>
    </g>
    <path d="M300 290 l30 -10 l10 20 Z M500 300 q20 -20 40 0 Z" fill="#d9534f"/>`, warm],

  // ARPANET 1969: neljä suurta kaappitietokonetta, joita yhdistävät verkkoviivat kartalla
  hist_9_69: [`
    ${p.ground('#c8b88a')}
    <path d="M130 120 L500 110 M130 120 L180 250 M500 110 L450 250 M180 250 L450 250 M130 120 L450 250" fill="none" stroke="#d9534f" stroke-width="5" stroke-dasharray="12 8"/>
    ${[[130, 160], [500, 150], [180, 290], [450, 290]].map(([x, y]) => `<g transform="translate(${x} ${y})"><rect x="-40" y="-80" width="80" height="80" fill="#d8d0bc"/><circle cx="-18" cy="-58" r="12" fill="#4a4a4a"/><circle cx="18" cy="-58" r="12" fill="#4a4a4a"/><rect x="-28" y="-34" width="56" height="8" fill="#6a6f74"/><circle cx="-20" cy="-14" r="4" fill="#d9534f" stroke="none"/><circle cx="-6" cy="-14" r="4" fill="#5fe08a" stroke="none"/><circle cx="8" cy="-14" r="4" fill="#f2c14e" stroke="none"/></g>`).join('')}`, blue],

  // Ensimmäinen sähköposti 1971: vanha päätelaite, jonka ruudulla on kirjekuori, ja näppäimistö
  hist_9_70: [`
    ${p.floor('#6b4a2a', 270)}
    <rect x="150" y="60" width="340" height="200" rx="16" fill="#d8d0bc"/>
    <rect x="180" y="85" width="280" height="150" rx="12" fill="#1e2a22"/>
    <rect x="255" y="115" width="130" height="85" fill="#5fe08a" stroke="#5fe08a" stroke-width="3" fill-opacity="0.15"/>
    <path d="M255 115 L320 165 L385 115" fill="none" stroke="#5fe08a" stroke-width="4"/>
    <path d="M200 220 h40 M250 220 h20" stroke="#5fe08a" stroke-width="3"/>
    <path d="M130 300 L160 265 H480 L510 300 Z" fill="#c8c0aa"/>
    ${Array.from({ length: 12 }, (_, i) => `<rect x="${178 + i * 24}" y="272" width="18" height="10" fill="#8a857a" stroke-width="2"/>`).join('')}
    <path d="M490 200 Q560 210 560 300" fill="none" stroke-width="5"/>`, room],

  // Viivakoodi kassalla 1974: purukumipaketti liukuu kassalla punaisen lukijasäteen yli
  hist_9_71: [`
    ${p.floor('#8a6a4a', 285)}
    <rect x="60" y="200" width="520" height="85" fill="#9aa6ad"/><rect x="60" y="190" width="520" height="14" fill="#3a3a3a"/>
    <rect x="220" y="185" width="200" height="10" fill="#2b2b2b"/><path d="M230 190 L320 120 L410 190" fill="#ff3b2f" stroke="none" opacity="0.35"/>
    <path d="M250 186 L390 186" stroke="#ff3b2f" stroke-width="3"/>
    <g transform="translate(320 130)"><rect x="-70" y="-30" width="140" height="56" rx="6" fill="#f2c14e"/><rect x="-46" y="-20" width="92" height="38" fill="#f7f7f2"/>
      ${[0, 2, 3, 6, 8, 9, 12, 14, 17, 18, 21, 23, 24, 27, 29].map((i) => `<rect x="${-40 + i * 2.8}" y="-15" width="${i % 3 ? 1.6 : 2.6}" height="28" fill="#2b1a0c" stroke="none"/>`).join('')}</g>
    <rect x="480" y="110" width="80" height="80" fill="#d8d0bc"/><rect x="490" y="120" width="60" height="28" fill="#1e2a22"/>`, warm],

  // Ksylitoli 1970-luvulla: koivuja, purukumirasia ja hymyilevä hammas
  hist_9_72: [`
    ${p.ground()}
    ${[90, 150, 560].map((x, i) => `<g transform="translate(${x} 275)"><rect x="-8" y="-170" width="16" height="170" fill="#f7f7f2"/><path d="M-8 -40 h8 M0 -90 h8 M-8 -130 h6" stroke-width="4"/><circle cx="0" cy="-180" r="${40 - i * 4}" fill="#8fae4a"/></g>`).join('')}
    <g transform="translate(300 270)"><rect x="-80" y="-60" width="160" height="60" rx="10" fill="#6aa84f"/><rect x="-80" y="-80" width="160" height="24" rx="10" fill="#f7f7f2"/>${[-50, -15, 20].map((x) => `<rect x="${x}" y="-110" width="30" height="34" rx="10" fill="#f7f7f2"/>`).join('')}</g>
    <g transform="translate(440 170)"><path d="M-40 -40 Q-40 -70 -15 -66 Q0 -58 15 -66 Q40 -70 40 -40 Q40 0 28 30 Q20 50 12 20 Q0 0 -12 20 Q-20 50 -28 30 Q-40 0 -40 -40 Z" fill="#fbfbf6"/><circle cx="-14" cy="-36" r="4" fill="#2b1a0c"/><circle cx="14" cy="-36" r="4" fill="#2b1a0c"/><path d="M-14 -20 q14 12 28 0" fill="none" stroke-width="3"/></g>`, blue],

  // Concorde 1976: yliäänikone terävällä nokalla ja deltasiivellä pilvien yllä
  hist_9_73: [`
    ${p.cloud(80, 270, 1.4)}${p.cloud(420, 300, 1.6)}${p.cloud(260, 320, 1.2)}
    <g transform="translate(330 160) rotate(-8)">
      <path d="M-230 0 Q-200 -10 -150 -12 H180 Q210 -10 230 0 Q210 10 180 12 H-150 Q-200 10 -230 0 Z" fill="#f7f7f2"/>
      <path d="M-230 0 L-262 8 L-228 6 Z" fill="#d8d0bc"/>
      <path d="M-40 6 L170 70 L200 12 Z" fill="#e4e4dc"/>
      <path d="M130 -12 L200 -80 L215 -80 L200 -12 Z" fill="#e4e4dc"/>
      <path d="M-180 -4 h20 M-150 -4 h200" stroke="#4a6a8a" stroke-width="4"/>
      <path d="M80 40 h60 M100 50 h50" stroke-width="5"/>
    </g>
    <path d="M70 120 h60 M60 150 h80 M80 180 h50" stroke="#f7f7f2" stroke-width="4" opacity="0.8"/>`, blue],

  // Kotitietokone 1970–80-luvuilla: beige tietokone, kuvaputkinäyttö, näppäimistö ja levyke työpöydällä
  hist_9_75: [`
    ${p.floor('#7a5a3a', 280)}
    <rect x="50" y="250" width="540" height="30" fill="url(#wood)"/>
    <rect x="200" y="200" width="240" height="50" rx="6" fill="#e4d8bd"/><rect x="330" y="215" width="80" height="10" fill="#2b2b2b"/>
    <rect x="220" y="60" width="200" height="140" rx="14" fill="#e4d8bd"/><rect x="240" y="78" width="160" height="104" rx="10" fill="#1e2a22"/>
    <path d="M256 100 h60 M256 120 h100 M256 140 h40 M256 160 h14" stroke="#5fe08a" stroke-width="4"/>
    <path d="M150 270 L170 252 H330 L340 270 Z" fill="#d8d0bc"/>
    ${Array.from({ length: 7 }, (_, i) => `<rect x="${178 + i * 20}" y="256" width="14" height="8" fill="#8a857a" stroke-width="2"/>`).join('')}
    <g transform="translate(500 215) rotate(10)"><rect x="-32" y="-32" width="64" height="64" fill="#2b2b2b"/><rect x="-16" y="-32" width="30" height="20" fill="url(#metal)"/><rect x="-22" y="6" width="44" height="22" fill="#f7f7f2"/></g>`, room],

  // Koeputkihedelmöitys 1978: mikroskooppi, petrimalja ja suurennettu solu laboratoriossa
  hist_9_76: [`
    ${p.floor('#9ab0a8', 288)}
    ${bench(270, '#e4d8bd')}
    <g transform="translate(180 270)"><rect x="-50" y="-12" width="100" height="12" fill="#4a4a4a"/><path d="M10 -12 Q40 -80 10 -150" fill="none" stroke="#4a4a4a" stroke-width="16"/><rect x="-24" y="-180" width="26" height="80" rx="4" fill="url(#metal)" transform="rotate(-18 -11 -140)"/><rect x="-44" y="-70" width="70" height="10" fill="#6a6a6a"/></g>
    <ellipse cx="340" cy="262" rx="48" ry="12" fill="#cfe6f2"/>
    <circle cx="470" cy="140" r="80" fill="#f7f2e2"/><circle cx="470" cy="140" r="80" fill="none" stroke="#6a8a9a" stroke-width="8"/>
    <circle cx="470" cy="140" r="44" fill="#f2d6b8" stroke="#c98a6a" stroke-width="6"/><circle cx="470" cy="140" r="16" fill="#e8a88a" stroke-width="3"/>
    <path d="M400 100 q-14 -6 -22 4 M540 175 q14 6 20 -6" fill="none" stroke-width="3"/>
    <path d="M410 250 V200 M410 200 L400 180 M410 200 l10 -20" stroke="#6a8a9a" stroke-width="3"/>`, lab],

  // Langaton sykemittari 1982: hiihtäjä lumisella ladulla, rannekello näyttää sykekäyrän
  hist_9_77: [`
    ${p.snow()}
    ${p.tree(70, 270, 0.9)}${p.tree(580, 265, 1)}
    <path d="M80 300 Q320 270 600 290" fill="none" stroke="#c8d4dc" stroke-width="4"/>
    <g transform="translate(230 285)"><path d="M-70 0 H60 M-40 8 H90" stroke-width="5"/><path d="M-10 -10 L-30 0 M10 -10 L30 0" stroke-width="7"/><path d="M-18 -10 L-10 -60 Q0 -72 14 -62 L20 -10 Z" fill="#2f5d8a"/><circle cx="6" cy="-84" r="13" fill="#e8b98a"/><path d="M-8 -92 q14 -14 28 0 Z" fill="#d9534f"/><path d="M-4 -52 L-40 -20 M14 -52 L50 -30" stroke-width="6"/><path d="M-40 -20 L-60 10 M50 -30 L70 10" stroke-width="3"/><rect x="-14" y="-50" width="30" height="8" fill="#2b2b2b"/></g>
    <g transform="translate(440 140)"><path d="M-30 -60 h60 v120 h-60 Z" fill="#4a4a4a"/><rect x="-62" y="-50" width="124" height="100" rx="20" fill="#3a3a3a"/><rect x="-48" y="-36" width="96" height="72" rx="8" fill="#cfd8c0"/>
      <path d="M-40 6 H-14 L-6 -18 L4 24 L12 -4 H40" fill="none" stroke="#2b1a0c" stroke-width="3"/>
      <path d="M0 -26 q-6 -8 -12 -2 q-4 6 12 14 q16 -8 12 -14 q-6 -6 -12 2 Z" fill="#d9534f" stroke-width="2"/></g>
    <path d="M300 150 q20 -10 40 0 M296 170 q28 -16 56 0" fill="none" stroke="#5b9bd5" stroke-width="4"/>`, winter],
};
