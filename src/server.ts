// Yhteys Supabaseen (REST-rajapinta, ei erillistä kirjastoa). Asetukset tiedostosta .env:
// VITE_SUPABASE_URL ja VITE_SUPABASE_ANON_KEY. Julkinen avain on tarkoitettu selaimeen.
// Kysymykset ja oikeat vastaukset ovat vain tietokannassa (supabase/game.sql): palvelin arpoo
// kierroksen, tarkistaa vastaukset, mittaa ajan ja laskee pisteet.

export type Grade = '6' | '7' | '8' | '9' | 'all' | 'fi';
export type Mode = 'quiz' | 'timeline';

export type RoundQuestion = {
  id: string;
  question: string;
  options: string[];
  imageUrl?: string;
  imageAlt?: string;
};
export type TimelineCard = { id: string; label: string; imageUrl?: string };
export type SortedEvent = TimelineCard & { when: string; year: number; explanation?: string };
export type Catalog = Record<Mode, Record<Grade, number>>;

export type AnswerResult = { ok: boolean; correct: string; explanation?: string; points: number; score: number };
export type TimelineResult = { correctCount: number; sorted: SortedEvent[]; score: number };

export type OnlineScore = {
  name: string;
  grade: string;
  mode: Mode;
  timed: boolean;
  score: number;
  total: number;
  created_at?: string;
};

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

// Uudet publishable-avaimet eivät ole JWT-tunnisteita, joten ne lähetetään vain apikey-otsakkeessa.
// Vanha anon-avain (eyJ…) lähetetään lisäksi Authorization-otsakkeessa.
const headers = (): Record<string, string> => ({
  apikey: key ?? '',
  ...(key?.startsWith('eyJ') ? { Authorization: `Bearer ${key}` } : {}),
  'Content-Type': 'application/json',
});

export class ServerError extends Error {}

async function rpc<T>(fn: string, args: Record<string, unknown> = {}): Promise<T> {
  if (!url || !key) throw new ServerError('Palvelimen osoite puuttuu');
  let res: Response;
  try {
    res = await fetch(`${url}/rest/v1/rpc/${fn}`, { method: 'POST', headers: headers(), body: JSON.stringify(args) });
  } catch {
    throw new ServerError('Ei yhteyttä palvelimeen');
  }
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new ServerError(body?.message ?? `Palvelinvirhe ${res.status}`);
  return body as T;
}

export const fetchCatalog = () => rpc<Catalog>('game_catalog');

export function startRound(mode: 'quiz', grade: Grade, timed: boolean): Promise<{ round: string; maxScore: number; items: RoundQuestion[] }>;
export function startRound(mode: 'timeline', grade: Grade, timed: boolean): Promise<{ round: string; maxScore: number; items: TimelineCard[][] }>;
export function startRound(mode: Mode, grade: Grade, timed: boolean) {
  return rpc('start_round', { p_mode: mode, p_grade: grade, p_timed: timed });
}

export const answerQuestion = (round: string, answer: string | null) =>
  rpc<AnswerResult>('answer_question', { p_round: round, p_answer: answer });

export const nextQuestion = (round: string) => rpc<boolean>('next_question', { p_round: round });

export const checkTimeline = (round: string, order: string[]) =>
  rpc<TimelineResult>('check_timeline', { p_round: round, p_order: order });

export const submitRound = (round: string, name: string) =>
  rpc<boolean>('submit_round', { p_round: round, p_name: name }).then(
    () => true,
    () => false
  );

export type Period = 'week' | 'all';

// Kuluvan viikon maanantai klo 0.00 pelaajan omassa ajassa
function weekStart(): Date {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return d;
}

export async function fetchTopScores(
  mode: string,
  grade: string,
  timed: boolean,
  period: Period = 'all',
  limit = 10
): Promise<OnlineScore[] | null> {
  if (!url || !key) return null;
  const params = new URLSearchParams({
    select: 'name,grade,mode,timed,score,total,created_at',
    mode: `eq.${mode}`,
    grade: `eq.${grade}`,
    timed: `eq.${timed}`,
    order: 'score.desc,created_at.asc',
    limit: String(limit),
  });
  if (period === 'week') params.append('created_at', `gte.${weekStart().toISOString()}`);
  try {
    const res = await fetch(`${url}/rest/v1/scores?${params}`, { headers: headers() });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}
