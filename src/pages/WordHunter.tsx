import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const WORD_LENGTH = 5;
const MAX_GUESSES = 6;
const TARGET_WORD = "КИTEП"; // Бул жерге каалаган сөздү койсо болот

const WordHunter: React.FC = () => {
  const navigate = useNavigate();
  const [guesses, setGuesses] = useState<string[]>(Array(MAX_GUESSES).fill(''));
  const [currentGuess, setCurrentGuess] = useState('');
  const [currentRow, setCurrentRow] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);

  const handleInput = (e: React.KeyboardEvent) => {
    if (isGameOver) return;

    if (e.key === 'Enter') {
      if (currentGuess.length !== WORD_LENGTH) return;
      
      const newGuesses = [...guesses];
      newGuesses[currentRow] = currentGuess.toUpperCase();
      setGuesses(newGuesses);
      
      if (currentGuess.toUpperCase() === TARGET_WORD) {
        setIsGameOver(true);
        alert("Керемет! Сөздү таптыңыз! 🎉");
      } else if (currentRow === MAX_GUESSES - 1) {
        setIsGameOver(true);
        alert(`Оюн бүттү! Сөз: ${TARGET_WORD}`);
      } else {
        setCurrentRow(prev => prev + 1);
        setCurrentGuess('');
      }
    }

    if (e.key === 'Backspace') {
      setCurrentGuess(prev => prev.slice(0, -1));
    }

    if (/^[а-яА-ЯөӨүҮңҢ]$/.test(e.key) && currentGuess.length < WORD_LENGTH) {
      setCurrentGuess(prev => prev + e.key.toUpperCase());
    }
  };

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    window.addEventListener('keydown', handleInput as any);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return () => window.removeEventListener('keydown', handleInput as any);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentGuess, isGameOver]);

  const getLetterStyle = (letter: string, index: number, rowIdx: number) => {
    if (rowIdx >= currentRow) return styles.letterBox;
    
    if (TARGET_WORD[index] === letter) return { ...styles.letterBox, background: '#48BB78', color: '#fff' };
    if (TARGET_WORD.includes(letter)) return { ...styles.letterBox, background: '#ECC94B', color: '#fff' };
    return { ...styles.letterBox, background: '#A0AEC0', color: '#fff' };
  };

  return (
    <div style={styles.container}>
      <button onClick={() => navigate('/')} style={styles.backBtn}>← Артка</button>
      <h1 style={styles.title}>Сөз-Мерген</h1>
      
      <div style={styles.grid}>
        {guesses.map((guess, rowIdx) => (
          <div key={rowIdx} style={styles.row}>
            {Array.from({ length: WORD_LENGTH }).map((_, colIdx) => {
              const letter = rowIdx === currentRow ? currentGuess[colIdx] : guess[colIdx];
              return (
                <div key={colIdx} style={getLetterStyle(letter || '', colIdx, rowIdx)}>
                  {letter}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <div style={styles.keyboardHint}>
        Тамгаларды клавиатурадан терип, <b>ENTER</b> басыңыз.
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: { minHeight: '100vh', background: '#f7fafc', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px' },
  backBtn: { alignSelf: 'flex-start', padding: '10px 20px', background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', cursor: 'pointer' },
  title: { fontSize: '32px', color: '#2d3748', margin: '20px 0' },
  grid: { display: 'flex', flexDirection: 'column', gap: '8px' },
  row: { display: 'flex', gap: '8px' },
  letterBox: { width: '55px', height: '55px', border: '2px solid #cbd5e0', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: 'bold', background: '#fff', textTransform: 'uppercase' },
  keyboardHint: { marginTop: '30px', color: '#718096', fontSize: '14px' }
};

export default WordHunter;