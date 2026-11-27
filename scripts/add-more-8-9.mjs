// Kertakäyttöinen: lisää 8. ja 9. luokalle 20 kysymystä kummallekin
// Käyttö: node scripts/add-more-8-9.mjs && node scripts/build-images.mjs
import fs from 'fs';
import path from 'path';
import { insertGrade } from './add-more-6-7.mjs';

const q = (grade) => (id, question, correct, wrong, explanation) => ({
  id: `hist_${grade}_${id}`,
  question,
  options: [correct, ...wrong],
  correct,
  explanation,
});
const q8 = q(8);
const q9 = q(9);

const grade8 = [
  // Ensimmäisen maailmansodan jälkeen
  q8('41', 'Minä päivänä ensimmäinen maailmansota päättyi aselepoon?', '11. marraskuuta 1918', ['6. joulukuuta 1917', '1. syyskuuta 1939', '28. kesäkuuta 1914'],
    'Aselepo astui voimaan "yhdennentoista kuun yhdentenätoista päivänä kello 11". Monissa maissa päivää vietetään yhä sodan uhrien muistopäivänä.'),
  q8('42', 'Minä vuonna Neuvostoliitto eli Sosialististen neuvostotasavaltojen liitto perustettiin?', '1922', ['1905', '1917', '1945'],
    'Bolševikit voittivat Venäjän sisällissodan, jonka jälkeen Venäjä ja sen ympärillä olleet neuvostotasavallat yhdistettiin Neuvostoliitoksi.'),
  q8('43', 'Mitä tarkoitti maatalouden kollektivisointi Stalinin Neuvostoliitossa?', 'Talonpoikien tilat yhdistettiin valtion valvomiksi yhteistiloiksi', ['Talonpojat saivat ostaa lisää maata', 'Maatalous lopetettiin kokonaan', 'Pellot myytiin ulkomaille'],
    'Yhteistiloja kutsuttiin kolhooseiksi. Pakkokollektivisointi aiheutti 1930-luvun alussa nälänhädän, jossa kuoli miljoonia ihmisiä erityisesti Ukrainassa.'),
  q8('44', 'Mitä natsi-Saksassa tapahtui marraskuussa 1938 niin sanottuna kristalliyönä?', 'Juutalaisten liikkeitä, koteja ja synagogia hävitettiin', ['Berliiniin rakennettiin lasipalatsi', 'Saksa hyökkäsi Puolaan', 'Hitler nimitettiin kansleriksi'],
    'Nimi tulee kaduille levinneistä ikkunalasinsiruista. Kristalliyö oli selvä merkki siitä, että juutalaisvaino muuttui yhä väkivaltaisemmaksi.'),
  q8('45', 'Kuka johti natsi-Saksan propagandaministeriötä?', 'Joseph Goebbels', ['Hermann Göring', 'Heinrich Himmler', 'Rudolf Hess'],
    'Propaganda levisi radion, elokuvien, julisteiden ja suurten joukkotilaisuuksien kautta. Sen tarkoitus oli saada kansa tukemaan natseja ja vihaamaan heidän vihollisiaan.'),
  q8('46', 'Minkä maan Saksa liitti itseensä maaliskuussa 1938?', 'Itävallan', ['Sveitsin', 'Tanskan', 'Unkarin'],
    'Liittämistä kutsutaan sanalla Anschluss. Länsivallat eivät puuttuneet asiaan, mikä rohkaisi Hitleriä vaatimaan lisää alueita.'),
  q8('47', 'Minkä maan Sudeettialueen Saksa sai Münchenin sopimuksessa syyskuussa 1938?', 'Tšekkoslovakian', ['Puolan', 'Ranskan', 'Liettuan'],
    'Iso-Britannia ja Ranska myöntyivät Hitlerin vaatimuksiin toivoen rauhaa. Tätä myöntyväisyyspolitiikkaa pidetään myöhemmin virheenä.'),
  q8('48', 'Mitä tarkoittaa Saksan sodan alussa käyttämä salamasota?', 'Nopeaa hyökkäystä panssarivaunuin ja lentokonein', ['Sotaa, jota käytiin vain ukkosella', 'Pitkää juoksuhautasotaa', 'Sotaa ilman aseita'],
    'Salamasodassa (Blitzkrieg) vihollisen puolustus murrettiin nopeasti. Näin Saksa valtasi Puolan, Ranskan ja muita maita muutamassa viikossa.'),

  // Talvisota ja jatkosota
  q8('49', 'Mitä talvisodassa tarkoitettiin motilla?', 'Saarrettua vihollisjoukkoa, joka pilkottiin osiin', ['Suomalaista hiihtokivääriä', 'Puolustuslinjan bunkkeria', 'Sotilaiden ruoka-annosta'],
    'Suomalaiset hiihtojoukot katkaisivat teillä kulkeneet neuvostokolonnat ja saartoivat ne. Tunnetuimpia mottitaisteluja ovat Suomussalmi ja Raatteen tie.'),
  q8('50', 'Mikä kansainvälinen järjestö erotti Neuvostoliiton jäsenyydestään talvisodan vuoksi joulukuussa 1939?', 'Kansainliitto', ['Yhdistyneet kansakunnat', 'Nato', 'Punainen Risti'],
    'Erottaminen osoitti, että maailma piti Neuvostoliittoa hyökkääjänä. Konkreettista sotilasapua Suomi sai kuitenkin vain vähän.'),
  q8('51', 'Kuka oli Suomen presidentti suurimman osan jatkosodasta, vuosina 1940–1944?', 'Risto Ryti', ['K. J. Ståhlberg', 'Urho Kekkonen', 'J. K. Paasikivi'],
    'Ryti lupasi kesällä 1944 Saksalle henkilökohtaisesti, ettei Suomi tee erillisrauhaa. Hän erosi pian, jotta Mannerheim pystyi tekemään rauhan.'),
  q8('52', 'Minkä naisten maanpuolustusjärjestön jäsenet toimivat sotien aikana esimerkiksi lääkintä-, muonitus- ja ilmavalvontatehtävissä?', 'Lotta Svärdin', ['Marttaliiton', 'Partioliiton', 'Punaisen Ristin nuorten'],
    'Lottia oli parhaimmillaan yli 200 000. Järjestö lakkautettiin syksyllä 1944 välirauhan ehtojen mukaisesti.'),
  q8('53', 'Mikä kesällä 1944 käyty taistelu on Pohjoismaiden historian suurin?', 'Tali–Ihantalan taistelu', ['Tampereen taistelu', 'Suomussalmen taistelu', 'Narvan taistelu'],
    'Suomalaiset pysäyttivät Neuvostoliiton suurhyökkäyksen Karjalan kannaksella. Tämä mahdollisti välirauhan solmimisen syksyllä 1944.'),

  // Toinen maailmansota maailmalla
  q8('54', 'Minkä Neuvostoliiton kaupungin Saksa piiritti lähes 900 päivän ajan vuosina 1941–1944?', 'Leningradin', ['Moskovan', 'Kiovan', 'Murmanskin'],
    'Piirityksen aikana yli miljoona kaupunkilaista kuoli, suurin osa nälkään. Nykyään kaupungin nimi on taas Pietari.'),
  q8('55', 'Mikä oli Britannian taistelu vuonna 1940?', 'Saksan ja Britannian ilmavoimien taistelu Englannin yllä', ['Britannian sisällissota', 'Meritaistelu Tyynellä valtamerellä', 'Jalkaväen taistelu Pariisissa'],
    'Britannian ilmavoimat torjuivat Saksan hyökkäyksen, ja Hitlerin suunnitelma maihinnoususta Englantiin raukesi.'),
  q8('56', 'Millä nimellä tunnetaan Saksan hyökkäys Neuvostoliittoon kesäkuussa 1941?', 'Operaatio Barbarossa', ['Operaatio Overlord', 'Operaatio Merileijona', 'Operaatio Myrsky'],
    'Hyökkäys alkoi 22. kesäkuuta 1941. Saksalaiset etenivät aluksi nopeasti, mutta heidät pysäytettiin Moskovan edustalla talvella.'),
  q8('57', 'Milloin Saksa antautui ja sota päättyi Euroopassa?', 'Toukokuussa 1945', ['Syyskuussa 1944', 'Joulukuussa 1941', 'Elokuussa 1946'],
    'Hitler oli tehnyt itsemurhan Berliinissä huhtikuun lopussa. Neuvostojoukot olivat valloittaneet kaupungin, ja Saksa antautui ehdoitta.'),
  q8('58', 'Ketkä kolme johtajaa sopivat sodanjälkeisestä Euroopasta Jaltan konferenssissa helmikuussa 1945?', 'Roosevelt, Churchill ja Stalin', ['Hitler, Mussolini ja Stalin', 'Mannerheim, Ryti ja Paasikivi', 'Kennedy, de Gaulle ja Hruštšov'],
    'Jaltassa sovittiin muun muassa Saksan jakamisesta miehitysvyöhykkeisiin. Itä-Eurooppa jäi käytännössä Neuvostoliiton vaikutuspiiriin.'),
  q8('59', 'Missä kaupungissa natsijohtajia tuomittiin sotarikoksista vuosina 1945–1946?', 'Nürnbergissä', ['Lontoossa', 'Moskovassa', 'Genevessä'],
    'Oikeudenkäynneissä syytettiin muun muassa rikoksista ihmisyyttä vastaan. Ne loivat pohjan nykyiselle kansainväliselle rikosoikeudelle.'),
  q8('60', 'Mikä vuonna 1947 solmittu rauhansopimus vahvisti Suomen ja Neuvostoliiton rajan sotien jälkeen?', 'Pariisin rauhansopimus', ['Versailles’n rauha', 'Tarton rauha', 'Haminan rauha'],
    'Sopimus vahvisti välirauhan ehdot: Karjala ja Petsamo luovutettiin, Porkkala vuokrattiin ja Suomen armeijan kokoa rajoitettiin.'),
];

