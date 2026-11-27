// Kertakäyttöinen: muuttaa visailun keksintöjen ja innovaatioiden aikajanaksi.
// Poistaa poliittiset kysymykset (sodat, hallitsijat, sopimukset, aatteet) ja lisää keksintökysymyksiä.
// Käyttö: node scripts/inventions.mjs && node scripts/build-images.mjs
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

// Säilytettävät vanhat kysymykset (keksinnöt, tekniikka, tiede ja niiden vaikutus arkeen)
export const keep = {
  6: ['01', '02', '03', '04', '05', '19', '42', '43', '44',
      'antiquity_01', 'antiquity_02', 'antiquity_05', 'antiquity_07', 'antiquity_08',
      'middle_03', 'middle_05', 'middle_06', 'ren_02', 'ren_03', 'ren_04',
      'ind_01', 'ind_02', 'ind_03', 'ind_04', 'ind_05', 'ind_06', 'ind_07', 'ind_08'],
  7: ['13', '14', '15', '16', '19', '25', '46', '47', '48', '51'],
  8: ['01'],
  9: ['08', '09', '10', '29', '40', '53'],
};

// 6. luokka: esihistoriasta keskiajan loppuun
const grade6 = [
  q6('51', 'Minkä luonnonvoiman hallitseminen satojatuhansia vuosia sitten antoi ihmisille lämpöä, valoa ja mahdollisuuden kypsentää ruokaa?', 'Tulen', ['Sähkön', 'Tuulen', 'Magnetismin'],
    'Tulen avulla ihmiset pystyivät elämään kylmillä alueilla, pitämään pedot loitolla ja tekemään ruoasta helpommin sulavaa.'),
  q6('52', 'Mikä talviliikkumisen väline on keksitty Pohjois-Euroopassa jo kivikaudella, ja siitä on löydetty tuhansia vuosia vanhoja kappaleita myös Suomesta?', 'Sukset', ['Luistimet', 'Kelkka-auto', 'Lumikengät metallista'],
    'Sukset helpottivat metsästystä ja liikkumista lumessa. Suomesta on löydetty kivikautisia suksen kappaleita soista, joissa puu on säilynyt.'),
  q6('53', 'Mikä maanviljelyn työkalu keksittiin tuhansia vuosia sitten maan kääntämiseen ennen kylvöä?', 'Aura', ['Viikate', 'Traktori', 'Kirves'],
    'Aluksi auraa veti ihminen, myöhemmin härät ja hevoset. Auran ansiosta peltoa voitiin viljellä paljon aiempaa laajemmin.'),
  q6('54', 'Minkä kalenterin muinaiset egyptiläiset laativat seuraamalla Niilin tulvia ja tähtiä?', '365 päivän vuoden', ['10 päivän vuoden', '100 päivän vuoden', '1000 päivän vuoden'],
    'Egyptiläisten piti tietää, milloin Niili tulvii ja pellot voi kylvää. Heidän kalenterinsa on nykyisen kalenterimme esikuva.'),
  q6('55', 'Mikä kauppakansa kehitti noin 1000 eaa. aakkoset, joissa jokainen merkki tarkoittaa yhtä äännettä?', 'Foinikialaiset', ['Egyptiläiset', 'Viikingit', 'Kiinalaiset'],
    'Aakkosia oli helpompi oppia kuin satoja kuvamerkkejä. Kreikkalaiset ja roomalaiset muokkasivat niistä omat aakkosensa, joista meidän kirjaimemme ovat peräisin.'),
  q6('56', 'Mitä Lyydian valtakunnassa nykyisen Turkin alueella keksittiin noin 600 eaa.?', 'Metallikolikot', ['Paperiraha', 'Pankkikortti', 'Postimerkki'],
    'Ennen kolikoita käytiin vaihtokauppaa. Kolikoiden arvo oli helppo tunnistaa, mikä vauhditti kauppaa.'),
  q6('57', 'Kuka kreikkalainen keksijä huudahti kylvyssä "Heureka!" oivallettuaan, miten nesteeseen upotettu kappale käyttäytyy?', 'Arkhimedes', ['Sokrates', 'Pythagoras', 'Homeros'],
    'Arkhimedes keksi nosteen periaatteen. Hän tutki myös vipuja ja suunnitteli vettä nostavan ruuvin.'),
  q6('58', 'Mistä maasta on peräisin numero nolla, jota ilman nykyinen laskeminen olisi hankalaa?', 'Intiasta', ['Roomasta', 'Suomesta', 'Englannista'],
    'Arabialaiset oppineet levittivät intialaiset numerot Eurooppaan. Roomalaisilla numeroilla, kuten XIV, laskeminen oli paljon työläämpää.'),
  q6('59', 'Missä maassa paperi keksittiin noin 2000 vuotta sitten?', 'Kiinassa', ['Egyptissä', 'Ranskassa', 'Suomessa'],
    'Paperia tehtiin kasvikuiduista. Taito levisi Eurooppaan vasta keskiajalla, ja ennen sitä kirjoitettiin esimerkiksi pergamentille eli eläimen nahalle.'),
  q6('60', 'Mikä Kiinassa 800-luvulla keksitty aine levisi myöhemmin Eurooppaan ja muutti sodankäynnin?', 'Ruuti', ['Muovi', 'Bensiini', 'Betoni'],
    'Kiinalaiset käyttivät ruutia aluksi ilotulitteisiin. Ruudin ansiosta keksittiin myöhemmin tykit ja kiväärit.'),
  q6('61', 'Mikä tuulen voimalla toimiva laite jauhoi viljaa jauhoiksi keskiajan Euroopassa?', 'Tuulimylly', ['Höyrykone', 'Vesijohto', 'Polkupyörä'],
    'Tuulimyllyt ja vesimyllyt korvasivat raskaan käsin jauhamisen. Ne olivat keskiajan tärkeimpiä koneita.'),
  q6('62', 'Mikä näköä parantava keksintö tehtiin Italiassa 1200-luvun lopulla?', 'Silmälasit', ['Kaukoputki', 'Mikroskooppi', 'Piilolinssit'],
    'Silmälasien ansiosta esimerkiksi munkit ja käsityöläiset pystyivät jatkamaan tarkkaa työtään vanhanakin.'),
];

