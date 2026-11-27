// Kertakäyttöinen: lisää 9. luokan kysymykset (kylmä sota – nykypäivä)
// Käyttö: node scripts/add-grade9.mjs && node scripts/build-images.mjs
import fs from 'fs';
import path from 'path';
import { insertGrade } from './add-more-6-7.mjs';

const q = (id, question, correct, wrong, explanation) => ({
  id: `hist_9_${id}`,
  question,
  options: [correct, ...wrong],
  correct,
  explanation,
});

const grade9 = [
  // Kylmä sota
  q('02', 'Kuka Ison-Britannian johtaja sanoi vuonna 1946, että Euroopan halki on laskeutunut "rautaesirippu"?', 'Winston Churchill', ['Josif Stalin', 'Harry S. Truman', 'Charles de Gaulle'],
    'Rautaesirippu tarkoitti rajaa, joka erotti Neuvostoliiton hallitseman Itä-Euroopan lännestä. Sanasta tuli kylmän sodan tunnetuimpia vertauskuvia.'),
  q('03', 'Mikä Yhdysvaltojen, Kanadan ja Länsi-Euroopan maiden puolustusliitto perustettiin vuonna 1949?', 'Nato', ['Varsovan liitto', 'Kansainliitto', 'Euroopan unioni'],
    'Naton jäsenet lupasivat puolustaa toisiaan: hyökkäys yhtä vastaan on hyökkäys kaikkia vastaan.'),
  q('04', 'Mikä Neuvostoliiton ja Itä-Euroopan sosialististen maiden sotilasliitto perustettiin vuonna 1955?', 'Varsovan liitto', ['Nato', 'YYA-sopimus', 'Komintern'],
    'Varsovan liitto oli itäblokin vastine Natolle. Se lakkautettiin vuonna 1991 kylmän sodan päätyttyä.'),
  q('05', 'Minä vuonna Itä-Saksa rakensi Berliinin muurin?', '1961', ['1945', '1975', '1989'],
    'Muuri rakennettiin yhdessä yössä estämään itäsaksalaisten pako länteen. Monet kuolivat yrittäessään ylittää sen.'),
  q('06', 'Mikä oli Marshall-apu?', 'Yhdysvaltojen talousapua Euroopan jälleenrakentamiseen', ['Neuvostoliiton sotilasapua Kiinalle', 'YK:n rauhanturvaoperaatio', 'Suomen sotakorvausten maksutapa'],
    'Marshall-apu auttoi Länsi-Eurooppaa toipumaan sodasta. Suomi kieltäytyi avusta, koska Neuvostoliitto vastusti sitä.'),
  q('07', 'Mikä kriisi lokakuussa 1962 vei Yhdysvallat ja Neuvostoliiton lähimmäksi ydinsotaa?', 'Kuuban ohjuskriisi', ['Berliinin saarto', 'Suezin kriisi', 'Unkarin kansannousu'],
    'Neuvostoliitto oli tuonut ydinohjuksia Kuubaan. Kriisi ratkesi neuvotteluin, kun ohjukset vietiin pois ja Yhdysvallat lupasi olla hyökkäämättä Kuubaan.'),
  q('08', 'Mikä maa lähetti avaruuteen ensimmäisen keinotekoisen satelliitin, Sputnikin, vuonna 1957?', 'Neuvostoliitto', ['Yhdysvallat', 'Kiina', 'Ranska'],
    'Sputnik aloitti suurvaltojen avaruuskilpailun. Yhdysvalloissa järkytyttiin ja perustettiin pian avaruusjärjestö NASA.'),
  q('09', 'Kuka oli ensimmäinen ihminen avaruudessa vuonna 1961?', 'Juri Gagarin', ['Neil Armstrong', 'Valentina Tereškova', 'Buzz Aldrin'],
    'Gagarinin lento Vostok 1 -aluksella kiersi maapallon kerran ja kesti alle kaksi tuntia.'),
  q('10', 'Kuka astui ensimmäisenä ihmisenä Kuun pinnalle vuonna 1969?', 'Neil Armstrong', ['Juri Gagarin', 'Buzz Aldrin', 'John F. Kennedy'],
    'Apollo 11 -lennon Armstrong sanoi astuessaan Kuuhun: "Pieni askel ihmiselle, suuri harppaus ihmiskunnalle."'),
  q('11', 'Missä käytiin vuosina 1950–1953 kylmän sodan ensimmäinen suuri sota, joka jakoi maan kahtia?', 'Koreassa', ['Vietnamissa', 'Afganistanissa', 'Kuubassa'],
    'Pohjois-Korea hyökkäsi etelään. Sota päättyi aselepoon, ja maa on yhä jakautunut Pohjois- ja Etelä-Koreaan.'),
  q('12', 'Minkä maan sodassa Yhdysvallat taisteli 1960- ja 1970-luvuilla kommunisteja vastaan ja joutui lopulta vetäytymään?', 'Vietnamin', ['Kuuban', 'Intian', 'Meksikon'],
    'Vietnamin sota herätti suuria mielenosoituksia myös Yhdysvalloissa. Vuonna 1975 maa yhdistyi kommunistien hallintaan.'),
  q('13', 'Kuka julisti Kiinan kansantasavallan perustetuksi vuonna 1949?', 'Mao Zedong', ['Chiang Kai-shek', 'Deng Xiaoping', 'Sun Yat-sen'],
    'Kommunistit voittivat Kiinan sisällissodan. Hävinneet kansallismieliset pakenivat Taiwanin saarelle.'),
  q('14', 'Kuka Neuvostoliiton johtaja aloitti 1980-luvulla uudistukset nimeltä glasnost (avoimuus) ja perestroika (uudistaminen)?', 'Mihail Gorbatšov', ['Josif Stalin', 'Nikita Hruštšov', 'Leonid Brežnev'],
    'Gorbatšovin uudistukset lisäsivät vapautta, mutta niitä ei voitu enää pysäyttää. Hän sai Nobelin rauhanpalkinnon vuonna 1990.'),
  q('15', 'Minä vuonna Berliinin muuri murtui?', '1989', ['1961', '1979', '1999'],
    'Marraskuussa 1989 berliiniläiset kiipesivät muurille ja alkoivat hakata sitä palasiksi. Saksa yhdistyi seuraavana vuonna.'),
  q('16', 'Minä vuonna Neuvostoliitto hajosi ja kylmä sota päättyi?', '1991', ['1945', '1975', '2001'],
    'Neuvostoliitosta syntyi 15 itsenäistä valtiota, kuten Venäjä, Ukraina ja Baltian maat. Viro, Latvia ja Liettua palasivat itsenäisiksi.'),

  // Suomi kylmän sodan aikana
  q('17', 'Minkä sopimuksen Suomi ja Neuvostoliitto solmivat vuonna 1948?', 'YYA-sopimuksen eli ystävyys-, yhteistyö- ja avunantosopimuksen', ['Pariisin rauhansopimuksen', 'Tarton rauhan', 'Maastrichtin sopimuksen'],
    'YYA-sopimus velvoitti Suomen torjumaan Neuvostoliittoon Suomen kautta suuntautuvan hyökkäyksen. Se oli voimassa vuoteen 1992.'),
  q('18', 'Kuka toimi Suomen presidenttinä vuosina 1946–1956 ja loi luottamukseen perustuvan idänpolitiikan?', 'J. K. Paasikivi', ['Urho Kekkonen', 'Risto Ryti', 'Mauno Koivisto'],
    'Paasikiven ajatuksena oli, että Suomen on rakennettava hyvät suhteet Neuvostoliittoon. Linjaa jatkoi Urho Kekkonen.'),
  q('19', 'Kuka oli Suomen presidenttinä pisimpään, vuodesta 1956 vuoteen 1982?', 'Urho Kekkonen', ['J. K. Paasikivi', 'Mauno Koivisto', 'Tarja Halonen'],
    'Kekkonen oli presidenttinä yli 25 vuotta. Hänen aikanaan presidentillä oli paljon valtaa erityisesti ulkopolitiikassa.'),
  q('20', 'Minä vuonna Helsingissä järjestettiin kesäolympialaiset?', '1952', ['1940', '1972', '1992'],
    'Kisat piti alun perin pitää jo vuonna 1940, mutta sota esti ne. Vuoden 1952 kisat nostivat sodista toipuvan Suomen mielialaa.'),
  q('21', 'Minkä Helsingin lähellä olevan alueen Neuvostoliitto palautti Suomelle vuonna 1956?', 'Porkkalan', ['Petsamon', 'Karjalan kannaksen', 'Hangon'],
    'Porkkala oli vuokrattu Neuvostoliiton sotilastukikohdaksi vuoden 1944 välirauhassa. Sen palautus oli Suomelle tärkeä merkki suhteiden paranemisesta.'),
  q('22', 'Mitä tarkoittaa termi suomettuminen?', 'Pienen maan alistumista suuren naapurin tahtoon ulkopolitiikassa', ['Suomen kielen leviämistä Ruotsiin', 'Suomen liittymistä Natoon', 'Maaseudun autioitumista'],
    'Länsi-Saksassa syntynyt sana kuvasi kylmän sodan Suomea. Esimerkiksi Neuvostoliiton arvostelua vältettiin lehdistössä ja politiikassa.'),
  q('23', 'Mikä Euroopan turvallisuutta käsitellyt huippukokous pidettiin Helsingissä vuonna 1975?', 'ETYK eli Euroopan turvallisuus- ja yhteistyökonferenssi', ['Jaltan konferenssi', 'YK:n perustamiskokous', 'Naton huippukokous'],
    'Lähes kaikki Euroopan maat sekä Yhdysvallat ja Kanada allekirjoittivat Finlandia-talossa päätösasiakirjan, jossa luvattiin kunnioittaa rajoja ja ihmisoikeuksia.'),
  q('24', 'Mitä 1960- ja 1970-lukujen "suuri muutto" tarkoitti Suomessa?', 'Ihmisten muuttoa maalta kaupunkeihin ja Ruotsiin', ['Karjalan evakkojen paluuta kotiin', 'Pääkaupungin siirtoa Turusta Helsinkiin', 'Saamelaisten muuttoa etelään'],
    'Maatalouden koneellistuminen vähensi työtä maaseudulla. Satojatuhansia suomalaisia muutti töihin Ruotsin tehtaisiin.'),
  q('25', 'Mikä kaikille yhteinen koulu otettiin Suomessa käyttöön 1970-luvulla?', 'Peruskoulu', ['Kansakoulu', 'Oppikoulu', 'Ammattikoulu'],
    'Peruskoulu korvasi jaon kansakouluun ja oppikouluun. Se oli tärkeä osa hyvinvointivaltiota, joka takaa kaikille samat mahdollisuudet.'),

  // Suomi kylmän sodan jälkeen
  q('26', 'Minä vuonna Suomi liittyi Euroopan unioniin?', '1995', ['1975', '1989', '2004'],
    'Liittymisestä järjestettiin kansanäänestys vuonna 1994, ja enemmistö äänesti sen puolesta. Samaan aikaan EU:hun liittyivät Ruotsi ja Itävalta.'),
  q('27', 'Minä vuonna euro tuli Suomessa käyttöön kolikkoina ja seteleinä markan tilalle?', '2002', ['1995', '1999', '2010'],
    'Euroa käytettiin tilirahana jo vuodesta 1999. Käteinen euro korvasi markan vuoden 2002 alussa.'),
  q('28', 'Minkä maan kanssa käydyn kaupan romahdus syvensi Suomen lamaa 1990-luvun alussa?', 'Neuvostoliiton', ['Ruotsin', 'Saksan', 'Yhdysvaltojen'],
    'Idänkaupan loppuminen ja velkaantuminen syöksivät Suomen syvään lamaan. Työttömyys nousi lähes 20 prosenttiin.'),
  q('29', 'Mikä suomalainen yritys oli 2000-luvun alussa maailman suurin matkapuhelinvalmistaja?', 'Nokia', ['Kone', 'Fazer', 'Marimekko'],
    'Nokia kasvoi kumisaappaita ja kaapeleita tehneestä yhtiöstä matkapuhelinjätiksi. Se nosti Suomen ulos lamasta ja teki maasta tunnetun teknologiamaan.'),
  q('30', 'Minä vuonna Suomesta tuli Naton jäsen?', '2023', ['1949', '1995', '2014'],
    'Suomi haki Naton jäsenyyttä yhdessä Ruotsin kanssa sen jälkeen, kun Venäjä hyökkäsi Ukrainaan helmikuussa 2022.'),
  q('31', 'Kuka Suomen entinen presidentti sai Nobelin rauhanpalkinnon vuonna 2008 työstään rauhanvälittäjänä?', 'Martti Ahtisaari', ['Urho Kekkonen', 'Tarja Halonen', 'Sauli Niinistö'],
    'Ahtisaari toimi rauhanneuvottelijana esimerkiksi Namibiassa, Indonesian Acehissa ja Kosovossa.'),
  q('32', 'Kuka oli Suomen ensimmäinen naispresidentti?', 'Tarja Halonen', ['Minna Canth', 'Elisabeth Rehn', 'Sanna Marin'],
    'Halonen oli presidenttinä vuosina 2000–2012. Suomalaiset naiset olivat saaneet äänioikeuden jo vuonna 1906.'),

  // Maailma muuttuu
  q('33', 'Mikä Britannian siirtomaa itsenäistyi vuonna 1947 osin Mahatma Gandhin väkivallattoman vastarinnan ansiosta?', 'Intia', ['Egypti', 'Australia', 'Kenia'],
    'Itsenäistyessään Britannian Intia jakautui hindulaiseen Intiaan ja muslimien Pakistaniin. Jakoon liittyi suuria pakolaisvirtoja ja väkivaltaa.'),
  q('34', 'Mitä tarkoittaa dekolonisaatio?', 'Siirtomaiden itsenäistymistä', ['Uusien siirtomaiden valloittamista', 'Kaupunkien rakentamista', 'Teollisuuden siirtymistä Aasiaan'],
    'Toisen maailmansodan jälkeen kymmenet Aasian ja Afrikan maat itsenäistyivät. Vuotta 1960 kutsutaan Afrikan vuodeksi, koska silloin itsenäistyi 17 Afrikan maata.'),
  q('35', 'Kuka johti Yhdysvalloissa mustien kansalaisoikeusliikettä ja piti kuuluisan puheen "I have a dream" vuonna 1963?', 'Martin Luther King', ['Malcolm X', 'Barack Obama', 'Abraham Lincoln'],
    'King vastusti rotuerottelua väkivallattomin keinoin. Hän sai Nobelin rauhanpalkinnon vuonna 1964 ja murhattiin vuonna 1968.'),
  q('36', 'Mitä Etelä-Afrikan rotuerottelupolitiikkaa vastaan Nelson Mandela taisteli?', 'Apartheidia', ['Kolonialismia Intiassa', 'Kommunismia', 'Orjakauppaa'],
    'Mandela istui vankilassa 27 vuotta. Vapauduttuaan hänestä tuli vuonna 1994 Etelä-Afrikan ensimmäinen musta presidentti.'),
  q('37', 'Missä kaupungissa vuonna 1992 allekirjoitetulla sopimuksella perustettiin Euroopan unioni?', 'Maastrichtissa', ['Helsingissä', 'Moskovassa', 'Versailles’ssa'],
    'Sopimus muutti Euroopan yhteisön Euroopan unioniksi ja valmisteli yhteistä rahaa. EU:n juuret ovat vuonna 1951 perustetussa hiili- ja teräsyhteisössä.'),
  q('38', 'Mitkä tapahtumat syyskuun 11. päivänä 2001 muuttivat maailmanpolitiikkaa?', 'Terrori-iskut Yhdysvaltoihin', ['Berliinin muurin murtuminen', 'Euron käyttöönotto', 'Neuvostoliiton hajoaminen'],
    'Terroristit kaappasivat matkustajakoneita ja ohjasivat niitä muun muassa New Yorkin World Trade Centerin torneihin. Iskuja seurasi sota Afganistanissa.'),
  q('39', 'Mitä maailman maat sopivat Pariisin ilmastosopimuksessa vuonna 2015?', 'Ilmaston lämpenemisen hillitsemisestä', ['Euron käyttöönotosta', 'Kylmän sodan lopettamisesta', 'Olympialaisten järjestämisestä'],
    'Tavoitteena on pitää maapallon lämpeneminen selvästi alle kahdessa asteessa. Siksi kasvihuonekaasupäästöjä pitää vähentää.'),
  q('40', 'Kuka kehitti World Wide Webin eli verkkosivujen järjestelmän Sveitsissä vuonna 1989?', 'Tim Berners-Lee', ['Bill Gates', 'Linus Torvalds', 'Steve Jobs'],
    'Berners-Lee työskenteli tutkimuskeskus CERNissä. Hän halusi, ettei keksintöä patentoida, jotta kaikki voisivat käyttää sitä vapaasti.'),
];

// Kysymys -> olemassa oleva kuva, kun aihe sopii
export const grade9Images = {
  hist_9_05: 'hist_9_01',
  hist_9_19: 'hist_9_18',
  hist_9_22: 'hist_9_17',
  hist_9_32: 'hist_9_18',
};

if (process.argv[1].endsWith('add-grade9.mjs')) {
  const file = path.join(process.cwd(), 'src', 'data', 'questions.json');
  const text = insertGrade(fs.readFileSync(file, 'utf8'), '9', grade9);
  JSON.parse(text);
  fs.writeFileSync(file, text);
}
