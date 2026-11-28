import { useEffect, useMemo, useRef, useState } from 'react';
import { isCleanName } from './nameFilter';
import {
  answerQuestion,
  checkTimeline as checkTimelineOnServer,
  fetchCatalog,
  fetchTopScores,
  nextQuestion as nextQuestionOnServer,
  startRound,
  submitRound,
  ServerError,
  type Catalog,
  type Grade,
  type Mode,
  type OnlineScore,
  type Period,
  type RoundQuestion,
  type SortedEvent,
  type TimelineCard,
  type TimelineResult,
} from './server';

type Subject = 'history';
// Oikea vastaus ja selitys tulevat palvelimelta vasta vastaamisen jälkeen
type Question = RoundQuestion & { correct?: string; explanation?: string };

type Result = {
  name: string;
  subject: Subject;
  grade?: Grade;
  mode?: Mode;
  timed?: boolean;
  score: number;
  total: number;
  date: string;
};

const LOCAL_STORAGE_KEY = 'historia-visailu-tulokset';
const QUESTIONS_PER_ROUND = 10;
// Ajastintila: aikaa per kysymys ja nopeudesta enintään 5 lisäpistettä (palvelin laskee pisteet)
const QUESTION_TIME = 20;
// Aikajanapelissä on 4 tehtävää, joissa kussakin 5 korttia (5 p / oikein sijoitettu kortti = 100 p)
const TIMELINE_PUZZLES = 4;
const TIMELINE_CARDS = 5;
// Luokka on valittavissa vasta, kun sille on tarpeeksi kysymyksiä
const MIN_QUESTIONS = 5;

const gradeLabels: Record<Grade, string> = {
  '6': '6. luokka',
  '7': '7. luokka',
  '8': '8. luokka',
  '9': '9. luokka',
  all: 'Kaikki luokat',
  fi: 'Suomi-kierros'
};

// Kunkin luokan aikakausi, näytetään valintanapissa
const gradeEras: Record<Grade, string> = {
  '6': 'Kivikaudesta höyrykoneeseen',
  '7': '1600–1800-luku',
  '8': '1900–1950',
  '9': '1950–nykypäivä',
  all: 'Koko aikajana',
  fi: 'Suomalaiset keksinnöt'
};

const modeLabels: Record<Mode, { label: string; info: string }> = {
  quiz: { label: 'Visailu', info: 'Monivalintakysymykset' },
  timeline: { label: 'Aikajana', info: 'Järjestä keksinnöt' }
};

const subjectMeta: Record<Subject, { label: string; description: string }> = {
  history: {
    label: 'Historia',
    description: 'Keksintöjen ja innovaatioiden historiaa kivikaudesta nykypäivään. Valitse aikakausi ja testaa tietosi!'
  }
};

function isAllowedName(value: string) {
  const normalized = value.trim().toLowerCase();
  if (!normalized) {
    return false;
  }
  return isCleanName(normalized);
}

