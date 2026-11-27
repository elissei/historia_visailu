// Kertakäyttöinen: lisää 7. luokan kysymykset questions.json-tiedostoon (ohittaa jo olemassa olevat id:t)
import fs from 'fs';
import path from 'path';

const q = (id, question, correct, wrong, explanation, imageAlt) => ({
  id: `hist_7_${id}`,
  question,
  options: [correct, ...wrong],
  correct,
  ...(imageAlt ? { imageAlt } : {}),
  explanation,
});

const grade7 = [
  // Valistus ja vallankumoukset
  q('03', 'Mikä 1700-luvun aatesuunta korosti järjen käyttöä, tiedettä ja ihmisten tasa-arvoa?', 'Valistus', ['Romantiikka', 'Feodalismi', 'Keskiaika'],
    'Valistusajattelijat uskoivat, että järjen ja tieteen avulla yhteiskuntaa voidaan parantaa. Aatteet vaikuttivat myöhemmin vallankumouksiin.'),
  q('04', 'Kuka ranskalainen ajattelija esitti, että valtiovalta tulee jakaa lainsäädäntö-, toimeenpano- ja tuomiovaltaan?', 'Montesquieu', ['Napoleon Bonaparte', 'Ludvig XVI', 'Kristoffer Kolumbus'],
    'Montesquieun vallan kolmijako-oppi on edelleen monen demokratian, myös Suomen, perusta.'),
  q('05', 'Minä vuonna Pohjois-Amerikan siirtokunnat julistautuivat itsenäisiksi Isosta-Britanniasta?', '1776', ['1492', '1789', '1917'],
    'Itsenäisyysjulistus hyväksyttiin 4. heinäkuuta 1776. Päivää juhlitaan yhä Yhdysvaltain kansallispäivänä.'),
  q('06', 'Kuka oli Yhdysvaltain ensimmäinen presidentti?', 'George Washington', ['Abraham Lincoln', 'Thomas Edison', 'Benjamin Franklin'],
    'George Washington johti siirtokuntien armeijaa itsenäisyyssodassa ja valittiin presidentiksi vuonna 1789.'),
  q('07', 'Minkä pariisilaisen vankilalinnoituksen valtaus 14. heinäkuuta 1789 aloitti Ranskan vallankumouksen?', 'Bastiljin', ['Lontoon Towerin', 'Kremlin', 'Kolosseumin'],
    'Bastilji oli kuninkaanvallan symboli. Sen valtauspäivä on nykyään Ranskan kansallispäivä.'),
  q('08', 'Mikä oli Ranskan vallankumouksen tunnettu iskulause?', 'Vapaus, veljeys, tasa-arvo', ['Leipää ja sirkushuveja', 'Jumala, kuningas, isänmaa', 'Yksi kaikkien, kaikki yhden puolesta'],
    'Iskulause kiteytti vallankumouksen tavoitteet: kansalaisten vapauden, yhteisvastuun ja tasa-arvon lain edessä.'),
  q('09', 'Mikä Ranskan kuningas teloitettiin giljotiinilla vuonna 1793?', 'Ludvig XVI', ['Ludvig XIV', 'Kaarle Suuri', 'Napoleon Bonaparte'],
    'Ludvig XVI tuomittiin maanpetoksesta, ja Ranskasta tuli tasavalta.'),
  q('10', 'Kuka ranskalainen kenraali kruunasi itsensä keisariksi vuonna 1804?', 'Napoleon Bonaparte', ['Ludvig XVI', 'Otto von Bismarck', 'Aleksanteri I'],
    'Napoleon valloitti suuren osan Euroopasta. Hänen sotansa vaikuttivat myös Suomeen, sillä Suomen sota liittyi niihin.'),
  q('11', 'Missä taistelussa Napoleon kärsi lopullisen tappionsa vuonna 1815?', 'Waterloossa', ['Hastingsissa', 'Poltavassa', 'Verdunissa'],
    'Waterloon taistelu nykyisessä Belgiassa päätti Napoleonin vallan, ja hänet karkotettiin Saint Helenan saarelle.'),
  q('12', 'Mitä Yhdysvaltain sisällissodan (1861–1865) jälkeen lakkautettiin koko maassa?', 'Orjuus', ['Presidentin virka', 'Rautatiet', 'Kouluopetus'],
    'Pohjoisvaltiot voittivat sodan, ja orjuus kiellettiin perustuslain muutoksella vuonna 1865. Presidenttinä oli Abraham Lincoln.'),

  // Teollistuminen ja yhteiskunnan muutos
  q('13', 'Mistä maasta teollinen vallankumous lähti liikkeelle 1700-luvulla?', 'Isosta-Britanniasta', ['Suomesta', 'Japanista', 'Brasiliasta'],
    'Isossa-Britanniassa oli runsaasti hiiltä ja rautaa, laajaa kauppaa ja pääomaa, joten tehtaat syntyivät sinne ensimmäisinä.'),
  q('14', 'Mikä teollisuudenala koneellistui ensimmäisenä teollisen vallankumouksen alussa?', 'Tekstiiliteollisuus', ['Autoteollisuus', 'Elektroniikkateollisuus', 'Lentokoneteollisuus'],
    'Kehruu- ja kutomakoneet tekivät puuvillakankaan valmistamisesta moninkertaisesti nopeampaa kuin käsityönä.'),
  q('15', 'Kuka skotlantilainen keksijä paransi höyrykonetta 1700-luvun lopulla niin, että se sopi tehtaiden voimanlähteeksi?', 'James Watt', ['Johannes Gutenberg', 'Isaac Newton', 'Leonardo da Vinci'],
    'Wattin höyrykone kulutti vähemmän polttoainetta, ja sillä voitiin pyörittää tehtaiden koneita. Tehon yksikkö watti on nimetty hänen mukaansa.'),
  q('16', 'Millaisia olivat tehdastyöläisten olot 1800-luvun alussa?', 'Työpäivät olivat pitkiä ja myös lapset tekivät töitä', ['Työviikko oli neljäpäiväinen', 'Kaikilla oli pitkä palkallinen loma', 'Tehtaat olivat turvallisia ja siistejä'],
    'Työpäivät saattoivat kestää 12–16 tuntia, ja pieniäkin lapsia työskenteli tehtaissa. Lait alkoivat vähitellen rajoittaa lapsityötä.'),
  q('17', 'Miten työläiset alkoivat parantaa asemaansa 1800-luvulla?', 'Perustamalla ammattiyhdistyksiä ja lakkoilemalla', ['Muuttamalla linnoihin', 'Ryhtymällä ritareiksi', 'Kieltäytymällä kaikesta palkasta'],
    'Työväenliike vaati lyhyempää työaikaa, parempaa palkkaa ja äänioikeutta. Yhdessä toimiminen antoi työläisille neuvotteluvoimaa.'),
  q('18', 'Kuka kirjoitti yhdessä Friedrich Engelsin kanssa Kommunistisen manifestin vuonna 1848?', 'Karl Marx', ['Adam Smith', 'Charles Darwin', 'Otto von Bismarck'],
    'Marx arvosteli kapitalismia ja ennusti työläisten nousevan vallankumoukseen. Hänen ajatuksensa vaikuttivat suuresti 1900-luvun historiaan.'),
  q('19', 'Kuka luonnontieteilijä esitti evoluutioteorian kirjassaan Lajien synty vuonna 1859?', 'Charles Darwin', ['Galileo Galilei', 'Karl Marx', 'James Watt'],
    'Darwinin mukaan lajit muuttuvat vähitellen luonnonvalinnan kautta. Teoria herätti aikanaan kiivasta keskustelua.'),

  // Kansallisuusaate ja imperialismi
  q('20', 'Mitä kansallisuusaate eli nationalismi 1800-luvulla tarkoitti?', 'Ajatusta, että jokaisella kansalla tulisi olla oma valtio, kieli ja kulttuuri', ['Ajatusta, että kaikkien valtioiden pitäisi yhdistyä', 'Kuninkaan jumalallista valtaa', 'Maanviljelyn kieltämistä'],
    'Kansallisuusaate yhdisti ihmisiä yhteisen kielen, historian ja kulttuurin ympärille. Se johti esimerkiksi Italian ja Saksan yhdistymiseen.'),
  q('21', 'Kuka Preussin pääministeri yhdisti Saksan keisarikunnaksi vuonna 1871?', 'Otto von Bismarck', ['Giuseppe Garibaldi', 'Napoleon Bonaparte', 'Karl Marx'],
    'Bismarckia kutsuttiin "rautakansleriksi". Hän yhdisti Saksan sotien ja taitavan diplomatian avulla.'),
  q('22', 'Kuka vapaustaistelija johti punapaitoja Italian yhdistämisessä 1800-luvulla?', 'Giuseppe Garibaldi', ['Otto von Bismarck', 'Leonardo da Vinci', 'Julius Caesar'],
    'Garibaldin joukot valtasivat Sisilian ja Etelä-Italian, ja Italian kuningaskunta perustettiin vuonna 1861.'),
  q('23', 'Mitä Ison-Britannian siirtomaata kutsuttiin imperiumin kruununjalokiveksi?', 'Intiaa', ['Kanadaa', 'Australiaa', 'Egyptiä'],
    'Intia oli väkirikas ja tuotti Britannialle paljon vaurautta, esimerkiksi puuvillaa ja teetä. Se itsenäistyi vuonna 1947.', 'Maapallo, jolle on pystytetty siirtomaavaltojen lippuja'),
  q('24', 'Missä kaupungissa Euroopan suurvallat sopivat vuosina 1884–1885 Afrikan jakamisesta keskenään?', 'Berliinissä', ['Helsingissä', 'Roomassa', 'Kairossa'],
    'Berliinin konferenssissa afrikkalaisia ei kuultu lainkaan. Rajat vedettiin usein viivoittimella kansojen ja heimojen yli.', 'Maapallo, jolle on pystytetty siirtomaavaltojen lippuja'),

  // Suomi autonomian aikana
  q('25', 'Mikä Suomen ensimmäinen rautatie avattiin vuonna 1862?', 'Helsinki–Hämeenlinna', ['Turku–Tampere', 'Oulu–Rovaniemi', 'Helsinki–Pietari'],
    'Ensimmäinen rata oli noin 100 kilometriä pitkä. Rautatiet nopeuttivat liikkumista ja edistivät teollisuuden kasvua.', 'Höyryveturi kiskoilla'),
  q('26', 'Minä vuonna Suomi sai oman rahan, markan?', '1860', ['1809', '1917', '2002'],
    'Oma raha vahvisti Suomen asemaa erillisenä osana Venäjän keisarikuntaa. Markka oli käytössä euroon asti, vuoteen 2002.'),
  q('27', 'Kuka keisari antoi vuonna 1863 kieliasetuksen, jonka mukaan suomesta tuli ruotsin rinnalle virallinen kieli?', 'Aleksanteri II', ['Aleksanteri I', 'Nikolai II', 'Pietari Suuri'],
    'Aleksanteri II oli suomalaisten keskuudessa pidetty hallitsija. Hänen patsaansa seisoo Helsingin Senaatintorilla.'),
  q('28', 'Ketä kutsutaan suomalaisen kansakoulun isäksi?', 'Uno Cygnaeus', ['Elias Lönnrot', 'J. L. Runeberg', 'Mikael Agricola'],
    'Cygnaeus suunnitteli kansakoulujärjestelmän, jossa opetettiin myös käsitöitä. Kansakouluasetus annettiin vuonna 1866.'),
  q('29', 'Mitkä vuodet tunnetaan Suomen suurina nälkävuosina, jolloin kymmeniätuhansia ihmisiä kuoli?', '1866–1868', ['1918–1920', '1700–1702', '1939–1940'],
    'Katovuodet ja kylmät säät tuhosivat sadon. Nälkään ja tauteihin kuoli arviolta yli 100 000 ihmistä.'),
  q('30', 'Mikä torppari oli?', 'Vuokraviljelijä, joka maksoi vuokransa usein tekemällä töitä talolle', ['Kaupungin pormestari', 'Kirkon pappi', 'Laivan kapteeni'],
    'Torpparit viljelivät talon maata omassa torpassaan. Torpparikysymys ratkaistiin vasta itsenäisessä Suomessa vuonna 1918, kun torppia sai lunastaa omiksi.'),
  q('31', 'Mihin suuri osa suomalaisista siirtolaisista muutti 1800-luvun lopulla ja 1900-luvun alussa?', 'Pohjois-Amerikkaan', ['Australiaan', 'Japaniin', 'Etelämantereelle'],
    'Noin 300 000 suomalaista muutti Yhdysvaltoihin ja Kanadaan työn ja paremman elämän perässä.', 'Purjelaiva satamassa'),
  q('32', 'Kuka taiteilija maalasi Kalevala-aiheisia teoksia, kuten Sammon puolustuksen?', 'Akseli Gallen-Kallela', ['Albert Edelfelt', 'Leonardo da Vinci', 'Helene Schjerfbeck'],
    'Gallen-Kallela oli kansallisromantiikan tärkeimpiä taiteilijoita. Hän kuvasi Kalevalan sankareita voimakkain värein.', 'Kantele'),
  q('33', 'Mikä vuonna 1899 annettu asiakirja aloitti ensimmäisen sortokauden?', 'Helmikuun manifesti', ['Itsenäisyysjulistus', 'Kalevala', 'Haminan rauhansopimus'],
    'Manifestin mukaan Venäjän lait saattoivat koskea Suomea ilman Suomen omien valtiopäivien hyväksyntää. Suomalaiset kokivat sen laittomaksi.', 'Asiakirja, sinetti ja sulkakynä'),
  q('34', 'Mikä oli vuonna 1899 kerätty suuri adressi?', 'Keisarille viety vetoomus, jossa oli yli 500 000 nimeä', ['Uusi suomalainen sanomalehti', 'Suomen ensimmäinen kirja', 'Rautatien rakennussuunnitelma'],
    'Nimiä kerättiin kahdessa viikossa ympäri maata hiihtäen ja kävellen. Keisari Nikolai II ei kuitenkaan ottanut lähetystöä vastaan.', 'Asiakirja, sinetti ja sulkakynä'),
  q('35', 'Mikä vuonna 1905 tapahtunut koko maan kattava lakko johti eduskuntauudistukseen?', 'Suurlakko', ['Ranskan vallankumous', 'Talvisota', 'Bastiljin valtaus'],
    'Suurlakon aikana Suomessa pysähtyi lähes kaikki. Lakko pakotti keisarin myöntymään uudistuksiin.'),
  q('36', 'Minä vuonna suomalaiset naiset saivat äänioikeuden ja oikeuden asettua ehdolle vaaleissa ensimmäisinä Euroopassa?', '1906', ['1809', '1863', '1945'],
    'Vuoden 1906 eduskuntauudistuksessa kaikki aikuiset saivat yhtäläisen äänioikeuden. Vuonna 1907 eduskuntaan valittiin 19 naista.', 'Kansalaiset äänestävät kädet ylhäällä'),
  q('37', 'Kuinka monesta säädystä vanhat valtiopäivät koostuivat ennen vuoden 1906 eduskuntauudistusta?', 'Neljästä', ['Kahdesta', 'Kymmenestä', 'Yhdestä'],
    'Säätyjä olivat aatelisto, papisto, porvaristo ja talonpojat. Suurella osalla kansasta, kuten torppareilla ja työläisillä, ei ollut edustusta.'),

  // Ensimmäinen maailmansota ja vuosi 1917
  q('38', 'Minkä tapahtuman Sarajevossa kesäkuussa 1914 katsotaan laukaisseen ensimmäisen maailmansodan?', 'Itävalta-Unkarin kruununperillisen murhan', ['Berliinin muurin murtumisen', 'Kuninkaan kruunajaisten', 'Suuren tulipalon'],
    'Arkkiherttua Frans Ferdinandin murha johti sodanjulistuksiin, ja liittosuhteiden vuoksi suurvallat vetäytyivät sotaan yksi toisensa jälkeen.'),
  q('39', 'Millaista sodankäyntiä ensimmäisen maailmansodan länsirintamalla tyypillisesti käytiin?', 'Juoksuhautasotaa', ['Ritarien kaksintaisteluja', 'Pelkkää merisotaa', 'Taisteluja jousilla ja nuolilla'],
    'Sotilaat kaivautuivat pitkiin juoksuhautoihin. Rintamalinjat liikkuivat vuosien ajan vain vähän, vaikka taisteluissa kuoli miljoonia.'),
  q('40', 'Kuka johti bolševikkeja, jotka nousivat valtaan Venäjällä lokakuun vallankumouksessa 1917?', 'Vladimir Lenin', ['Nikolai II', 'Aleksanteri II', 'Napoleon Bonaparte'],
    'Bolševikit perustivat myöhemmin Neuvostoliiton. Venäjän sekasorto antoi Suomelle tilaisuuden julistautua itsenäiseksi.'),
  q('41', 'Minä päivänä Suomen eduskunta hyväksyi itsenäisyysjulistuksen?', '6. joulukuuta 1917', ['1. toukokuuta 1905', '14. heinäkuuta 1789', '29. maaliskuuta 1809'],
    'Itsenäisyysjulistuksen hyväksymispäivää juhlitaan Suomen itsenäisyyspäivänä. Neuvosto-Venäjä tunnusti itsenäisyyden 31.12.1917.'),
];

