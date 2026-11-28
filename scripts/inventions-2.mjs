// Kertakäyttöinen: lisää 20 uutta keksintökysymystä jokaiselle luokalle (ei poista mitään).
// Käyttö: node scripts/inventions-2.mjs && node scripts/build-images.mjs
import fs from 'fs';
import path from 'path';

const q = (grade) => (id, question, correct, wrong, explanation) => ({
  id: `hist_${grade}_${id}`,
  question,
  options: [correct, ...wrong],
  correct,
  explanation,
});
const q6 = q(6), q7 = q(7), q8 = q(8), q9 = q(9);

// 6. luokka: esihistoriasta keskiajan loppuun
const grade6 = [
  q6('63', 'Millä kivikautisella vesikulkuneuvolla liikuttiin järvillä ja joilla, kun se oli koverrettu yhdestä puunrungosta?', 'Ruuhella', ['Höyrylaivalla', 'Kaljaasilla', 'Sukellusveneellä'],
    'Ruuhi tehtiin koverramalla paksu puunrunko ontoksi tulen ja kivityökalujen avulla. Suomesta on löydetty tuhansia vuosia vanhoja ruuhia.'),
  q6('64', 'Mikä Mesopotamiassa keksitty pyörivä laite helpotti saviastioiden muotoilua?', 'Dreija eli savenvalajan pyörä', ['Kangaspuut', 'Rukki', 'Vesimylly'],
    'Pyörivällä dreijalla astioista tuli tasaisempia ja niitä syntyi nopeammin kuin käsin muovaamalla.'),
  q6('65', 'Millä laitteella langoista kudotaan kangasta, ja sellaisia käytettiin jo kivikaudella?', 'Kangaspuilla', ['Rukilla', 'Dreijalla', 'Alasimella'],
    'Kangaspuissa pystylangat pidetään kireällä ja vaakalanka pujotetaan niiden lomitse. Rukilla taas kehrätään villasta lankaa.'),
  q6('66', 'Mikä läpinäkyvä materiaali valmistetaan kuumentamalla hiekkaa erittäin kuumaksi, ja sitä osattiin tehdä jo muinaisessa Mesopotamiassa?', 'Lasi', ['Muovi', 'Teräs', 'Kumi'],
    'Aluksi lasista tehtiin helmiä ja pieniä pulloja. Roomalaiset oppivat puhaltamaan lasia, jolloin lasiastioista tuli yleisempiä.'),
  q6('67', 'Millä muinaisella laitteella aika luettiin auringon luoman varjon paikasta?', 'Aurinkokellolla', ['Tiimalasilla', 'Heilurikellolla', 'Rannekellolla'],
    'Aurinkokellossa keppi tai piikki luo varjon, joka liikkuu päivän mittaan. Pilvisellä säällä ja yöllä se ei tietenkään toiminut.'),
  q6('68', 'Minkä kreikkalaisen mukaan on nimetty lause, jolla lasketaan suorakulmaisen kolmion sivujen pituuksia?', 'Pythagoraan', ['Arkhimedeen', 'Platonin', 'Homeroksen'],
    'Pythagoraan lauseen mukaan kateettien neliöiden summa on hypotenuusan neliö. Sitä käytetään yhä esimerkiksi rakentamisessa.'),
  q6('69', 'Mikä Aleksandrian satamaan noin 280 eaa. valmistunut rakennelma ohjasi laivoja valollaan ja oli yksi maailman seitsemästä ihmeestä?', 'Faroksen majakka', ['Rodoksen kolossi', 'Babylonin riippuvat puutarhat', 'Kheopsin pyramidi'],
    'Majakan huipulla paloi tuli, jonka valo näkyi kauas merelle. Monissa kielissä majakkaa tarkoittava sana tulee Faroksen nimestä, esimerkiksi ranskan phare.'),
  q6('70', 'Miten roomalaiset lämmittivät kylpylöitään ja huviloitaan?', 'Johtamalla kuumaa ilmaa lattian alle', ['Sähköpattereilla', 'Aurinkopaneeleilla', 'Kaukolämpöputkilla'],
    'Lattialämmitystä kutsuttiin hypokaustiksi. Uunin kuuma ilma kiersi pylväiden varassa olevan lattian alla ja seinien sisällä.'),
  q6('71', 'Minkä hienon kankaan kiinalaiset osasivat valmistaa perhostoukkien koteloista, ja sen mukaan nimettiin kuuluisa kauppareitti?', 'Silkin', ['Puuvillan', 'Villan', 'Pellavan'],
    'Kiinalaiset pitivät silkin valmistustaidon salaisuutena satoja vuosia. Silkkitie oli reittien verkosto, jota pitkin tavarat ja keksinnöt kulkivat Kiinasta Eurooppaan.'),
  q6('72', 'Mikä ohut, valkoinen ja kova keramiikka keksittiin Kiinassa, ja siitä tehdään yhä kahvikuppeja?', 'Posliini', ['Lasi', 'Pronssi', 'Alumiini'],
    'Posliini poltetaan hyvin kuumassa uunissa. Eurooppalaiset yrittivät satoja vuosia selvittää sen valmistustavan.'),
  q6('73', 'Mikä Aasiasta Eurooppaan levinnyt ratsastusvarusteiden keksintö auttoi ratsastajaa pysymään paremmin hevosen selässä?', 'Jalustimet', ['Kannukset', 'Hevosenkengät', 'Ratsastuskypärä'],
    'Jalustimet ovat satulasta roikkuvat astinlaudat, joihin jalat asetetaan. Niiden ansiosta ratsastaja pystyi seisomaan ja pitämään tasapainonsa.'),
  q6('74', 'Minkälainen kirja, jonka sivut on sidottu yhteen selkämyksestä, korvasi antiikin lopulla pitkät kirjakääröt?', 'Koodeksi eli nidottu kirja', ['Savitaulu', 'Sanomalehti', 'Vahataulu'],
    'Koodeksista oli helppo etsiä kohta selaamalla, kun kääröä piti kelata auki. Nykyiset kirjat ovat edelleen samaa muotoa.'),
  q6('75', 'Missä kaupungissa perustettiin vuonna 1088 Euroopan vanhin yhä toimiva yliopisto?', 'Bolognassa', ['Turussa', 'Tukholmassa', 'Madridissa'],
    'Keskiajan yliopistoissa opiskeltiin esimerkiksi lakia, lääketiedettä ja tähtitiedettä. Yliopistot levittivät tietoa ympäri Eurooppaa.'),
  q6('76', 'Mikä matematiikan ala sai nimensä 800-luvulla Bagdadissa työskennelleen oppineen al-Khwarizmin kirjasta?', 'Algebra', ['Geometria', 'Tilastotiede', 'Trigonometria'],
    'Algebrassa tuntemattomia lukuja merkitään kirjaimilla, kuten x. Al-Khwarizmin nimestä on peräisin myös sana algoritmi.'),
  q6('77', 'Mitä muinaiset babylonialaiset valmistivat jo tuhansia vuosia sitten keittämällä rasvaa ja tuhkaa yhdessä?', 'Saippuaa', ['Hammastahnaa', 'Hajuvettä', 'Liimaa'],
    'Saippua irrottaa rasvaa ja likaa. Aluksi sitä käytettiin villan ja kankaiden pesemiseen.'),
  q6('78', 'Millä kirjoitusvälineellä munkit kopioivat kirjoja keskiajan luostareissa?', 'Linnun sulasta tehdyllä kynällä ja musteella', ['Kuulakärkikynällä', 'Kirjoituskoneella', 'Liitutaululla'],
    'Sulkakynän kärki vuoltiin terävällä veitsellä. Kirjan kopioiminen käsin saattoi kestää kuukausia.'),
  q6('79', 'Mikä keskiajalla yleistynyt laite mittaa aikaa ohuen kaulan läpi valuvan hiekan avulla?', 'Tiimalasi', ['Aurinkokello', 'Kompassi', 'Lämpömittari'],
    'Tiimalasi toimi myös laivoissa, joissa aurinkokello ei keinunnan vuoksi toiminut. Sitä käännettiin aina hiekan valuttua loppuun.'),
  q6('80', 'Minkä Kiinassa keksityn laivan ohjauslaitteen eurooppalaiset ottivat käyttöön keskiajalla?', 'Perässä olevan peräsimen', ['Potkurin', 'Höyrykoneen', 'Kaikuluotaimen'],
    'Perään kiinnitetyllä peräsimellä isoakin laivaa oli helpompi ohjata kuin sivulla olevalla melalla. Se auttoi myöhemmin löytöretkillä.'),
  q6('81', 'Mikä oli Suomen vanhin saunatyyppi, jossa savu pääsi ulos vasta kiukaan lämmityksen jälkeen?', 'Savusauna', ['Sähkösauna', 'Infrapunasauna', 'Höyryhuone'],
    'Savusaunassa ei ole savupiippua, joten seinät nokeentuvat mustiksi. Saunaperinne on Suomessa tuhansia vuosia vanha.'),
  q6('82', 'Millä laskuvälineellä laskettiin muinoin siirtelemällä helmiä tai kiviä riveissä?', 'Abakuksella eli helmitaululla', ['Taskulaskimella', 'Laskutikulla', 'Mekaanisella laskukoneella'],
    'Abakusta käytettiin esimerkiksi Mesopotamiassa ja Kiinassa. Taitava käyttäjä laskee sillä yhä hyvin nopeasti.'),
];