// 7. luokka: 1500-luvulta 1800-luvun loppuun
const grade7 = [
  q7('58', 'Kuka italialainen tiedemies havaitsi kaukoputkellaan Jupiterin kuut vuonna 1610?', 'Galileo Galilei', ['Isaac Newton', 'Leonardo da Vinci', 'Kristoffer Kolumbus'],
    'Galileo paransi kaukoputkea ja tutki taivasta. Havainnot tukivat ajatusta, että Maa kiertää Aurinkoa.'),
  q7('59', 'Minkä laitteen Blaise Pascal rakensi 1640-luvulla auttaakseen isäänsä verojen laskemisessa?', 'Mekaanisen laskukoneen', ['Höyrykoneen', 'Kaukoputken', 'Lämpömittarin'],
    'Laskukone osasi laskea yhteen ja vähentää hammasrattaiden avulla. Se oli tietokoneiden kaukainen esi-isä.'),
  q7('60', 'Mitä Evangelista Torricellin vuonna 1643 keksimällä barometrilla mitataan?', 'Ilmanpainetta', ['Lämpötilaa', 'Tuulen nopeutta', 'Maanjäristyksiä'],
    'Ilmanpaineen muutoksista voi ennustaa säätä. Barometri oli tärkeä keksintö sääennusteiden kehitykselle.'),
  q7('61', 'Mitä hollantilainen Antoni van Leeuwenhoek näki ensimmäisenä ihmisenä 1670-luvulla itse rakentamallaan mikroskoopilla?', 'Bakteereja ja muita pieneliöitä', ['Jupiterin kuut', 'Atomeja', 'Sähkövirran'],
    'Hän kutsui näkemiään pieneliöitä "eläimenpoikasiksi". Löytö avasi kokonaan uuden mikroskooppisen maailman.'),
  q7('62', 'Kuka englantilainen tiedemies esitti painovoimalain vuonna 1687?', 'Isaac Newton', ['Galileo Galilei', 'Charles Darwin', 'James Watt'],
    'Tarinan mukaan omenan putoaminen sai Newtonin pohtimaan painovoimaa. Hän selitti, miksi planeetat kiertävät Aurinkoa.'),
  q7('63', 'Kuka ruotsalainen tiedemies kehitti vuonna 1742 lämpötila-asteikon, jota käytämme Suomessa yhä?', 'Anders Celsius', ['Daniel Fahrenheit', 'Alfred Nobel', 'Carl von Linné'],
    'Celsiuksen asteikossa vesi jäätyy nollassa ja kiehuu sadassa asteessa. Alun perin asteikko oli tosin toisin päin.'),
  q7('64', 'Minkä keksinnön Benjamin Franklin teki tutkittuaan salamaa leijan avulla 1700-luvulla?', 'Ukkosenjohdattimen', ['Hehkulampun', 'Lennättimen', 'Pariston'],
    'Ukkosenjohdatin johtaa salaman maahan, jolloin rakennus ei syty palamaan. Se pelasti lukemattomia taloja ja kirkkoja.'),
  q7('65', 'Kuka englantilainen lääkäri kehitti vuonna 1796 ensimmäisen rokotteen isorokkoa vastaan?', 'Edward Jenner', ['Louis Pasteur', 'Alexander Fleming', 'Florence Nightingale'],
    'Jenner huomasi, että lehmärokkoa sairastaneet eivät saaneet isorokkoa. Rokotteiden ansiosta isorokko on nykyään hävitetty maailmasta.'),
  q7('66', 'Minkä italialainen Alessandro Volta keksi vuonna 1800?', 'Sähköpariston', ['Hehkulampun', 'Radion', 'Kompassin'],
    'Voltan paristo tuotti ensimmäistä kertaa tasaista sähkövirtaa. Jännitteen yksikkö voltti on nimetty hänen mukaansa.'),
  q7('67', 'Mikä kulkuneuvo yleistyi Robert Fultonin vuonna 1807 rakentaman aluksen myötä?', 'Höyrylaiva', ['Purjelentokone', 'Sukellusvene', 'Polkupyörä'],
    'Höyrylaiva pystyi kulkemaan vastavirtaan ja tuulesta riippumatta. Se nopeutti matkustamista joilla ja merillä.'),
  q7('68', 'Mikä 1800-luvun alussa keksitty tapa mahdollisti ruoan säilyttämisen kuukausia tiiviisti suljetussa astiassa?', 'Säilykkeet', ['Pakastin', 'Mikroaaltouuni', 'Jääkaappi'],
    'Ranskalainen Nicolas Appert keksi säilöä ruokaa kuumentamalla sen suljetuissa astioissa. Peltipurkit yleistyivät pian merimiesten ja sotilaiden muonana.'),
  q7('69', 'Minkä kirjoitusjärjestelmän ranskalainen Louis Braille kehitti 1820-luvulla?', 'Sokeiden pistekirjoituksen', ['Pikakirjoituksen', 'Morseaakkoset', 'Nuottikirjoituksen'],
    'Braille sokeutui itse lapsena. Pistekirjoitusta luetaan sormilla tunnustelemalla, ja sitä käytetään yhä kaikkialla maailmassa.'),
  q7('70', 'Kuka skotlantilainen perusti Tampereelle vuonna 1820 puuvillatehtaan, josta kasvoi Suomen suurin teollisuuslaitos?', 'James Finlayson', ['James Watt', 'Henry Ford', 'Fredrik Idestam'],
    'Tammerkosken vesivoima pyöritti tehtaan koneita. Tampereesta tuli Suomen tärkein teollisuuskaupunki.'),
  q7('71', 'Mitä englantilainen Michael Faraday keksi 1830-luvulla?', 'Miten liike ja magneetti saadaan tuottamaan sähköä', ['Miten paperia valmistetaan puusta', 'Miten valokuva otetaan', 'Miten rokote tehdään'],
    'Faradayn löytö on sähkögeneraattorien ja sähkömoottorien perusta. Lähes kaikki sähkö tuotetaan yhä hänen keksimällään periaatteella.'),
  q7('72', 'Minkä merkkijärjestelmän Samuel Morse kehitti lennätinviestejä varten?', 'Pisteistä ja viivoista koostuvat morseaakkoset', ['Pistekirjoituksen', 'Hieroglyfit', 'Viivakoodin'],
    'Esimerkiksi hätäviesti SOS on morseaakkosilla kolme pistettä, kolme viivaa ja kolme pistettä.'),
  q7('73', 'Mitä Charles Goodyear keksi vuonna 1839 kuumentamalla kumia rikin kanssa?', 'Kestävän kumin, josta voitiin tehdä esimerkiksi renkaita', ['Muovin', 'Nailonin', 'Lasin'],
    'Käsittelemätön luonnonkumi suli kuumalla ja haurastui pakkasella. Vulkanoitu kumi mahdollisti myöhemmin autonrenkaat ja kumisaappaat.'),
  q7('74', 'Mikä keksintö otettiin käyttöön Isossa-Britanniassa vuonna 1840 kirjeiden postimaksuksi?', 'Postimerkki', ['Sähköposti', 'Lennätin', 'Postinumero'],
    'Ensimmäisessä postimerkissä oli kuningatar Viktorian kuva. Kirjeiden lähettäminen halpeni ja yleistyi nopeasti.'),
  q7('75', 'Mikä 1840-luvulla käyttöön otettu keksintö teki leikkauksista kivuttomia?', 'Nukutus eli anestesia', ['Röntgenkuvaus', 'Penisilliini', 'Kipsi'],
    'Ennen nukutusta potilaat olivat leikkauksissa hereillä. Eetterillä nukuttaminen mullisti kirurgian.'),
  q7('76', 'Mitä Elisha Otis keksi 1850-luvulla, mikä teki pilvenpiirtäjät mahdollisiksi?', 'Turvallisen hissin, joka ei putoa köyden katketessa', ['Teräsbetonin', 'Liukuportaat', 'Sähkövalon'],
    'Otis esitteli keksintöään katkaisemalla hissin köyden yleisön edessä. Hissi pysähtyi turvajarrun ansiosta.'),
  q7('77', 'Mistä raaka-aineesta paperia alettiin valmistaa 1800-luvulla, mikä loi pohjan Suomen metsäteollisuudelle?', 'Puusta', ['Kivestä', 'Villasta', 'Savesta'],
    'Aiemmin paperia tehtiin vanhoista lumpuista eli kangasrievuista. Puusta valmistettu paperi oli halpaa, ja sanomalehdet yleistyivät.'),
  q7('78', 'Kuka ranskalainen tiedemies keksi 1860-luvulla, että kuumentaminen tappaa maidon ja viinin bakteerit?', 'Louis Pasteur', ['Edward Jenner', 'Marie Curie', 'Charles Darwin'],
    'Menetelmää kutsutaan pastöroinniksi. Pasteur osoitti myös, että monet taudit johtuvat pieneliöistä.'),
  q7('79', 'Minkä ruotsalainen Alfred Nobel keksi vuonna 1867?', 'Dynamiitin', ['Ruudin', 'Höyrykoneen', 'Hehkulampun'],
    'Dynamiittia käytettiin esimerkiksi tunneleiden ja kanavien räjäyttämiseen. Omaisuudellaan Nobel perusti Nobelin palkinnot.'),
  q7('80', 'Kuka venäläinen kemisti laati vuonna 1869 alkuaineiden jaksollisen järjestelmän?', 'Dmitri Mendelejev', ['Alfred Nobel', 'Marie Curie', 'Isaac Newton'],
    'Mendelejev jätti taulukkoonsa aukkoja alkuaineille, joita ei vielä tunnettu. Ne löydettiin myöhemmin juuri niin kuin hän oli ennustanut.'),
  q7('81', 'Minkä laitteen Thomas Edison keksi vuonna 1877 äänen tallentamiseen ja toistamiseen?', 'Fonografin', ['Radion', 'Puhelimen', 'Television'],
    'Fonografi tallensi äänen urina pyörivälle lieriölle. Ensimmäiseksi Edison äänitti lastenlaulun.'),
  q7('82', 'Missä suomalaisessa kaupungissa syttyi vuonna 1882 Pohjoismaiden ensimmäinen sähkövalo tehdaskäytössä?', 'Tampereella', ['Turussa', 'Oulussa', 'Porvoossa'],
    'Sähkölamput sytytettiin Finlaysonin tehtaan kutomosaliin. Ne olivat turvallisempia kuin tulipaloja aiheuttaneet öljylamput.'),
  q7('83', 'Kuka saksalainen rakensi vuonna 1886 ensimmäisen bensiinimoottorilla kulkevan auton?', 'Karl Benz', ['Henry Ford', 'Rudolf Diesel', 'James Watt'],
    'Benzin kolmipyöräinen auto kulki noin 16 kilometriä tunnissa. Hänen vaimonsa Bertha teki sillä ensimmäisen pitkän automatkan.'),
  q7('84', 'Mikä vuonna 1889 valmistunut rautarakennelma oli pitkään maailman korkein rakennus?', 'Eiffel-torni', ['Big Ben', 'Vapaudenpatsas', 'Pisan torni'],
    'Torni rakennettiin Pariisin maailmannäyttelyyn esittelemään raudan ja tekniikan mahdollisuuksia. Monet pariisilaiset pitivät sitä aluksi rumana.'),
  q7('85', 'Mitkä ranskalaiset veljekset näyttivät vuonna 1895 ensimmäisen maksullisen elokuvanäytöksen?', 'Lumièren veljekset', ['Wrightin veljekset', 'Grimmin veljekset', 'Marxin veljekset'],
    'Yksi ensimmäisistä elokuvista näytti junan saapumista asemalle. Tarinan mukaan osa yleisöstä säikähti junaa.'),
  q7('86', 'Kuka saksalainen fyysikko löysi vuonna 1895 säteet, joilla voi kuvata ihmisen luut?', 'Wilhelm Röntgen', ['Albert Einstein', 'Louis Pasteur', 'Alessandro Volta'],
    'Ensimmäinen röntgenkuva esitti Röntgenin vaimon kättä ja sormusta. Röntgenkuvaus mullisti lääketieteen nopeasti.'),
  q7('87', 'Kuka italialainen keksijä kehitti 1890-luvulla langattoman radiolennättimen?', 'Guglielmo Marconi', ['Alexander Graham Bell', 'Samuel Morse', 'Thomas Edison'],
    'Vuonna 1901 Marconin radioviesti ylitti Atlantin. Radiosta tuli pian laivojen tärkein hätäviestin väline.'),
];

