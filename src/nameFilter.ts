// Nimimerkkien kirosanasuodatin. Sama lista ja normalisointi ovat myös tietokannassa
// (supabase/name-filter.sql), joten muutokset kannattaa tehdä molempiin.

export const forbiddenWords = [
  // suomi
  'pippeli', 'pillu', 'paska', 'perse', 'kyrpä', 'huora', 'vittu', 'saatana', 'perkele',
  'runkkari', 'mulkku', 'kusipää', 'lutka', 'hintti', 'neekeri', 'ryssä', 'natsi',
  // englanti
  'fuck', 'shit', 'bitch', 'cunt', 'whore', 'pussy', 'nigger', 'nigga', 'faggot', 'nazi', 'hitler',
];

// Pienet kirjaimet, numerot ja merkit kirjaimiksi (p4sk4 → paska), muut merkit pois
// ja toistuvat kirjaimet yhdeksi (paaaska → paska)
export function normalizeName(value: string) {
  const map: Record<string, string> = { '4': 'a', '@': 'a', '3': 'e', '1': 'i', '!': 'i', '0': 'o', '5': 's', $: 's', '7': 't' };
  return value
    .toLowerCase()
    .replace(/[4@31!05$7]/g, (c) => map[c])
    .replace(/[^a-zåäö]/g, '')
    .replace(/(.)\1+/g, '$1');
}

const normalizedWords = forbiddenWords.map(normalizeName);

export function isCleanName(value: string) {
  const normalized = normalizeName(value);
  return !normalizedWords.some((word) => normalized.includes(word));
}
