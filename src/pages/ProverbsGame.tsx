import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { proverbsData } from '../data/proverbsData';

const ProverbsGame: React.FC = () => {
  const navigate = useNavigate();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const q = proverbsData[currentIdx];

  const handleCheck = (index: number) => {
    if (selected !== null) return;
    setSelected(index);
    const correct = index === q.correct;
    setIsCorrect(correct);
    if (correct) setScore(score + 20);
  };

  const handleNext = () => {
    if (currentIdx < proverbsData.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setSelected(null);
      setIsCorrect(null);
    } else {
      setIsFinished(true);
    }
  };

  const resetGame = () => {
    setCurrentIdx(0);
    setScore(0);
    setSelected(null);
    setIsCorrect(null);
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <div style={{ fontSize: '80px', marginBottom: '20px' }}>🏆</div>
          <h2 style={{ fontSize: '32px', color: '#2D3748' }}>Керемет!</h2>
          <p style={{ fontSize: '20px', color: '#718096', marginBottom: '30px' }}>
            Сиз жалпы <b>{score}</b> упай топтодуңуз.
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
      {/* Header бөлүгү - Артка баскычы менен */}
      <div style={styles.header}>
        <button 
          onClick={() => navigate('/')} 
          style={styles.backBtn}
          onMouseOver={(e) => (e.currentTarget.style.background = '#edf2f7')}
          onMouseOut={(e) => (e.currentTarget.style.background = 'white')}
        >
          <span style={{ marginRight: '8px' }}>←</span> Артка чыгуу
        </button>
        <div style={styles.stats}>
          <span style={{ opacity: 0.7, marginRight: '10px' }}>Упай:</span>
          <span>{score}</span>
        </div>
      </div>

      <div style={styles.card}>
        {/* Прогресс */}
        <div style={styles.progressContainer}>
          <div style={{ 
            ...styles.progressBar, 
            width: `${((currentIdx + 1) / proverbsData.length) * 100}%` 
          }} />
        </div>
        
        <p style={styles.stepText}>МАКАЛ {currentIdx + 1} / {proverbsData.length}</p>
        <h2 style={styles.questionText}>"{q.start} ..."</h2>

        <div style={styles.optionsGrid}>
          {q.options.map((opt, i) => {
            let bgColor = '#fff';
            let borderColor = '#edf2f7';
            let textColor = '#4A5568';
            
            if (selected !== null) {
              if (i === q.correct) {
                bgColor = '#C6F6D5'; // Жашыл
                borderColor = '#48BB78';
                textColor = '#22543D';
              } else if (selected === i) {
                bgColor = '#FED7D7'; // Кызыл
                borderColor = '#F56565';
                textColor = '#822727';
              }
            }

            return (
              <button
                key={i}
                onClick={() => handleCheck(i)}
                disabled={selected !== null}
                style={{
                  ...styles.optionBtn,
                  backgroundColor: bgColor,
                  borderColor: borderColor,
                  color: textColor,
                  cursor: selected === null ? 'pointer' : 'default',
                }}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {selected !== null && (
          <div style={{
            ...styles.feedbackSection,
            borderLeft: `6px solid ${isCorrect ? '#48BB78' : '#F56565'}`
          }}>
            <p style={{ 
              color: isCorrect ? '#2F855A' : '#C53030', 
              fontWeight: '800', 
              fontSize: '18px',
              margin: '0 0 10px 0'
            }}>
              {isCorrect ? '✅ ТУУРА ЖООП!' : '❌ КАТАЛДЫҢЫЗ'}
            </p>
            <p style={styles.explanation}>
               <b>Биле жүр:</b> {q.explanation}
            </p>
            <button onClick={handleNext} style={styles.nextBtn}>
              {currentIdx === proverbsData.length - 1 ? 'Жыйынтыкты көрүү' : 'Кийинкиси →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    padding: '40px 20px',
    maxWidth: '850px',
    margin: '0 auto',
    minHeight: '100vh',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
  },
  backBtn: {
    background: 'white',
    border: '1px solid #e2e8f0',
    padding: '10px 20px',
    borderRadius: '14px',
    color: '#4A5568',
    fontWeight: '600',
    cursor: 'pointer',
    transition: '0.2s',
    display: 'flex',
    alignItems: 'center',
    boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
  },
  stats: {
    background: '#3182CE',
    color: 'white',
    padding: '10px 25px',
    borderRadius: '14px',
    fontWeight: 'bold',
    fontSize: '18px',
    boxShadow: '0 4px 12px rgba(49, 130, 206, 0.3)',
  },
  card: {
    background: '#fff',
    padding: '50px 40px',
    borderRadius: '35px',
    boxShadow: '0 25px 50px -12px rgba(0,0,0,0.08)',
    textAlign: 'center',
  },
  progressContainer: {
    width: '100%',
    height: '10px',
    background: '#F7FAFC',
    borderRadius: '20px',
    marginBottom: '30px',
    overflow: 'hidden',
    border: '1px solid #edf2f7'
  },
  progressBar: {
    height: '100%',
    background: 'linear-gradient(90deg, #4299E1, #667eea)',
    transition: 'width 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
  },
  stepText: {
    color: '#A0AEC0',
    fontSize: '13px',
    fontWeight: '800',
    letterSpacing: '1px',
    marginBottom: '15px',
  },
  questionText: {
    fontSize: '32px',
    color: '#1A202C',
    marginBottom: '45px',
    fontWeight: '700',
  },
  optionsGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px',
  },
  optionBtn: {
    padding: '25px 20px',
    borderRadius: '20px',
    border: '2px solid #edf2f7',
    fontSize: '18px',
    fontWeight: '600',
    transition: '0.3s all ease',
  },
  feedbackSection: {
    marginTop: '40px',
    padding: '30px',
    borderRadius: '24px',
    background: '#F8FAFC',
    textAlign: 'left',
  },
  explanation: {
    fontSize: '16px',
    color: '#4A5568',
    marginBottom: '25px',
    lineHeight: '1.6',
  },
  nextBtn: {
    padding: '15px 40px',
    borderRadius: '16px',
    border: 'none',
    background: '#3182CE',
    color: '#fff',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: '0.3s',
  },
  resetBtn: {
    padding: '15px 40px',
    borderRadius: '16px',
    border: '2px solid #3182CE',
    background: 'transparent',
    color: '#3182CE',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
  }
};

export default ProverbsGame;