// 8. luokka: 1900-luvun alusta 1950-luvulle
const grade8 = [
  q8('61', 'Mitä amerikkalainen Willis Carrier keksi vuonna 1902?', 'Ilmastointilaitteen', ['Pölynimurin', 'Jääkaapin', 'Hehkulampun'],
    'Ilmastointi kehitettiin alun perin kirjapainoon, jotta paperi ei kostuisi. Myöhemmin siitä tuli tavallinen kodeissa ja autoissa.'),
  q8('62', 'Kuka fyysikko esitti vuonna 1905 suhteellisuusteorian ja kaavan E = mc²?', 'Albert Einstein', ['Isaac Newton', 'Marie Curie', 'Niels Bohr'],
    'Einsteinin mukaan aika ja tila eivät ole kaikille samanlaisia. Hänen teoriansa ovat esimerkiksi satelliittipaikannuksen perusta.'),
  q8('63', 'Mikä ensimmäinen täysin keinotekoinen muovi keksittiin vuonna 1907?', 'Bakeliitti', ['Nailon', 'Kumi', 'Lasi'],
    'Bakeliitista tehtiin esimerkiksi puhelimia, radioita ja sähkökatkaisijoita. Muovien aikakausi oli alkanut.'),
  q8('64', 'Mitä saksalainen Melitta Bentz keksi vuonna 1908 kotikeittiössään?', 'Kahvinsuodatinpaperin', ['Teepussin', 'Pakastimen', 'Leivänpaahtimen'],
    'Bentz teki ensimmäisen suodattimen poikansa koulupaperista. Suodatinkahvi on yhä Suomen suosituin tapa keittää kahvia.'),
  q8('65', 'Mitä Haberin ja Boschin keksimällä menetelmällä on valmistettu vuodesta 1909 lähtien?', 'Keinolannoitetta ilman typestä', ['Bensiiniä öljystä', 'Terästä raudasta', 'Paperia puusta'],
    'Keinolannoitteiden ansiosta pelloilta saadaan paljon suurempia satoja. Ilman niitä maapallo ei pystyisi ruokkimaan nykyistä väestöään.'),
  q8('66', 'Kuka tiedemies sai Nobelin palkinnon sekä fysiikasta että kemiasta radioaktiivisuuden tutkimuksistaan?', 'Marie Curie', ['Albert Einstein', 'Alfred Nobel', 'Lise Meitner'],
    'Curie oli ensimmäinen nainen, joka sai Nobelin palkinnon. Hän löysi alkuaineet polonium ja radium.'),
  q8('67', 'Minkä "uppoamattomaksi" kutsutun matkustajalaivan haaksirikko vuonna 1912 johti uusiin turvallisuussääntöihin?', 'Titanicin', ['Mayflowerin', 'Estonian', 'Vasan'],
    'Pelastusveneitä ei ollut kaikille. Onnettomuuden jälkeen laivoille määrättiin veneet kaikille ja jatkuva radiopäivystys.'),
  q8('68', 'Mikä vaatteiden kiinnitin patentoitiin nykyisessä muodossaan vuonna 1913?', 'Vetoketju', ['Tarranauha', 'Nappi', 'Hakaneula'],
    'Vetoketjua käytettiin aluksi kengissä ja tupakkakukkaroissa. Vaatteisiin se yleistyi 1930-luvulla.'),
  q8('69', 'Mikä keksintö alkoi ohjata autoliikennettä risteyksissä 1910- ja 1920-luvuilla?', 'Sähköiset liikennevalot', ['Tutka', 'Nopeuskamera', 'Navigaattori'],
    'Autojen määrän kasvaessa risteyksiin tarvittiin ohjausta. Punainen, keltainen ja vihreä valo tarkoittavat samaa lähes kaikkialla maailmassa.'),
  q8('70', 'Minkä sairauden hoitoon insuliini löydettiin Kanadassa vuonna 1921?', 'Diabeteksen', ['Tuberkuloosin', 'Influenssan', 'Malarian'],
    'Ennen insuliinia tyypin 1 diabetes johti nopeasti kuolemaan. Insuliinin ansiosta diabeetikot voivat elää tavallista elämää.'),
  q8('71', 'Minkä nimisenä Suomen lentoyhtiö Finnair perustettiin vuonna 1923?', 'Aero Oy', ['Suomen Ilmalaiva Oy', 'Lento-Suomi', 'Nokia Air'],
    'Ensimmäiset koneet olivat vesitasoja, jotka lensivät Helsingistä Tallinnaan. Finnair on yksi maailman vanhimmista yhä toimivista lentoyhtiöistä.'),
  q8('72', 'Mikä yhtiö aloitti Suomessa säännölliset radiolähetykset vuonna 1926?', 'Yleisradio', ['Nokia', 'Finnair', 'Fazer'],
    'Radio toi uutiset, musiikin ja kuunnelmat koteihin. Moni rakensi itse kidekoneen, jolla kuunneltiin lähetyksiä kuulokkeilla.'),
  q8('73', 'Kuka skotlantilainen esitteli vuonna 1926 ensimmäisen toimivan television?', 'John Logie Baird', ['Guglielmo Marconi', 'Thomas Edison', 'Alexander Graham Bell'],
    'Bairdin television kuva oli pieni ja epätarkka. Suomessa säännölliset televisiolähetykset alkoivat vasta vuonna 1958.'),
  q8('74', 'Mitä amerikkalainen Robert Goddard laukaisi ensimmäisenä maailmassa vuonna 1926?', 'Nestemäisellä polttoaineella toimivan raketin', ['Satelliitin', 'Helikopterin', 'Kuumailmapallon'],
    'Raketti nousi vain 12 metrin korkeuteen. Silti Goddardin keksinnöt johtivat aikanaan avaruusraketteihin.'),
  q8('75', 'Mikä vuonna 1927 ensi-iltansa saanut elokuva oli ensimmäinen pitkä äänielokuva?', 'Jazzlaulaja', ['Tähtien sota', 'Lumikki', 'Titanic'],
    'Ennen äänielokuvia elokuvat olivat mykkiä, ja salissa soitti usein pianisti. Äänielokuva syrjäytti mykkäelokuvat muutamassa vuodessa.'),
  q8('76', 'Kuka lensi vuonna 1927 ensimmäisenä yksin ja välilaskuitta Atlantin yli?', 'Charles Lindbergh', ['Wrightin veljekset', 'Amelia Earhart', 'Juri Gagarin'],
    'Lento New Yorkista Pariisiin kesti noin 33,5 tuntia. Se innosti ihmisiä uskomaan lentoliikenteen tulevaisuuteen.'),
  q8('77', 'Kuka löysi vuonna 1928 penisilliinin, ensimmäisen antibiootin?', 'Alexander Fleming', ['Louis Pasteur', 'Edward Jenner', 'Marie Curie'],
    'Fleming huomasi homeen tappaneen bakteereja maljalla. Penisilliini on pelastanut kymmeniä miljoonia ihmishenkiä.'),
  q8('78', 'Mikä Walt Disneyn hahmo esiintyi vuonna 1928 yhdessä ensimmäisistä äänellisistä piirretyistä?', 'Mikki Hiiri', ['Aku Ankka', 'Muumipeikko', 'Hessu Hopo'],
    'Piirretyssä Steamboat Willie kuva ja ääni oli sovitettu tarkasti yhteen. Se teki Disneyn studiosta kuuluisan.'),
  q8('79', 'Mitä tähtitieteilijä Edwin Hubble havaitsi vuonna 1929?', 'Että maailmankaikkeus laajenee', ['Että Maa on litteä', 'Että Kuussa on vettä', 'Että Aurinko kiertää Maata'],
    'Hubble huomasi kaukaisten galaksien loittonevan meistä. Havainnosta syntyi ajatus alkuräjähdyksestä.'),
  q8('80', 'Mikä Suomen suurin vesivoimalaitos valmistui vuonna 1929?', 'Imatrankosken voimalaitos', ['Loviisan voimalaitos', 'Saimaan kanava', 'Olkiluodon voimalaitos'],
    'Imatran voimala toi sähköä tehtaisiin ja koteihin eri puolille Suomea. Kuuluisa koski valjastettiin samalla sähköntuotantoon.'),
  q8('81', 'Mikä menetelmä yleistyi 1920-luvulla, kun Clarence Birdseye keksi pakastaa ruokaa nopeasti?', 'Pakasteet', ['Säilykkeet', 'Suolaus', 'Savustus'],
    'Birdseye sai idean nähtyään inuiittien pakastavan kalaa kovassa pakkasessa. Nopeasti pakastettu ruoka säilyi maukkaana.'),
  q8('82', 'Minkä nimiset kuorma-autot ja linja-autot alkoi valmistaa vuonna 1931 perustettu Suomen Autoteollisuus?', 'Sisu', ['Volvo', 'Saab', 'Valmet'],
    'Sisuja valmistetaan yhä. Myöhemmin niistä tuli tunnettuja erityisesti raskaina työkoneina ja panssariajoneuvoina.'),
  q8('83', 'Kuka suomalainen arkkitehti suunnitteli 1930-luvulla taivutetusta koivusta tehtyjä huonekaluja, kuten kolmijalkaisen jakkaran?', 'Alvar Aalto', ['Eliel Saarinen', 'Kaj Franck', 'Armi Ratia'],
    'Aalto ja hänen vaimonsa Aino Aalto perustivat Artek-yhtiön. Jakkaraa valmistetaan yhä ja sitä myydään ympäri maailmaa.'),
  q8('84', 'Minkä soittimen sähköinen versio kehitettiin 1930-luvulla?', 'Kitaran', ['Viulun', 'Pianon', 'Huilun'],
    'Sähkökitaran ääntä voitiin vahvistaa niin, että se kuului isossa orkesterissa. Siitä tuli myöhemmin rock-musiikin tärkein soitin.'),
  q8('85', 'Mikä yhtiön DuPont vuonna 1935 keksimä muovikuitu korvasi silkin esimerkiksi sukkahousuissa?', 'Nailon', ['Bakeliitti', 'Puuvilla', 'Villa'],
    'Nailonsukat olivat aluksi niin haluttuja, että kauppoihin muodostui jonoja. Nailonista tehtiin myös köysiä, harjoja ja laskuvarjoja.'),
  q8('86', 'Mikä 1930-luvulla kehitetty laite havaitsee lentokoneet ja laivat radioaaltojen avulla?', 'Tutka', ['Kaikuluotain', 'Kaukoputki', 'Röntgenlaite'],
    'Tutka lähettää radioaaltoja ja kuuntelee niiden heijastuksia. Nykyään sitä käytetään esimerkiksi lennonjohdossa ja sääennusteissa.'),
  q8('87', 'Kuka brittiläinen matemaatikko kuvasi vuonna 1936 teoreettisen koneen, jota pidetään tietokoneen periaatteen perustana?', 'Alan Turing', ['Albert Einstein', 'Bill Gates', 'Blaise Pascal'],
    'Turingin kone oli ajatusmalli laitteesta, joka voi suorittaa mitä tahansa laskentaohjeita. Turingia pidetään tietojenkäsittelytieteen isänä.'),
  q8('88', 'Mikä ilmalaiva tuhoutui tulipalossa vuonna 1937, mikä lopetti ilmalaivojen matkustajaliikenteen?', 'Hindenburg', ['Titanic', 'Concorde', 'Apollo'],
    'Ilmalaiva oli täytetty helposti syttyvällä vetykaasulla. Onnettomuuden jälkeen matkustajat siirtyivät lentokoneisiin.'),
  q8('89', 'Mitä Lise Meitner ja Otto Hahn selvittivät vuonna 1938?', 'Että uraaniatomi voi haljeta ja vapauttaa valtavasti energiaa', ['Että valo on aaltoliikettä', 'Että maapallo on pyöreä', 'Miten sähkö syntyy salamassa'],
    'Ilmiötä kutsutaan fissioksi. Sitä hyödynnetään nykyään ydinvoimaloissa sähkön tuottamiseen.'),
  q8('90', 'Minkä kirjoitusvälineen unkarilainen László Bíró patentoi vuonna 1938?', 'Kuulakärkikynän', ['Lyijykynän', 'Täytekynän', 'Kirjoituskoneen'],
    'Bíró oli toimittaja, jota harmitti täytekynän tahriva muste. Kuulakärkikynän kärjessä pyörivä pieni kuula levittää musteen tasaisesti.'),
  q8('91', 'Minkä lentolaitteen Igor Sikorsky kehitti käyttökelpoiseksi vuonna 1939?', 'Helikopterin', ['Suihkukoneen', 'Purjekoneen', 'Ilmalaivan'],
    'Helikopteri pystyy nousemaan suoraan ylös ja leijumaan paikallaan. Siksi se sopii hyvin pelastus- ja sairaankuljetustehtäviin.'),
  q8('92', 'Minkä lentokonemoottorin Frank Whittle ja Hans von Ohain kehittivät toisistaan tietämättä 1930-luvulla?', 'Suihkumoottorin', ['Höyrykoneen', 'Sähkömoottorin', 'Dieselmoottorin'],
    'Suihkumoottori imee ilmaa, puristaa sen ja puhaltaa sen kovaa vauhtia ulos. Nykyiset matkustajakoneet lentävät suihkumoottoreilla.'),
  q8('93', 'Mikä keittiölaite keksittiin vuonna 1945, kun insinööri huomasi tutkalaitteen sulattaneen suklaapatukan taskussaan?', 'Mikroaaltouuni', ['Jääkaappi', 'Kahvinkeitin', 'Astianpesukone'],
    'Percy Spencer kokeili seuraavaksi popcornia, joka poksahteli. Ensimmäiset mikroaaltouunit olivat jääkaapin kokoisia.'),
  q8('94', 'Mikä suomalainen kemisti sai Nobelin palkinnon vuonna 1945 keksittyään tavan säilöä tuoretta rehua karjalle?', 'A. I. Virtanen', ['Alvar Aalto', 'Paavo Nurmi', 'Elias Lönnrot'],
    'AIV-rehu säilyi talven yli happamana. Lehmät saivat ravinteikasta ruokaa myös talvella, ja maidon laatu parani.'),
  q8('95', 'Mikä oli Yhdysvalloissa 1940-luvulla rakennettu ENIAC?', 'Yksi ensimmäisistä elektronisista tietokoneista', ['Ensimmäinen avaruusraketti', 'Suuri radioteleskooppi', 'Sähköauto'],
    'ENIAC painoi noin 27 tonnia ja täytti kokonaisen huoneen. Silti se oli laskutehoiltaan heikompi kuin nykyinen taskulaskin.'),
  q8('96', 'Mikä vuonna 1947 keksitty pieni elektroniikan osa korvasi suuret radioputket ja mahdollisti pienet laitteet?', 'Transistori', ['Hehkulamppu', 'Paristo', 'Kondensaattori'],
    'Transistorin ansiosta radiot ja tietokoneet pienenivät. Nykyisessä puhelimessa on miljardeja transistoreja.'),
  q8('97', 'Minkä kameran Edwin Land esitteli vuonna 1948?', 'Pikakameran, joka kehitti kuvan heti', ['Digitaalikameran', 'Elokuvakameran', 'Kännykkäkameran'],
    'Polaroid-kameran kuva tuli ulos kamerasta ja ilmestyi näkyviin muutamassa minuutissa. Idea syntyi, kun Landin tytär kysyi, miksi kuvaa ei näe heti.'),
  q8('98', 'Mikä 1900-luvun alussa keksitty kodinkone imee pölyn matoilta?', 'Pölynimuri', ['Pesukone', 'Silitysrauta', 'Mattopiiska'],
    'Ensimmäiset pölynimurit olivat niin suuria, että niitä vedettiin hevosella talon eteen. Pienemmät kotikoneet yleistyivät 1920-luvulla.'),
  q8('99', 'Mikä kodinkone alkoi 1920-luvulla korvata kodeissa jäällä viilennetyt jääkellarit ja kylmäkaapit?', 'Sähköjääkaappi', ['Mikroaaltouuni', 'Pakastelokero', 'Ilmalämpöpumppu'],
    'Jääkaapin ansiosta ruoka säilyi pidempään ja kaupassa piti käydä harvemmin. Suomen kodeissa jääkaapit yleistyivät vasta 1950–1960-luvuilla.'),
];

