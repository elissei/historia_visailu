// Kertakäyttöinen: faktantarkistuksen korjaukset suoraan questions.json-tiedostoon.
// Käyttö: node scripts/fix-facts.mjs && node scripts/build-images.mjs
import fs from 'fs';
import path from 'path';

// q = kysymys, c = uusi oikea vastaus, o = [vanha, uusi] -vaihtoehtojen vaihdot, e = selitys tai [vanha, uusi]
const fixes = {
  '8_72': { q: 'Mikä yhtiö perustettiin vuonna 1926 hoitamaan radiolähetyksiä koko Suomessa?' },
  '6_63': { e: ['Suomesta on löydetty tuhansia vuosia vanhoja ruuhia.', 'Ruuhia on löydetty Suomesta soista ja järvien pohjasta.'] },
  '9_65': { q: 'Mikä vuonna 1958 keksitty pieni elektroniikan osa sisältää kokonaisen virtapiirin yhdellä pienellä puolijohdepalalla?', o: [['Kuulakärki', 'Transistori']] },
  '9_114': { e: ['Sen hissit kuljettavat päivittäin satoja miljoonia ihmisiä.', 'KONEen hissit ja liukuportaat kuljettavat päivittäin yli kaksi miljardia ihmistä.'] },
  '9_68': { q: 'Mitkä tuotteet suomalainen Fiskars toi myyntiin vuonna 1967, ja niistä tuli maailmankuulu muotoiluklassikko?',
    e: ['Saksien kahvat olivat ensimmäisiä muovisia kahvoja.', 'Ne olivat maailman ensimmäiset muovikahvaiset sakset.'] },
  '8_65': { q: 'Mitä Haberin ja Boschin menetelmällä on valmistettu teollisesti vuodesta 1913 lähtien?', c: 'Ammoniakkia lannoitteisiin ilmakehän typestä' },
  '8_85': { q: 'Mikä DuPont-yhtiön vuonna 1935 keksimä tekokuitu korvasi silkin esimerkiksi naisten sukissa?' },
  '6_05': { c: 'Rautamalmia löytyi lähes kaikkialta, joten rauta oli halvempaa ja yleisempää',
    e: 'Pronssiin tarvittavaa tinaa oli vähän, mutta rautamalmia löytyi laajalti, Suomestakin järvimalmina. Siksi rautatyökaluja voitiin tehdä paljon useammalle.' },
  '7_61': { e: ['"eläimenpoikasiksi"', '"pikkueläimiksi"'], o: [['Jupiterin kuut', 'Jupiterin kuita'], ['Sähkövirran', 'Sähkövirtaa']] },
  '7_78': { q: 'Kuka ranskalainen tiedemies keksi 1860-luvulla, että kuumentaminen tappaa viinin ja oluen pilaavat pieneliöt?',
    e: ['Menetelmää kutsutaan pastöroinniksi.', 'Menetelmää kutsutaan pastöroinniksi, ja myöhemmin sitä alettiin käyttää myös maitoon.'] },
  '8_68': { q: 'Mikä vaatteiden kiinnitin kehitettiin nykyiseen muotoonsa vuonna 1913?' },
  '9_29': { e: ['Se nosti Suomen ulos lamasta', 'Se auttoi Suomea nousemaan 1990-luvun lamasta'], o: [['Kone', 'KONE']] },
  '6_60': { e: ['Kiinalaiset käyttivät ruutia aluksi ilotulitteisiin.', 'Kiinalaiset alkemistit löysivät ruudin etsiessään ikuisen elämän lääkettä. Sitä käytettiin myös ilotulitteisiin.'] },
  '8_89': { q: 'Mitä Otto Hahn ja Lise Meitner selvittivät vuosina 1938–1939?' },
  '9_100': { e: ['Walkmanin ansiosta musiikkia voi ensimmäistä kertaa kuunnella kuulokkeilla kävellessä.', 'Walkmanin ansiosta omaa musiikkia pystyi kuuntelemaan kasetilta kuulokkeilla vaikka kävellessä.'] },
  '8_73': { e: ['Suomessa säännölliset televisiolähetykset alkoivat vasta vuonna 1958.', 'Yleisradion säännölliset televisiolähetykset alkoivat vuonna 1958.'] },
  '8_97': { q: 'Minkä kameran Edwin Land toi myyntiin vuonna 1948?' },
  '6_80': { q: 'Minkä laivan ohjauslaitteen, jota kiinalaiset olivat käyttäneet jo aiemmin, eurooppalaiset ottivat käyttöön keskiajalla?' },
  '8_83': { e: ['Aalto ja hänen vaimonsa Aino Aalto perustivat Artek-yhtiön.', 'Alvar ja Aino Aalto perustivat Artek-yhtiön yhdessä Maire Gullichsenin ja Nils-Gustav Hahlin kanssa.'] },
  '9_95': { e: ['Suomalainen muotoilu on monille Suomen tunnetuin vientituote.', 'Suomalainen muotoilu tunnetaan laajalti maailmalla.'] },
  '9_69': { e: ['neljä yliopistojen tietokonetta', 'neljä tietokonetta yliopistoissa ja tutkimuslaitoksissa'] },
  '6_ren_03': { e: 'Nikolaus Kopernikus esitti ja Galileo Galilei tuki havainnoillaan ajatusta, että maapallo on vain yksi planeetta muiden joukossa.',
    o: [['Avaruuden pysähtyminen', 'Tähtien liikkeen lakkaaminen'], ['Kuun kiertoradan lakkaaminen', 'Litteän maan teoria']] },
  '7_64': { q: 'Minkä keksinnön Benjamin Franklin teki salamaa tutkiessaan 1700-luvulla?' },
  '9_64': { c: 'Aurinkokenno', e: ['Ensimmäiset aurinkopaneelit', 'Ensimmäiset aurinkokennot'] },
  '9_101': { e: ['pieniä sähköiskuja', 'pieniä sähköimpulsseja'] },
  '8_84': { q: 'Minkä soittimen 1930-luvulla kehitetystä sähköisestä versiosta tuli myöhemmin rockmusiikin tärkein soitin?',
    o: [['Viulun', 'Trumpetin'], ['Pianon', 'Harpun']],
    e: 'Sähkökitaran ääntä voitiin vahvistaa niin, että se kuului isossakin orkesterissa. Rockmusiikin aikana siitä tuli kaikkein tunnetuin soitin.' },
  '6_middle_03': { q: 'Millä kapeilla ja matalapohjaisilla puulaivoilla viikingit tekivät retkiä pitkin jokia ja meriä?', c: 'Pitkälaivoilla',
    o: [['Raskailla rahtialuksilla', 'Lauttoja muistuttavilla proomuilla']] },
  '6_ind_02': { q: 'Mikä nopea kulkuväline yhdisti 1800-luvulla kaupunkeja ja teollisuusalueita ja mullisti matkustamisen ja tavaroiden kuljetuksen maalla?' },
  '6_81': { q: 'Mikä on Suomen vanhin saunatyyppi, jossa ei ole savupiippua, vaan savu täyttää saunan lämmityksen aikana?' },
  '9_71': { q: 'Mikä tuotteeseen painettu merkintä luettiin ensimmäisen kerran koneellisesti kaupan kassalla vuonna 1974?' },
  '6_54': { q: 'Kuinka monipäiväisen vuoden muinaiset egyptiläiset laskivat kalenteriinsa seuraamalla Niilin tulvia ja tähtiä?', c: '365 päivän',
    o: [['10 päivän vuoden', '354 päivän'], ['100 päivän vuoden', '300 päivän'], ['1000 päivän vuoden', '400 päivän']] },
  '6_03': { q: 'Mikä suuri muutos ihmisten elämässä seurasi maanviljelyn alkamisesta (neoliittinen vallankumous)?',
    o: [['Ihmiset alkoivat käyttää tietokoneita', 'Ihmiset alkoivat elää pelkästään kalastuksella']] },
  '7_105': { q: 'Minkä laivojen suunnittelussa Suomi on nykyään maailman kärkeä? Suomen ensimmäinen tällainen laiva hankittiin vuonna 1890 pitämään talvisatamat auki.' },
  '9_98': { e: ['muistutti hännän', 'muistutti häntää'] },
  '6_middle_05': { c: 'Mekaaninen kello', o: [['Pienoisradiolaite', 'Vesikello']] },
  '8_82': { q: 'Minkä nimisiä kuorma-autoja ja linja-autoja alkoi valmistaa vuonna 1931 perustettu Suomen Autoteollisuus?' },
  '8_81': { q: 'Mikä menetelmä yleistyi 1920-luvulla, kun Clarence Birdseye kehitti pikapakastuksen?', c: 'Pakastaminen',
    o: [['Säilykkeet', 'Säilöminen purkkeihin'], ['Suolaus', 'Suolaaminen'], ['Savustus', 'Savustaminen']] },
  '7_68': { o: [['Säilykkeet', 'Säilöminen tölkkeihin'], ['Pakastin', 'Pakastaminen'], ['Mikroaaltouuni', 'Kuivaaminen mikroaaltouunissa'], ['Jääkaappi', 'Sähköjääkaappi']], c: 'Säilöminen tölkkeihin' },
  '9_10': { e: 'Apollo 11 -lennon komentaja Neil Armstrong sanoi astuessaan Kuun pinnalle: "Pieni askel ihmiselle, mutta suuri harppaus ihmiskunnalle."' },
  '6_antiquity_01': { q: 'Mikä merkittävä keksintö tehtiin muinaisessa Mesopotamiassa noin 3500 vuotta ennen ajanlaskun alkua, ja se helpotti tavaroiden kuljetusta ja vaunujen rakentamista?' },
  '8_01': { o: [['He palasivat maaseudulle asumaan', 'Ihmiset muuttivat takaisin maaseudulle'], ['Kivikausi alkoi', 'Maanviljely loppui kokonaan']] },
  '6_ind_06': { c: 'Dagerrotypia', o: [['Maalaustaide', 'Kivipaino eli litografia'], ['Piirustuslevy', 'Digitaalikuvaus']] },
  '8_110': { q: 'Minkä tutkimusmenetelmän hollantilainen Willem Einthoven kehitti 1900-luvun alussa sydämen sähköisen toiminnan tutkimiseen?',
    o: [['Stetoskoopin', 'Stetoskooppikuuntelun'], ['Röntgenlaitteen', 'Röntgenkuvauksen'], ['Magneettikuvauslaitteen', 'Magneettikuvauksen']] },
  '9_94': { q: 'Mihin 1970–1990-luvuilla rakennettua GPS-satelliittipaikannusjärjestelmää käytetään?' },
  '9_102': { q: 'Millä 1970-luvulla kehitetyllä menetelmällä kehon sisäosia voidaan kuvata ilman röntgensäteitä voimakkaan magneetin avulla?' },
  '6_42': { e: ['noin 4000 vuotta eaa.', 'noin 4000 eaa.'] },
  '9_40': { e: ['ettei keksintöä patentoida', 'ettei keksintöä patentoitaisi'] },
  '6_middle_06': { q: 'Mikä oli keskiajan loppupuolella suosittu kirkkoarkkitehtuurin tyyli, jolle olivat tyypillisiä suippokaaret ja isot lasimaalaukset?',
    o: [['Kivikauden pyörömuotoilu', 'Romaaninen tyyli']] },
  '6_antiquity_07': { o: [['Lasi ja muovi', 'Hiekka ja suola']] },
  '6_52': { o: [['Kelkka-auto', 'Potkukelkka'], ['Lumikengät metallista', 'Moottorikelkka']] },
  '8_71': { o: [['Nokia Air', 'Ilmailu-Suomi']] },
  '9_75': { o: [['Disney ja Fazer', 'Sony ja Nintendo']] },
  '9_86': { o: [['Hiiri Mikki', 'Kissa Félicette']] },
  '9_84': { o: [['Höyrykattila', 'Nikkelikadmiumakku']] },
  '9_111': { o: [['Penisilliini', 'Influenssarokote kananmunissa']] },
};

const file = path.join(process.cwd(), 'src', 'data', 'questions.json');
const data = JSON.parse(fs.readFileSync(file, 'utf8'));
const all = Object.values(data.history).flat();
const problems = [];
for (const [id, f] of Object.entries(fixes)) {
  const x = all.find((q) => q.id === `hist_${id}`);
  if (!x) { problems.push(`${id}: ei löydy`); continue; }
  if (f.q) x.question = f.q;
  for (const [from, to] of f.o ?? []) {
    const i = x.options.indexOf(from);
    if (i < 0) problems.push(`${id}: vaihtoehtoa "${from}" ei löydy`); else x.options[i] = to;
  }
  if (f.c) {
    const i = x.options.indexOf(x.correct);
    if (i >= 0) x.options[i] = f.c;
    x.correct = f.c;
  }
  if (typeof f.e === 'string') x.explanation = f.e;
  else if (f.e) {
    if (!x.explanation.includes(f.e[0])) problems.push(`${id}: selityksestä ei löydy "${f.e[0]}"`);
    x.explanation = x.explanation.replace(f.e[0], f.e[1]);
  }
}
fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
console.log(problems.length ? problems.join('\n') : `✓ ${Object.keys(fixes).length} kysymystä korjattu`);
