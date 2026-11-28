// Yhteinen tulostaulu Supabasessa (REST-rajapinta, ei erillistä kirjastoa).
// Asetukset tiedostosta .env: VITE_SUPABASE_URL ja VITE_SUPABASE_ANON_KEY.
// Julkinen anon-avain on tarkoitettu selaimeen; tietokannan säännöt sallivat vain luvun ja lisäyksen.

export type OnlineScore = {
  name: string;
  grade: string;
  mode: 'quiz' | 'timeline';
  timed: boolean;
  score: number;
  total: number;
  created_at?: string;
};

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const onlineEnabled = Boolean(url && key);

// Uudet publishable-avaimet eivät ole JWT-tunnisteita, joten ne lähetetään vain apikey-otsakkeessa.
// Vanha anon-avain (eyJ…) lähetetään lisäksi Authorization-otsakkeessa.
const headers = (): Record<string, string> => ({
  apikey: key!,
  ...(key!.startsWith('eyJ') ? { Authorization: `Bearer ${key}` } : {}),
  'Content-Type': 'application/json',
});

export async function submitScore(entry: OnlineScore): Promise<boolean> {
  if (!onlineEnabled) return false;
  try {
    const res = await fetch(`${url}/rest/v1/scores`, {
      method: 'POST',
      headers: { ...headers(), Prefer: 'return=minimal' },
      body: JSON.stringify(entry),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function fetchTopScores(mode: string, grade: string, timed: boolean, limit = 10): Promise<OnlineScore[] | null> {
  if (!onlineEnabled) return null;
  const params = new URLSearchParams({
    select: 'name,grade,mode,timed,score,total,created_at',
    mode: `eq.${mode}`,
    grade: `eq.${grade}`,
    timed: `eq.${timed}`,
    order: 'score.desc,created_at.asc',
    limit: String(limit),
  });
  try {
    const res = await fetch(`${url}/rest/v1/scores?${params}`, { headers: headers() });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}
