import { useState, useMemo } from "react";

type Temperamento = "colerico" | "sanguineo" | "melancolico" | "fleumatico";

interface Option {
  text: string;
  type: Temperamento;
}

interface Question {
  question: string;
  options: Option[];
}

const questions: Question[] = [
  {
    question: "Em um grupo, você geralmente:",
    options: [
      { text: "Toma a frente e lidera", type: "colerico" },
      { text: "Fala muito e anima todo mundo", type: "sanguineo" },
      { text: "Observa e analiza", type: "melancolico" },
      { text: "Fica quieto para não gerar conflito", type: "fleumatico" },
    ],
  },
  {
    question: "Quando precisa tomar uma decisão:",
    options: [
      { text: "Decido rápido, sem pensar muito", type: "colerico" },
      { text: "Sigo meu feeling", type: "sanguineo" },
      { text: "Analiso todos os prós e contras", type: "melancolico" },
      { text: "Deixo para decidir depois", type: "fleumatico" },
    ],
  },
  {
    question: "Ao enfrentar um problema:",
    options: [
      { text: "Enfrento de frente", type: "colerico" },
      { text: "Tento resolver de forma leve", type: "sanguineo" },
      { text: "Fico pensando em todas as possibilidades", type: "melancolico" },
      { text: "Evito ao máximo", type: "fleumatico" },
    ],
  },
  {
    question: "O que mais te motiva:",
    options: [
      { text: "Conquistar resultados", type: "colerico" },
      { text: "Me divertit e ter experiências novas", type: "sanguineo" },
      { text: "Buscar a perfeição", type: "melancolico" },
      { text: "Viver com tranquilidade", type: "fleumatico" },
    ],
  },
  {
    question: "No ambiente de trabalho, você é:",
    options: [
      { text: "O líder que faz as coisas acontecerem", type: "colerico" },
      { text: "O semangat da equipe", type: "sanguineo" },
      { text: "O profissional detalhista", type: "melancolico" },
      { text: "O cara calmo que todo mundo confia", type: "fleumatico" },
    ],
  },
];

const temperamentData: Record<Temperamento, { label: string; desc: string; color: string }> = {
  colerico: { 
    label: "Colérico", 
    desc: "Você é um líder nato! Determinado, enérgico e orientado para resultados. Não tem medo de assumir o controle e fazer as coisas acontecerem.",
    color: "#EF4444"
  },
  sanguineo: { 
    label: "Sanguíneo", 
    desc: "Você é o coração do grupo! Animado, sociável e cheio de energia. Traz vida e alegria para qualquer ambiente.",
    color: "#F97316"
  },
  melancolico: { 
    label: "Melancólico", 
    desc: "Você é o pensador profundo! Analítico, sensível e perfeccionista. Vê detalhes que outros nem percebem.",
    color: "#8B5CF6"
  },
  fleumatico: { 
    label: "Fleumático", 
    desc: "Você é a âncora do grupo! Calmo, estável e pacífico. É a pessoa que todo mundo quer por perto nos momentos difíceis.",
    color: "#06B6D4"
  },
};

function StartScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="screen">
      <div className="start-content">
        <div className="start-icon">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" />
            <path d="M8.5 8.5v.01" />
            <path d="M16 15.5v.01" />
            <path d="M12 12v.01" />
            <path d="M11 17v.01" />
            <path d="M7 14v.01" />
          </svg>
        </div>
        
        <h1>Descubra Seu Temperamento</h1>
        <p className="subtitle">5 perguntas rápidas para entender sua personalidade</p>
        
        <div className="tags">
          <span className="tag">⚡ Rápido</span>
          <span className="tag">🎯 Personalidade</span>
          <span className="tag">💡 Autoconhecimento</span>
        </div>
        
        <button onClick={onStart} className="btn-primary">
          Começar Quiz
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function QuizScreen({ 
  current, 
  question, 
  progress, 
  onAnswer 
}: { 
  current: number; 
  question: Question; 
  progress: number;
  onAnswer: (type: Temperamento) => void;
}) {
  return (
    <div className="screen">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
      
      <div className="question-counter">
        <span>{current + 1}</span>
        <span className="divider">/</span>
        <span>{questions.length}</span>
      </div>
      
      <h2 className="question-text">{question.question}</h2>
      
      <div className="options">
        {question.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => onAnswer(opt.type)}
            className="option-btn"
          >
            <span className="option-number">{i + 1}</span>
            <span className="option-text">{opt.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function ResultScreen({ 
  results, 
  onRestart 
}: { 
  results: Array<{ type: Temperamento; percent: number; points: number }>;
  onRestart: () => void;
}) {
  const dominant = results[0];
  
  return (
    <div className="screen">
      <div className="result-header">
        <div className="crown-icon" style={{ background: temperamentData[dominant.type].color }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2l3 7h7l-5.5 4.5 2 7L12 16l-6.5 4.5 2-7L2 9h7l3-7z"/>
          </svg>
        </div>
        
        <p className="result-label">Seu temperamento dominante</p>
        <h1 className="result-title" style={{ color: temperamentData[dominant.type].color }}>
          {temperamentData[dominant.type].label}
        </h1>
        <p className="result-desc">
          {temperamentData[dominant.type].desc}
        </p>
      </div>
      
      <div className="result-cards">
        {results.map((r) => (
          <div 
            key={r.type}
            className={`result-card ${r.type === dominant.type ? 'dominant' : ''}`}
            style={{ 
              borderColor: r.type === dominant.type ? temperamentData[r.type].color : 'var(--border)'
            }}
          >
            <div className="result-card-header">
              <span className="result-card-label">
                {r.type === dominant.type && '⭐ '}
                {temperamentData[r.type].label}
              </span>
              <span className="result-card-percent" style={{ color: temperamentData[r.type].color }}>
                {r.percent}%
              </span>
            </div>
            <div className="result-card-bar">
              <div 
                className="result-card-fill" 
                style={{ 
                  width: `${r.percent}%`,
                  background: temperamentData[r.type].color
                }} 
              />
            </div>
          </div>
        ))}
      </div>
      
      <button onClick={onRestart} className="btn-secondary">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M1 4v6h6M23 20v-6h-6" />
          <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15" />
        </svg>
        Refazer Quiz
      </button>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState<'start' | 'quiz' | 'result'>('start');
  const [current, setCurrent] = useState(0);
  const [scores, setScores] = useState<Record<Temperamento, number>>({
    colerico: 0,
    sanguineo: 0,
    melancolico: 0,
    fleumatico: 0,
  });

  function handleAnswer(type: Temperamento) {
    setScores(prev => ({ ...prev, [type]: prev[type] + 1 }));
    
    if (current + 1 < questions.length) {
      setCurrent(prev => prev + 1);
    } else {
      setScreen('result');
    }
  }

  function restartQuiz() {
    setScreen('start');
    setCurrent(0);
    setScores({ colerico: 0, sanguineo: 0, melancolico: 0, fleumatico: 0 });
  }

  const results = useMemo(() => {
    const total = Object.values(scores).reduce((a, b) => a + b, 0);
    return Object.entries(scores)
      .map(([type, value]) => ({
        type: type as Temperamento,
        percent: total > 0 ? Math.round((value / total) * 100) : 0,
        points: value,
      }))
      .sort((a, b) => b.percent - a.percent);
  }, [scores]);

  const progress = ((current + 1) / questions.length) * 100;

  return (
    <div className="app">
      {screen === 'start' && <StartScreen onStart={() => setScreen('quiz')} />}
      {screen === 'quiz' && (
        <QuizScreen 
          current={current} 
          question={questions[current]} 
          progress={progress}
          onAnswer={handleAnswer}
        />
      )}
      {screen === 'result' && <ResultScreen results={results} onRestart={restartQuiz} />}
    </div>
  );
}
