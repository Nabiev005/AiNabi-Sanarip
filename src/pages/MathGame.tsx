import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

const MathGame: React.FC = () => {
  const navigate = useNavigate();
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(Number(localStorage.getItem('math_high_score')) || 0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isWrong, setIsWrong] = useState(false);
  
  const [question, setQuestion] = useState({ 
    a: 0, b: 0, op: '+', answer: 0, options: [] as number[] 
  });

  // 1. Суроо жаратуу функциясы
  const generateQuestion = useCallback((currentScore: number) => {
    const difficulty = Math.floor(currentScore / 50) * 10; 
    const a = Math.floor(Math.random() * (20 + difficulty)) + 1;
    const b = Math.floor(Math.random() * (20 + difficulty)) + 1;
    
    const ops = currentScore > 100 ? ['+', '-', '*'] : ['+', '-'];
    const op = ops[Math.floor(Math.random() * ops.length)];
    
    let ans = 0;
    if (op === '+') ans = a + b;
    else if (op === '-') ans = a - b;
    else ans = a * b;

    const opts = new Set<number>();
    opts.add(ans);
    while (opts.size < 4) {
      const offset = Math.floor(Math.random() * 20) - 10;
      const fake = ans + (offset === 0 ? 3 : offset);
      opts.add(fake);
    }

    setQuestion({
      a, b, op, 
      answer: ans, 
      options: Array.from(opts).sort(() => Math.random() - 0.5)
    });
    setTimeLeft(15); 
    setIsWrong(false);
  }, []);

  // 2. Баштапкы жүктөө
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    generateQuestion(0);
  }, [generateQuestion]);

  // 3. Таймер жана Оюн бүтүү логикасы
  useEffect(() => {
    if (isGameOver) return;

    // Таймер бүткөндө гана Оюнду бүтүрүү
    if (timeLeft <= 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsGameOver(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isGameOver]);

  // 4. Жоопту текшерүү
  const handleAnswer = (val: number) => {
    if (val === question.answer) {
      const newScore = score + 10;
      setScore(newScore);
      generateQuestion(newScore);
    } else {
      setIsWrong(true);
      if (score > highScore) {
        setHighScore(score);
        localStorage.setItem('math_high_score', score.toString());
      }
      // Кичинекей паузадан кийин оюнду бүтүрүү (эффект үчүн)
      setTimeout(() => setIsGameOver(true), 300);
    }
  };

  const resetGame = () => {
    setScore(0);
    setIsGameOver(false);
    setIsWrong(false);
    generateQuestion(0);
  };

  // Тулпардын позициясы
  const horsePos = Math.min((score / 200) * 100, 90);

  if (isGameOver) {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <div style={{ fontSize: '80px' }}>🏆</div>
          <h2 style={{ fontSize: '32px', color: '#2d3748', margin: '10px 0' }}>Оюн бүттү!</h2>
          <div style={styles.resultBox}>
            <p>Упай: <b>{score}</b></p>
            <p>Рекорд: <b>{highScore}</b></p>
          </div>
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
            <button onClick={resetGame} style={styles.resetBtn}>Кайра баштоо</button>
            <button onClick={() => navigate('/')} style={styles.exitBtn}>Чыгуу</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button onClick={() => navigate('/')} style={styles.backBtn}>← Артка</button>
        <div style={styles.scoreGroup}>
          <div style={styles.scoreBadge}>Упай: {score}</div>
          <div style={styles.highScore}>★ Рекорд: {highScore}</div>
        </div>
      </div>

      <div style={styles.track}>
        {/* Тулпарды оңго каратуу үчүн scaleX(-1) кошулду */}
        <div style={{ ...styles.horse, left: `${horsePos}%` }}>🐎</div>
        <div style={styles.finishLine}>🏁</div>
      </div>

      <div style={{ 
        ...styles.card, 
        animation: isWrong ? 'shake 0.3s' : 'none',
        borderColor: isWrong ? '#fc8181' : '#fff' 
      }}>
        <div style={styles.timerWrapper}>
          <div style={{ 
            ...styles.timerCircle, 
            borderColor: timeLeft <= 5 ? '#f56565' : '#4299e1' 
          }}>
            {timeLeft}
          </div>
        </div>
        
        <h1 style={styles.mathText}>
          {question.a} <span style={{color: '#4299e1'}}>{question.op}</span> {question.b}
        </h1>
        <div style={styles.equalSign}>= ?</div>

        <div style={styles.grid}>
          {question.options.map((opt, i) => (
            <button 
              key={i} 
              onClick={() => handleAnswer(opt)} 
              style={styles.optionBtn}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes shake {
          0% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          50% { transform: translateX(10px); }
          75% { transform: translateX(-10px); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: { padding: '20px', maxWidth: '500px', margin: '0 auto', fontFamily: '"Inter", sans-serif' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  scoreGroup: { textAlign: 'right' },
  scoreBadge: { background: '#4299e1', color: '#fff', padding: '5px 15px', borderRadius: '10px', fontWeight: 'bold' },
  highScore: { fontSize: '12px', color: '#718096', marginTop: '4px', fontWeight: 'bold' },
  backBtn: { background: '#fff', border: '1px solid #e2e8f0', padding: '8px 15px', borderRadius: '10px', cursor: 'pointer', color: '#4a5568', fontWeight: '600' },
  track: { height: '60px', background: '#e2e8f0', borderRadius: '30px', position: 'relative', marginBottom: '30px', border: '4px solid #fff', display: 'flex', alignItems: 'center', padding: '0 20px', overflow: 'hidden' },
  horse: { 
    position: 'absolute', 
    fontSize: '35px', 
    transition: 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)', 
    zIndex: 2,
    transform: 'scaleX(-1)' // МЫНА УШУЛ ЖЕР ТУЛПАРДЫ ОҢГО КАРАТАТ!
  },
  finishLine: { position: 'absolute', right: '10px', fontSize: '24px', opacity: 0.5 },
  card: { background: '#fff', padding: '40px 30px', borderRadius: '40px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.1)', textAlign: 'center', border: '3px solid transparent', transition: '0.3s' },
  timerWrapper: { display: 'flex', justifyContent: 'center', marginBottom: '20px' },
  timerCircle: { width: '60px', height: '60px', borderRadius: '50%', border: '4px solid', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', fontWeight: '850' },
  mathText: { fontSize: '64px', color: '#2d3748', margin: '0', fontWeight: '900' },
  equalSign: { fontSize: '24px', color: '#a0aec0', marginBottom: '30px', fontWeight: 'bold' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' },
  optionBtn: { padding: '20px', fontSize: '24px', borderRadius: '20px', border: '2px solid #edf2f7', cursor: 'pointer', background: '#fff', fontWeight: '800', color: '#2d3748' },
  resultBox: { background: '#f7fafc', padding: '20px', borderRadius: '20px', margin: '20px 0', fontSize: '18px' },
  resetBtn: { padding: '15px 25px', background: '#4299e1', color: '#fff', border: 'none', borderRadius: '15px', cursor: 'pointer', fontWeight: 'bold' },
  exitBtn: { padding: '15px 25px', background: '#edf2f7', color: '#4a5568', border: 'none', borderRadius: '15px', cursor: 'pointer', fontWeight: 'bold' },
};

export default MathGame;