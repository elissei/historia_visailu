// Kertakäyttöinen: lisää 6. ja 7. luokalle lisää kysymyksiä (ohittaa jo olemassa olevat id:t)
// Käyttö: node scripts/add-more-6-7.mjs && node scripts/build-images.mjs
import fs from 'fs';
import path from 'path';

const q = (grade) => (id, question, correct, wrong, explanation) => ({
  id: `hist_${grade}_${id}`,
  question,
  options: [correct, ...wrong],
  correct,
  explanation,
});
const q6 = q(6);
const q7 = q(7);

const grade6 = [
  // Esihistoria ja muinaiset kulttuurit
  q6('42', 'Minkä Suomen kivikauden kulttuurin nimi tulee saviastioiden kuviosta, joka painettiin astiaan kampaa muistuttavalla välineellä?', 'Kampakeraaminen kulttuuri', ['Nuorakeraaminen kulttuuri', 'Pronssikulttuuri', 'Viikinkikulttuuri'],
    'Kampakeraamisen kulttuurin ihmiset elivät Suomessa noin 4000 vuotta eaa. Heidän saviastioitaan löytyy yhä muinaisten asuinpaikkojen kaivauksista.'),
  q6('43', 'Mikä oli muinaisen Egyptin kuvamerkeistä koostuva kirjoitusjärjestelmä?', 'Hieroglyfit', ['Nuolenpääkirjoitus', 'Riimut', 'Latinalaiset aakkoset'],
    'Hieroglyfejä kirjoitettiin temppelien seiniin ja papyrukselle. Ne opittiin lukemaan uudelleen vasta 1820-luvulla Rosettan kiven avulla.'),
  q6('44', 'Mikä kirjoitusjärjestelmä kehitettiin Mesopotamiassa painamalla merkkejä pehmeisiin savitauluihin?', 'Nuolenpääkirjoitus', ['Hieroglyfit', 'Kiinalaiset kirjoitusmerkit', 'Riimut'],
    'Sumerilaiset kehittivät nuolenpääkirjoituksen noin 3200 eaa. Aluksi sillä kirjattiin muistiin esimerkiksi viljavarastoja ja kauppaa.'),
  q6('45', 'Kenen uskottiin olevan antiikin kreikkalaisten jumalten kuningas, joka asui Olymposvuorella?', 'Zeus', ['Jupiter', 'Odin', 'Ra'],
    'Zeus hallitsi taivasta ja salamoita. Roomalaisilla vastaava jumala oli Jupiter, ja olympialaiset järjestettiin Zeuksen kunniaksi.'),
  q6('46', 'Kuka oli Rooman ensimmäinen keisari?', 'Augustus', ['Julius Caesar', 'Nero', 'Konstantinus Suuri'],
    'Augustus nousi valtaan vuonna 27 eaa. Hänen isoenonsa Julius Caesar oli mahtava diktaattori, mutta ei keisari.'),
  q6('47', 'Mikä uskonto levisi Rooman valtakunnassa vainoista huolimatta ja tuli lopulta sen valtionuskonnoksi?', 'Kristinusko', ['Buddhalaisuus', 'Islam', 'Muinaisnorjalainen usko'],
    'Kristittyjä vainottiin aluksi, mutta vuonna 380 kristinuskosta tuli Rooman valtionuskonto. Varhaiset kristityt käyttivät tunnuksenaan kalaa.'),

  // Keskiaika
  q6('48', 'Mistä viikingit olivat pääosin kotoisin?', 'Skandinaviasta', ['Italiasta', 'Pohjois-Afrikasta', 'Espanjasta'],
    'Viikingit tulivat nykyisen Norjan, Ruotsin ja Tanskan alueilta. He olivat ryöstöretkeilijöitä mutta myös kauppiaita ja uudisasukkaita.'),
  q6('49', 'Mitä Pyhälle maalle 1000–1200-luvuilla tehtyjä sotaretkiä kutsutaan?', 'Ristiretkiksi', ['Löytöretkiksi', 'Viikinkiretkiksi', 'Pyhiinvaellusmatkoiksi'],
    'Ristiretkien tavoitteena oli vallata Jerusalem ja Pyhä maa kristityille. Retket lisäsivät myös kauppaa ja kulttuurien kohtaamisia.'),
  q6('50', 'Mikä keskiaikainen linna perustettiin vuonna 1475 saarelle nykyisen Savonlinnan kohdalle?', 'Olavinlinna', ['Turun linna', 'Hämeen linna', 'Raaseporin linna'],
    'Olavinlinna rakennettiin puolustamaan Ruotsin itärajaa. Nykyään linnassa järjestetään kuuluisat oopperajuhlat.'),

  // Löytöretket ja uuden ajan alku
  q6('21', 'Kuka purjehti vuonna 1492 Espanjan kuninkaallisen parin tukemana Atlantin yli Amerikkaan?', 'Kristoffer Kolumbus', ['Vasco da Gama', 'Leif Eriksson', 'James Cook'],
    'Kolumbus luuli päässeensä Intiaan, minkä vuoksi Amerikan alkuperäisasukkaita alettiin kutsua intiaaneiksi.'),
  q6('22', 'Kuka portugalilainen löytöretkeilijä löysi meritien Eurooppasta Intiaan Afrikan eteläkärjen ympäri vuonna 1498?', 'Vasco da Gama', ['Kristoffer Kolumbus', 'Marco Polo', 'Ferdinand Magellan'],
    'Meritie Intiaan toi mausteet Eurooppaan ilman välikäsiä. Portugalista tuli rikas kauppamahti.'),
  q6('23', 'Kenen johtama retkikunta purjehti ensimmäisenä maapallon ympäri vuosina 1519–1522?', 'Ferdinand Magellanin', ['Kristoffer Kolumbuksen', 'Vasco da Gaman', 'Leif Erikssonin'],
    'Magellan itse kuoli matkalla Filippiineillä, mutta osa miehistöstä palasi Espanjaan. Matka todisti, että Maa on pallo.'),
  q6('24', 'Kuka saksalainen munkki arvosteli katolista kirkkoa 95 teesillään vuonna 1517?', 'Martti Luther', ['Mikael Agricola', 'Johannes Gutenberg', 'Leonardo da Vinci'],
    'Luther vastusti erityisesti anekauppaa eli syntien anteeksiannon myymistä. Hänen mukaansa ihminen pelastuu uskon kautta.'),
  q6('25', 'Mitä Martti Lutherin aloittamaa kirkon uudistusliikettä kutsutaan?', 'Uskonpuhdistukseksi', ['Renessanssiksi', 'Valistukseksi', 'Ristiretkeksi'],
    'Uskonpuhdistus jakoi läntisen kristikunnan katolisiin ja protestanttisiin maihin. Suomesta tuli luterilainen Ruotsin mukana.'),
  q6('26', 'Ketä kutsutaan suomen kirjakielen isäksi, koska hän kirjoitti ensimmäisen suomenkielisen aapisen?', 'Mikael Agricola', ['Elias Lönnrot', 'J. V. Snellman', 'Aleksis Kivi'],
    'Agricolan aapinen ilmestyi noin vuonna 1543 ja Uuden testamentin suomennos 1548. Liputuspäivä 9.4. on Agricolan ja suomen kielen päivä.'),
  q6('27', 'Kuka Ruotsin kuningas toteutti uskonpuhdistuksen ja perusti Helsingin vuonna 1550?', 'Kustaa Vaasa', ['Kustaa II Aadolf', 'Kaarle XII', 'Aleksanteri I'],
    'Kustaa Vaasa halusi Helsingistä kilpailijan Tallinnalle Itämeren kaupassa. Uskonpuhdistuksessa kirkon omaisuus siirtyi kruunulle.'),

  // Ruotsin suurvalta-aika ja 1700-luku
  q6('28', 'Millä nimellä tunnettiin kolmikymmenvuotisessa sodassa taistelleet suomalaiset ratsumiehet?', 'Hakkapeliitat', ['Jääkärit', 'Viikingit', 'Ritarit'],
    'Nimi tulee heidän taisteluhuudostaan "hakkaa päälle". Kolmikymmenvuotinen sota käytiin vuosina 1618–1648, ja sen jälkeen Ruotsi oli suurvalta.'),
  q6('29', 'Mitä Venäjän miehitystä Suomessa suuren Pohjan sodan aikana vuosina 1713–1721 kutsutaan?', 'Isovihaksi', ['Pikkuvihaksi', 'Sortokaudeksi', 'Nälkävuosiksi'],
    'Isovihan aikana monia suomalaisia surmattiin tai vietiin orjiksi. Miehitys päättyi Uudenkaupungin rauhaan 1721.'),
  q6('30', 'Mikä Suomen ensimmäinen yliopisto perustettiin vuonna 1640?', 'Turun akatemia', ['Helsingin yliopisto', 'Oulun yliopisto', 'Uppsalan yliopisto'],
    'Turun akatemia perustettiin kenraalikuvernööri Pietari Brahen aikana. Turun palon jälkeen se siirrettiin Helsinkiin ja on nykyään Helsingin yliopisto.'),
  q6('41', 'Mikä merilinnoitus alettiin rakentaa Helsingin edustalle vuonna 1748 Ruotsin itärajan suojaksi?', 'Viapori eli Suomenlinna', ['Olavinlinna', 'Kastelholma', 'Bastilji'],
    'Viaporia rakennettiin Augustin Ehrensvärdin johdolla. Nykyään Suomenlinna kuuluu Unescon maailmanperintökohteisiin.'),
];