// 7. luokka: 1500-luvulta 1800-luvun loppuun
const grade7 = [
  q7('88', 'Minkä kirjoitusvälineen syntyyn vaikutti Englannista 1500-luvulla löydetty suuri grafiittiesiintymä?', 'Lyijykynän', ['Kuulakärkikynän', 'Täytekynän', 'Liidun'],
    'Lyijykynässä ei ole lyijyä vaan grafiittia. Nimi tulee siitä, että grafiittia luultiin aluksi lyijyksi.'),
  q7('89', 'Minkä aiempaa paljon tarkemman kellon hollantilainen Christiaan Huygens rakensi vuonna 1656?', 'Heilurikellon', ['Rannekellon', 'Atomikellon', 'Aurinkokellon'],
    'Heiluri heilahtaa aina yhtä nopeasti, joten kello pysyi ajassa minuutin tarkkuudella vuorokaudessa. Aiemmat kellot saattoivat heittää jopa vartin.'),
  q7('90', 'Minkä koneen englantilainen James Hargreaves keksi 1760-luvulla langan kehräämiseen monella värttinällä yhtä aikaa?', 'Kehruu-Jennyn', ['Ompelukoneen', 'Höyryveturin', 'Kirjoituskoneen'],
    'Yksi työntekijä pystyi kehräämään kehruu-Jennyllä kerralla kahdeksan lankaa. Kone vauhditti tekstiiliteollisuuden koneellistumista.'),
  q7('91', 'Mikä mittajärjestelmä otettiin käyttöön Ranskassa 1790-luvulla, ja sitä käytetään nykyään lähes koko maailmassa?', 'Metrijärjestelmä', ['Kyynärä- ja tuumajärjestelmä', 'Virstajärjestelmä', 'Peninkulmajärjestelmä'],
    'Metrijärjestelmässä yksiköt ovat kymmenen kerrannaisia, mikä helpottaa laskemista. Aiemmin mitat vaihtelivat kaupungista toiseen.'),
  q7('92', 'Minkä lääkärin työvälineen ranskalainen René Laënnec keksi vuonna 1816 sydämen ja keuhkojen kuunteluun?', 'Stetoskoopin', ['Kuumemittarin', 'Röntgenlaitteen', 'Verenpainemittarin'],
    'Ensimmäinen stetoskooppi oli puinen putki. Nykyään lääkärit kantavat sitä kaulassaan.'),
  q7('93', 'Mikä arkinen keksintö tehtiin 1820-luvulla Englannissa, ja ruotsalaiset kehittivät siitä myöhemmin turvallisemman version?', 'Tulitikku', ['Taskulamppu', 'Sytytin', 'Kynttilä'],
    'Ruotsalainen turvatulitikku syttyy vain, kun sitä raapaistaan rasian kylkeen. Aiemmin tulen tekeminen vaati piikiveä ja tuluksia.'),
  q7('94', 'Mikä 1800-luvun puolivälissä yleistynyt kone nopeutti vaatteiden valmistusta kodeissa ja tehtaissa?', 'Ompelukone', ['Pesukone', 'Pölynimuri', 'Kehruu-Jenny'],
    'Käsin ommeltuun paitaan saattoi mennä yli kymmenen tuntia, ompelukoneella vain murto-osa siitä. Singer-yhtiön koneista tuli maailmankuuluja.'),
  q7('95', 'Kuka englantilainen matemaatikko kirjoitti 1840-luvulla Charles Babbagen suunnittelemalle laskukoneelle ohjeet, joita pidetään ensimmäisenä tietokoneohjelmana?', 'Ada Lovelace', ['Marie Curie', 'Florence Nightingale', 'Jane Austen'],
    'Babbagen konetta ei koskaan rakennettu valmiiksi, mutta Lovelace ymmärsi, että kone voisi käsitellä numeroiden lisäksi myös esimerkiksi musiikkia.'),
  q7('96', 'Mitä unkarilainen lääkäri Ignaz Semmelweis vaati 1840-luvulla lääkäreitä tekemään ennen kuin he hoitivat synnyttäviä äitejä?', 'Pesemään kätensä', ['Pukemaan valkoisen takin', 'Käyttämään hengityssuojainta', 'Avaamaan ikkunat'],
    'Käsienpesu vähensi äitien kuolemia jyrkästi. Silti monet lääkärit eivät aluksi uskoneet häntä, koska bakteereista ei vielä tiedetty.'),
  q7('97', 'Mitkä maanosat yhdistettiin ensimmäisen kerran pysyvästi vuonna 1866 meren pohjaan lasketulla lennätinkaapelilla?', 'Eurooppa ja Pohjois-Amerikka', ['Afrikka ja Australia', 'Aasia ja Etelä-Amerikka', 'Eurooppa ja Etelämanner'],
    'Ennen kaapelia viesti Atlantin yli kulki laivalla noin kymmenen päivää. Kaapelia pitkin se oli perillä muutamassa minuutissa.'),
  q7('98', 'Mikä vuonna 1869 avattu kanava yhdisti Välimeren ja Punaisenmeren?', 'Suezin kanava', ['Panaman kanava', 'Saimaan kanava', 'Kielin kanava'],
    'Kanavan ansiosta laivojen ei tarvinnut kiertää Afrikan eteläkärjen kautta Euroopasta Aasiaan. Matka lyheni tuhansia kilometrejä.'),
  q7('99', 'Mikä 1870-luvulla myyntiin tullut kone nopeutti tekstin tuottamista toimistoissa, ja siitä on peräisin QWERTY-näppäimistö?', 'Kirjoituskone', ['Puhelin', 'Lennätin', 'Painokone'],
    'Kirjoituskoneen näppäinten järjestys valittiin niin, etteivät koneen osat menisi helposti jumiin. Sama järjestys on yhä tietokoneissa.'),
  q7('100', 'Minkä koneen ruotsalainen Gustaf de Laval keksi 1870-luvun lopulla erottamaan kerman maidosta nopeasti?', 'Separaattorin eli kermanerottimen', ['Lypsykoneen', 'Jääkaapin', 'Pakastimen'],
    'Separaattori pyörii nopeasti, jolloin kevyempi kerma erottuu maidosta. Se vauhditti myös suomalaisten meijereiden voin valmistusta.'),
  q7('101', 'Missä kaupungissa avattiin vuonna 1863 maailman ensimmäinen maanalainen rautatie eli metro?', 'Lontoossa', ['Helsingissä', 'Pariisissa', 'New Yorkissa'],
    'Ensimmäiset metrojunat kulkivat höyryllä, joten tunneleissa oli savuista. Sähköjunat tulivat vasta myöhemmin.'),
  q7('102', 'Minkä keksinnön skotlantilainen John Dunlop teki vuonna 1888 tehdäkseen poikansa kolmipyöräisen pyörän mukavammaksi?', 'Ilmatäytteisen kumirenkaan', ['Polkupyörän vaihteet', 'Jalkajarrun', 'Polkupyörän ketjun'],
    'Ennen ilmarenkaita pyörissä oli kovat renkaat, joten kuoppaisilla teillä ajaminen tärisytti. Ilmarenkaita käytetään nyt myös autoissa.'),
  q7('103', 'Mikä pajunkuoresta löytyvän aineen pohjalta kehitetty kipulääke tuli myyntiin 1890-luvun lopulla?', 'Aspiriini', ['Penisilliini', 'Insuliini', 'Rokote'],
    'Jo muinaiset egyptiläiset käyttivät pajunkuorta kipuun. Saksalainen Bayer-yhtiö kehitti siitä vatsaystävällisemmän tabletin.'),
  q7('104', 'Mikä keksintö yleistyi 1800-luvulla kaupunkien kodeissa viemäreiden rakentamisen myötä ja paransi hygieniaa?', 'Vesivessa', ['Ulkohuussi', 'Savusauna', 'Kaivo'],
    'Viemärit ja puhdas vesijohtovesi vähensivät koleran kaltaisia tauteja. Vesivessat yleistyivät suomalaiskodeissa kuitenkin vasta 1900-luvulla.'),
  q7('105', 'Minkä laivojen rakentamisessa Suomi on nykyään maailman kärkeä, kun ensimmäiset niistä tehtiin 1800-luvun lopulla pitämään talvisatamat auki?', 'Jäänmurtajien', ['Sukellusveneiden', 'Lentotukialusten', 'Purjelaivojen'],
    'Jäänmurtaja nousee keulallaan jään päälle ja murskaa sen painollaan. Suurin osa maailman jäänmurtajista on suunniteltu Suomessa.'),
  q7('106', 'Kuka munkki selvitti 1860-luvulla herneillä tehdyillä kokeilla, miten ominaisuudet periytyvät vanhemmilta jälkeläisille?', 'Gregor Mendel', ['Charles Darwin', 'Louis Pasteur', 'Isaac Newton'],
    'Mendel risteytti tuhansia hernekasveja ja laski, miten esimerkiksi kukkien väri periytyi. Häntä pidetään perinnöllisyystieteen isänä.'),
  q7('107', 'Mikä moottorityyppi on nimetty sen 1890-luvulla kehittäneen saksalaisen insinöörin mukaan?', 'Dieselmoottori', ['Höyrykone', 'Sähkömoottori', 'Suihkumoottori'],
    'Dieselmoottorissa polttoaine syttyy puristuksen kuumentamassa ilmassa ilman sytytystulppaa. Sitä käytetään yhä rekoissa, laivoissa ja traktoreissa.'),
];