// 9. luokka: 1950-luvulta nykypäivään
const grade9 = [
  q9('61', 'Mitkä tutkijat selvittivät vuonna 1953 DNA:n kierreportaita muistuttavan rakenteen?', 'James Watson ja Francis Crick', ['Wrightin veljekset', 'Marie ja Pierre Curie', 'Steve Jobs ja Steve Wozniak'],
    'Rosalind Franklinin röntgenkuvat auttoivat ratkaisevasti löydössä. DNA sisältää eliöiden perimän eli ohjeet niiden rakentumiselle.'),
  q9('62', 'Mihin tautiin Jonas Salk kehitti rokotteen vuonna 1955?', 'Polioon', ['Isorokkoon', 'Malariaan', 'Flunssaan'],
    'Polio halvaannutti vuosittain tuhansia lapsia. Salk ei patentoinut rokotettaan, jotta se olisi kaikkien saatavilla.'),
  q9('63', 'Minkä kiinnittimen sveitsiläinen George de Mestral patentoi vuonna 1955 nähtyään takiaisten tarttuvan koiransa turkkiin?', 'Tarranauhan', ['Vetoketjun', 'Hakaneulan', 'Painonapin'],
    'Tarranauhassa pienet koukut tarttuvat silmukoihin. Luonnosta mallia ottavaa keksimistä kutsutaan biomimetiikaksi.'),
  q9('64', 'Mikä aurinkoenergiaa suoraan sähköksi muuttava laite kehitettiin käyttökelpoiseksi vuonna 1954?', 'Aurinkopaneeli', ['Tuulivoimala', 'Ydinreaktori', 'Höyryturbiini'],
    'Ensimmäiset aurinkopaneelit olivat kalliita ja niitä käytettiin satelliiteissa. Nykyään niitä näkee talojen katoilla myös Suomessa.'),
  q9('65', 'Mikä vuonna 1958 keksitty pieni elektroniikan osa sisältää kokonaisen virtapiirin yhdellä piilevyllä?', 'Mikrosiru', ['Hehkulamppu', 'Radioputki', 'Kuulakärki'],
    'Mikrosiruja eli mikropiirejä on lähes kaikissa nykyisissä laitteissa, kuten puhelimissa, autoissa ja pesukoneissa.'),
  q9('66', 'Mikä vuonna 1960 rakennettu laite tuottaa voimakasta ja hyvin kapeaa valonsädettä?', 'Laser', ['Taskulamppu', 'Tutka', 'Majakka'],
    'Laseria käytetään esimerkiksi silmäleikkauksissa, viivakoodinlukijoissa ja valokuiduissa, jotka kuljettavat internetliikennettä.'),
  q9('67', 'Missä maassa tehtiin maailman ensimmäinen sydämensiirtoleikkaus vuonna 1967?', 'Etelä-Afrikassa', ['Suomessa', 'Japanissa', 'Brasiliassa'],
    'Leikkauksen teki kirurgi Christiaan Barnard Kapkaupungissa. Nykyään sydämensiirtoja tehdään myös Suomessa.'),
  q9('68', 'Minkä suomalainen yhtiö Fiskars toi myyntiin vuonna 1967, ja niistä tuli maailmankuulu muotoiluklassikko?', 'Oranssikahvaiset sakset', ['Kumisaappaat', 'Puukko', 'Lumilapio'],
    'Saksien kahvat olivat ensimmäisiä muovisia kahvoja. Oranssi väri oli sattumaa, mutta siitä tuli Fiskarsin tavaramerkki.'),
  q9('69', 'Mikä vuonna 1969 rakennettu tietokoneverkko oli internetin edeltäjä?', 'ARPANET', ['Nokia', 'Facebook', 'Wikipedia'],
    'ARPANET yhdisti aluksi neljä yliopistojen tietokonetta Yhdysvalloissa. Siitä kasvoi vähitellen maailmanlaajuinen internet.'),
  q9('70', 'Minkä merkin Ray Tomlinson otti käyttöön vuonna 1971, kun hän lähetti ensimmäisen sähköpostin?', '@-merkin eli at-merkin', ['#-merkin', '&-merkin', '€-merkin'],
    'Merkki erottaa käyttäjän nimen ja palvelimen nimen toisistaan. Suomessa sitä kutsutaan usein miukumauku- tai kissanhäntämerkiksi.'),
  q9('71', 'Mitä tuotteessa luettiin ensimmäisen kerran kaupan kassalla vuonna 1974?', 'Viivakoodi', ['Lähimaksusiru', 'QR-koodi', 'Hintalappu'],
    'Ensimmäinen viivakoodilla myyty tuote oli purukumipaketti. Viivakoodi nopeutti kassajonoja ja varastonhallintaa.'),
  q9('72', 'Mikä hammasystävällinen makeutusaine tuli suomalaisten tutkimusten ansiosta tunnetuksi purukumeissa 1970-luvulla?', 'Ksylitoli', ['Sakariini', 'Aspartaami', 'Hunaja'],
    'Turun yliopiston tutkimuksissa havaittiin, että ksylitoli vähentää reikiä hampaissa. Ksylitolia valmistetaan esimerkiksi koivusta.'),
  q9('73', 'Mikä yliäänellä lentänyt matkustajakone aloitti reittilennot vuonna 1976?', 'Concorde', ['Hindenburg', 'Boeing 747', 'Zeppelin'],
    'Concorde lensi Lontoosta New Yorkiin noin kolmessa ja puolessa tunnissa. Liikenne lopetettiin vuonna 2003, koska lennot olivat kalliita.'),
  q9('74', 'Missä otettiin käyttöön Suomen ensimmäinen ydinvoimala vuonna 1977?', 'Loviisassa', ['Imatralla', 'Tampereella', 'Rovaniemellä'],
    'Ydinvoima tuottaa sähköä ilman hiilidioksidipäästöjä. Nykyään Suomessa on ydinvoimaloita Loviisassa ja Olkiluodossa.'),
  q9('75', 'Mitkä yritykset toivat henkilökohtaiset tietokoneet tavallisten ihmisten koteihin ja toimistoihin 1970–1980-luvuilla?', 'Apple ja IBM', ['Nokia ja Kone', 'Ford ja Benz', 'Disney ja Fazer'],
    'Ennen tätä tietokoneet olivat suuria ja kalliita laitteita yliopistoissa ja suuryrityksissä. Kotitietokoneilla pelattiin, kirjoitettiin ja ohjelmoitiin.'),
  q9('76', 'Mikä lääketieteen saavutus tehtiin vuonna 1978, kun Englannissa syntyi Louise Brown?', 'Ensimmäinen koeputkihedelmöityksellä alkunsa saanut lapsi', ['Ensimmäinen sydämensiirto', 'Ensimmäinen röntgenkuva', 'Ensimmäinen rokote'],
    'Koeputkihedelmöityksessä munasolu hedelmöitetään laboratoriossa. Menetelmän avulla on syntynyt miljoonia lapsia.'),
  q9('77', 'Minkä suomalainen yhtiö Polar keksi vuonna 1982?', 'Langattoman sykemittarin', ['Matkapuhelimen', 'Navigaattorin', 'Sähköauton'],
    'Sykemittarin keksiminen sai alkunsa Oulun yliopistosta ja hiihtovalmentajien tarpeista. Nykyään syke mitataan monella urheilukellolla.'),
  q9('78', 'Mikä vuonna 1982 markkinoille tullut levy tallensi musiikin digitaalisesti ja luettiin laservalolla?', 'CD-levy', ['Vinyylilevy', 'C-kasetti', 'Disketti'],
    'CD-levyllä ääni ei kulunut soitettaessa, toisin kuin vinyylilevyllä. Myöhemmin musiikin kuuntelu siirtyi suoratoistopalveluihin.'),
  q9('79', 'Mikä Neuvostoliitossa vuonna 1984 kehitetty palikkapeli on yksi maailman myydyimmistä videopeleistä?', 'Tetris', ['Pong', 'Angry Birds', 'Minecraft'],
    'Tetriksen keksi tietokonetutkija Aleksei Pažitnov. Peli levisi myöhemmin lähes kaikille pelikoneille ja puhelimille.'),
  q9('80', 'Minkä internetin keskustelupalvelun suomalainen Jarkko Oikarinen kehitti vuonna 1988?', 'IRC:n', ['Facebookin', 'Wikipedian', 'Googlen'],
    'IRC eli Internet Relay Chat oli yksi ensimmäisistä reaaliaikaisista verkkokeskustelupalveluista. Sitä käytettiin ympäri maailmaa.'),
  q9('81', 'Mikä avaruusteleskooppi lähetettiin kiertämään Maata vuonna 1990?', 'Hubble', ['Sputnik', 'Apollo', 'Vostok'],
    'Avaruudessa ilmakehä ei sumenna kuvia. Hubblen kuvat ovat paljastaneet esimerkiksi kaukaisia galakseja ja tähtien syntyä.'),
  q9('82', 'Missä maassa soitettiin maailman ensimmäinen GSM-matkapuhelu vuonna 1991?', 'Suomessa', ['Yhdysvalloissa', 'Japanissa', 'Ruotsissa'],
    'Puhelun soitti pääministeri Harri Holkeri. GSM-tekniikka teki matkapuhelimista digitaalisia ja mahdollisti myöhemmin tekstiviestit.'),
  q9('83', 'Minkä käyttöjärjestelmän suomalainen opiskelija Linus Torvalds aloitti vuonna 1991?', 'Linuxin', ['Windowsin', 'iOS:n', 'Symbianin'],
    'Linux on avointa lähdekoodia, eli kuka tahansa saa käyttää ja parantaa sitä. Linux pyörittää nykyään esimerkiksi suurinta osaa maailman palvelimista ja Android-puhelimia.'),
  q9('84', 'Mikä vuonna 1991 kaupalliseen käyttöön tullut akku on nykyisten puhelinten ja sähköautojen voimanlähde?', 'Litiumioniakku', ['Lyijyakku', 'Höyrykattila', 'Voltan paristo'],
    'Litiumioniakku on kevyt ja sen voi ladata satoja kertoja. Sen kehittäjät saivat Nobelin palkinnon vuonna 2019.'),
  q9('85', 'Minkä tietoturvaohjelman suomalainen Tatu Ylönen kehitti vuonna 1995 suojaamaan tietoliikennettä?', 'SSH:n', ['Linuxin', 'IRC:n', 'Angry Birdsin'],
    'SSH salaa tietokoneiden välisen yhteyden, jotta salasanoja ei voi urkkia verkosta. Sitä käytetään yhä kaikkialla maailmassa.'),
  q9('86', 'Mikä eläin oli maailman ensimmäinen aikuisen nisäkkään solusta kloonattu eläin vuonna 1996?', 'Dolly-lammas', ['Laika-koira', 'Hiiri Mikki', 'Simpanssi Ham'],
    'Dolly syntyi Skotlannissa ja oli geneettisesti samanlainen kuin lammas, jonka solusta se luotiin. Kloonaus herätti paljon eettistä keskustelua.'),
  q9('87', 'Mikä tietokone voitti vuonna 1997 shakin maailmanmestarin Garri Kasparovin?', 'Deep Blue', ['ENIAC', 'Linux', 'Tetris'],
    'Voitto oli merkkipaalu tekoälyn historiassa. Nykyään tekoäly osaa myös esimerkiksi tunnistaa kuvia ja kirjoittaa tekstiä.'),
  q9('88', 'Mikä useiden maiden yhteinen tutkimuslaitos alettiin koota avaruuteen vuonna 1998?', 'Kansainvälinen avaruusasema ISS', ['Hubble-teleskooppi', 'Sputnik', 'Apollo 11'],
    'ISS kiertää Maan noin puolessatoista tunnissa. Siellä on asunut astronautteja yhtäjaksoisesti vuodesta 2000.'),
  q9('89', 'Mikä vapaaehtoisten kirjoittama verkkotietosanakirja perustettiin vuonna 2001?', 'Wikipedia', ['Google', 'YouTube', 'IRC'],
    'Kuka tahansa voi muokata Wikipediaa. Suomenkielinen Wikipedia on yksi suurimmista pienen kielen Wikipedioista.'),
  q9('90', 'Mikä suuri tutkimushanke saatiin päätökseen vuonna 2003, kun ihmisen perimä oli selvitetty?', 'Ihmisen genomiprojekti', ['Apollo-ohjelma', 'Manhattan-projekti', 'ARPANET'],
    'Perimän kartoitus auttaa ymmärtämään perinnöllisiä sairauksia ja kehittämään uusia hoitoja.'),
  q9('91', 'Minkä planeetan pinnalla tutkimusmönkijät ovat liikkuneet ja etsineet merkkejä vedestä vuodesta 1997 lähtien?', 'Marsin', ['Jupiterin', 'Venuksen', 'Saturnuksen'],
    'Mönkijöitä ohjataan Maasta, ja viesti kulkee perille useissa minuuteissa. Ne ovat löytäneet todisteita siitä, että Marsissa on joskus virrannut vettä.'),
  q9('92', 'Mikä vuonna 2007 julkaistu puhelin teki kosketusnäytöllisistä älypuhelimista suosittuja?', 'iPhone', ['Nokia 3310', 'Walkman', 'Game Boy'],
    'Älypuhelimessa on puhelin, kamera, nettiselain ja sovelluskauppa samassa laitteessa. Älypuhelimet muuttivat tapaa, jolla ihmiset viestivät ja viettävät aikaa.'),
  q9('93', 'Mikä suomalaisen Rovion vuonna 2009 julkaisema mobiilipeli nousi maailmanlaajuiseksi menestykseksi?', 'Angry Birds', ['Tetris', 'Clash of Clans', 'Pac-Man'],
    'Pelissä linnut lingotaan rakennelmiin. Angry Birdsistä tehtiin myöhemmin myös elokuvia ja leluja.'),
  q9('94', 'Mihin satelliittipaikannusjärjestelmää GPS käytetään?', 'Sijainnin selvittämiseen kartalla', ['Sään muuttamiseen', 'Puheluiden salaamiseen', 'Sähkön tuottamiseen'],
    'Puhelin laskee sijaintinsa useiden satelliittien signaaleista. Tarkka paikannus edellyttää Einsteinin suhteellisuusteorian huomioimista.'),
];

export const grades = { 6: grade6, 7: grade7, 8: grade8, 9: grade9 };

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

if (process.argv[1].endsWith('inventions.mjs')) {
  const file = path.join(process.cwd(), 'src', 'data', 'questions.json');
  let text = fs.readFileSync(file, 'utf8');
  const data = JSON.parse(text);
  for (const g of ['6', '7', '8', '9']) {
    const keepIds = new Set(keep[g].map((s) => `hist_${g}_${s}`));
    const kept = data.history[g].filter((x) => keepIds.has(x.id));
    const ids = new Set(kept.map((x) => x.id));
    const added = grades[g].filter((x) => !ids.has(x.id));
    const all = [...kept, ...added];
    // Uudet numeroidut kysymykset loppuun numerojärjestyksessä
    console.log(`${g}. luokka: säilytettiin ${kept.length}, poistettiin ${data.history[g].length - kept.length}, lisättiin ${added.length}, yhteensä ${all.length}`);
    text = writeGrade(text, g, all);
  }
  JSON.parse(text);
  fs.writeFileSync(file, text);
}