const grade7 = [
  // Yksinvalta
  q7('42', 'Mikä ranskalainen kuningas tunnettiin Aurinkokuninkaana ja rakennutti Versailles’n loistolinnan?', 'Ludvig XIV', ['Ludvig XVI', 'Napoleon Bonaparte', 'Kaarle Suuri'],
    'Ludvig XIV hallitsi yli 70 vuotta (1643–1715). Versailles’n palatsi oli hänen valtansa ja Ranskan loiston näyteikkuna.'),
  q7('43', 'Mitä hallitsijan rajatonta valtaa, joka ei ollut sidottu kansan tahtoon, kutsuttiin 1600–1700-luvuilla?', 'Yksinvallaksi eli absolutismiksi', ['Demokratiaksi', 'Vallan kolmijaoksi', 'Parlamentarismiksi'],
    'Yksinvaltias sääti lait, keräsi verot ja johti armeijaa. Hallitsijan uskottiin saaneen valtansa Jumalalta.'),
  q7('44', 'Kuka Venäjän tsaari perusti Pietarin kaupungin vuonna 1703 ja uudisti Venäjää länsimaiseen suuntaan?', 'Pietari Suuri', ['Nikolai II', 'Aleksanteri I', 'Iivana Julma'],
    'Pietari Suuri voitti Ruotsin suuressa Pohjan sodassa. Pietarista tuli Venäjän uusi pääkaupunki ja "ikkuna Eurooppaan".'),
  q7('45', 'Mikä Ranskan vallankumouksen aikana vuonna 1789 hyväksytty asiakirja julisti ihmisten syntyvän vapaina ja tasa-arvoisina?', 'Ihmis- ja kansalaisoikeuksien julistus', ['Helmikuun manifesti', 'Kommunistinen manifesti', 'Magna Carta'],
    'Julistus perustui valistuksen ajatuksiin. Se vaikutti myöhemmin YK:n ihmisoikeuksien julistukseen vuonna 1948.'),

  // Keksinnöt
  q7('46', 'Kuka sai vuonna 1876 patentin puhelimelle?', 'Alexander Graham Bell', ['Thomas Edison', 'James Watt', 'Henry Ford'],
    'Puhelin mullisti viestinnän, koska ääni kulki nyt sähköisesti johtoja pitkin. Suomeen ensimmäiset puhelimet tulivat jo 1877.'),
  q7('47', 'Kuka amerikkalainen tehtailija aloitti autojen liukuhihnatuotannon vuonna 1913?', 'Henry Ford', ['Karl Benz', 'Alexander Graham Bell', 'Wilbur Wright'],
    'Liukuhihna teki Ford T-mallista niin edullisen, että tavallisillakin perheillä oli varaa autoon.'),
  q7('48', 'Ketkä tekivät ensimmäisen moottorikäyttöisen lentokoneen ohjatun lennon vuonna 1903?', 'Wrightin veljekset', ['Montgolfierin veljekset', 'Grimmin veljekset', 'Lumièren veljekset'],
    'Orville ja Wilbur Wrightin ensimmäinen lento Kitty Hawkissa kesti vain 12 sekuntia. Montgolfierin veljekset puolestaan lennättivät kuumailmapalloja.'),

  // Suomi autonomian aikana
  q7('49', 'Mikä kaupunki määrättiin Suomen pääkaupungiksi vuonna 1812 Turun sijaan?', 'Helsinki', ['Tampere', 'Viipuri', 'Porvoo'],
    'Keisari Aleksanteri I halusi pääkaupungin lähemmäs Pietaria ja kauemmas Ruotsista. Helsingin keskusta rakennettiin uudelleen empiretyyliin.'),
  q7('50', 'Mikä suuronnettomuus tuhosi suurimman osan Turusta syksyllä 1827?', 'Turun palo', ['Maanjäristys', 'Tulva', 'Isoviha'],
    'Palon jälkeen myös yliopisto siirrettiin Turusta Helsinkiin vuonna 1828.'),
  q7('51', 'Mikä vuonna 1856 avattu kanava yhdisti Saimaan järvialueen Suomenlahteen?', 'Saimaan kanava', ['Suezin kanava', 'Panaman kanava', 'Keiteleen kanava'],
    'Saimaan kanava helpotti puutavaran ja muiden tuotteiden kuljettamista Itä-Suomesta maailmalle Viipurin kautta.'),
  q7('52', 'Kuka sävelsi Maamme-laulun, joka esitettiin ensimmäisen kerran ylioppilaiden kevätjuhlassa vuonna 1848?', 'Fredrik Pacius', ['Jean Sibelius', 'Johan Ludvig Runeberg', 'Elias Lönnrot'],
    'Maammen sanat kirjoitti J. L. Runeberg ja sävellyksen Fredrik Pacius. Siitä tuli vähitellen Suomen kansallislaulu.'),
  q7('53', 'Kuka oli Venäjän viimeinen keisari, jonka aikana Suomessa elettiin sortokausia ja joka luopui vallasta vuonna 1917?', 'Nikolai II', ['Aleksanteri II', 'Pietari Suuri', 'Vladimir Lenin'],
    'Nikolai II luopui vallasta maaliskuun vallankumouksessa 1917. Hänen aikanaan Suomen autonomiaa pyrittiin kaventamaan venäläistämisellä.'),
  q7('54', 'Kenet Eugen Schauman ampui Helsingissä vuonna 1904?', 'Kenraalikuvernööri Nikolai Bobrikovin', ['Keisari Nikolai II:n', 'J. V. Snellmanin', 'Keisari Aleksanteri II:n'],
    'Bobrikov oli ensimmäisen sortokauden venäläistämispolitiikan johtohahmo. Schauman ampui myös itsensä heti teon jälkeen.'),
  q7('55', 'Kuinka monta kansanedustajaa valittiin Suomen ensimmäiseen yksikamariseen eduskuntaan vuonna 1907?', '200', ['100', '50', '400'],
    'Eduskunnassa on ollut 200 kansanedustajaa vuodesta 1907 lähtien. Jo ensimmäisessä eduskunnassa istui 19 naista.'),

  // Ensimmäinen maailmansota
  q7('56', 'Mitkä maat taistelivat ensimmäisessä maailmansodassa Saksan rinnalla keskusvaltoina?', 'Itävalta-Unkari, Osmanien valtakunta ja Bulgaria', ['Ranska, Iso-Britannia ja Venäjä', 'Ruotsi, Norja ja Tanska', 'Yhdysvallat, Japani ja Italia'],
    'Keskusvaltoja vastaan taistelivat ympärysvallat, kuten Ranska, Iso-Britannia ja Venäjä. Yhdysvallat liittyi niiden puolelle vuonna 1917.'),
  q7('57', 'Missä maassa suomalaiset jääkärit saivat salaa sotilaskoulutuksen ensimmäisen maailmansodan aikana?', 'Saksassa', ['Ruotsissa', 'Venäjällä', 'Ranskassa'],
    'Noin 2000 suomalaista nuorta miestä lähti salaa Saksaan. Tavoitteena oli irrottaa Suomi Venäjästä, ja jääkärit palasivat Suomeen 1918.'),
];

