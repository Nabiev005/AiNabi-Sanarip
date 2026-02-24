import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

interface HistoryEvent {
  id: number;
  year: string;
  event: string;
  description: string;
}

const HistoryGame: React.FC = () => {
  const navigate = useNavigate();

  const initialEvents: HistoryEvent[] = [
    { id: 1, year: "1991-жыл", event: "Кыргызстандын көз карандысыздыгы", description: "Кыргыз Республикасы суверендүү мамлекет деп жарыяланган." },
    { id: 2, year: "1924-жыл", event: "Кара-Кыргыз автоном облусу", description: "Азыркы кыргыз мамлекеттүүлүгүнүн пайдубалы түптөлгөн." },
    { id: 3, year: "1863-жыл", event: "Россияга кошулуу", description: "Түндүк кыргыз урууларынын Россия империясынын курамына кириши." },
    { id: 4, year: "1993-жыл", event: "Биринчи Конституция", description: "Эгемен өлкөнүн башкы мыйзамы кабыл алынган." },
    { id: 5, year: "840-жыл", event: "Кыргыз Державасы", description: "Кыргыздардын Борбордук Азиядагы эң күчтүү доору." },
  ];

  // Массивди коопсуз аралаштыруу үчүн функция
  const shuffleArray = useCallback((array: HistoryEvent[]) => {
    return [...array].sort(() => Math.random() - 0.5);
  }, []);

  // Баштапкы абалда бош массив
  const [shuffledEvents, setShuffledEvents] = useState<HistoryEvent[]>([]);
  const [isWon, setIsWon] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);

  // Компонент жүктөлгөндө бир жолу аралаштырат (Сүрөттөгү катаны ушул оңдойт)
  useEffect(() => {
    setShuffledEvents(shuffleArray(initialEvents));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shuffleArray]);

  const moveEvent = (index: number, direction: 'up' | 'down') => {
    const newEvents = [...shuffledEvents];
    const nextIndex = direction === 'up' ? index - 1 : index + 1;
    
    if (nextIndex < 0 || nextIndex >= newEvents.length) return;
    
    [newEvents[index], newEvents[nextIndex]] = [newEvents[nextIndex], newEvents[index]];
    setShuffledEvents(newEvents);
  };

  const checkResult = () => {
    const correctOrderIds = [5, 3, 2, 1, 4]; // 840 -> 1863 -> 1924 -> 1991 -> 1993
    const currentOrderIds = shuffledEvents.map(e => e.id);
    const win = JSON.stringify(correctOrderIds) === JSON.stringify(currentOrderIds);
    
    setIsWon(win);
    setShowFeedback(true);
  };

  const resetGame = () => {
    setShuffledEvents(shuffleArray(initialEvents));
    setShowFeedback(false);
    setIsWon(false);
  };

  return (
    <div style={styles.container}>
      <Sidebar />
      <div style={styles.content}>
        
        <div style={styles.topActions}>
          <button onClick={() => navigate(-1)} style={styles.backBtn}>
            ← Артка кайтуу
          </button>
          <button onClick={resetGame} style={styles.resetBtn}>
            🔄 Кайра баштоо
          </button>
        </div>

        <div style={styles.gameHeader}>
          <div style={styles.badge}>Тарыхый хронология</div>
          <h1 style={styles.title}>Тарых барактары 🏛️</h1>
          <p style={styles.subtitle}>Окуяларды эң эскиден эң жаңысына карай тизиңиз</p>
        </div>

        <div style={styles.gameBoard}>
          {shuffledEvents.map((item, index) => (
            <div 
              key={item.id} 
              style={{
                ...styles.eventCard,
                borderColor: showFeedback && isWon ? '#48BB78' : '#E2E8F0'
              }}
            >
              <div style={styles.controls}>
                <button 
                  onClick={() => moveEvent(index, 'up')} 
                  style={styles.moveBtn}
                  disabled={isWon}
                >▲</button>
                <button 
                  onClick={() => moveEvent(index, 'down')} 
                  style={styles.moveBtn}
                  disabled={isWon}
                >▼</button>
              </div>
              <div style={styles.eventInfo}>
                <h4 style={styles.eventTitle}>{item.event}</h4>
                <p style={styles.eventDesc}>{item.description}</p>
              </div>
              <div style={{
                ...styles.yearBadge,
                color: showFeedback && isWon ? '#48BB78' : '#94A3B8'
              }}>
                {showFeedback && isWon ? item.year : "???"}
              </div>
            </div>
          ))}
        </div>

        <div style={styles.footer}>
          {!isWon ? (
            <button onClick={checkResult} style={styles.checkBtn}>Текшерүү</button>
          ) : (
            <button 
              onClick={() => navigate('/')} 
              style={{...styles.checkBtn, background: '#48BB78'}}
            >
              Кийинки деңгээлге →
            </button>
          )}
          
          {showFeedback && (
            <div style={{...styles.feedback, 
              background: isWon ? '#F0FFF4' : '#FFF5F5',
              border: isWon ? '1px solid #C6F6D5' : '1px solid #FED7D7',
              transform: 'scale(1.02)',
              transition: '0.3s'
            }}>
              {isWon ? (
                <span style={{color: '#2F855A'}}>🎉 Сонун! Сиз кыргыз тарыхын мыкты билесиз! +100 упай</span>
              ) : (
                <span style={{color: '#C53030'}}>❌ Иретте ката бар. Окуялардын маанисине көңүл буруңуз.</span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Стилдер (өзгөртүүсүз калды, бирок эффекттер үчүн бир аз толукталды)
const styles: { [key: string]: React.CSSProperties } = {
  container: { display: 'flex', background: '#F8FAFC', minHeight: '100vh', fontFamily: '"Inter", sans-serif' },
  content: { flex: 1, padding: '30px 60px', maxWidth: '850px', margin: '0 auto' },
  topActions: { display: 'flex', justifyContent: 'space-between', marginBottom: '20px' },
  backBtn: { background: 'none', border: 'none', color: '#64748B', cursor: 'pointer', fontWeight: '600', fontSize: '15px' },
  resetBtn: { background: '#EDF2F7', border: 'none', color: '#4A5568', cursor: 'pointer', fontWeight: '600', fontSize: '13px', padding: '8px 15px', borderRadius: '10px' },
  gameHeader: { marginBottom: '35px', textAlign: 'center' },
  badge: { background: '#E2E8F0', color: '#475569', padding: '5px 12px', borderRadius: '8px', fontSize: '11px', fontWeight: '800', textTransform: 'uppercase', marginBottom: '10px', display: 'inline-block' },
  title: { fontSize: '32px', color: '#1E293B', margin: 0, fontWeight: '850' },
  subtitle: { color: '#64748B', fontSize: '16px', marginTop: '8px' },
  gameBoard: { display: 'flex', flexDirection: 'column', gap: '12px' },
  eventCard: { background: '#FFF', padding: '18px 25px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '20px', border: '2px solid #E2E8F0', boxShadow: '0 2px 4px rgba(0,0,0,0.02)', transition: '0.3s' },
  controls: { display: 'flex', flexDirection: 'column', gap: '4px' },
  moveBtn: { background: '#F1F5F9', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '10px', padding: '6px 10px', color: '#64748B' },
  eventInfo: { flex: 1 },
  eventTitle: { margin: '0 0 4px 0', fontSize: '17px', color: '#1E293B', fontWeight: '700' },
  eventDesc: { margin: 0, fontSize: '13px', color: '#64748B', lineHeight: '1.5' },
  yearBadge: { background: '#F8FAFC', padding: '8px 12px', borderRadius: '10px', fontSize: '13px', fontWeight: '700', border: '1px dashed #E2E8F0' },
  footer: { marginTop: '40px', textAlign: 'center' },
  checkBtn: { background: '#1E293B', color: '#FFF', padding: '16px 50px', borderRadius: '16px', border: 'none', fontSize: '16px', fontWeight: '700', cursor: 'pointer' },
  feedback: { marginTop: '20px', padding: '15px', borderRadius: '15px', fontWeight: '600', fontSize: '14px' }
};

export default HistoryGame;