// Kysymys -> olemassa oleva kuva, kun aihe sopii
export const grade7Images = {
  hist_7_13: 'hist_6_ind_01', hist_7_14: 'hist_6_ind_01', hist_7_15: 'hist_6_ind_01',
  hist_7_16: 'hist_6_ind_03', hist_7_17: 'hist_6_ind_03',
  hist_7_23: 'hist_6_39', hist_7_24: 'hist_6_39',
  hist_7_25: 'hist_6_ind_02', hist_7_31: 'hist_6_18', hist_7_32: 'hist_6_35',
  hist_7_33: 'hist_6_40', hist_7_34: 'hist_6_40', hist_7_36: 'hist_6_07',
};

if (process.argv[1].endsWith('add-grade7.mjs')) {
  const file = path.join(process.cwd(), 'src', 'data', 'questions.json');
  const text = fs.readFileSync(file, 'utf8');
  const data = JSON.parse(text);
  const existing = new Set(data.history['7'].map((x) => x.id));
  const added = grade7.filter((x) => !existing.has(x.id));
  const arr = [...data.history['7'], ...added];

  // Korvaa vain "7"-taulukko tekstissä, jotta muun tiedoston muotoilu säilyy
  const start = text.indexOf('"7": [');
  let depth = 0, end = -1;
  for (let i = text.indexOf('[', start); i < text.length; i++) {
    if (text[i] === '[') depth++;
    if (text[i] === ']' && --depth === 0) { end = i + 1; break; }
  }
  const indent = '    ';
  const body = JSON.stringify(arr, null, 2).split('\n').map((l, i) => (i === 0 ? l : indent + l)).join('\n');
  const out = text.slice(0, start) + '"7": ' + body + text.slice(end);
  JSON.parse(out);
  fs.writeFileSync(file, out);
  console.log(`Lisätty ${added.length} kysymystä, 7. luokalla nyt ${arr.length}`);
}
