import { useEffect, useMemo, useRef, useState } from 'react';
import questions from './data/questions';
import { timelineEvents, type TimelineEvent } from './data/timeline';
import { isCleanName } from './nameFilter';
import { fetchTopScores, onlineEnabled, startGame, submitScore, type OnlineScore } from './leaderboard';

type Subject = 'history';
type Question = {
  id: string;
  question: string;
  options: string[];
  correct: string;
  imageUrl?: string;
  imageAlt?: string;
  explanation?: string;
};

type Grade = '6' | '7' | '8' | '9' | 'all' | 'fi';

// Suomi-erikoiskierroksen kysymykset: suomalaiset keksinnöt ja innovaatiot
const finnishIds = new Set([
  'hist_6_42', 'hist_6_52', 'hist_6_81', 'hist_7_25', 'hist_7_51', 'hist_7_70', 'hist_7_77', 'hist_7_82',
  'hist_7_105', 'hist_8_71', 'hist_8_72', 'hist_8_80', 'hist_8_82', 'hist_8_83', 'hist_8_94', 'hist_8_108',
  'hist_8_116', 'hist_9_29', 'hist_9_68', 'hist_9_72', 'hist_9_74', 'hist_9_77', 'hist_9_80', 'hist_9_82',
  'hist_9_83', 'hist_9_85', 'hist_9_93', 'hist_9_95', 'hist_9_103', 'hist_9_106', 'hist_9_114'
]);
type Mode = 'quiz' | 'timeline';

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
// Ajastintila: aikaa per kysymys ja nopeudesta enintään 5 lisäpistettä
const QUESTION_TIME = 20;
const speedBonus = (secondsLeft: number) => Math.ceil(secondsLeft / 4);
// Aikajanapelissä on 4 tehtävää, joissa kussakin 5 korttia (5 p / oikein sijoitettu kortti = 100 p)
const TIMELINE_PUZZLES = 4;
const TIMELINE_CARDS = 5;
const TIMELINE_POINTS = 5;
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

// Aikajanakorttien vuosien vähimmäisero, jotta järjestys ei ole arvailua
const timelineGap: Record<Grade, number> = { '6': 15, '7': 4, '8': 2, '9': 2, all: 25, fi: 3 };

function questionsForGrade(grade: Grade): Question[] {
  const byGrade = questions.history as Record<string, Question[]>;
  if (grade === 'all') {
    return Object.values(byGrade).flat();
  }
  if (grade === 'fi') {
    return Object.values(byGrade).flat().filter((q) => finnishIds.has(q.id));
  }
  return byGrade[grade] ?? [];
}

function eventsForGrade(grade: Grade): TimelineEvent[] {
  if (grade === 'all') return timelineEvents;
  if (grade === 'fi') return timelineEvents.filter((e) => finnishIds.has(e.id));
  return timelineEvents.filter((e) => e.grade === grade);
}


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

function withShuffledOptions(list: Question[]) {
  return list.map((q) => ({ ...q, options: shuffle(q.options) }));
}

// Arvo aikajanatehtävät: kortit eivät toistu ja vuosien välillä on riittävä ero
function makeTimelinePuzzles(grade: Grade): TimelineEvent[][] {
  const gap = timelineGap[grade];
  const used = new Set<string>();
  const puzzles: TimelineEvent[][] = [];
  for (let p = 0; p < TIMELINE_PUZZLES; p++) {
    const picked: TimelineEvent[] = [];
    // Ensin vain käyttämättömistä korteista, tarvittaessa myös jo nähdyistä
    for (const allowUsed of [false, true]) {
      for (const event of shuffle(eventsForGrade(grade))) {
        if (picked.length === TIMELINE_CARDS) break;
        if ((!allowUsed && used.has(event.id)) || picked.includes(event)) continue;
        if (picked.every((other) => Math.abs(other.year - event.year) >= gap)) picked.push(event);
      }
    }
    if (picked.length < 2) break;
    picked.forEach((e) => used.add(e.id));
    // Varmista, ettei tehtävä ala valmiiksi oikeassa järjestyksessä
    let order = shuffle(picked);
    while (order.every((e, i) => i === 0 || order[i - 1].year < e.year)) order = shuffle(picked);
    puzzles.push(order);
  }
  return puzzles;
}