// 8. luokka: 1900–1950
const grade8 = [
  q8('100', 'Mikä keksintö syntyi noin vuonna 1908, kun amerikkalainen kauppias lähetti asiakkailleen näytteitä pienissä kangaspusseissa?', 'Teepussi', ['Kahvinkeitin', 'Pikakahvi', 'Termospullo'],
    'Asiakkaat upottivat pussit sellaisenaan kuumaan veteen, vaikka niitä ei ollut tarkoitettu siihen. Pian teepusseja alettiin valmistaa tarkoituksella.'),
  q8('101', 'Mikä Pariisissa vuonna 1910 esitelty valo hehkuu kirkkaan värisenä kaasulla täytetyssä lasiputkessa?', 'Neonvalo', ['Ledivalo', 'Taskulamppu', 'Kaasulyhty'],
    'Neonkaasu hehkuu oranssinpunaisena, kun sen läpi johdetaan sähköä. Neonvaloista tehtiin kauppojen ja ravintoloiden valomainoksia.'),
  q8('102', 'Minkä nimen Casimir Funk antoi vuonna 1912 ravinnon aineille, joita elimistö tarvitsee vain pieniä määriä pysyäkseen terveenä?', 'Vitamiinit', ['Antibiootit', 'Hormonit', 'Rokotteet'],
    'Vitamiinien puute aiheuttaa sairauksia, kuten C-vitamiinin puute keripukkia. Tieto muutti käsityksiä terveellisestä ruoasta.'),
  q8('103', 'Mikä metalliseos keksittiin Englannissa vuonna 1913, ja siitä tehdään nykyään esimerkiksi ruokailuvälineitä ja tiskialtaita?', 'Ruostumaton teräs', ['Pronssi', 'Valurauta', 'Messinki'],
    'Ruostumattomassa teräksessä on kromia, joka muodostaa pintaan suojaavan kalvon. Siksi haarukka ei ruostu tiskikoneessa.'),
  q8('104', 'Mikä sähköllä toimiva kodinkone alkoi 1900-luvun alussa helpottaa vaatteiden pesua, kun aiemmin pyykit hangattiin käsin pesulautaa vasten?', 'Pesukone', ['Ompelukone', 'Mikroaaltouuni', 'Astianpesukone'],
    'Pyykkipäivä oli ennen raskasta koko päivän työtä. Kotien pesukoneet yleistyivät Suomessa kuitenkin vasta 1960-luvulla.'),
  q8('105', 'Mikä liukas muovi keksittiin vahingossa vuonna 1938, ja sitä käytetään esimerkiksi paistinpannujen pinnoitteena?', 'Teflon', ['Bakeliitti', 'Nailon', 'Kumi'],
    'Kemisti Roy Plunkett yritti valmistaa uutta jäähdytysainetta, mutta astiaan jäi liukasta valkoista jauhetta. Ruoka ei tartu teflonpintaan.'),
  q8('106', 'Minkä toimistotyötä mullistavan menetelmän amerikkalainen Chester Carlson keksi vuonna 1938?', 'Valokopioinnin', ['Sähköpostin', 'Faksin', 'Kirjoituskoneen'],
    'Ennen kopiokoneita asiakirjat piti kirjoittaa uudelleen tai käyttää hiilipaperia. Carlsonin keksinnöstä syntyi Xerox-kopiokone.'),
  q8('107', 'Minkä tanskalaisen yrityksen nimi tarkoittaa "leiki hyvin", ja se alkoi valmistaa muovisia rakennuspalikoita vuonna 1949?', 'LEGO', ['Playmobil', 'Fisher-Price', 'Brio'],
    'Nimi tulee tanskan sanoista "leg godt". Nykyiset palikat sopivat yhä yhteen vuodesta 1958 alkaen valmistettujen palikoiden kanssa.'),
  q8('108', 'Mikä suomalainen maitosuklaa tuli myyntiin vuonna 1922, ja sen kääre on yhä samanvärinen?', 'Fazerin Sininen', ['Marabou', 'Toblerone', 'Mars'],
    'Karl Fazerin yritys on yksi Suomen tunnetuimmista elintarvikealan yrityksistä. Sinisen käärepaperin väri on tavaramerkkinä suojattu.'),
  q8('109', 'Mitä itävaltalainen Karl Landsteiner löysi vuonna 1901, minkä ansiosta verensiirroista tuli turvallisia?', 'Veriryhmät', ['Bakteerit', 'Vitamiinit', 'DNA'],
    'Väärän veriryhmän veri voi aiheuttaa vakavan reaktion. Nykyään veri testataan aina ennen siirtoa, ja Suomessa verta luovutetaan Veripalvelussa.'),
  q8('110', 'Minkä laitteen hollantilainen Willem Einthoven kehitti 1900-luvun alussa sydämen sähköisen toiminnan tutkimiseen?', 'Sydänsähkökäyrän eli EKG:n', ['Stetoskoopin', 'Röntgenlaitteen', 'Magneettikuvauslaitteen'],
    'Sydän toimii pienten sähköimpulssien avulla. EKG piirtää niistä käyrän, josta lääkäri näkee sydämen rytmin.'),
  q8('111', 'Minkä rohkean ajatuksen saksalainen Alfred Wegener esitti vuonna 1912?', 'Mantereet liikkuvat hitaasti paikasta toiseen', ['Maa kiertää Aurinkoa', 'Maapallo on pyöreä', 'Kuu aiheuttaa vuorovedet'],
    'Wegener huomasi, että Afrikan ja Etelä-Amerikan rannikot sopivat yhteen kuin palapelin palat. Teoria hyväksyttiin vasta vuosikymmeniä myöhemmin.'),
  q8('112', 'Mikä taivaankappale löydettiin vuonna 1930, ja sitä pidettiin vuoteen 2006 asti aurinkokunnan yhdeksäntenä planeettana?', 'Pluto', ['Neptunus', 'Kuu', 'Halleyn komeetta'],
    'Pluton löysi nuori amerikkalainen Clyde Tombaugh. Nykyään se luokitellaan kääpiöplaneetaksi.'),
  q8('113', 'Mikä San Franciscon kuuluisa punainen riippusilta valmistui vuonna 1937?', 'Golden Gate', ['Tower Bridge', 'Brooklyn Bridge', 'Öresundin silta'],
    'Valmistuessaan Golden Gate oli maailman pisin riippusilta. Sen kannatinvaijerit on punottu kymmenistä tuhansista teräslangoista.'),
  q8('114', 'Mikä New Yorkin pilvenpiirtäjä valmistui vuonna 1931 ja oli lähes 40 vuotta maailman korkein rakennus?', 'Empire State Building', ['Eiffel-torni', 'Burj Khalifa', 'Big Ben'],
    'Rakennus valmistui hämmästyttävän nopeasti, alle puolessatoista vuodessa. Siinä on 102 kerrosta.'),
  q8('115', 'Mikä kaupan väline keksittiin Yhdysvalloissa vuonna 1937, jotta asiakkaat voisivat ostaa kerralla enemmän kuin jaksoivat kantaa?', 'Ostoskärry', ['Kassakone', 'Viivakoodi', 'Muovikassi'],
    'Kauppias Sylvan Goldman kiinnitti tuoliin pyörät ja kaksi koria. Aluksi asiakkaat vierastivat kärryjä, mutta pian ne löytyivät joka kaupasta.'),
  q8('116', 'Mitä Nokian kumitehdas valmisti 1900-luvun alkupuolella, kauan ennen matkapuhelimia?', 'Kumisaappaita ja renkaita', ['Lentokoneita', 'Televisioita', 'Tietokoneita'],
    'Nokia sai alkunsa jo 1800-luvulla puuhiomosta. Myöhemmin siihen yhdistettiin kumitehdas ja kaapelitehdas, ja vasta paljon myöhemmin siitä tuli puhelinyhtiö.'),
  q8('117', 'Mikä laite otettiin käyttöön Oklahoma Cityssä vuonna 1935, kun autoja oli kaduilla liikaa?', 'Pysäköintimittari', ['Liikenneympyrä', 'Nopeuskamera', 'Tietulli'],
    'Pysäköintimittariin laitettiin kolikko, ja se näytti, kuinka kauan autoa sai pitää paikallaan. Nykyään pysäköinnin voi maksaa puhelimella.'),
  q8('118', 'Mikä 1930-luvulla kehitetty laite pystyy näyttämään jopa viruksia, koska se käyttää valon sijaan elektroneja?', 'Elektronimikroskooppi', ['Kaukoputki', 'Suurennuslasi', 'Röntgenlaite'],
    'Tavallisella valomikroskoopilla virukset ovat liian pieniä nähtäviksi. Elektronimikroskooppi suurentaa kohteen jopa miljoonakertaiseksi.'),
  q8('119', 'Mitkä tiiviillä kansilla varustetut muoviset ruokarasiat tulivat myyntiin Yhdysvalloissa vuonna 1946?', 'Tupperware-rasiat', ['Säilykepurkit', 'Lasiset hillopurkit', 'Pahviset maitotölkit'],
    'Rasioita myytiin kotikutsuilla, joilla myyjä esitteli tuotteita ystävien kotona. Tiiviit kannet pitivät ruoan tuoreena jääkaapissa.'),
];