const grade9 = [
  // Kylmä sota
  q9('41', 'Minkä maan kansannousun Neuvostoliitto kukisti panssarivaunuin vuonna 1956?', 'Unkarin', ['Suomen', 'Itävallan', 'Jugoslavian'],
    'Unkarilaiset vaativat vapautta ja irtautumista Varsovan liitosta. Kansannousu murskattiin, ja noin 200 000 unkarilaista pakeni länteen.'),
  q9('42', 'Minkä maan vapausliikkeen eli "Prahan kevään" Varsovan liiton joukot kukistivat vuonna 1968?', 'Tšekkoslovakian', ['Puolan', 'Romanian', 'Itä-Saksan'],
    'Tšekkoslovakian johto halusi "sosialismia ihmiskasvoin", esimerkiksi sananvapautta. Neuvostoliitto ei hyväksynyt uudistuksia.'),
  q9('43', 'Mikä puolalainen ammattiliitto haastoi kommunistisen hallinnon 1980-luvulla Lech Wałęsan johdolla?', 'Solidaarisuus', ['Komintern', 'Glasnost', 'Punakaarti'],
    'Solidaarisuus syntyi Gdańskin telakan lakosta vuonna 1980. Vuonna 1989 Puolassa pidettiin osittain vapaat vaalit, ja Wałęsasta tuli myöhemmin presidentti.'),
  q9('44', 'Miten länsivallat vastasivat, kun Neuvostoliitto katkaisi maayhteydet Länsi-Berliiniin vuosina 1948–1949?', 'Ne lennättivät kaupunkiin ruokaa ja hiiltä ilmasillalla', ['Ne hyökkäsivät Moskovaan', 'Ne luovuttivat Länsi-Berliinin', 'Ne rakensivat tunnelin Ranskaan'],
    'Lentokoneita laskeutui Länsi-Berliiniin parhaimmillaan muutaman minuutin välein. Saarto purettiin keväällä 1949.'),
  q9('45', 'Minä vuonna Itä- ja Länsi-Saksa yhdistyivät jälleen yhdeksi valtioksi?', '1990', ['1961', '1975', '2000'],
    'Saksa oli jaettu kahdeksi valtioksi vuonna 1949. Yhdistyminen tapahtui 3. lokakuuta 1990, vajaa vuosi muurin murtumisen jälkeen.'),
  q9('46', 'Mikä Yhdysvaltain presidentti murhattiin Dallasissa vuonna 1963?', 'John F. Kennedy', ['Abraham Lincoln', 'Richard Nixon', 'Franklin D. Roosevelt'],
    'Kennedy oli presidenttinä Kuuban ohjuskriisin aikana. Hän myös lupasi, että Yhdysvallat vie ihmisen Kuuhun ennen 1960-luvun loppua.'),
  q9('47', 'Minä vuonna Israelin valtio perustettiin?', '1948', ['1918', '1939', '1967'],
    'Perustamista seurasi heti sota naapurimaiden kanssa, ja satoja tuhansia palestiinalaisia joutui pakolaisiksi. Israelin ja palestiinalaisten konflikti jatkuu yhä.'),
  q9('48', 'Mihin maahan Neuvostoliitto hyökkäsi vuonna 1979 ja kävi sotaa kymmenen vuotta?', 'Afganistaniin', ['Kiinaan', 'Iraniin', 'Suomeen'],
    'Sota oli Neuvostoliitolle kallis ja epäonnistunut. Sitä on verrattu Yhdysvaltojen Vietnamin sotaan.'),
  q9('49', 'Mikä oli "Baltian ketju" elokuussa 1989?', 'Noin kahden miljoonan ihmisen ihmisketju Tallinnasta Vilnaan', ['Rautatie Leningradista Riikaan', 'Neuvostoliiton sotilastukikohtien sarja', 'Itämeren ylittävä silta'],
    'Virolaiset, latvialaiset ja liettualaiset vaativat itsenäisyyttä rauhanomaisesti. Maat itsenäistyivät uudelleen vuonna 1991.'),

  // Suomi
  q9('50', 'Kuka oli Suomen presidentti vuosina 1982–1994, Kekkosen jälkeen?', 'Mauno Koivisto', ['Martti Ahtisaari', 'Urho Kekkonen', 'Sauli Niinistö'],
    'Koiviston aikana kylmä sota päättyi ja Neuvostoliitto hajosi. Hänen kaudellaan myös presidentin valtaoikeuksia alettiin vähentää.'),
  q9('51', 'Mikä oli Suomen noottikriisi vuonna 1961?', 'Neuvostoliiton vaatimus aloittaa YYA-sopimuksen mukaiset sotilaalliset neuvottelut', ['Suomen markan arvon romahdus', 'Riita Ruotsin kanssa Ahvenanmaasta', 'Kiista olympialaisten järjestämisestä'],
    'Kekkonen matkusti tapaamaan Neuvostoliiton johtajaa Nikita Hruštšovia, ja neuvotteluista luovuttiin. Kriisi vahvisti Kekkosen asemaa.'),
  q9('52', 'Mihin tehtäviin suomalaisia sotilaita on lähetetty YK:n joukoissa vuodesta 1956 lähtien?', 'Rauhanturvaamiseen', ['Avaruustutkimukseen', 'Valloitussotiin', 'Olympiakisojen järjestämiseen'],
    'Ensimmäinen operaatio oli Suezilla Egyptissä. Kymmenet tuhannet suomalaiset ovat palvelleet rauhanturvaajina esimerkiksi Kyproksella ja Libanonissa.'),

  // Nykymaailma
  q9('53', 'Missä tapahtui vuonna 1986 maailman pahin ydinvoimalaonnettomuus?', 'Tšernobylissä', ['Fukushimassa', 'Loviisassa', 'Hiroshimassa'],
    'Ydinvoimala sijaitsi Neuvostoliittoon kuuluneessa Ukrainassa. Radioaktiivista laskeumaa levisi myös Suomeen.'),
  q9('54', 'Minä päivänä Venäjä aloitti laajamittaisen hyökkäyksen Ukrainaan?', '24. helmikuuta 2022', ['9. marraskuuta 1989', '11. syyskuuta 2001', '1. tammikuuta 1995'],
    'Hyökkäys on Euroopan suurin sota sitten toisen maailmansodan. Se sai Suomen ja Ruotsin hakemaan Naton jäsenyyttä.'),
  q9('55', 'Minkä Ukrainalle kuuluneen niemimaan Venäjä valtasi ja liitti itseensä vuonna 2014?', 'Krimin', ['Kuolan', 'Jyllannin', 'Balkanin'],
    'Liittämistä ei ole hyväksytty kansainvälisesti. Samana vuonna Itä-Ukrainassa alkoivat taistelut Venäjän tukemien joukkojen kanssa.'),
  q9('56', 'Kuka Kiinan johtaja aloitti vuonna 1978 talousuudistukset, joiden ansiosta Kiinasta kasvoi talousmahti?', 'Deng Xiaoping', ['Mao Zedong', 'Sun Yat-sen', 'Kim Il-sung'],
    'Deng salli yksityisyritykset ja ulkomaiset sijoitukset, mutta kommunistinen puolue säilytti vallan. Kiina on nykyään yksi maailman suurimmista talouksista.'),
  q9('57', 'Mitä Pekingin Taivaallisen rauhan aukiolla tapahtui kesäkuussa 1989?', 'Armeija kukisti väkivaltaisesti demokratiaa vaatineet mielenosoittajat', ['Kiinan olympialaiset avattiin', 'Mao julisti kansantasavallan', 'Kiina liittyi YK:hon'],
    'Uhrien tarkkaa määrää ei tiedetä. Tapahtumista puhuminen on Kiinassa edelleen sensuroitua.'),
  q9('58', 'Mitä tarkoittaa globalisaatio?', 'Maailman maiden talouksien ja kulttuurien kytkeytymistä yhä tiiviimmin toisiinsa', ['Maapallon lämpenemistä', 'Kansallisvaltioiden syntyä 1800-luvulla', 'Siirtomaiden valloittamista'],
    'Kauppa, matkailu, internet ja kansainväliset yritykset yhdistävät maailmaa. Siksi esimerkiksi talouskriisit ja taudit leviävät nopeasti maasta toiseen.'),
  q9('59', 'Minä vuonna Maailman terveysjärjestö WHO julisti koronaviruksen aiheuttaman covid-19-taudin pandemiaksi?', '2020', ['2001', '2010', '2023'],
    'Pandemian vuoksi kouluja suljettiin ja moni opiskeli etänä. Rokotteet kehitettiin ennätysnopeasti.'),
  q9('60', 'Mikä vuonna 2010 Tunisiasta alkanut mielenosoitusten aalto levisi moniin Pohjois-Afrikan ja Lähi-idän maihin?', 'Arabikevät', ['Prahan kevät', 'Solidaarisuus', 'Kulttuurivallankumous'],
    'Mielenosoittajat vaativat demokratiaa ja parempaa elämää. Joissakin maissa hallitsijat kaatuivat, mutta esimerkiksi Syyriassa syttyi pitkä sisällissota.'),
];

// Kysymys -> olemassa oleva kuva, kun aihe sopii
export const more89Images = {
  hist_8_41: 'hist_7_39',
  hist_8_45: 'hist_8_20',
  hist_8_49: 'hist_8_28',
  hist_8_50: 'hist_8_17',
  hist_8_51: 'hist_9_18',
  hist_8_53: 'hist_8_31',
  hist_8_56: 'hist_8_26',
  hist_8_60: 'hist_8_29',
  hist_9_41: 'hist_9_04',
  hist_9_45: 'hist_9_15',
  hist_9_48: 'hist_9_11',
  hist_9_50: 'hist_9_18',
  hist_9_51: 'hist_9_17',
};

if (process.argv[1].endsWith('add-more-8-9.mjs')) {
  const file = path.join(process.cwd(), 'src', 'data', 'questions.json');
  let text = fs.readFileSync(file, 'utf8');
  text = insertGrade(text, '8', grade8);
  text = insertGrade(text, '9', grade9);
  JSON.parse(text);
  fs.writeFileSync(file, text);
}