// Kysymys -> olemassa oleva kuva, kun aihe on sama
export const moreImages = {
  hist_6_25: 'hist_6_24',
  hist_6_48: 'hist_6_middle_03',
  hist_7_50: 'hist_6_29',
  hist_7_56: 'hist_7_39',
  hist_7_57: 'hist_7_39',
};

export function insertGrade(text, grade, extra) {
  const data = JSON.parse(text);
  const existing = new Set(data.history[grade].map((x) => x.id));
  const added = extra.filter((x) => !existing.has(x.id));
  const num = (id) => Number(id.split('_').pop()) || 0;
  // Pidä numeroidut kysymykset järjestyksessä; nimetyt (esim. antiquity_01) jäävät paikoilleen loppuun
  const arr = [...data.history[grade], ...added].sort((a, b) => {
    const na = /^hist_\d_\d+$/.test(a.id), nb = /^hist_\d_\d+$/.test(b.id);
    if (na && nb) return num(a.id) - num(b.id);
    return na ? -1 : nb ? 1 : 0;
  });
  const start = text.indexOf(`"${grade}": [`);
  let depth = 0, end = -1;
  for (let i = text.indexOf('[', start); i < text.length; i++) {
    if (text[i] === '[') depth++;
    if (text[i] === ']' && --depth === 0) { end = i + 1; break; }
  }
  const body = JSON.stringify(arr, null, 2).split('\n').map((l, i) => (i === 0 ? l : '    ' + l)).join('\n');
  console.log(`${grade}. luokka: lisätty ${added.length}, yhteensä ${arr.length}`);
  return text.slice(0, start) + `"${grade}": ` + body + text.slice(end);
}

if (process.argv[1].endsWith('add-more-6-7.mjs')) {
  const file = path.join(process.cwd(), 'src', 'data', 'questions.json');
  let text = fs.readFileSync(file, 'utf8');
  text = insertGrade(text, '6', grade6);
  text = insertGrade(text, '7', grade7);
  JSON.parse(text);
  fs.writeFileSync(file, text);
}
