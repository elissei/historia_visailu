# historia_visailu
Historia visailu, 6. ja 7. luokkien tason

## Palvelin (Supabase)

Kysymykset, oikeat vastaukset ja pisteiden laskenta ovat Supabasessa, joten peli ei toimi ilman sitä.

1. Luo projekti osoitteessa supabase.com (alueeksi esim. Frankfurt).
2. Aja projektin SQL Editorissa järjestyksessä `supabase/setup.sql`, `supabase/name-filter.sql` ja `supabase/game.sql`. Viimeinen luo kysymystaulut ja funktiot, joilla palvelin arpoo kierroksen, tarkistaa vastaukset, mittaa ajan ja tallentaa tuloksen.
3. Kysymykset eivät ole tässä repossa. Ne ovat tiedostoissa `private/questions.json` ja `private/timeline.json` (ei versionhallinnassa). Aja `node scripts/build-seed.mjs` ja sen tekemä `private/seed.sql` SQL Editorissa aina kun kysymyksiä muutetaan.
4. Lisää projektin juureen tiedosto `.env` (Project Settings → API):
   ```
   VITE_SUPABASE_URL=https://<projekti>.supabase.co
   VITE_SUPABASE_ANON_KEY=<publishable key>
   ```
   Avain on julkinen; tietokanta sallii sillä vain tulostaulun luvun ja pelifunktioiden kutsut.

### Ylläpito

- Pelin aloituksia rajoitetaan samasta osoitteesta 60:een minuutissa ja 400:aan kymmenessä minuutissa (koululuokka mahtuu rajoihin). Rajat ovat funktiossa `start_round` tiedostossa `supabase/game.sql`.
- Tulostaululla on välilehdet "Tämä viikko" (maanantaista alkaen) ja "Kaikki ajat".
- Asiattoman tuloksen voi poistaa Supabasen Table Editorissa (taulu `scores`) tai SQL Editorissa: `delete from public.scores where name = '…';`