// 9. luokka: 1950-luvulta nykypäivään
const grade9 = [
  q9('95', 'Minkä suomalaisen yrityksen kuuluisa Unikko-kuosi suunniteltiin vuonna 1964?', 'Marimekon', ['Iittalan', 'Fiskarsin', 'Artekin'],
    'Maija Isolan suunnittelemat isot kukat tunnetaan ympäri maailmaa. Suomalainen muotoilu on monille Suomen tunnetuin vientituote.'),
  q9('96', 'Mikä lumella kulkeva ajoneuvo yleistyi 1960-luvulla ja muutti liikkumista Lapin erämaissa?', 'Moottorikelkka', ['Mönkijä', 'Lumilauta', 'Ilmatyynyalus'],
    'Ennen moottorikelkkoja porot ja hiihtäminen olivat pohjoisen talviliikkumisen tärkeimmät keinot. Kelkka helpotti esimerkiksi poronhoitoa.'),
  q9('97', 'Mikä uudelleen käytettävä avaruusalus teki ensimmäisen lentonsa vuonna 1981?', 'Avaruussukkula', ['Sputnik', 'Apollo 11', 'Kansainvälinen avaruusasema'],
    'Sukkula laukaistiin raketin tavoin, mutta se laskeutui kiitoradalle kuin lentokone. Sukkuloilla vietiin avaruuteen muun muassa Hubble-teleskooppi.'),
  q9('98', 'Minkä tietokoneen ohjauslaitteen amerikkalainen Douglas Engelbart esitteli vuonna 1968?', 'Hiiren', ['Kosketusnäytön', 'Peliohjaimen', 'Mikrofonin'],
    'Ensimmäinen hiiri oli puulaatikko, jonka alla oli kaksi metallirullaa. Nimen se sai johdostaan, joka muistutti hännän.'),
  q9('99', 'Mikä laite yleistyi 1970-luvulla, kun mikrosirut tekivät siitä niin pienen, että se mahtui taskuun?', 'Taskulaskin', ['Älypuhelin', 'Kannettava tietokone', 'Tabletti'],
    'Ennen taskulaskimia laskettiin päässä, paperilla tai laskutikulla. Ensimmäiset taskulaskimet maksoivat paljon.'),
  q9('100', 'Minkä taskuun mahtuvan kasettisoittimen japanilainen Sony toi myyntiin vuonna 1979?', 'Walkmanin', ['iPodin', 'Gramofonin', 'CD-soittimen'],
    'Walkmanin ansiosta musiikkia voi ensimmäistä kertaa kuunnella kuulokkeilla kävellessä. Se oli nykyisten musiikkipalveluiden kaukainen edeltäjä.'),
  q9('101', 'Mikä laite asennettiin ensimmäisen kerran potilaalle Ruotsissa vuonna 1958 sydämen rytmin tasaamiseksi?', 'Sydämentahdistin', ['Tekosydän', 'Kuulolaite', 'Insuliinipumppu'],
    'Tahdistin antaa sydämelle pieniä sähköiskuja, jos se lyö liian hitaasti. Nykyiset tahdistimet ovat pienempiä kuin tulitikkurasia.'),
  q9('102', 'Millä 1970-luvulla kehitetyllä menetelmällä kehon sisälle voidaan kuvata ilman röntgensäteitä voimakkaan magneetin avulla?', 'Magneettikuvauksella', ['Ultraäänellä', 'Valokuvauksella', 'Lämpökameralla'],
    'Magneettikuvauksella nähdään tarkasti esimerkiksi aivot ja nivelet. Kuvauksen aikana laite pitää kovaa kolinaa.'),
  q9('103', 'Mikä viestimuoto lähetettiin ensimmäisen kerran vuonna 1992, ja suomalaista Matti Makkosta kutsutaan sen isäksi?', 'Tekstiviesti', ['Sähköposti', 'Faksi', 'Pikaviesti'],
    'Ensimmäinen tekstiviesti toivotti hyvää joulua. Viestin pituus rajattiin 160 merkkiin, ja suomalaisista tuli innokkaita tekstaajia.'),
  q9('104', 'Mikä internetin hakukone perustettiin Kaliforniassa vuonna 1998?', 'Google', ['Wikipedia', 'Facebook', 'Spotify'],
    'Larry Page ja Sergey Brin kehittivät sen opiskellessaan. Hakukone järjesti sivut sen mukaan, kuinka moni muu sivu linkitti niihin.'),
  q9('105', 'Mitä amerikkalainen insinööri Martin Cooper teki ensimmäisenä maailmassa vuonna 1973 New Yorkin kadulla?', 'Soitti puhelun kädessä pidettävällä matkapuhelimella', ['Lähetti ensimmäisen sähköpostin', 'Otti ensimmäisen digitaalisen valokuvan', 'Pelasi ensimmäisen videopelin'],
    'Ensimmäinen kännykkä painoi yli kilon, ja sen akulla jaksoi puhua noin puoli tuntia. Akun lataaminen kesti kymmenen tuntia.'),
  q9('106', 'Mikä suomalainen peliyhtiö julkaisi vuonna 2012 maailmanlaajuisesti suositun Clash of Clans -pelin?', 'Supercell', ['Rovio', 'Nokia', 'Remedy'],
    'Supercell perustettiin Helsingissä vuonna 2010. Suomalaiset peliyhtiöt ovat tehneet pelejä, joita pelataan ympäri maailmaa.'),
  q9('107', 'Minkälaiset autot yleistyivät 2010-luvulla, kun akut paranivat ja niillä pystyi ajamaan satoja kilometrejä yhdellä latauksella?', 'Sähköautot', ['Höyryautot', 'Aurinkoautot', 'Hevosvaunut'],
    'Sähköautoja kokeiltiin jo 1800-luvulla, mutta akut olivat silloin liian heikkoja. Sähköauto ei tuota pakokaasuja ajaessaan.'),
  q9('108', 'Mikä 1980-luvulla keksitty laite valmistaa esineitä kerros kerrallaan tietokoneella tehdyn mallin mukaan?', '3D-tulostin', ['Laserkirjoitin', 'Kopiokone', 'Ompelukone'],
    '3D-tulostimella voidaan tehdä muovista leluja, varaosia ja jopa lääketieteen apuvälineitä. Monissa kouluissakin on nykyään 3D-tulostin.'),
  q9('109', 'Kuka unkarilainen arkkitehti keksi vuonna 1974 kuuluisan kuusivärisen kääntöpalapelikuution?', 'Ernő Rubik', ['László Bíró', 'Linus Torvalds', 'Alan Turing'],
    'Kuution sivuja voi kääntää yli 43 triljoonaan eri asentoon. Nopeimmat ratkaisijat saavat sen järjestykseen alle viidessä sekunnissa.'),
  q9('110', 'Minkä geenien muokkaamiseen käytettävän menetelmän eli "geenisaksien" kehittäjät saivat Nobelin palkinnon vuonna 2020?', 'CRISPR', ['ARPANET', 'GPS', 'GSM'],
    'Emmanuelle Charpentier ja Jennifer Doudna kehittivät tavan muuttaa DNA:ta tarkasti. Menetelmää tutkitaan esimerkiksi perinnöllisten sairauksien hoidossa.'),
  q9('111', 'Mikä uudenlainen rokotetyyppi otettiin laajaan käyttöön ensimmäisen kerran vuonna 2020?', 'mRNA-rokote', ['Isorokkorokote', 'Poliorokote', 'Penisilliini'],
    'mRNA-rokote antaa elimistölle ohjeen, jonka avulla se oppii tunnistamaan viruksen. Rokotteita voitiin kehittää ennätysnopeasti.'),
  q9('112', 'Mikä tekoälyyn perustuva keskusteleva ohjelma julkaistiin vuonna 2022 ja nosti tekoälyn kaikkien puheenaiheeksi?', 'ChatGPT', ['Deep Blue', 'Linux', 'Tetris'],
    'Kielimallit oppivat valtavasta määrästä tekstiä. Ne voivat auttaa kirjoittamisessa ja opiskelussa, mutta ne voivat myös erehtyä, joten tiedot kannattaa tarkistaa.'),
  q9('113', 'Mikä Hubblen seuraajaksi rakennettu avaruusteleskooppi laukaistiin joulukuussa 2021?', 'James Webb', ['Sputnik', 'Kepler', 'Voyager'],
    'James Webb näkee infrapunavaloa ja kuvaa galakseja, jotka syntyivät pian maailmankaikkeuden alun jälkeen. Sen peili on kullattu.'),
  q9('114', 'Mikä suomalainen yritys toi vuonna 1996 markkinoille hissin, joka ei tarvitse erillistä konehuonetta rakennuksen katolla?', 'KONE', ['Nokia', 'Fiskars', 'Valmet'],
    'KONE on yksi maailman suurimmista hissi- ja liukuporrasyhtiöistä. Sen hissit kuljettavat päivittäin satoja miljoonia ihmisiä.'),
];