function shuffle<T>(items: T[]) {
  // Fisher–Yates: tasainen satunnaisjärjestys
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

const errorText = (error: unknown) =>
  error instanceof ServerError ? error.message : 'Tuntematon virhe';

function loadResults(): Result[] {
  try {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    const parsed = stored ? JSON.parse(stored) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function App() {
  const [name, setName] = useState('');
  const [grade, setGrade] = useState<Grade>('6');
  const [mode, setMode] = useState<Mode>('quiz');
  const subject: Subject = 'history';
  const [step, setStep] = useState<'start' | 'quiz' | 'timeline' | 'finished'>('start');
  const [results, setResults] = useState<Result[]>(loadResults);
  const [nameError, setNameError] = useState<string | null>(null);
  const [catalog, setCatalog] = useState<Catalog | 'error' | null>(null);
  // Yhteinen tulostaulu: null = ei ladattu, 'error' = yhteys epäonnistui
  const [onlineTop, setOnlineTop] = useState<OnlineScore[] | 'loading' | 'error' | null>(null);
  const [myOnlineScore, setMyOnlineScore] = useState<OnlineScore | null>(null);
  const [onlineSaved, setOnlineSaved] = useState(true);
  const [period, setPeriod] = useState<Period>('week');
  const [score, setScore] = useState(0);
  const [maxScore, setMaxScore] = useState(0);
  // Palvelimen kierros; kutsut lähetetään yksi kerrallaan oikeassa järjestyksessä
  const round = useRef<string | null>(null);
  const queue = useRef<Promise<unknown>>(Promise.resolve());
  const [pending, setPending] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  // Visailu
  const [gameQuestions, setGameQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [wrongQuestions, setWrongQuestions] = useState<Question[]>([]);
  const [isReview, setIsReview] = useState(false);
  const [timerOn, setTimerOn] = useState(false);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);
  const [lastPoints, setLastPoints] = useState(0);
  // Kierroksen vastaukset yhteenvetoa varten
  const [answered, setAnswered] = useState<{ question: Question; ok: boolean }[]>([]);

  // Aikajana
  const [puzzles, setPuzzles] = useState<TimelineCard[][]>([]);
  const [puzzleIndex, setPuzzleIndex] = useState(0);
  const [order, setOrder] = useState<TimelineCard[]>([]);
  const [checked, setChecked] = useState<TimelineResult | null>(null);
  const [revealed, setRevealed] = useState<SortedEvent[]>([]);

  const question = gameQuestions[currentIndex];
  const correctAnswer = question?.correct;

  const enqueue = <T,>(call: () => Promise<T>): Promise<T> => {
    const next = queue.current.then(call, call);
    queue.current = next.catch(() => undefined);
    return next;
  };

  useEffect(() => {
    fetchCatalog().then(setCatalog, () => setCatalog('error'));
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(results));
    } catch {
      // tallennus ei onnistu (esim. yksityinen selaustila) – peli toimii silti
    }
  }, [results]);

  useEffect(() => {
    if (step !== 'quiz' || !timerOn || showAnswer || pending) return;
    if (timeLeft <= 0) {
      // Aika loppui: lasketaan vääräksi vastaukseksi
      submitAnswer(null);
      return;
    }
    const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  });

  const leaderboard = useMemo(
    () => [...results].sort((a, b) => b.score - a.score).slice(0, 5),
    [results]
  );

  const saveResult = (finalScore: number, total: number) => {
    const newResult: Result = {
      name: name.trim(),
      subject: 'history',
      grade,
      mode,
      timed: mode === 'quiz' && timerOn,
      score: finalScore,
      total,
      date: new Date().toLocaleDateString('fi-FI'),
    };
    setResults((prev) => [newResult, ...prev]);
    const entry: OnlineScore = {
      name: newResult.name,
      grade,
      mode,
      timed: Boolean(newResult.timed),
      score: finalScore,
      total,
    };
    setMyOnlineScore(entry);
    setOnlineSaved(true);
    setOnlineTop('loading');
    const id = round.current;
    round.current = null;
    enqueue(() => (id ? submitRound(id, entry.name) : Promise.resolve(false)))
      .then((saved) => {
        setOnlineSaved(saved);
        return fetchTopScores(entry.mode, entry.grade, entry.timed, period);
      })
      .then((top) => setOnlineTop(top ?? 'error'));
  };

  const changePeriod = (next: Period) => {
    if (next === period) return;
    setPeriod(next);
    if (!myOnlineScore) return;
    setOnlineTop('loading');
    fetchTopScores(myOnlineScore.mode, myOnlineScore.grade, myOnlineScore.timed, next).then((top) =>
      setOnlineTop(top ?? 'error')
    );
  };

  const handleStart = async () => {
    const trimmedName = name.trim();
    if (!trimmedName) {
      setNameError('Nimimerkki ei saa olla tyhjä.');
      return;
    }
    if (!isAllowedName(trimmedName)) {
      setNameError('Valitse ystävällisempi ja asiallisempi nimimerkki.');
      return;
    }
    setNameError(null);
    setServerError(null);
    setOnlineTop(null);
    setPending(true);
    try {
      if (mode === 'timeline') {
        const started = await startRound('timeline', grade, false);
        round.current = started.round;
        setPuzzles(started.items);
        setPuzzleIndex(0);
        setOrder(started.items[0]);
        setChecked(null);
        setRevealed([]);
        setScore(0);
        setMaxScore(started.maxScore);
        setIsReview(false);
        setWrongQuestions([]);
        setStep('timeline');
        return;
      }
      const started = await startRound('quiz', grade, timerOn);
      round.current = started.round;
      startQuiz(started.items, false, started.maxScore);
    } catch (error) {
      const reason = errorText(error);
      setNameError(
        /[.!?]$/.test(reason)
          ? `Peliä ei saatu käynnistettyä. ${reason}`
          : `Peliä ei saatu käynnistettyä: ${reason}. Yritä hetken päästä uudelleen.`
      );
    } finally {
      setPending(false);
    }
  };

  const startQuiz = (list: Question[], review: boolean, max: number) => {
    setGameQuestions(list);
    setAnswered([]);
    setIsReview(review);
    setWrongQuestions([]);
    setMaxScore(max);
    setTimeLeft(QUESTION_TIME);
    setScore(0);
    setCurrentIndex(0);
    setSelected(null);
    setShowAnswer(false);
    setServerError(null);
    setStep('quiz');
  };

  // Kertauskierros pelataan selaimessa: oikeat vastaukset tiedetään jo, eikä tulosta tallenneta
  const startReview = () =>
    startQuiz(
      shuffle(wrongQuestions).map((q) => ({ ...q, options: shuffle(q.options) })),
      true,
      wrongQuestions.length * 10
    );

  const applyAnswer = (answer: string | null, ok: boolean, points: number, total: number, known: Question) => {
    setGameQuestions((prev) => prev.map((q, i) => (i === currentIndex ? known : q)));
    setShowAnswer(true);
    setLastPoints(points);
    setScore(total);
    setSelected(answer);
    setAnswered((prev) => [...prev, { question: known, ok }]);
    if (!ok) setWrongQuestions((prev) => [...prev, known]);
  };

  const submitAnswer = (answer: string | null) => {
    if (showAnswer || pending || !question) return;
    setSelected(answer);
    if (isReview) {
      const ok = answer === question.correct;
      applyAnswer(answer, ok, ok ? 10 : 0, score + (ok ? 10 : 0), question);
      return;
    }
    const id = round.current;
    if (!id) return;
    setPending(true);
    enqueue(() => answerQuestion(id, answer))
      .then((res) => {
        applyAnswer(answer, res.ok, res.points, res.score, { ...question, correct: res.correct, explanation: res.explanation });
      })
      .catch((error) => {
        setSelected(null);
        setServerError(`Vastausta ei saatu tarkistettua: ${errorText(error)}.`);
      })
      .finally(() => setPending(false));
  };

  const nextQuestion = () => {
    if (!showAnswer || pending) return;
    setSelected(null);
    setShowAnswer(false);
    if (currentIndex + 1 < gameQuestions.length) {
      const id = round.current;
      if (!isReview && id) {
        enqueue(() => nextQuestionOnServer(id)).catch((error) =>
          setServerError(`Yhteys palvelimeen katkesi: ${errorText(error)}.`)
        );
      }
      setCurrentIndex(currentIndex + 1);
      setTimeLeft(QUESTION_TIME);
      return;
    }
    // Kertauskierroksen tulosta ei tallenneta tulostaululle
    if (!isReview) saveResult(score, maxScore);
    setStep('finished');
  };

  const moveCard = (index: number, delta: number) => {
    const target = index + delta;
    if (checked || target < 0 || target >= order.length) return;
    const next = [...order];
    [next[index], next[target]] = [next[target], next[index]];
    setOrder(next);
  };

  const checkTimeline = () => {
    const id = round.current;
    if (checked || pending || !id) return;
    setPending(true);
    setServerError(null);
    enqueue(() => checkTimelineOnServer(id, order.map((e) => e.id)))
      .then((res) => {
        setChecked(res);
        setScore(res.score);
        setRevealed((prev) => [...prev, ...res.sorted]);
      })
      .catch((error) => setServerError(`Järjestystä ei saatu tarkistettua: ${errorText(error)}.`))
      .finally(() => setPending(false));
  };

  const nextPuzzle = () => {
    if (!checked) return;
    if (puzzleIndex + 1 < puzzles.length) {
      setPuzzleIndex(puzzleIndex + 1);
      setOrder(puzzles[puzzleIndex + 1]);
      setChecked(null);
      return;
    }
    saveResult(score, maxScore);
    setStep('finished');
  };

  const restart = () => {
    setStep('start');
    setName('');
    setCurrentIndex(0);
    setScore(0);
    setSelected(null);
    setShowAnswer(false);
    setWrongQuestions([]);
    setIsReview(false);
    setServerError(null);
    round.current = null;
  };

  // Näppäimistö: 1–4 valitsee vastauksen, Enter siirtyy eteenpäin
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || e.altKey || e.ctrlKey || e.metaKey) return;
      if (step === 'quiz' && question) {
        const n = Number(e.key);
        if (!showAnswer && n >= 1 && n <= question.options.length) {
          e.preventDefault();
          submitAnswer(question.options[n - 1]);
        } else if (showAnswer && e.key === 'Enter' && target.tagName !== 'BUTTON') {
          e.preventDefault();
          nextQuestion();
        }
      }
      if (step === 'timeline' && e.key === 'Enter' && target.tagName !== 'BUTTON') {
        e.preventDefault();
        if (checked) nextPuzzle();
        else checkTimeline();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const imageSrc = (url: string) => `${import.meta.env.BASE_URL}${url}`;
  const sortedOrder = checked?.sorted ?? [];
  const timelineCorrect = checked?.correctCount ?? 0;

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">{subjectMeta[subject].label} visailu</p>
          <h1>{subjectMeta[subject].label} visailu</h1>
          <p>{subjectMeta[subject].description}</p>
        </div>
      </header>

      {step === 'start' && (
        <main className="card">
          <section className="panel">
            <h2>Rekisteröidy pelaajaksi</h2>
            <label>
              Nimimerkki
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Kirjoita nimimerkki"
              />
            </label>
            <fieldset className="grade-picker">
              <legend>Pelimuoto</legend>
              <div className="grade-options modes">
                {(Object.keys(modeLabels) as Mode[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    className={`grade-option ${mode === key ? 'selected' : ''}`}
                    aria-pressed={mode === key}
                    onClick={() => setMode(key)}
                  >
                    <span className="grade-option-label">{modeLabels[key].label}</span>
                    <span className="grade-option-count">{modeLabels[key].info}</span>
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset className="grade-picker">
              <legend>Luokka</legend>
              <div className="grade-options">
                {(Object.keys(gradeLabels) as Grade[]).map((key) => {
                  const count = catalog && catalog !== 'error' ? catalog[mode][key] : null;
                  const available = count === null || count >= MIN_QUESTIONS;
                  return (
                    <button
                      key={key}
                      type="button"
                      className={`grade-option ${grade === key ? 'selected' : ''}`}
                      aria-pressed={grade === key}
                      disabled={!available}
                      onClick={() => setGrade(key)}
                    >
                      <span className="grade-option-label">{gradeLabels[key]}</span>
                      <span className="grade-option-era">{gradeEras[key]}</span>
                      <span className="grade-option-count">
                        {count === null ? (catalog === 'error' ? '' : '…') : available ? `${count} ${mode === 'timeline' ? 'tapahtumaa' : 'kysymystä'}` : 'tulossa'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
            {mode === 'quiz' && (
              <label className="toggle">
                <input type="checkbox" checked={timerOn} onChange={(e) => setTimerOn(e.target.checked)} />
                <span>Ajastin: {QUESTION_TIME} s per kysymys, nopeista vastauksista lisäpisteitä</span>
              </label>
            )}
            {nameError && <p className="error-message">{nameError}</p>}
            <p className="hint privacy-note">Nimimerkkisi ja tuloksesi näkyvät julkisella tulostaululla, joten älä käytä oikeaa nimeäsi.</p>
            <button className="primary" onClick={handleStart} disabled={!name.trim() || pending}>
              {pending ? 'Käynnistetään…' : `Aloita ${mode === 'timeline' ? 'aikajana' : 'testi'}`}
            </button>
            <p className="hint">
              {mode === 'timeline'
                ? `Aikajanalla järjestät ${TIMELINE_PUZZLES} kertaa ${TIMELINE_CARDS} keksintöä vanhimmasta uusimpaan.`
                : `Jokaisella kierroksella on ${QUESTIONS_PER_ROUND} satunnaista kysymystä valitun luokan aikakauden keksinnöistä.`}
            </p>
          </section>
        </main>
      )}

      {step === 'quiz' && question && (
        <main className="card quiz-card">
          <div className="quiz-header">
            <div>
              <p className="eyebrow">
                {isReview ? 'Kertaus · ' : ''}{currentIndex + 1} / {gameQuestions.length}
              </p>
              <h2>{question.question}</h2>
            </div>
            <div className="score-badge">Pisteet: {score}</div>
          </div>

          {timerOn && (
            <div className="timer" role="timer" aria-label={`Aikaa jäljellä ${timeLeft} sekuntia`}>
              <div
                className={`timer-bar ${timeLeft <= 5 ? 'low' : ''}`}
                style={{ width: `${(timeLeft / QUESTION_TIME) * 100}%` }}
              />
              <span className="timer-text">{timeLeft} s</span>
            </div>
          )}

          {question.imageUrl && (
            <div className="question-image-wrapper">
              <img
                className="question-image"
                src={imageSrc(question.imageUrl)}
                alt={question.imageAlt ?? 'Aiheeseen liittyvä kuva'}
              />
            </div>
          )}

          <div className="answer-grid">
            {question.options.map((option, optionIndex) => {
              const isCorrect = showAnswer && option === correctAnswer;
              const isWrong = showAnswer && option === selected && option !== correctAnswer;
              return (
                <button
                  key={option}
                  className={`answer-button ${isCorrect ? 'correct' : ''} ${isWrong ? 'wrong' : ''}`}
                  onClick={() => submitAnswer(option)}
                  disabled={showAnswer || pending}
                >
                  <span className="answer-key" aria-hidden="true">{optionIndex + 1}</span>
                  {option}
                </button>
              );
            })}
          </div>

          <div className="quiz-footer">
            {serverError && <p className="error-message">{serverError}</p>}
            {showAnswer && (
              <div
                className={`feedback ${selected === correctAnswer ? 'feedback-correct' : 'feedback-wrong'}`}
                role="status"
                aria-live="polite"
              >
                <p className="feedback-verdict">
                  {selected === correctAnswer
                    ? `Oikein! +${lastPoints} pistettä.`
                    : selected === null
                      ? `Aika loppui! Oikea vastaus on: ${correctAnswer}.`
                      : `Väärin. Oikea vastaus on: ${correctAnswer}.`}
                </p>
                {question.explanation && <p className="feedback-explanation">{question.explanation}</p>}
              </div>
            )}
            <button className="primary" onClick={nextQuestion} disabled={!showAnswer}>
              {currentIndex + 1 < gameQuestions.length ? 'Seuraava' : 'Näytä tulokset'}
            </button>
            <p className="key-hint">Vinkki: vastaa näppäimillä 1–4 ja jatka Enterillä.</p>
          </div>
        </main>
      )}

      {step === 'timeline' && (
        <main className="card quiz-card">
          <div className="quiz-header">
            <div>
              <p className="eyebrow">Aikajana {puzzleIndex + 1} / {puzzles.length}</p>
              <h2>Järjestä keksinnöt vanhimmasta uusimpaan</h2>
            </div>
            <div className="score-badge">Pisteet: {score}</div>
          </div>

          <ol className="timeline-list">
            {order.map((event, index) => {
              const isRight = Boolean(checked) && event.id === sortedOrder[index]?.id;
              return (
                <li
                  key={event.id}
                  className={`timeline-card ${checked ? (isRight ? 'correct' : 'wrong') : ''}`}
                >
                  <span className="timeline-position">{index + 1}.</span>
                  {event.imageUrl && <img className="timeline-thumb" src={imageSrc(event.imageUrl)} alt="" />}
                  <span className="timeline-label">
                    {event.label}
                    {checked && <span className="timeline-year">{sortedOrder.find((e) => e.id === event.id)?.when}</span>}
                  </span>
                  {!checked && (
                    <span className="timeline-moves">
                      <button
                        type="button"
                        onClick={() => moveCard(index, -1)}
                        disabled={index === 0}
                        aria-label={`Siirrä ${event.label} aiemmaksi`}
                      >
                        ▲
                      </button>
                      <button
                        type="button"
                        onClick={() => moveCard(index, 1)}
                        disabled={index === order.length - 1}
                        aria-label={`Siirrä ${event.label} myöhemmäksi`}
                      >
                        ▼
                      </button>
                    </span>
                  )}
                </li>
              );
            })}
          </ol>

          <div className="quiz-footer">
            {serverError && <p className="error-message">{serverError}</p>}
            {checked && (
              <div
                className={`feedback ${timelineCorrect === order.length ? 'feedback-correct' : 'feedback-wrong'}`}
                role="status"
                aria-live="polite"
              >
                <p className="feedback-verdict">
                  {timelineCorrect === order.length
                    ? 'Täydellinen aikajana!'
                    : `${timelineCorrect} / ${order.length} oikealla paikalla.`}
                </p>
                {timelineCorrect < order.length && (
                  <p className="feedback-explanation">
                    Oikea järjestys: {sortedOrder.map((e) => `${e.label} (${e.when})`).join(' → ')}
                  </p>
                )}
              </div>
            )}
            {!checked ? (
              <button className="primary" onClick={checkTimeline} disabled={pending}>{pending ? 'Tarkistetaan…' : 'Tarkista järjestys'}</button>
            ) : (
              <button className="primary" onClick={nextPuzzle}>
                {puzzleIndex + 1 < puzzles.length ? 'Seuraava aikajana' : 'Näytä tulokset'}
              </button>
            )}
          </div>
        </main>
      )}

      {step === 'finished' && (
        <main className="card result-card">
          <h2>{isReview ? 'Kertauksen tulos' : 'Tulokset'}</h2>
          <p className="summary">
            {isReview
              ? `${name}, vastasit kertauksessa oikein ${gameQuestions.length - wrongQuestions.length} / ${gameQuestions.length} kysymykseen.`
              : `${name}, sait ${score} / ${maxScore} pistettä (${modeLabels[mode].label.toLowerCase()}, ${gradeLabels[grade].toLowerCase()}).`}
          </p>
          {mode === 'quiz' && wrongQuestions.length > 0 && (
            <button className="primary" onClick={startReview}>
              Harjoittele väärin menneet ({wrongQuestions.length})
            </button>
          )}
          {mode === 'quiz' && wrongQuestions.length === 0 && (
            <p className="hint">Kaikki oikein{isReview ? ' kertauksessa' : ''}, hienoa!</p>
          )}
          <button className="primary secondary" onClick={restart}>Pelaa uudelleen</button>

          <details className="recap">
            <summary>Tiesitkö? Kierroksen keksinnöt ({mode === 'quiz' ? answered.length : revealed.length})</summary>
            <ul className="recap-list">
              {mode === 'quiz'
                ? answered.map(({ question: q, ok }) => (
                    <li key={q.id} className="recap-card">
                      {q.imageUrl && <img src={imageSrc(q.imageUrl)} alt="" />}
                      <div>
                        <p className="recap-title">
                          <span className={ok ? 'recap-ok' : 'recap-miss'} aria-label={ok ? 'Oikein' : 'Väärin'}>
                            {ok ? '✓' : '✗'}
                          </span>{' '}
                          {q.correct}
                        </p>
                        <p className="recap-question">{q.question}</p>
                        {q.explanation && <p>{q.explanation}</p>}
                      </div>
                    </li>
                  ))
                : [...revealed]
                    .sort((a, b) => a.year - b.year)
                    .map((e) => (
                      <li key={e.id} className="recap-card">
                        {e.imageUrl && <img src={imageSrc(e.imageUrl)} alt="" />}
                        <div>
                          <p className="recap-title">{e.when}: {e.label}</p>
                          {e.explanation && <p>{e.explanation}</p>}
                        </div>
                      </li>
                    ))}
            </ul>
          </details>
          {!isReview && onlineTop !== null && (
            <section className="leaderboard">
              <h3>
                {period === 'week' ? 'Tämän viikon parhaat' : 'Kaikkien aikojen parhaat'} · {modeLabels[mode].label}, {gradeLabels[grade].toLowerCase()}
                {mode === 'quiz' && timerOn ? ' ⏱' : ''}
              </h3>
              <div className="period-tabs" role="group" aria-label="Tulostaulun aikaväli">
                {(['week', 'all'] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    className={period === p ? 'active' : ''}
                    aria-pressed={period === p}
                    onClick={() => changePeriod(p)}
                  >
                    {p === 'week' ? 'Tämä viikko' : 'Kaikki ajat'}
                  </button>
                ))}
              </div>
              {onlineTop === 'loading' && <p className="hint">Ladataan tulostaulua…</p>}
              {Array.isArray(onlineTop) && onlineTop.length === 0 && (
                <p className="hint">{period === "week" ? "Tällä viikolla ei ole vielä tuloksia." : "Ei vielä tuloksia."}</p>
              )}
              {Array.isArray(onlineTop) && !onlineSaved && (
                <p className="hint">Tätä tulosta ei voitu tallentaa yhteiselle tulostaululle.</p>
              )}
              {onlineTop === 'error' && <p className="hint">Yhteistä tulostaulua ei juuri nyt saatu ladattua.</p>}
              {Array.isArray(onlineTop) && (
                <table>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Pelaaja</th>
                      <th>Pisteet</th>
                      <th>Päivä</th>
                    </tr>
                  </thead>
                  <tbody>
                    {onlineTop.map((entry, index) => {
                      const isMe =
                        myOnlineScore?.name === entry.name &&
                        myOnlineScore.score === entry.score &&
                        Date.now() - new Date(entry.created_at ?? 0).getTime() < 5 * 60 * 1000;
                      return (
                        <tr key={`${entry.name}-${index}`} className={isMe ? 'my-score' : ''}>
                          <td>{index + 1}.</td>
                          <td>{entry.name}{isMe ? ' (sinä)' : ''}</td>
                          <td>{entry.score} / {entry.total}</td>
                          <td>{entry.created_at ? new Date(entry.created_at).toLocaleDateString('fi-FI') : ''}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </section>
          )}
          <section className="leaderboard">
            <h3>Omat parhaat tällä laitteella</h3>
            <table>
              <thead>
                <tr>
                  <th>Pelaaja</th>
                  <th>Luokka</th>
                  <th>Pisteet</th>
                  <th>Päivä</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.map((entry, index) => (
                  <tr key={`${entry.name}-${index}`}>
                    <td>{entry.name}</td>
                    <td>
                      {entry.grade === 'all' ? 'Kaikki' : entry.grade === 'fi' ? 'Suomi' : entry.grade ? `${entry.grade}.` : '6–7'}
                      {entry.mode === 'timeline' ? ' · aikajana' : ''}
                      {entry.timed ? ' · ⏱' : ''}
                    </td>
                    <td>{entry.score}</td>
                    <td>{entry.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </main>
      )}
    </div>
  );
}

export default App;