const explanationById = new Map(questionsForGrade('all').map((q) => [q.id, q.explanation]));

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
  // Yhteinen tulostaulu: null = ei ladattu, 'error' = yhteys epäonnistui
  const [onlineTop, setOnlineTop] = useState<OnlineScore[] | 'loading' | 'error' | null>(null);
  const [myOnlineScore, setMyOnlineScore] = useState<OnlineScore | null>(null);
  const [onlineSaved, setOnlineSaved] = useState(true);
  const gameSession = useRef<Promise<string | null>>(Promise.resolve(null));
  const [score, setScore] = useState(0);
  const [maxScore, setMaxScore] = useState(0);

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
  const [puzzles, setPuzzles] = useState<TimelineEvent[][]>([]);
  const [puzzleIndex, setPuzzleIndex] = useState(0);
  const [order, setOrder] = useState<TimelineEvent[]>([]);
  const [checked, setChecked] = useState(false);

  const question = gameQuestions[currentIndex];
  const correctAnswer = question?.correct;

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(results));
    } catch {
      // tallennus ei onnistu (esim. yksityinen selaustila) – peli toimii silti
    }
  }, [results]);

  useEffect(() => {
    if (step !== 'quiz' || !timerOn || showAnswer) return;
    if (timeLeft <= 0) {
      // Aika loppui: lasketaan vääräksi vastaukseksi
      setSelected(null);
      setShowAnswer(true);
      setLastPoints(0);
      setWrongQuestions((prev) => [...prev, question]);
      setAnswered((prev) => [...prev, { question, ok: false }]);
      return;
    }
    const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [step, timerOn, showAnswer, timeLeft, question]);

  const leaderboard = useMemo(
    () => [...results].sort((a, b) => b.score - a.score).slice(0, 5),
    [results]
  );

  const sortedOrder = useMemo(() => [...order].sort((a, b) => a.year - b.year), [order]);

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
    if (onlineEnabled) {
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
      // Pelikerran pyyntö on lähtenyt pelin alussa; jos se epäonnistui, tulosta ei lähetetä
      const session = gameSession.current;
      gameSession.current = Promise.resolve(null);
      session
        .then((id) => (id ? submitScore(id, entry.name, finalScore) : false))
        .then((saved) => {
          setOnlineSaved(saved);
          return fetchTopScores(entry.mode, entry.grade, entry.timed);
        })
        .then((top) => setOnlineTop(top ?? 'error'));
    }
  };

  const handleStart = () => {
    const trimmedName = name.trim();
    if (!trimmedName) {
      setNameError('Nimimerkki ei saa olla tyhjä.');
      return;
    }
    if (!isAllowedName(trimmedName)) {
      setNameError('Valitse ystävällisempi ja asiallisempi nimimerkki.');
      return;
    }
    const availableQuestions = questionsForGrade(grade);
    if (availableQuestions.length < MIN_QUESTIONS) {
      setNameError('Tälle luokalle ei ole vielä tarpeeksi kysymyksiä. Valitse toinen luokka.');
      return;
    }
    setNameError(null);
    setOnlineTop(null);
    // Pelikerta palvelimelta (huijausten esto); kertauskierros ei pyydä uutta
    gameSession.current = startGame(mode, grade, mode === 'quiz' && timerOn);
    setScore(0);
    setIsReview(false);
    setWrongQuestions([]);

    if (mode === 'timeline') {
      const newPuzzles = makeTimelinePuzzles(grade);
      setPuzzles(newPuzzles);
      setPuzzleIndex(0);
      setOrder(newPuzzles[0]);
      setChecked(false);
      setMaxScore(newPuzzles.reduce((sum, p) => sum + p.length * TIMELINE_POINTS, 0));
      setStep('timeline');
      return;
    }
    const newGameQuestions = withShuffledOptions(
      shuffle(availableQuestions).slice(0, Math.min(QUESTIONS_PER_ROUND, availableQuestions.length))
    );
    startQuiz(newGameQuestions, false);
  };

  const startQuiz = (list: Question[], review: boolean) => {
    setGameQuestions(list);
    setAnswered([]);
    setIsReview(review);
    setWrongQuestions([]);
    setMaxScore(list.length * (timerOn ? 10 + speedBonus(QUESTION_TIME) : 10));
    setTimeLeft(QUESTION_TIME);
    setScore(0);
    setCurrentIndex(0);
    setSelected(null);
    setShowAnswer(false);
    setStep('quiz');
  };

  const startReview = () => startQuiz(withShuffledOptions(shuffle(wrongQuestions)), true);

  const submitAnswer = (answer: string) => {
    if (showAnswer) return;
    setSelected(answer);
    setShowAnswer(true);
    setAnswered((prev) => [...prev, { question, ok: answer === correctAnswer }]);
    if (answer === correctAnswer) {
      const points = 10 + (timerOn ? speedBonus(timeLeft) : 0);
      setLastPoints(points);
      setScore((prev) => prev + points);
    } else {
      setLastPoints(0);
      setWrongQuestions((prev) => [...prev, question]);
    }
  };

  const nextQuestion = () => {
    if (!showAnswer) return;
    setSelected(null);
    setShowAnswer(false);
    if (currentIndex + 1 < gameQuestions.length) {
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
    const correctCount = order.filter((e, i) => e.id === sortedOrder[i].id).length;
    setScore((prev) => prev + correctCount * TIMELINE_POINTS);
    setChecked(true);
  };

  const nextPuzzle = () => {
    if (puzzleIndex + 1 < puzzles.length) {
      setPuzzleIndex(puzzleIndex + 1);
      setOrder(puzzles[puzzleIndex + 1]);
      setChecked(false);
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
  const timelineCorrect = order.filter((e, i) => e.id === sortedOrder[i]?.id).length;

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
                  const count = mode === 'timeline' ? eventsForGrade(key).length : questionsForGrade(key).length;
                  const available = count >= MIN_QUESTIONS;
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
                        {available ? `${count} ${mode === 'timeline' ? 'tapahtumaa' : 'kysymystä'}` : 'tulossa'}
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
            {onlineEnabled && (
              <p className="hint privacy-note">Nimimerkkisi ja tuloksesi näkyvät julkisella tulostaululla, joten älä käytä oikeaa nimeäsi.</p>
            )}
            <button className="primary" onClick={handleStart} disabled={!name.trim()}>
              Aloita {mode === 'timeline' ? 'aikajana' : 'testi'}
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
                  disabled={showAnswer}
                >
                  <span className="answer-key" aria-hidden="true">{optionIndex + 1}</span>
                  {option}
                </button>
              );
            })}
          </div>

          <div className="quiz-footer">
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
              const isRight = checked && event.id === sortedOrder[index].id;
              return (
                <li
                  key={event.id}
                  className={`timeline-card ${checked ? (isRight ? 'correct' : 'wrong') : ''}`}
                >
                  <span className="timeline-position">{index + 1}.</span>
                  {event.imageUrl && <img className="timeline-thumb" src={imageSrc(event.imageUrl)} alt="" />}
                  <span className="timeline-label">
                    {event.label}
                    {checked && <span className="timeline-year">{event.when}</span>}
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
              <button className="primary" onClick={checkTimeline}>Tarkista järjestys</button>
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
            <summary>Tiesitkö? Kierroksen keksinnöt ({mode === 'quiz' ? answered.length : puzzles.flat().length})</summary>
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
                : [...puzzles.flat()]
                    .sort((a, b) => a.year - b.year)
                    .map((e) => (
                      <li key={e.id} className="recap-card">
                        {e.imageUrl && <img src={imageSrc(e.imageUrl)} alt="" />}
                        <div>
                          <p className="recap-title">{e.when}: {e.label}</p>
                          <p>{explanationById.get(e.id)}</p>
                        </div>
                      </li>
                    ))}
            </ul>
          </details>
          {onlineEnabled && !isReview && onlineTop !== null && (
            <section className="leaderboard">
              <h3>
                Kaikkien pelaajien parhaat · {modeLabels[mode].label}, {gradeLabels[grade].toLowerCase()}
                {mode === 'quiz' && timerOn ? ' ⏱' : ''}
              </h3>
              {onlineTop === 'loading' && <p className="hint">Ladataan tulostaulua…</p>}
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
            <h3>{onlineEnabled ? 'Omat parhaat tällä laitteella' : 'Parhaat tulokset'}</h3>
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
