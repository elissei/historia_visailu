# historia_visailu
Historia visailu, 6. ja 7. luokkien tason

## Yhteinen tulostaulu (Supabase)

1. Luo projekti osoitteessa supabase.com (alueeksi esim. Frankfurt).
2. Aja projektin SQL Editorissa järjestyksessä `supabase/setup.sql`, `supabase/name-filter.sql` ja `supabase/anti-cheat.sql`. Viimeinen estää suorat lisäykset: tulokset tallennetaan vain palvelimen funktion kautta, joka tarkistaa pelikerran, peliajan ja pistemäärän.
3. Lisää projektin juureen tiedosto `.env` (Project Settings → API):
   ```
   VITE_SUPABASE_URL=https://<projekti>.supabase.co
   VITE_SUPABASE_ANON_KEY=<anon public key>
   ```
   Anon-avain on julkinen; tietokannan säännöt sallivat vain tulosten luvun ja lisäyksen.

Ilman näitä asetuksia peli käyttää vain laitekohtaista tulostaulua.
