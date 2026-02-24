import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

const NomadicEcho: React.FC = () => {
  const navigate = useNavigate();
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isMessage, setIsMessage] = useState("Түн. Үндөр сизге жол көрсөтөт...");

  // 1. Карта (0: жол, 1: аска, 2: финиш)
  const [gameMap] = useState([
    [0, 0, 1, 0, 0],
    [1, 0, 0, 0, 1],
    [0, 1, 1, 0, 0],
    [0, 0, 0, 1, 2],
  ]);

  // 2. Үн ойнотуу функциясы (Аудио жок болсо ката бербеши үчүн try-catch менен)
  const playEcho = useCallback((type: 'path' | 'wall' | 'win') => {
    const sounds = {
      path: 'https://actions.google.com/sounds/v1/foley/wind_chime_single.ogg', // Комуз ордуна убактылуу
      wall: 'https://actions.google.com/sounds/v1/foley/stone_hit.ogg',        // Аска
      win: 'https://actions.google.com/sounds/v1/celebration/victory_fanfare.ogg' // Жеңиш
    };

    const audio = new Audio(sounds[type]);
    audio.volume = 0.5;
    audio.play().catch(() => console.log("Аудио файл табылган жок, бирок оюн иштей берет"));
  }, []);

  const movePlayer = (dx: number, dy: number) => {
    const newX = position.x + dx;
    const newY = position.y + dy;

    // Картанын чегин текшерүү
    if (newX >= 0 && newX < gameMap.length && newY >= 0 && newY < gameMap[0].length) {
      const cell = gameMap[newX][newY];

      if (cell === 1) {
        playEcho('wall');
        setIsMessage("Аска! Кыл кыяктын үнү жаңырып, жол жабылды.");
      } else if (cell === 2) {
        playEcho('win');
        setIsMessage("Куттуктайбыз! Сиз Боз Үйгө (финишке) жеттиңиз!");
        setTimeout(() => navigate('/'), 3000);
      } else {
        playEcho('path');
        setIsMessage("Комуздун добушу... Жол ачык.");
        setPosition({ x: newX, y: newY });
      }
    } else {
      setIsMessage("Талкуу! Бул багытта жол жок.");
    }
  };

  return (
    <div style={styles.container}>
      <button onClick={() => navigate('/')} style={styles.backBtn}>← Артка</button>

      <div style={styles.content}>
        <div style={styles.visualizer}>
          {/* Эхо анимациясы (Ripple Effect) */}
          <div className="ripple"></div>
          <div className="ripple delay-1"></div>
          <div className="ripple delay-2"></div>
          <div style={styles.nomadIcon}>🌙</div>
        </div>

        <h1 style={styles.title}>Көчмөн Эхосу</h1>
        <p style={styles.message}>{isMessage}</p>

        <div style={styles.controls}>
          <button style={styles.btn} onClick={() => movePlayer(-1, 0)}>⬆️ Чоор</button>
          <div style={styles.midGroup}>
            <button style={styles.btn} onClick={() => movePlayer(0, -1)}>⬅️ Кыяк</button>
            <button style={styles.btn} onClick={() => movePlayer(0, 1)}>➡️ Комуз</button>
          </div>
          <button style={styles.btn} onClick={() => movePlayer(1, 0)}>⬇️ Доол</button>
        </div>
      </div>

      <style>{`
        .ripple {
          position: absolute;
          width: 100px;
          height: 100px;
          border: 2px solid #daa520;
          border-radius: 50%;
          animation: pulse 3s infinite;
          opacity: 0;
        }
        .delay-1 { animation-delay: 1s; }
        .delay-2 { animation-delay: 2s; }
        @keyframes pulse {
          0% { transform: scale(1); opacity: 0.8; }
          100% { transform: scale(4); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#050505',
    color: '#daa520',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    fontFamily: '"Cinzel", serif',
    padding: '20px'
  },
  backBtn: {
    alignSelf: 'flex-start',
    background: 'transparent',
    border: '1px solid #daa520',
    color: '#daa520',
    padding: '10px 20px',
    borderRadius: '20px',
    cursor: 'pointer'
  },
  content: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '30px'
  },
  visualizer: {
    width: '200px',
    height: '200px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative'
  },
  nomadIcon: { fontSize: '50px', zIndex: 5 },
  title: { fontSize: '36px', letterSpacing: '3px', margin: 0, textAlign: 'center' },
  message: { fontSize: '18px', color: '#a0aec0', maxWidth: '300px', textAlign: 'center', height: '50px' },
  controls: { display: 'flex', flexDirection: 'column', gap: '15px', alignItems: 'center' },
  midGroup: { display: 'flex', gap: '40px' },
  btn: {
    background: '#1a1a1a',
    border: '2px solid #daa520',
    color: '#fff',
    padding: '20px 30px',
    borderRadius: '15px',
    fontSize: '18px',
    cursor: 'pointer',
    transition: '0.3s',
    boxShadow: '0 0 15px rgba(218, 165, 32, 0.2)'
  }
};

export default NomadicEcho;