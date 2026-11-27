// 7. luokka: valistuksesta itsenäisyyteen (hist_7_03 – hist_7_41)
import * as p from './svg-parts.mjs';

const night = { sky: ['#4a5a7a', '#1f2738'] };
const smog = { sky: ['#d8d0c0', '#9a9080'] };
const winter = { sky: ['#e6eef2', '#9fb3c2'] };

const flag = (x, y, w, h, svg) =>
  `<path d="M${x} ${y + h + 120} V${y}" stroke-width="5"/><g transform="translate(${x} ${y})">${svg(w, h)}<rect width="${w}" height="${h}" fill="none"/></g>`;
const tricolorV = (a, b, c) => (w, h) =>
  `<rect width="${w / 3}" height="${h}" fill="${a}" stroke="none"/><rect x="${w / 3}" width="${w / 3}" height="${h}" fill="${b}" stroke="none"/><rect x="${(2 * w) / 3}" width="${w / 3}" height="${h}" fill="${c}" stroke="none"/>`;
const finnish = (w, h) =>
  `<rect width="${w}" height="${h}" fill="#f7f7f2" stroke="none"/><rect x="${w * 0.28}" width="${w * 0.17}" height="${h}" fill="#1d4f91" stroke="none"/><rect y="${h * 0.38}" width="${w}" height="${h * 0.24}" fill="#1d4f91" stroke="none"/>`;
const star = (cx, cy, r, fill) => {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    return `${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`;
  });
  return `<polygon points="${pts.join(' ')}" fill="${fill}" stroke="none"/>`;
};
const coin = (x, y, r = 30) =>
  `<g><ellipse cx="${x}" cy="${y + 6}" rx="${r}" ry="${r * 0.35}" fill="#a8843a"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.35}" fill="#f2c14e"/></g>`;

