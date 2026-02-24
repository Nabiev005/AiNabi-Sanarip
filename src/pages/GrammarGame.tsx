import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { grammarData } from '../data/grammarData';

const GrammarGame: React.FC = () => {
  const navigate = useNavigate();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const q = grammarData[currentIdx];
  const progress = ((currentIdx + 1) / grammarData.length) * 100;

  const handleCheck = (index: number) => {
    if (showFeedback) return;
    setSelected(index);
    setShowFeedback(true);
    if (index === q.correct) {
      setScore(score + 10);
    }
  };

  const handleNext = () => {
    if (currentIdx < grammarData.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setSelected(null);
      setShowFeedback(false);
    } else {
      setIsFinished(true);
    }
  };

  const resetGame = () => {
    setCurrentIdx(0);
    setScore(0);
    setSelected(null);
    setShowFeedback(false);
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <div style={{ fontSize: '80px', marginBottom: '20px' }}>🌟</div>
          <h1 style={{ color: '#2d3748' }}>Укмуш!</h1>
          <p style={{ fontSize: '20px', color: '#718096', marginBottom: '30px' }}>
            Сиздин упайыңыз: <b style={{ color: '#4299e1' }}>{score}</b>
          </p>
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
            <button onClick={resetGame} style={styles.resetBtn}>Кайра баштоо</button>
            <button onClick={() => navigate('/')} style={styles.nextBtn}>Башкы бетке</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* Header бөлүгү - Артка баскычы жана упай */}
      <div style={styles.header}>
        <button 
          onClick={() => navigate('/')} 
          style={styles.backBtn}
        >
          ← Артка
        </button>
        <div style={styles.scoreBadge}>Упай: {score}</div>
      </div>

      <div style={styles.card}>
        {/* Прогресс бар */}
        <div style={styles.progressContainer}>
          <div style={{ ...styles.progressBar, width: `${progress}%` }} />
        </div>

        <p style={styles.stepText}>СУРОО {currentIdx + 1} / {grammarData.length}</p>
        <h3 style={styles.questionText}>{q.question}</h3>
        
        <div style={{ display: 'grid', gap: '12px' }}>
          {q.options.map((opt, i) => {
            let bgColor = 'white';
            let borderColor = '#e2e8f0';

            if (showFeedback) {
              if (i === q.correct) {
                bgColor = '#c6f6d5'; // Туура болсо жашыл
                borderColor = '#48bb78';
              } else if (i === selected) {
                bgColor = '#fed7d7'; // Ката болсо кызыл
                borderColor = '#f56565';
              }
            } else if (selected === i) {
              bgColor = '#ebf8ff';
              borderColor = '#4299e1';
            }

            return (
              <button
                key={i}
                onClick={() => handleCheck(i)}
                disabled={showFeedback}
                style={{
                  ...styles.optionBtn,
                  background: bgColor,
                  borderColor: borderColor,
                }}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {showFeedback && (
          <div style={styles.feedbackSection}>
            <p style={styles.explanationText}>
              <b>💡 Түшүндүрмө:</b> {q.explanation}
            </p>
            <button onClick={handleNext} style={styles.nextBtn}>
              {currentIdx === grammarData.length - 1 ? 'Жыйынтык көрүү' : 'Кийинки суроо →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// Стилдер объектиси
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    maxWidth: '700px',
    margin: '40px auto',
    padding: '0 20px',
    fontFamily: '"Inter", sans-serif',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  backBtn: {
    background: 'white',
    border: '1px solid #e2e8f0',
    padding: '8px 16px',
    borderRadius: '10px',
    cursor: 'pointer',
    fontWeight: '600',
    color: '#4a5568',
    transition: '0.2s',
  },
  scoreBadge: {
    background: '#ebf8ff',
    color: '#2b6cb0',
    padding: '8px 16px',
    borderRadius: '12px',
    fontWeight: 'bold',
  },
  card: {
    background: 'white',
    padding: '35px',
    borderRadius: '25px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
    textAlign: 'center',
  },
  progressContainer: {
    width: '100%',
    height: '10px',
    background: '#edf2f7',
    borderRadius: '10px',
    marginBottom: '25px',
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    background: 'linear-gradient(90deg, #4299e1, #667eea)',
    borderRadius: '10px',
    transition: 'width 0.5s ease-in-out',
  },
  stepText: {
    color: '#a0aec0',
    fontSize: '12px',
    fontWeight: 'bold',
    letterSpacing: '1px',
    textTransform: 'uppercase',
    marginBottom: '10px',
  },
  questionText: {
    fontSize: '24px',
    color: '#2d3748',
    marginBottom: '30px',
    lineHeight: '1.4',
  },
  optionBtn: {
    width: '100%',
    padding: '18px',
    textAlign: 'left',
    borderRadius: '15px',
    border: '2px solid',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '500',
    transition: '0.2s all',
  },
  feedbackSection: {
    marginTop: '30px',
    padding: '25px',
    background: '#f7fafc',
    borderRadius: '20px',
    textAlign: 'left',
    borderLeft: '5px solid #4299e1',
  },
  explanationText: {
    color: '#4a5568',
    lineHeight: '1.6',
    marginBottom: '20px',
  },
  nextBtn: {
    width: '100%',
    padding: '15px',
    background: '#4299e1',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '16px',
    boxShadow: '0 4px 12px rgba(66, 153, 225, 0.3)',
  },
  resetBtn: {
    padding: '15px 30px',
    background: 'white',
    color: '#4299e1',
    border: '2px solid #4299e1',
    borderRadius: '12px',
    cursor: 'pointer',
    fontWeight: 'bold',
  }
};

export default GrammarGame;