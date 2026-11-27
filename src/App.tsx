import { useEffect, useMemo, useState } from 'react';
import questions from './data/questions';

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

type Grade = '6' | '7' | '8' | '9' | 'all';

type Result = {
  name: string;
  subject: Subject;
  grade?: Grade;
  score: number;
  total: number;
  date: string;
};

const LOCAL_STORAGE_KEY = 'historia-visailu-tulokset';
const QUESTIONS_PER_ROUND = 10;
// Luokka on valittavissa vasta, kun sille on tarpeeksi kysymyksiä
const MIN_QUESTIONS = 5;

const gradeLabels: Record<Grade, string> = {
  '6': '6. luokka',
  '7': '7. luokka',
  '8': '8. luokka',
  '9': '9. luokka',
  all: 'Kaikki luokat'
};

function questionsForGrade(grade: Grade): Question[] {
  const byGrade = questions.history as Record<string, Question[]>;
  if (grade === 'all') {
    return Object.values(byGrade).flat();
  }
  return byGrade[grade] ?? [];
}
const forbiddenNames = ['pippeli', 'pillu', 'paska', 'perse', 'kyrpä', 'huora'];

const subjectMeta: Record<Subject, { label: string; description: string }> = {
  history: {
    label: 'Historia',
    description: 'Keksintöjen ja innovaatioiden historiaa kivikaudesta nykypäivään. Valitse luokka ja testaa tietosi!'
  }
};

function isAllowedName(value: string) {
  const normalized = value.trim().toLowerCase();
  if (!normalized) {
    return false;
  }
  return !forbiddenNames.some((forbidden) => normalized.includes(forbidden));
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
  const subject: Subject = 'history';
  const [step, setStep] = useState<'start' | 'quiz' | 'finished'>('start');
  const [gameQuestions, setGameQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [results, setResults] = useState<Result[]>(loadResults);
  const [showAnswer, setShowAnswer] = useState(false);
  const [nameError, setNameError] = useState<string | null>(null);

  const question = gameQuestions[currentIndex];
  const progress = `${currentIndex + 1} / ${gameQuestions.length}`;
  const correctAnswer = question?.correct;

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(results));
    } catch {
      // tallennus ei onnistu (esim. yksityinen selaustila) – peli toimii silti
    }
  }, [results]);

  const leaderboard = useMemo(
    () => [...results].sort((a, b) => b.score - a.score).slice(0, 5),
    [results]
  );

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
    const newGameQuestions = shuffle(availableQuestions)
      .slice(0, Math.min(QUESTIONS_PER_ROUND, availableQuestions.length))
      .map((question) => ({
        ...question,
        options: shuffle(question.options)
      }));
    setGameQuestions(newGameQuestions);
    setStep('quiz');
    setCurrentIndex(0);
    setScore(0);
    setSelected(null);
    setShowAnswer(false);
  };

  const submitAnswer = (answer: string) => {
    if (showAnswer) return;
    setSelected(answer);
    setShowAnswer(true);
    if (answer === correctAnswer) {
      setScore((prev) => prev + 10);
    }
  };

  const nextQuestion = () => {
    if (!showAnswer) return;
    setSelected(null);
    setShowAnswer(false);
    if (currentIndex + 1 < gameQuestions.length) {
      setCurrentIndex(currentIndex + 1);
      return;
    }
    const newResult: Result = {
      name: name.trim(),
      subject: 'history',
      grade,
      score,
      total: gameQuestions.length * 10,
      date: new Date().toLocaleDateString('fi-FI'),
    };
    setResults((prev) => [newResult, ...prev]);
    setStep('finished');
  };

  const restart = () => {
    setStep('start');
    setName('');
    setCurrentIndex(0);
    setScore(0);
    setSelected(null);
    setShowAnswer(false);
  };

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
              <legend>Luokka</legend>
              <div className="grade-options">
                {(Object.keys(gradeLabels) as Grade[]).map((key) => {
                  const count = questionsForGrade(key).length;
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
                      <span className="grade-option-count">{available ? `${count} kysymystä` : 'tulossa'}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
            {nameError && <p className="error-message">{nameError}</p>}
            <button className="primary" onClick={handleStart} disabled={!name.trim()}>
              Aloita testi
            </button>
            <p className="hint">Jokaisella kierroksella on {QUESTIONS_PER_ROUND} satunnaista kysymystä valitun luokan aikakauden keksinnöistä.</p>
          </section>
        </main>
      )}

      {step === 'quiz' && (
        <main className="card quiz-card">
          <div className="quiz-header">
            <div>
              <p className="eyebrow">{progress}</p>
              <h2>{question.question}</h2>
            </div>
            <div className="score-badge">Pisteet: {score}</div>
          </div>

          {question.imageUrl && (
            <div className="question-image-wrapper">
              <img
                className="question-image"
                src={`${import.meta.env.BASE_URL}${question.imageUrl}`}
                alt={question.imageAlt ?? 'Aiheeseen liittyvä kuva'}
              />
            </div>
          )}

          <div className="answer-grid">
            {question.options.map((option) => {
              const isCorrect = showAnswer && option === correctAnswer;
              const isWrong = showAnswer && option === selected && option !== correctAnswer;
              return (
                <button
                  key={option}
                  className={`answer-button ${isCorrect ? 'correct' : ''} ${isWrong ? 'wrong' : ''}`}
                  onClick={() => submitAnswer(option)}
                  disabled={showAnswer}
                >
                  {option}
                </button>
              );
            })}
          </div>

          <div className="quiz-footer">
            {showAnswer && (
              <div className={`feedback ${selected === correctAnswer ? 'feedback-correct' : 'feedback-wrong'}`}>
                <p className="feedback-verdict">
                  {selected === correctAnswer ? 'Oikein! Hyvä työ.' : `Väärin. Oikea vastaus on: ${correctAnswer}.`}
                </p>
                {question.explanation && <p className="feedback-explanation">{question.explanation}</p>}
              </div>
            )}
            <button className="primary" onClick={nextQuestion} disabled={!showAnswer}>
              {currentIndex + 1 < gameQuestions.length ? 'Seuraava' : 'Näytä tulokset'}
            </button>
          </div>
        </main>
      )}

      {step === 'finished' && (
        <main className="card result-card">
          <h2>Tulokset</h2>
          <p className="summary">{name}, sait {score} / {gameQuestions.length * 10} pistettä historian visailussa ({gradeLabels[grade].toLowerCase()}).</p>
          <button className="primary" onClick={restart}>Pelaa uudelleen</button>
          <section className="leaderboard">
            <h3>Parhaat tulokset</h3>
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
                    <td>{entry.grade === 'all' ? 'Kaikki' : entry.grade ? `${entry.grade}.` : '6–7'}</td>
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