export default {
  // Valistus: järjen valo — öljylamppu valaisee kirjapinon
  hist_7_03: [`
    ${p.floor('#5a3a1a', 280)}
    <g stroke="#ffe08a" stroke-width="4" opacity="0.8">${Array.from({ length: 10 }, (_, i) => { const a = Math.PI + (i * Math.PI) / 9; return `<path d="M${320 + Math.cos(a) * 80} ${150 + Math.sin(a) * 80} L${320 + Math.cos(a) * 140} ${150 + Math.sin(a) * 140}"/>`; }).join('')}</g>
    <circle cx="320" cy="150" r="70" fill="#ffe8a0" opacity="0.45" stroke="none"/>
    <path d="M280 200 Q320 160 360 200 L350 230 H290 Z" fill="url(#bronze)"/><path d="M360 205 q40 -10 40 20" fill="none" stroke-width="5"/>
    <path d="M320 168 q-14 -26 0 -54 q14 28 0 54" fill="#ffc04a"/>
    <rect x="200" y="230" width="240" height="22" fill="#2f5d8a"/><rect x="220" y="252" width="200" height="28" fill="#8a1f1f"/><rect x="190" y="208" width="120" height="22" fill="#4e6b26"/>`, night],

  // Vallan kolmijako: kolme pylvästä, vaaka keskellä
  hist_7_04: [`
    ${p.floor('#a8875a', 285)}
    <path d="M110 110 L320 40 L530 110 Z" fill="#efe6d2"/><rect x="100" y="110" width="440" height="16" fill="#d9ccae"/>
    ${p.column(170, 285, 159, 34)}${p.column(320, 285, 159, 34)}${p.column(470, 285, 159, 34)}
    <g fill="#2b1a0c" stroke="none" font-family="Georgia,serif" font-size="30" font-weight="bold" text-anchor="middle">
      <text x="170" y="98">I</text><text x="320" y="98">II</text><text x="470" y="98">III</text></g>
    <g transform="translate(320 200)"><path d="M0 -40 V30 M-50 -30 H50" stroke-width="4"/>
      <path d="M-50 -30 L-66 0 H-34 Z M50 -30 L34 0 H66 Z" fill="url(#bronze)"/></g>`],

  // Itsenäisyysjulistus 1776: 13 tähden lippu ja julistuskäärö
  hist_7_05: [`
    ${p.floor('#5a3a1a', 285)}
    ${flag(80, 50, 230, 140, (w, h) => `${Array.from({ length: 13 }, (_, i) => `<rect y="${(i * h) / 13}" width="${w}" height="${h / 13}" fill="${i % 2 ? '#f7f7f2' : '#b22234'}" stroke="none"/>`).join('')}
      <rect width="${w * 0.42}" height="${(h * 7) / 13}" fill="#2a3a7a" stroke="none"/>
      ${Array.from({ length: 13 }, (_, i) => { const a = (i / 13) * Math.PI * 2; return star(w * 0.21 + Math.cos(a) * 26, (h * 3.5) / 13 + Math.sin(a) * 26, 5, '#fff'); }).join('')}`)}
    ${p.scroll(400, 90, 160, 150, 6)}
    ${p.quill(560, 280, 0.8)}`],

  // Ensimmäinen presidentti: kolmikolkkahattu, rumpu ja miekka
  hist_7_06: [`
    ${p.ground()}
    <g transform="translate(220 180)">
      <path d="M-110 20 Q-60 -20 0 -70 Q60 -20 110 20 Q0 50 -110 20 Z" fill="#2b2b3a"/>
      <path d="M-100 18 Q0 44 100 18" fill="none" stroke="#f2c14e" stroke-width="5"/>
      <circle cx="-40" cy="0" r="10" fill="#f7f7f2"/>
    </g>
    <g transform="translate(440 250)">
      <rect x="-70" y="-90" width="140" height="90" fill="#2f5d8a"/>
      <ellipse cx="0" cy="-90" rx="70" ry="18" fill="#f2e6cc"/>
      <path d="M-70 -80 L-35 -10 L0 -80 L35 -10 L70 -80" fill="none" stroke="#f2c14e" stroke-width="4"/>
      <path d="M-30 -120 L20 -96 M30 -124 L-10 -96" stroke="url(#wood)" stroke-width="7"/>
    </g>`],

  // Bastilji: tornillinen vankilalinnoitus ja kansanjoukon liput
  hist_7_07: [`
    ${p.ground('#8a7a5a')}
    <rect x="160" y="90" width="320" height="180" fill="url(#stone)"/>
    ${[160, 267, 373, 480].map((x) => `<rect x="${x - 34}" y="60" width="68" height="210" rx="10" fill="url(#stone)"/><path d="M${x - 38} 60 h76 v-14 h-76 Z" fill="#7d776b"/>`).join('')}
    ${[200, 300, 400].map((x) => `<rect x="${x}" y="150" width="14" height="30" fill="#2b1a0c"/>`).join('')}
    <g fill="#ff8a2a" stroke="none" opacity="0.85"><path d="M440 60 q10 -40 30 -20 q4 -30 24 -36 q0 40 -10 56 Z"/></g>
    ${[90, 560].map((x) => flag(x, 150, 70, 46, tricolorV('#2a3a8a', '#f7f7f2', '#c8202e'))).join('')}`, { sky: ['#f2c08a', '#a05a3a'] }],

  // Vapaus, veljeys, tasa-arvo: trikolori ja punainen vapauden lakki
  hist_7_08: [`
    ${p.ground()}
    ${flag(150, 60, 210, 140, tricolorV('#2a3a8a', '#f7f7f2', '#c8202e'))}
    <g transform="translate(470 200)">
      <path d="M-60 40 Q-70 -30 -10 -60 Q50 -70 60 -20 Q30 -30 20 0 L60 40 Z" fill="#c8202e"/>
      <ellipse cx="0" cy="40" rx="62" ry="12" fill="#a81a26"/>
      <circle cx="-30" cy="10" r="12" fill="#f7f7f2"/><circle cx="-30" cy="10" r="6" fill="#2a3a8a"/>
    </g>`],

  // Kuninkaanvallan loppu: kaatunut kruunu ja katkennut valtikka portailla
  hist_7_09: [`
    <path d="M40 300 H600 V330 H40 Z M80 270 H560 V300 H80 Z M120 240 H520 V270 H120 Z" fill="#d9ccae"/>
    <path d="M220 240 V110 Q320 50 420 110 V240 Z" fill="#2a3a8a"/>
    ${[260, 300, 340, 380].map((x) => `<path d="M${x} 130 l8 12 l-8 12 l-8 -12 Z" fill="#f2c14e" stroke="none"/>`).join('')}
    <g transform="translate(190 262) rotate(-25)">${p.crown(0, 0, 0.6)}</g>
    <path d="M370 290 L440 262" stroke="#f2c14e" stroke-width="9"/><path d="M455 256 L500 238" stroke="#f2c14e" stroke-width="9"/><circle cx="505" cy="236" r="10" fill="#b03a2e"/>`],

  // Napoleon: kaksikolkkahattu ja laakeriseppele
  hist_7_10: [`
    ${p.floor('#5a3a1a', 280)}
    <g transform="translate(320 190)">
      <path d="M-160 30 Q-120 -90 0 -100 Q120 -90 160 30 Q0 0 -160 30 Z" fill="#1f1f28"/>
      <path d="M-150 26 Q0 -6 150 26" fill="none" stroke="#f2c14e" stroke-width="6"/>
      <circle cx="60" cy="-40" r="22" fill="#2a3a8a"/><circle cx="60" cy="-40" r="14" fill="#f7f7f2"/><circle cx="60" cy="-40" r="7" fill="#c8202e"/>
    </g>
    <g fill="#d9a43a">${Array.from({ length: 7 }, (_, i) => `<ellipse cx="${200 + i * 40}" cy="${262 - Math.abs(3 - i) * -4}" rx="18" ry="8" transform="rotate(${i % 2 ? 25 : -25} ${200 + i * 40} 262)"/>`).join('')}</g>`],

  // Waterloo: taistelukenttä, tykit ja ruudinsavu
  hist_7_11: [`
    ${p.ground()}
    <g fill="#e0dcd0" stroke="none" opacity="0.85"><circle cx="200" cy="200" r="40"/><circle cx="250" cy="180" r="34"/><circle cx="420" cy="190" r="44"/><circle cx="470" cy="210" r="30"/></g>
    ${[[140, 280, 1], [520, 285, -1]].map(([x, y, d]) => `<g transform="translate(${x} ${y}) scale(${d} 1)">
      <path d="M-30 -36 L90 -66 L95 -50 L-22 -14 Z" fill="#3a3a3a"/><circle cx="-6" cy="0" r="28" fill="url(#wood)"/><circle cx="-6" cy="0" r="7" fill="#2b1a0c"/></g>`).join('')}
    ${flag(240, 90, 70, 46, tricolorV('#2a3a8a', '#f7f7f2', '#c8202e'))}
    ${flag(400, 90, 70, 46, (w, h) => `<rect width="${w}" height="${h}" fill="#2a3a8a" stroke="none"/><path d="M0 0 L${w} ${h} M${w} 0 L0 ${h}" stroke="#f7f7f2" stroke-width="10"/><path d="M${w / 2} 0 V${h} M0 ${h / 2} H${w}" stroke="#c8202e" stroke-width="10"/>`)}`, smog],

  // Orjuuden lakkautus: katkenneet kahleet ja nouseva aurinko
  hist_7_12: [`
    ${p.sun(320, 250, 110, '#ffd98a')}
    ${p.ground()}
    ${[[150, 180], [200, 200], [250, 190]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="30" ry="18" fill="none" stroke="url(#metal)" stroke-width="12" transform="rotate(${i * 30} ${x} ${y})"/>`).join('')}
    <path d="M285 180 l10 -14 M300 196 l14 -6" stroke-width="4"/>
    ${[[390, 190], [440, 175], [490, 195]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="30" ry="18" fill="none" stroke="url(#metal)" stroke-width="12" transform="rotate(${-i * 30} ${x} ${y})"/>`).join('')}`],

  // Kommunistinen manifesti: punakantinen kirja ja tehtaan siluetti
  hist_7_18: [`
    ${p.ground('#6a6050')}${p.factory(470, 285, 0.8)}
    <g transform="translate(220 270) rotate(-8)">
      <rect x="-90" y="-180" width="180" height="180" fill="#a81a26"/>
      <rect x="-80" y="-170" width="10" height="160" fill="#7a1018" stroke="none"/>
      <path d="M-50 -140 h100 M-50 -120 h80" stroke="#f2c14e" stroke-width="6"/>
      ${star(0, -70, 30, '#f2c14e')}
    </g>`, smog],

  // Darwin: jättiläiskilpikonna, peipot ja suurennuslasi
  hist_7_19: [`
    ${p.sand()}
    ${p.sea(300)}
    <g transform="translate(260 260)">
      <path d="M-120 0 Q-110 -120 0 -120 Q110 -120 120 0 Z" fill="#6b6a3a"/>
      ${[[-60, -60], [0, -80], [60, -60], [-30, -25], [30, -25]].map(([x, y]) => `<path d="M${x - 24} ${y} l12 -18 h24 l12 18 l-12 18 h-24 Z" fill="#8a8a4e"/>`).join('')}
      <path d="M120 -20 q50 -20 60 -60 q20 0 20 20 q-10 40 -60 60 Z" fill="#8a7a5a"/><circle cx="185" cy="-62" r="4" fill="#2b1a0c"/>
      <path d="M-90 0 v20 h24 v-20 M60 0 v20 h24 v-20" fill="#8a7a5a"/>
    </g>
    ${[[480, 110], [540, 140]].map(([x, y]) => `<g transform="translate(${x} ${y})"><ellipse rx="22" ry="14" fill="#8a5a2b"/><circle cx="18" cy="-10" r="10" fill="#8a5a2b"/><path d="M27 -10 l12 4 l-12 4 Z" fill="#2b1a0c"/><path d="M-20 0 l-16 -8 v16 Z" fill="#6b4220"/></g>`).join('')}
    <g transform="translate(110 110)"><circle r="40" fill="#cfe6f2" opacity="0.7"/><circle r="40" fill="none" stroke-width="8"/><path d="M28 28 L70 70" stroke="url(#wood)" stroke-width="14"/></g>`],

  // Kansallisuusaate: eri kansojen liput rivissä kukkulalla
  hist_7_20: [`
    ${p.ground()}
    ${flag(60, 80, 90, 58, finnish)}
    ${flag(190, 70, 90, 58, tricolorV('#2a8a4a', '#f7f7f2', '#c8202e'))}
    ${flag(320, 80, 90, 58, (w, h) => `<rect width="${w}" height="${h / 3}" fill="#1f1f1f" stroke="none"/><rect y="${h / 3}" width="${w}" height="${h / 3}" fill="#f7f7f2" stroke="none"/><rect y="${(2 * h) / 3}" width="${w}" height="${h / 3}" fill="#c8202e" stroke="none"/>`)}
    ${flag(450, 70, 90, 58, (w, h) => `<rect width="${w}" height="${h}" fill="#1d4f91" stroke="none"/><rect x="${w * 0.3}" width="${w * 0.16}" height="${h}" fill="#f2c14e" stroke="none"/><rect y="${h * 0.4}" width="${w}" height="${h * 0.2}" fill="#f2c14e" stroke="none"/>`)}`],

  // Bismarck: piikkikypärä ja asiakirja
  hist_7_21: [`
    ${p.floor('#5a3a1a', 285)}
    <g transform="translate(260 220)">
      <path d="M-100 20 Q-100 -100 0 -100 Q100 -100 100 20 Z" fill="#1f1f24"/>
      <path d="M-120 20 H120 Q100 40 -100 40 Z" fill="#1f1f24"/>
      <path d="M-14 -100 L0 -170 L14 -100 Z" fill="url(#bronze)"/><rect x="-24" y="-110" width="48" height="14" fill="url(#bronze)"/>
      <path d="M-40 -60 Q0 -90 40 -60 Q30 -20 0 -10 Q-30 -20 -40 -60 Z" fill="url(#bronze)"/>
    </g>
    ${p.scroll(440, 110, 120, 130, 5)}`],

  // Garibaldi: punapaitainen vapaustaistelija Italian lipun kanssa
  hist_7_22: [`
    ${p.ground()}${p.sea(290, '#4f86a6')}
    ${p.person(260, 300, 1.6, '#c8202e')}
    <path d="M220 220 q40 20 80 0" fill="none" stroke="#2b1a0c" stroke-width="5"/>
    <path d="M240 170 q20 30 40 0 q0 30 -20 40 q-20 -10 -20 -40" fill="#7a4a2a"/>
    ${flag(360, 70, 140, 90, tricolorV('#2a8a4a', '#f7f7f2', '#c8202e'))}`],

  // Suomen oma raha: kolikkopinot ja kukkaro
  hist_7_26: [`
    ${p.floor('#5a3a1a', 270)}
    ${[0, 1, 2, 3, 4].map((i) => coin(200, 260 - i * 14, 46)).join('')}
    ${[0, 1, 2].map((i) => coin(320, 265 - i * 14, 40)).join('')}
    <text x="200" y="210" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="26" fill="#7a5a1a" stroke="none">1</text>
    <g transform="translate(460 250)">
      <path d="M-70 10 Q-80 -80 0 -80 Q80 -80 70 10 Q0 40 -70 10 Z" fill="#8a5a2b"/>
      <path d="M-30 -80 Q0 -110 30 -80" fill="none" stroke="#5a3a1a" stroke-width="8"/>
    </g>
    ${coin(520, 300, 26)}`],

  // Kieliasetus: kaksi kirjaa rinnakkain, suomi ja ruotsi
  hist_7_27: [`
    ${p.floor('#5a3a1a', 290)}
    <rect x="120" y="90" width="180" height="200" fill="#2f5d8a"/><rect x="340" y="90" width="180" height="200" fill="#d9a43a"/>
    <rect x="132" y="100" width="12" height="180" fill="#244a70" stroke="none"/><rect x="352" y="100" width="12" height="180" fill="#b88a2a" stroke="none"/>
    <g font-family="Georgia,serif" font-weight="bold" font-size="30" text-anchor="middle" stroke="none">
      <text x="215" y="170" fill="#f7f2e2">SUOMI</text><text x="430" y="170" fill="#2b1a0c">SVENSKA</text></g>
    <path d="M160 210 h110 M160 230 h90 M380 210 h110 M380 230 h90" stroke="#f2e6cc" stroke-width="4"/>
    <path d="M300 150 h40" stroke-width="6"/><path d="M330 140 l14 10 l-14 10 M310 140 l-14 10 l14 10" fill="none" stroke-width="4"/>`],

  // Kansakoulu: liitutaulu, pulpetit ja aapinen
  hist_7_28: [`
    ${p.floor('#a8875a', 280)}
    <rect x="140" y="40" width="360" height="160" fill="#2f4a3a"/><rect x="130" y="30" width="380" height="180" fill="none" stroke="url(#wood)" stroke-width="12"/>
    <g font-family="Georgia,serif" font-size="44" fill="#f2f2e8" stroke="none"><text x="180" y="120">A  B  C</text><text x="190" y="175" font-size="30">1 + 2 = 3</text></g>
    ${[120, 380].map((x) => `<rect x="${x}" y="245" width="140" height="18" fill="url(#wood)"/><path d="M${x + 15} 263 V320 M${x + 125} 263 V320" stroke="url(#wood)" stroke-width="8"/>`).join('')}
    ${p.book(190, 248, 0.45)}`],

  // Nälkävuodet: kuihtunut, lumen peittämä pelto ja tyhjä kulho
  hist_7_29: [`
    ${p.snow()}
    ${Array.from({ length: 12 }, (_, i) => `<path d="M${60 + i * 45} 300 q6 -30 -4 -60 q-12 6 -10 14" fill="none" stroke="#8a7a5a" stroke-width="4"/>`).join('')}
    ${p.house(440, 250, 90, 60, '#9a4a32', '#5a4a40')}
    <g transform="translate(220 200)"><path d="M-70 0 Q0 70 70 0 Z" fill="url(#wood)"/><ellipse cx="0" cy="0" rx="70" ry="14" fill="#5a3a1a"/></g>`, winter],

  // Torppari: punainen torppa, pieni pelto ja viljelijä viikate kädessä
  hist_7_30: [`
    ${p.ground()}${p.tree(560, 255, 1.1, '#3e5a2a')}${p.tree(600, 262, 0.8, '#3e5a2a')}
    ${p.house(60, 260, 130, 80, '#a8322a', '#4a3a30')}
    <rect x="80" y="205" width="22" height="22" fill="#f7f7f2"/><rect x="150" y="205" width="22" height="22" fill="#f7f7f2"/>
    <g fill="#e2b93b" stroke-width="2">${Array.from({ length: 6 }, (_, i) => `<path d="M${260 + i * 26} 300 V240" stroke="#8f7232"/><ellipse cx="${260 + i * 26}" cy="236" rx="6" ry="14"/>`).join('')}</g>
    ${p.person(470, 300, 1.1, '#5a6a8a')}
    <path d="M440 300 L520 160" stroke="url(#wood)" stroke-width="7"/><path d="M520 160 q-40 -10 -70 20" fill="none" stroke="url(#metal)" stroke-width="8"/>`],

  // Suurlakko: pysähtynyt tehdas ja kansanjoukko lakkolippuineen
  hist_7_35: [`
    ${p.ground('#7a7a6a')}
    <g transform="translate(470 270)"><path d="M-120 0 V-80 L-80 -110 V-80 L-40 -110 V-80 L0 -110 V-80 L40 -110 V0 Z" fill="#7a5a4a"/><rect x="60" y="-170" width="24" height="170" fill="#6a4a3a"/></g>
    ${[90, 140, 190, 240, 290, 340].map((x, i) => p.person(x, 310 - (i % 2) * 6, 0.85, ['#4a5a7a', '#5a4a3a', '#3a4a3a', '#6a5a4a', '#4a4a5a', '#5a3a3a'][i])).join('')}
    <path d="M120 230 V120 M310 230 V120" stroke="url(#wood)" stroke-width="7"/>
    <rect x="110" y="110" width="210" height="60" fill="#c8202e"/>
    <text x="215" y="152" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="34" fill="#f7f2e2" stroke="none">LAKKO</text>`, smog],

  // Neljä säätyä: aatelisto, papisto, porvaristo, talonpojat
  hist_7_37: [`
    ${[0, 1, 2, 3].map((i) => `<rect x="${40 + i * 145}" y="60" width="125" height="240" rx="12" fill="${['#2f5d8a', '#5a3a6a', '#8a6a2a', '#4e6b26'][i]}"/>`).join('')}
    <g transform="translate(102 180)"><path d="M-7 30 V-70 L0 -90 L7 -70 V30 Z" fill="#d8dee2"/><path d="M0 -80 V24" stroke="#9aa6ad" stroke-width="2"/><path d="M-30 30 H30" stroke="#f2c14e" stroke-width="10"/><circle cx="0" cy="70" r="10" fill="#f2c14e"/></g>
    <g transform="translate(247 180)"><path d="M0 -80 V70 M-36 -30 H36" stroke="#f2e6cc" stroke-width="14"/></g>
    <g transform="translate(392 190)">${coin(0, 20, 34)}${coin(0, 0, 34)}${coin(0, -20, 34)}</g>
    <g transform="translate(537 240)">${[-30, -15, 0, 15, 30].map((dx) => `<path d="M${dx / 2} 0 L${dx} -90" stroke="#e2b93b" stroke-width="5"/><ellipse cx="${dx}" cy="-98" rx="7" ry="16" fill="#e2b93b"/>`).join('')}<path d="M-24 -30 h48" stroke="#8a5a2b" stroke-width="8"/></g>`],

  // Sarajevo 1914: avoauto vanhan kivisillan luona
  hist_7_38: [`
    <path d="M0 270 Q320 240 640 270 V360 H0 Z" fill="#4f86a6"/>
    <path d="M60 220 H580 V240 H60 Z" fill="#d9ccae"/>
    <path d="M160 240 Q320 120 480 240 Z" fill="#a8d0e0"/><path d="M160 240 Q320 120 480 240" fill="none"/>
    <path d="M60 240 V290 M580 240 V290" stroke-width="20" stroke="#c9b58a"/>
    <g transform="translate(320 215)">
      <path d="M-120 0 V-36 L-60 -40 L-40 -70 H40 L60 -40 L120 -36 V0 Z" fill="#2b2b2b"/>
      <circle cx="-70" cy="4" r="22" fill="#4a4a4a"/><circle cx="70" cy="4" r="22" fill="#4a4a4a"/><circle cx="-70" cy="4" r="8" fill="#ccc"/><circle cx="70" cy="4" r="8" fill="#ccc"/>
      <path d="M-20 -70 v-20 h30 v20" fill="#f7f7f2"/><path d="M-28 -88 h46" stroke-width="6"/>
    </g>
    ${[110, 530].map((x) => `<path d="M${x} 220 V120 q40 -40 0 -80" fill="none" stroke="#6a6a6a" stroke-width="6"/>`).join('')}`],

  // Juoksuhautasota: hiekkasäkit, piikkilanka ja kypärät
  hist_7_39: [`
    ${p.ground('#6a5a40')}
    <path d="M0 260 H640 V360 H0 Z" fill="#5a4a32"/>
    <path d="M0 300 H640" stroke="#3a2a1a" stroke-width="40"/>
    ${Array.from({ length: 11 }, (_, i) => `<ellipse cx="${30 + i * 60}" cy="255" rx="32" ry="16" fill="#c9b58a"/>`).join('')}
    ${Array.from({ length: 10 }, (_, i) => `<ellipse cx="${60 + i * 60}" cy="236" rx="32" ry="16" fill="#b8a478"/>`).join('')}
    ${[160, 330, 500].map((x) => `<path d="M${x - 34} 222 Q${x} 180 ${x + 34} 222 Z" fill="#5a6a4a"/><path d="M${x - 44} 222 H${x + 44}" stroke-width="5"/>`).join('')}
    <path d="M0 140 Q40 120 80 140 T160 140 T240 140 T320 140 T400 140 T480 140 T560 140 T640 140" fill="none" stroke-width="3"/>
    ${Array.from({ length: 16 }, (_, i) => `<path d="M${i * 40 + 10} 132 l8 16 M${i * 40 + 18} 132 l-8 16" stroke-width="2"/>`).join('')}
    ${[80, 320, 560].map((x) => `<path d="M${x} 200 V120" stroke="url(#wood)" stroke-width="6"/>`).join('')}`, smog],

  // Lokakuun vallankumous: punalippu palatsin edessä
  hist_7_40: [`
    ${p.snow()}
    <rect x="60" y="130" width="520" height="140" fill="#5a8a6a"/>
    <path d="M50 130 H590 V114 H50 Z" fill="#f2e6cc"/>
    ${Array.from({ length: 12 }, (_, i) => `<rect x="${82 + i * 42}" y="160" width="18" height="34" fill="#f2e6cc"/><rect x="${82 + i * 42}" y="214" width="18" height="34" fill="#f2e6cc"/>`).join('')}
    <path d="M320 114 V20" stroke-width="6"/>
    <path d="M320 24 Q380 10 420 30 Q380 50 420 74 Q370 60 320 72 Z" fill="#c8202e"/>
    ${[200, 260, 380, 440].map((x, i) => p.person(x, 320, 0.7, ['#3a3a3a', '#4a4a3a', '#3a3a4a', '#4a3a3a'][i])).join('')}`, winter],

  // Itsenäisyysjulistus: Suomen lippu ja ikkunan kaksi kynttilää
  hist_7_41: [`
    <rect x="70" y="60" width="240" height="220" fill="#2a3858"/>
    <path d="M190 60 V280 M70 170 H310" stroke="#f2e6cc" stroke-width="12"/>
    <rect x="70" y="60" width="240" height="220" fill="none" stroke="#f2e6cc" stroke-width="14"/>
    <rect x="60" y="280" width="260" height="20" fill="#f2e6cc"/>
    ${[140, 240].map((x) => `<rect x="${x - 10}" y="220" width="20" height="60" fill="#f7f7f2"/><path d="M${x} 220 q-10 -18 0 -34 q10 16 0 34" fill="#ffc04a"/><circle cx="${x}" cy="208" r="30" fill="#ffd66b" opacity="0.3" stroke="none"/>`).join('')}
    ${flag(400, 70, 170, 110, finnish)}`, winter],
};
