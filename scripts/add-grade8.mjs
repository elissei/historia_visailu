// Kertakäyttöinen: lisää 8. luokan kysymykset (itsenäisyyden alku – toinen maailmansota)
// Käyttö: node scripts/add-grade8.mjs && node scripts/build-images.mjs
import fs from 'fs';
import path from 'path';
import { insertGrade } from './add-more-6-7.mjs';

const q = (id, question, correct, wrong, explanation) => ({
  id: `hist_8_${id}`,
  question,
  options: [correct, ...wrong],
  correct,
  explanation,
});

const grade8 = [
  // Itsenäistyminen ja sisällissota
  q('02', 'Kuka johti senaattia, joka antoi Suomen itsenäisyysjulistuksen joulukuussa 1917?', 'P. E. Svinhufvud', ['K. J. Ståhlberg', 'C. G. E. Mannerheim', 'Urho Kekkonen'],
    'Svinhufvudin senaatti antoi julistuksen eduskunnalle 4. joulukuuta, ja eduskunta hyväksyi sen 6. joulukuuta 1917.'),
  q('03', 'Mitkä osapuolet taistelivat toisiaan vastaan Suomen sisällissodassa vuonna 1918?', 'Valkoiset ja punaiset', ['Suomi ja Ruotsi', 'Talonpojat ja aatelisto', 'Siniset ja vihreät'],
    'Valkoisia tukivat porvaristo ja suuri osa talollisista, punaisia työläiset ja torpparit. Sota kesti tammikuusta toukokuuhun 1918.'),
  q('04', 'Kuka johti valkoisten armeijaa Suomen sisällissodassa?', 'C. G. E. Mannerheim', ['P. E. Svinhufvud', 'Vladimir Lenin', 'K. J. Ståhlberg'],
    'Mannerheim oli palvellut Venäjän armeijassa kenraalina. Myöhemmin hän johti Suomen armeijaa myös talvi- ja jatkosodassa.'),
  q('05', 'Mikä oli Suomen sisällissodan suurin ja ratkaisevin taistelu keväällä 1918?', 'Tampereen taistelu', ['Waterloon taistelu', 'Talvisodan Suomussalmen taistelu', 'Porvoon taistelu'],
    'Valkoiset valtasivat punaisten hallussa olleen Tampereen huhtikuun alussa 1918. Taistelun jälkeen punaisten tappio oli selvä.'),
  q('06', 'Minkä maan joukot nousivat maihin Hankoon ja valtasivat Helsingin valkoisten tueksi keväällä 1918?', 'Saksan', ['Ruotsin', 'Ison-Britannian', 'Venäjän'],
    'Saksalainen Itämeren divisioona valtasi Helsingin huhtikuussa 1918. Saksan tuki sitoi Suomen hetkeksi Saksan vaikutuspiiriin.'),
  q('07', 'Mitä monille punaisille tapahtui sisällissodan päätyttyä?', 'Heidät suljettiin vankileireille, joilla tuhansia kuoli nälkään ja tauteihin', ['Heidät palkittiin mitaleilla', 'He muuttivat kaikki Ruotsiin', 'Heistä tuli senaattoreita'],
    'Vankileireillä oli kymmeniätuhansia punavankeja. Sodan haavat jakoivat suomalaisia vielä vuosikymmeniä.'),
  q('08', 'Minkä valtiomuodon Suomi sai vuoden 1919 hallitusmuodossa?', 'Tasavallan', ['Kuningaskunnan', 'Keisarikunnan', 'Diktatuurin'],
    'Vuonna 1918 Suomelle valittiin jo saksalainen kuningas, mutta Saksan hävittyä maailmansodan hanke kaatui ja Suomesta tuli tasavalta.'),
  q('09', 'Kuka oli itsenäisen Suomen ensimmäinen presidentti?', 'K. J. Ståhlberg', ['P. E. Svinhufvud', 'C. G. E. Mannerheim', 'Risto Ryti'],
    'Kaarlo Juho Ståhlberg oli hallitusmuodon pääarkkitehti ja toimi presidenttinä vuosina 1919–1925.'),

  // Nuori tasavalta 1920–1930-luvuilla
  q('10', 'Minkä alueen Suomi sai Tarton rauhassa vuonna 1920, jolloin se ulottui Jäämerelle asti?', 'Petsamon', ['Ahvenanmaan', 'Karjalan kannaksen', 'Viron'],
    'Tarton rauhassa Suomi ja Neuvosto-Venäjä sopivat rajastaan. Petsamo menetettiin toisen maailmansodan jälkeen.'),
  q('11', 'Minkä alueen kuulumisesta Suomelle Kansainliitto päätti vuonna 1921?', 'Ahvenanmaan', ['Petsamon', 'Itä-Karjalan', 'Gotlannin'],
    'Ahvenanmaalaiset olisivat halunneet liittyä Ruotsiin. Saaret jäivät Suomelle, mutta ne saivat itsehallinnon ja ruotsin kielen aseman turvatuksi.'),
  q('12', 'Mikä vuonna 1921 voimaan tullut laki velvoitti kaikki lapset käymään koulua?', 'Oppivelvollisuuslaki', ['Kieltolaki', 'Torpparilaki', 'Kieliasetus'],
    'Oppivelvollisuuslaki takasi jokaiselle lapselle maksuttoman kansakoulun. Se oli tärkeä askel kohti tasa-arvoista koulutusta.'),
  q('13', 'Mikä vuonna 1918 annettu laki antoi torppareille oikeuden lunastaa viljelemänsä maa omakseen?', 'Torpparilaki', ['Oppivelvollisuuslaki', 'Kieltolaki', 'Hallitusmuoto'],
    'Torpparivapautuksessa noin 100 000 vuokraviljelijää sai oman tilan. Se rauhoitti maaseudun oloja sisällissodan jälkeen.'),
  q('14', 'Mitä Suomessa vuosina 1919–1932 voimassa ollut kieltolaki kielsi?', 'Alkoholijuomien valmistuksen ja myynnin', ['Kahvin juomisen', 'Tupakoinnin kouluissa', 'Ulkomaanmatkat'],
    'Kieltolaki ei toiminut: salakuljetus ja trokaus lisääntyivät. Laki kumottiin kansanäänestyksen jälkeen vuonna 1932.'),
  q('15', 'Mikä 1930-luvun alun äärioikeistolainen liike vastusti kommunismia, teki väkivaltaisia kyydityksiä ja päätyi Mäntsälän kapinaan?', 'Lapuan liike', ['Suojeluskunta', 'Jääkäriliike', 'Fennomaanit'],
    'Mäntsälän kapina vuonna 1932 kuitenkin kukistui ilman verenvuodatusta. Demokratia kesti Suomessa, vaikka se kaatui monessa muussa Euroopan maassa.'),
  q('16', 'Kuka suomalainen juoksija voitti 1920-luvun olympialaisissa yhteensä yhdeksän kultamitalia?', 'Paavo Nurmi', ['Lasse Virén', 'Hannes Kolehmainen', 'Kimi Räikkönen'],
    'Paavo Nurmea kutsuttiin "Lentäväksi suomalaiseksi". Urheilumenestys teki nuorta valtiota tunnetuksi maailmalla.'),

  // Maailma sotien välissä
  q('17', 'Mikä kansainvälinen järjestö perustettiin vuonna 1920 ylläpitämään rauhaa ensimmäisen maailmansodan jälkeen?', 'Kansainliitto', ['Yhdistyneet kansakunnat', 'Euroopan unioni', 'Nato'],
    'Kansainliitolla ei ollut omaa armeijaa, eivätkä kaikki suurvallat, kuten Yhdysvallat, olleet mukana. Se ei pystynyt estämään uutta maailmansotaa.'),
  q('18', 'Mikä vuonna 1919 solmittu rauhansopimus päätti ensimmäisen maailmansodan Saksan osalta?', 'Versailles’n rauha', ['Tarton rauha', 'Haminan rauha', 'Moskovan rauha'],
    'Saksa menetti alueita ja joutui maksamaan suuria sotakorvauksia. Monet saksalaiset kokivat rauhan nöyryyttävänä, mitä Hitler käytti myöhemmin hyväkseen.'),
  q('19', 'Mikä tapahtuma New Yorkissa lokakuussa 1929 käynnisti maailmanlaajuisen talouslaman?', 'Pörssiromahdus', ['Suuri tulipalo', 'Vapaudenpatsaan valmistuminen', 'Presidentinvaalit'],
    'Osakkeiden arvo romahti hetkessä, pankkeja kaatui ja miljoonat jäivät työttömiksi. Lama levisi myös Eurooppaan ja Suomeen.'),
  q('20', 'Kuka nousi Italiassa valtaan vuonna 1922 ja perusti ensimmäisen fasistisen diktatuurin?', 'Benito Mussolini', ['Adolf Hitler', 'Josif Stalin', 'Francisco Franco'],
    'Mussolini lupasi palauttaa Italian Rooman valtakunnan aikaisen mahdin. Fasismissa valtio on kaikki ja yksilön oikeudet vähäisiä.'),
  q('21', 'Minä vuonna Adolf Hitler nimitettiin Saksan valtakunnankansleriksi?', '1933', ['1918', '1939', '1945'],
    'Natsit nousivat valtaan laman aiheuttaman tyytymättömyyden avulla. Hitler lakkautti pian muut puolueet ja teki Saksasta diktatuurin.'),
  q('22', 'Mitä Neuvostoliiton pakkotyöleirien järjestelmää kutsuttiin Stalinin aikana?', 'Gulagiksi', ['Kolhoosiksi', 'Politbyrooksi', 'Kremliksi'],
    'Gulagin leireille lähetettiin miljoonia ihmisiä, usein ilman todellista syytä. Moni kuoli nälkään, kylmyyteen ja raskaaseen työhön.'),
  q('23', 'Mitä tarkoittaa totalitarismi?', 'Hallintoa, jossa valtio pyrkii valvomaan kaikkia elämän alueita', ['Kansanvaltaa, jossa kaikki äänestävät', 'Kuninkaan ja parlamentin yhteistä valtaa', 'Valtiotonta yhteiskuntaa'],
    'Totalitaarisia valtioita olivat esimerkiksi Hitlerin Saksa ja Stalinin Neuvostoliitto. Niissä oli yksi puolue, propagandaa, salainen poliisi ja henkilökultti.'),
  q('24', 'Minkä maan sisällissodassa vuosina 1936–1939 voiton saivat kenraali Francon johtamat joukot?', 'Espanjan', ['Italian', 'Suomen', 'Ranskan'],
    'Espanjan sisällissotaa pidetään toisen maailmansodan esinäytöksenä, sillä Saksa ja Italia tukivat Francoa ja Neuvostoliitto tasavaltalaisia.'),
  q('25', 'Mitä natsi-Saksan toteuttamaa noin kuuden miljoonan juutalaisen järjestelmällistä joukkotuhontaa kutsutaan?', 'Holokaustiksi', ['Isovihaksi', 'Blitzkriegiksi', 'Kristalliyöksi'],
    'Holokaustissa surmattiin myös romaneja, vammaisia ja muita natsien vainoamia ryhmiä. Holokaustin uhrien muistopäivää vietetään 27. tammikuuta.'),

  // Toinen maailmansota
  q('26', 'Minkä maan Saksa hyökkäsi 1. syyskuuta 1939, mikä aloitti toisen maailmansodan Euroopassa?', 'Puolaan', ['Ranskaan', 'Suomeen', 'Norjaan'],
    'Iso-Britannia ja Ranska julistivat sodan Saksalle kaksi päivää myöhemmin. Neuvostoliitto hyökkäsi Puolaan idästä syyskuun puolivälissä.'),
  q('27', 'Mitä Saksa ja Neuvostoliitto sopivat salaa elokuussa 1939 solmitun Molotov–Ribbentrop-sopimuksen lisäpöytäkirjassa?', 'Itä-Euroopan jakamisesta etupiireihin', ['Yhteisestä olympialaisten järjestämisestä', 'Kaiken sodankäynnin lopettamisesta', 'Suomen itsenäisyyden takaamisesta'],
    'Suomi, Viro, Latvia ja osa Puolaa jätettiin Neuvostoliiton etupiiriin. Tämä johti talvisotaan ja Baltian maiden miehitykseen.'),
  q('28', 'Milloin Neuvostoliitto hyökkäsi Suomeen ja talvisota alkoi?', '30. marraskuuta 1939', ['6. joulukuuta 1917', '1. syyskuuta 1939', '25. kesäkuuta 1941'],
    'Talvisota kesti 105 päivää. Suomalaiset taistelivat ankarissa pakkasissa, ja sodan yksimielisyyttä alettiin kutsua talvisodan hengeksi.'),
  q('29', 'Miten talvisota päättyi maaliskuussa 1940?', 'Moskovan rauhaan, jossa Suomi luovutti Karjalan Neuvostoliitolle', ['Suomen täydelliseen voittoon', 'Suomen liittämiseen Neuvostoliittoon', 'Ruotsin väliintuloon'],
    'Suomi säilytti itsenäisyytensä, mutta menetti noin kymmenesosan alueestaan. Karjalasta jouduttiin evakuoimaan yli 400 000 ihmistä.'),
  q('30', 'Mikä oli talvisodassa kuuluisaksi tullut "Molotovin cocktail"?', 'Bensiinillä täytetty polttopullo panssarivaunuja vastaan', ['Ulkoministerin juhlajuoma', 'Neuvostoliiton lentokonetyyppi', 'Suomalainen konekivääri'],
    'Suomalaiset nimesivät polttopullon Neuvostoliiton ulkoministeri Vjatšeslav Molotovin mukaan. Alko valmisti niitä sodan aikana tehdasmaisesti.'),
  q('31', 'Mitä Suomen ja Neuvostoliiton vuosina 1941–1944 käymää sotaa kutsutaan?', 'Jatkosodaksi', ['Talvisodaksi', 'Lapin sodaksi', 'Isovihaksi'],
    'Suomi taisteli jatkosodassa Saksan rinnalla ja valtasi aluksi menetetyt alueet takaisin. Sota päättyi välirauhaan syyskuussa 1944.'),
  q('32', 'Minkä Neuvostoliiton kaupungin taistelua talvella 1942–1943 pidetään toisen maailmansodan käännekohtana?', 'Stalingradin', ['Moskovan', 'Berliinin', 'Pietarin'],
    'Saksan 6. armeija joutui antautumaan Stalingradissa. Sen jälkeen Neuvostoliitto oli hyökkäävä osapuoli itärintamalla.'),
  q('33', 'Mihin liittoutuneet nousivat maihin 6. kesäkuuta 1944, jota kutsutaan D-päiväksi?', 'Normandiaan Ranskaan', ['Hankoon Suomeen', 'Sisiliaan Italiaan', 'Tokioon Japaniin'],
    'Maihinnousu oli historian suurin. Se avasi Saksaa vastaan toisen rintaman lännessä, ja Pariisi vapautettiin elokuussa 1944.'),
  q('34', 'Mikä tapahtuma joulukuussa 1941 sai Yhdysvallat liittymään toiseen maailmansotaan?', 'Japanin hyökkäys Pearl Harboriin', ['Saksan hyökkäys Puolaan', 'Talvisodan alkaminen', 'Stalingradin taistelu'],
    'Japani yllätti Yhdysvaltain laivaston Havaijilla 7. joulukuuta 1941. Seuraavana päivänä Yhdysvallat julisti sodan Japanille.'),
  q('35', 'Ketä vastaan Suomi taisteli Lapin sodassa vuosina 1944–1945?', 'Saksaa', ['Neuvostoliittoa', 'Ruotsia', 'Norjaa'],
    'Välirauhan ehtojen mukaan Suomen piti karkottaa saksalaiset joukot maasta. Vetäytyessään saksalaiset polttivat suuren osan Lapista, myös Rovaniemen.'),
  q('36', 'Mihin maahan noin 70 000 suomalaista sotalasta lähetettiin turvaan sotien aikana?', 'Ruotsiin', ['Saksaan', 'Yhdysvaltoihin', 'Neuvostoliittoon'],
    'Osa sotalapsista jäi pysyvästi Ruotsiin. Ero vanhemmista oli monelle lapselle raskas kokemus.'),
  q('37', 'Noin kuinka monta karjalaista evakkoa joutui jättämään kotinsa ja asettumaan muualle Suomeen sotien seurauksena?', 'Noin 400 000', ['Noin 4 000', 'Noin 40 000', 'Noin 4 miljoonaa'],
    'Evakot asutettiin eri puolille Suomea, ja heille raivattiin peltoja ja rakennettiin taloja. Tämä oli valtava yhteinen ponnistus.'),
  q('38', 'Mihin kahteen japanilaiseen kaupunkiin Yhdysvallat pudotti atomipommit elokuussa 1945?', 'Hiroshimaan ja Nagasakiin', ['Tokioon ja Osakaan', 'Pekingiin ja Shanghaihin', 'Souliin ja Pjongjangiin'],
    'Pommit tappoivat yli sata tuhatta ihmistä. Japani antautui pian sen jälkeen, ja toinen maailmansota päättyi syyskuussa 1945.'),
  q('39', 'Mikä kansainvälinen järjestö perustettiin vuonna 1945 Kansainliiton tilalle turvaamaan maailmanrauhaa?', 'Yhdistyneet kansakunnat (YK)', ['Euroopan unioni', 'Nato', 'Pohjoismaiden neuvosto'],
    'YK:n peruskirja allekirjoitettiin San Franciscossa. Suomi liittyi YK:hon vuonna 1955.'),
  q('40', 'Mitä Suomi joutui maksamaan Neuvostoliitolle sotien jälkeen vuoteen 1952 asti?', 'Sotakorvauksia, lähinnä teollisuustuotteina', ['Vuokraa Ahvenanmaasta', 'Olympialaisten järjestämiskuluja', 'Kansainliiton jäsenmaksuja'],
    'Sotakorvaukset maksettiin pääosin laivoina, koneina ja kaapeleina. Ne kasvattivat Suomen metalliteollisuutta, ja viimeinen juna lähti syyskuussa 1952.'),
];

// Kysymys -> olemassa oleva kuva, kun aihe sopii
export const grade8Images = {
  hist_8_02: 'hist_7_41',
  hist_8_08: 'hist_7_04',
  hist_8_09: 'hist_7_04',
  hist_8_12: 'hist_7_28',
  hist_8_13: 'hist_7_30',
  hist_8_18: 'hist_6_40',
  hist_8_23: 'hist_8_20',
  hist_8_30: 'hist_8_28',
  hist_8_35: 'hist_6_29',
};

if (process.argv[1].endsWith('add-grade8.mjs')) {
  const file = path.join(process.cwd(), 'src', 'data', 'questions.json');
  const text = insertGrade(fs.readFileSync(file, 'utf8'), '8', grade8);
  JSON.parse(text);
  fs.writeFileSync(file, text);
}