export const grades2 = { 6: grade6, 7: grade7, 8: grade8, 9: grade9 };

function writeGrade(text, grade, arr) {
  const start = text.indexOf(`"${grade}": [`);
  let depth = 0, end = -1;
  for (let i = text.indexOf('[', start); i < text.length; i++) {
    if (text[i] === '[') depth++;
    if (text[i] === ']' && --depth === 0) { end = i + 1; break; }
  }
  const body = JSON.stringify(arr, null, 2).split('\n').map((l, i) => (i === 0 ? l : '    ' + l)).join('\n');
  return text.slice(0, start) + `"${grade}": ` + body + text.slice(end);
}

if (process.argv[1].endsWith('inventions-2.mjs')) {
  const file = path.join(process.cwd(), 'src', 'data', 'questions.json');
  let text = fs.readFileSync(file, 'utf8');
  const data = JSON.parse(text);
  for (const g of ['6', '7', '8', '9']) {
    const ids = new Set(data.history[g].map((x) => x.id));
    const added = grades2[g].filter((x) => !ids.has(x.id));
    const all = [...data.history[g], ...added];
    console.log(`${g}. luokka: lisättiin ${added.length}, yhteensä ${all.length}`);
    text = writeGrade(text, g, all);
  }
  JSON.parse(text);
  fs.writeFileSync(file, text);
}
