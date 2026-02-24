import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaPlay, FaRedo, FaCheckCircle } from 'react-icons/fa';

const letters = "АБВДГЕЖЗИЙКЛМНОПРСТУҮФХЦЧШЭЮЯ".split("");

const WordGame: React.FC = () => {
  const navigate = useNavigate();
  const [randomLetter, setRandomLetter] = useState('');
  const [userInput, setUserInput] = useState('');
  const [wordsList, setWordsList] = useState<string[]>([]);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isActive, setIsActive] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Оюнду баштоо
  const startGame = () => {
    const letter = letters[Math.floor(Math.random() * letters.length)];
    setRandomLetter(letter);
    setWordsList([]);
    setUserInput('');
    setTimeLeft(30);
    setIsActive(true);
    setIsFinished(false);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  // Таймер логикасы
  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let timer: any;
    if (isActive && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    } else if (timeLeft === 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsActive(false);
      setIsFinished(true);
      clearInterval(timer);
    }
    return () => clearInterval(timer);
  }, [isActive, timeLeft]);

  // Сөздү кошуу
  const handleAddWord = (e: React.FormEvent) => {
    e.preventDefault();
    const word = userInput.trim().toUpperCase();

    if (word.length > 1 && word.startsWith(randomLetter) && !wordsList.includes(word)) {
      setWordsList([word, ...wordsList]);
      setUserInput('');
    }
  };

  const getRank = () => {
    const count = wordsList.length;
    if (count > 15) return "Сөз чебери 👑";
    if (count > 10) return "Чечен 🔥";
    if (count > 5) return "Жаш тилчи 🌱";
    return "Үйрөнчүк ✨";
  };

  return (
    <div style={styles.container}>
      <button onClick={() => navigate('/')} style={styles.backBtn}>
        <FaArrowLeft /> Артка
      </button>

      <div style={styles.content}>
        <h1 style={styles.title}>Ким Көп Билет? 🧠</h1>
        <p style={styles.subtitle}>Берилген тамгадан башталган сөздөрдү тез жазыңыз!</p>

        {!isActive && !isFinished ? (
          <div style={styles.startSection}>
            <button onClick={startGame} style={styles.mainBtn}>
              <FaPlay /> Оюнду баштоо
            </button>
          </div>
        ) : isActive ? (
          <div style={styles.gameSection}>
            <div style={styles.statsRow}>
              <div style={styles.letterBox}>Тамга: <span>{randomLetter}</span></div>
              <div style={{...styles.timer, color: timeLeft < 10 ? '#e53e3e' : '#2d3748'}}>
                ⏱ {timeLeft} сек
              </div>
            </div>

            <form onSubmit={handleAddWord} style={styles.inputGroup}>
              <input
                ref={inputRef}
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder={`${randomLetter} менен башталган сөз...`}
                style={styles.input}
              />
              <button type="submit" style={styles.addBtn}>Кошуу</button>
            </form>

            <div style={styles.wordCount}>Табылган сөздөр: {wordsList.length}</div>
            
            <div style={styles.scrollArea}>
              {wordsList.map((w, i) => (
                <span key={i} style={styles.wordBadge}><FaCheckCircle size={12} /> {w}</span>
              ))}
            </div>
          </div>
        ) : (
          <div style={styles.resultCard}>
            <h2 style={{color: '#2d3748'}}>Убакыт бүттү!</h2>
            <div style={styles.finalScore}>{wordsList.length}</div>
            <p style={styles.rankText}>Сиздин деңгээлиңиз: <b>{getRank()}</b></p>
            <button onClick={startGame} style={styles.restartBtn}>
              <FaRedo /> Кайра аракет кылуу
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: { minHeight: '100vh', background: '#f0f4f8', padding: '40px', fontFamily: '"Inter", sans-serif' },
  backBtn: { display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', cursor: 'pointer', fontWeight: '600' },
  content: { maxWidth: '600px', margin: '40px auto', textAlign: 'center' },
  title: { fontSize: '42px', fontWeight: '900', color: '#1a365d', marginBottom: '10px' },
  subtitle: { color: '#718096', marginBottom: '40px' },
  startSection: { background: '#fff', padding: '60px', borderRadius: '30px', boxShadow: '0 10px 25px rgba(0,0,0,0.05)' },
  mainBtn: { display: 'flex', alignItems: 'center', gap: '10px', margin: '0 auto', padding: '18px 40px', fontSize: '20px', background: '#3182ce', color: '#fff', border: 'none', borderRadius: '15px', cursor: 'pointer', fontWeight: 'bold' },
  gameSection: { background: '#fff', padding: '30px', borderRadius: '30px', boxShadow: '0 15px 35px rgba(0,0,0,0.08)' },
  statsRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' },
  letterBox: { fontSize: '24px', fontWeight: 'bold' },
  timer: { fontSize: '24px', fontWeight: '800' },
  inputGroup: { display: 'flex', gap: '10px', marginBottom: '20px' },
  input: { flex: 1, padding: '15px', borderRadius: '12px', border: '2px solid #e2e8f0', fontSize: '18px', outline: 'none' },
  addBtn: { padding: '0 25px', background: '#48bb78', color: '#fff', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' },
  wordCount: { marginBottom: '15px', fontWeight: 'bold', color: '#4a5568' },
  scrollArea: { display: 'flex', flexWrap: 'wrap', gap: '8px', maxHeight: '200px', overflowY: 'auto', padding: '10px', background: '#f7fafc', borderRadius: '12px' },
  wordBadge: { display: 'flex', alignItems: 'center', gap: '5px', background: '#fff', padding: '6px 12px', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '14px', fontWeight: '600' },
  resultCard: { background: '#fff', padding: '50px', borderRadius: '30px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' },
  finalScore: { fontSize: '80px', fontWeight: '900', color: '#3182ce', margin: '20px 0' },
  rankText: { fontSize: '20px', marginBottom: '30px' },
  restartBtn: { display: 'flex', alignItems: 'center', gap: '10px', margin: '0 auto', padding: '15px 30px', background: '#2d3748', color: '#fff', border: 'none', borderRadius: '12px', cursor: 'pointer' }
};

export default WordGame;