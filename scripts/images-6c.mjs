// Renessanssi, teollistuminen ja 9. luokan kylmä sota (ren_*, ind_*, hist_9_01)
import * as p from './svg-parts.mjs';

const night = { sky: ['#4a5a7a', '#1f2738'] };
const smog = { sky: ['#d8d0c0', '#9a9080'] };

export default {
  // Leonardo: lentokoneen siipiluonnos ja maalausteline
  hist_6_ren_02: [`
    ${p.floor('#8a6a4a', 290)}
    <rect x="60" y="50" width="330" height="220" fill="#f2e2b8"/>
    <g fill="none" stroke="#7a5a3a" stroke-width="3">
      <path d="M225 160 Q150 80 80 110 Q130 130 150 170 Q190 160 225 160 Q300 80 370 110 Q320 130 300 170 Q260 160 225 160"/>
      <path d="M100 112 L150 170 M120 105 L170 165 M350 112 L300 170 M330 105 L280 165"/>
      <circle cx="225" cy="185" r="20"/><path d="M225 205 V240 M90 240 h120"/>
    </g>
    <path d="M460 290 L500 90 L540 290 M480 200 H520" stroke="url(#wood)" stroke-width="8" fill="none"/>
    <rect x="455" y="110" width="90" height="100" fill="#4e6b26"/>
    <path d="M470 200 Q500 140 530 200 Z" fill="#c98a5a"/><circle cx="500" cy="145" r="14" fill="#c98a5a"/>`],

  // Aurinkokeskeinen maailmankuva: aurinko keskellä, planeettojen radat
  hist_6_ren_03: [`
    <g fill="none" stroke="#c9a15a" stroke-width="2" stroke-dasharray="6 6">
      <ellipse cx="320" cy="180" rx="110" ry="50"/><ellipse cx="320" cy="180" rx="190" ry="90"/><ellipse cx="320" cy="180" rx="270" ry="130"/>
    </g>
    ${p.sun(320, 180, 42, '#ffc04a')}
    <circle cx="430" cy="180" r="12" fill="#c98a5a"/>
    <circle cx="190" cy="250" r="16" fill="#4f86a6"/><circle cx="200" cy="245" r="6" fill="#8fae4a" stroke="none"/>
    <circle cx="560" cy="120" r="20" fill="#d9a43a"/>
    <g fill="#fbf6ea" stroke="none">${[[60, 50], [120, 300], [580, 300], [500, 40], [90, 170], [600, 220]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>`, night],

  // Löytöretket: karavelli myrskyisellä avomerellä
  hist_6_ren_04: [`
    ${p.sea(240, '#335f7f')}
    <path d="M0 0 H640 V120 Q320 160 0 120 Z" fill="#5a6a7a" stroke="none" opacity="0.6"/>
    <path d="M500 40 l-20 50 h20 l-24 60" fill="none" stroke="#ffe08a" stroke-width="5"/>
    <g transform="rotate(-8 320 260)">${p.sailship(320, 265, 1, true)}</g>`, { sky: ['#9aa8b4', '#4a5a6a'] }],

  // Shakespeare: pyöreä teatteritalo, sulkakynä ja käsikirjoitus
  hist_6_ren_05: [`
    ${p.ground()}
    <path d="M110 270 V150 H370 V270 Z" fill="#efe6d2"/>
    <path d="M100 150 L240 110 L380 150 Z" fill="#c9a15a"/>
    ${[130, 175, 220, 265, 310, 350].map((x) => `<path d="M${x} 150 V270" stroke-width="4"/>`).join('')}
    <path d="M110 200 H370" stroke-width="4"/>
    <path d="M240 110 V70" stroke-width="4"/><path d="M240 70 h40 v24 h-40 Z" fill="#b03a2e"/>
    ${p.scroll(440, 120, 120, 110, 4)}
    ${p.quill(560, 270, 0.8)}`],

  // Höyryvoima: tehdas savupiippuineen
  hist_6_ind_01: [`
    ${p.ground('#6a6050')}${p.factory(250, 280, 1.1)}
    <g transform="translate(470 280)"><rect x="-30" y="-120" width="60" height="120" fill="#7a3a2a"/>
      <path d="M-30 -60 H-80 V0" fill="none" stroke-width="8"/><circle cx="-80" cy="-80" r="20" fill="url(#metal)"/></g>`, smog],

  // Rautatie: kiskot kaartuvat horisonttiin, vihreä opastin ja höyryveturi
  hist_6_ind_02: [`
    ${p.ground()}
    ${Array.from({ length: 16 }, (_, i) => `<rect x="${20 + i * 38}" y="282" width="14" height="22" fill="#6b4220" stroke-width="2"/>`).join('')}
    <path d="M20 288 H620" stroke="#5b666d" stroke-width="6"/>
    <g transform="translate(400 262)">
      <rect x="-90" y="-60" width="130" height="60" rx="10" fill="#2b2b2b"/>
      <rect x="30" y="-100" width="60" height="100" fill="#8a1f1f"/><rect x="42" y="-88" width="36" height="28" fill="#f2c14e"/>
      <rect x="-70" y="-100" width="22" height="40" fill="#2b2b2b"/>
      <g fill="#ddd" stroke="none" opacity="0.8"><circle cx="-60" cy="-120" r="16"/><circle cx="-80" cy="-145" r="22"/><circle cx="-110" cy="-165" r="26"/></g>
      <circle cx="-60" cy="10" r="20" fill="#8a1f1f"/><circle cx="-10" cy="10" r="20" fill="#8a1f1f"/><circle cx="60" cy="10" r="24" fill="#8a1f1f"/>
      <path d="M-90 -10 L-120 10 V-20 Z" fill="#555"/>
    </g>`],

  // Kaupungistuminen: perhe kantaa nyyttejään kohti tehdaskaupunkia
  hist_6_ind_03: [`
    ${p.ground()}
    <g transform="translate(330 0)">
      <rect x="40" y="130" width="70" height="140" fill="#9a4a32"/><rect x="120" y="100" width="60" height="170" fill="#8a3a2a"/><rect x="190" y="150" width="70" height="120" fill="#9a4a32"/>
      ${[150, 180, 210].map((y) => `<rect x="55" y="${y}" width="14" height="16" fill="#f2c14e"/><rect x="82" y="${y}" width="14" height="16" fill="#f2c14e"/><rect x="135" y="${y - 30}" width="14" height="16" fill="#f2c14e"/><rect x="205" y="${y + 10}" width="14" height="16" fill="#f2c14e"/>`).join('')}
      <rect x="200" y="60" width="18" height="90" fill="#7a3a2a"/><g fill="#7a7570" stroke="none"><circle cx="212" cy="45" r="16"/><circle cx="230" cy="25" r="20"/></g>
    </g>
    ${p.house(30, 285, 70, 50, '#c69a5f', '#8f7232')}
    <path d="M120 320 Q250 290 380 280" fill="none" stroke="#a8875a" stroke-width="16"/>
    ${p.person(200, 305, 0.8, '#4a5a7a')}${p.person(250, 300, 0.65, '#7a4a2a')}
    <circle cx="180" cy="245" r="16" fill="#d9c49a"/><circle cx="268" cy="248" r="12" fill="#d9c49a"/>`, smog],

  // Sähkövalo: pimeä huone, valaistu lamppu
  hist_6_ind_04: [`
    <circle cx="320" cy="150" r="110" fill="#ffe8a0" opacity="0.35" stroke="none"/>
    <path d="M320 20 V70" stroke-width="4"/>
    <path d="M280 140 Q280 80 320 80 Q360 80 360 140 Q360 170 340 190 H300 Q280 170 280 140 Z" fill="#fff4c2"/>
    <path d="M305 175 V140 l8 -12 l8 12 l8 -12 l8 12 V175" fill="none" stroke="#c98a3c" stroke-width="3"/>
    <rect x="298" y="190" width="44" height="30" fill="url(#metal)"/><path d="M298 200 h44 M298 210 h44" stroke-width="2"/>
    ${p.floor('#3a2a1e', 290)}
    <rect x="80" y="210" width="120" height="80" fill="url(#wood)"/>`, night],

  // Lennätin: pylväsrivi ja sähköllä kulkevat pisteet ja viivat
  hist_6_ind_05: [`
    ${p.ground()}
    ${[80, 250, 420, 590].map((x, i) => { const s = 1 - i * 0.15; return `<path d="M${x} 280 V${100 + i * 20} M${x - 30 * s} ${110 + i * 20} h${60 * s}" stroke="url(#wood)" stroke-width="${10 * s}"/>`; }).join('')}
    <path d="M60 110 Q165 140 250 120 Q335 150 420 140 Q505 165 600 160" fill="none" stroke-width="3"/>
    <g fill="#f2c14e" stroke="none"><circle cx="150" cy="128" r="6"/><rect x="175" y="126" width="26" height="8"/><circle cx="330" cy="138" r="6"/><rect x="350" y="138" width="26" height="8"/><circle cx="500" cy="152" r="6"/></g>
    <rect x="110" y="300" width="150" height="40" fill="url(#wood)"/><path d="M150 300 l40 -20 l10 6" stroke="url(#metal)" stroke-width="8" fill="none"/>`],

  // Varhainen valokuvaus: puinen kamera jalustalla
  hist_6_ind_06: [`
    ${p.floor('#8a6a4a', 300)}
    <path d="M240 320 L320 200 L400 320 M320 200 V320" stroke="url(#wood)" stroke-width="8" fill="none"/>
    <rect x="250" y="120" width="140" height="90" fill="url(#wood)"/>
    <path d="M390 135 L450 125 V205 L390 195 Z" fill="#2b2b2b"/><rect x="448" y="140" width="30" height="50" fill="url(#metal)"/><circle cx="478" cy="165" r="14" fill="#4f86a6"/>
    <path d="M250 120 Q230 140 240 210 L210 260 H260 V210" fill="#2b2b2b"/>
    <rect x="80" y="90" width="110" height="140" fill="#d8c8a0"/><rect x="92" y="102" width="86" height="116" fill="#8a7a60"/>
    <circle cx="135" cy="145" r="20" fill="#b8a888"/><path d="M105 218 Q135 160 165 218 Z" fill="#b8a888"/>`],

  // 1800-luvun liikkuminen: puistotie ja kaksi kulkijaa
  hist_6_ind_07: [`
    ${p.ground()}
    ${p.tree(70, 260, 1, '#4e6b26')}${p.tree(570, 260, 1.1, '#4e6b26')}
    <path d="M0 320 Q320 280 640 320" fill="none" stroke="#c9b58a" stroke-width="30"/>
    <g transform="translate(320 300)">
      <circle cx="-50" cy="-60" r="60" fill="none" stroke-width="6"/><circle cx="-50" cy="-60" r="5" fill="#2b1a0c"/>
      ${Array.from({ length: 8 }, (_, i) => `<path d="M-50 -60 L${-50 + Math.cos((i * Math.PI) / 4) * 58} ${-60 + Math.sin((i * Math.PI) / 4) * 58}" stroke-width="2"/>`).join('')}
      <circle cx="60" cy="-16" r="16" fill="none" stroke-width="5"/>
      <path d="M-50 -120 Q10 -110 60 -16 M-50 -120 L-60 -140 h-20" fill="none" stroke-width="6"/>
    </g>`],

  // Ensimmäinen lento: pallo pilvien yllä
  hist_6_ind_08: [`
    ${p.cloud(60, 250, 1.4)}${p.cloud(450, 280, 1.6)}${p.cloud(480, 90, 0.9)}
    <g transform="translate(300 160)">
      <path d="M0 -130 Q90 -130 90 -40 Q90 20 30 60 H-30 Q-90 20 -90 -40 Q-90 -130 0 -130 Z" fill="#2f5d8a"/>
      <path d="M0 -130 Q40 -40 30 60 M0 -130 Q-40 -40 -30 60" fill="none" stroke="#f2c14e" stroke-width="8"/>
      <path d="M-90 -40 Q0 -20 90 -40" fill="none" stroke="#f2c14e" stroke-width="8"/>
      <path d="M-30 60 L-22 100 M30 60 L22 100" stroke-width="3"/>
      <rect x="-26" y="100" width="52" height="30" fill="url(#wood)"/>
    </g>
    <g fill="none" stroke-width="3"><path d="M110 90 q10 -8 20 0 q10 -8 20 0"/><path d="M170 60 q8 -6 16 0 q8 -6 16 0"/></g>`, { sky: ['#cfe6f2', '#7fb0cc'] }],

  // Kylmä sota: muuri ja piikkilanka kahden leirin välissä
  hist_9_01: [`
    ${p.ground('#7a7a6a')}
    <rect x="270" y="110" width="100" height="180" fill="#b8b4aa"/>
    ${[140, 170, 200, 230, 260].map((y) => `<path d="M270 ${y} h100" stroke-width="2"/>`).join('')}
    <path d="M260 100 Q280 90 300 100 T340 100 T380 100" fill="none" stroke-width="3"/>
    ${[270, 300, 330, 360].map((x) => `<path d="M${x} 92 l8 16 M${x + 8} 92 l-8 16" stroke-width="2"/>`).join('')}
    <path d="M130 270 V90" stroke-width="5"/><path d="M130 90 h90 v60 h-90 Z" fill="#b03a2e"/><path d="M150 108 l5 12 h12 l-10 8 l4 12 l-11 -8 l-11 8 l4 -12 l-10 -8 h12 Z" fill="#f2c14e" stroke="none"/>
    <path d="M510 270 V90" stroke-width="5"/><path d="M510 90 h-90 v60 h90 Z" fill="#2f5d8a"/><path d="M465 105 l5 12 h12 l-10 8 l4 12 l-11 -8 l-11 8 l4 -12 l-10 -8 h12 Z" fill="#f7f1e2" stroke="none"/>`, { sky: ['#c8ccd0', '#6a7078'] }],
};
