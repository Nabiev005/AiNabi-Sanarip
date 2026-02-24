import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ToguzKorgool: React.FC = () => {
  const navigate = useNavigate();
  
  const [p1Holes, setP1Holes] = useState<number[]>(Array(9).fill(9));
  const [p2Holes, setP2Holes] = useState<number[]>(Array(9).fill(9));
  const [kazan, setKazan] = useState({ p1: 0, p2: 0 });
  const [isP1Turn, setIsP1Turn] = useState(true);
  const [message, setMessage] = useState("Оюн башталды! Биринчи оюнчунун кадамы.");

  const makeMove = (index: number, isP1: boolean) => {
    // 1. Кезекти текшерүү
    if (isP1 !== isP1Turn) return;

    // 2. Массивдердин көчүрмөсүн алуу (React'та state'ти түз өзгөртүүгө болбойт)
    const currentHoles = isP1 ? [...p1Holes] : [...p2Holes];
    const opponentHoles = isP1 ? [...p2Holes] : [...p1Holes];
    const count = currentHoles[index];

    if (count === 0) return;

    // 3. Кадам жасоо логикасы
    let remaining = count;
    currentHoles[index] = count === 1 ? 0 : 1;
    if (count > 1) remaining--;

    let pos = index + 1;
    let onCurrentSide = true;

    while (remaining > 0) {
      if (onCurrentSide) {
        if (pos < 9) {
          currentHoles[pos]++;
          remaining--;
          pos++;
        } else {
          onCurrentSide = false;
          pos = 0;
        }
      } else {
        if (pos < 9) {
          opponentHoles[pos]++;
          remaining--;
          
          // АКЫРКЫ КОРГООЛ ТҮШКӨН ЖЕРДИ ТЕКШЕРҮҮ
          if (remaining === 0) {
            if (opponentHoles[pos] % 2 === 0) {
              const gain = opponentHoles[pos];
              opponentHoles[pos] = 0;
              setKazan(prev => ({ 
                ...prev, 
                [isP1 ? 'p1' : 'p2']: prev[isP1 ? 'p1' : 'p2' as keyof typeof prev] + gain 
              }));
              setMessage(`Уттуңуз! ${gain} коргоол казанга түштү!`);
            } else {
              setMessage("Кадам жасалды.");
            }
          }
          pos++;
        } else {
          onCurrentSide = true;
          pos = 0;
        }
      }
    }

    // 4. State'ти жаңыртуу
    if (isP1) {
      setP1Holes(currentHoles);
      setP2Holes(opponentHoles);
    } else {
      setP2Holes(currentHoles);
      setP1Holes(opponentHoles);
    }
    setIsP1Turn(!isP1Turn);
  };

  return (
    <div style={styles.container}>
      <button onClick={() => navigate('/')} style={styles.backBtn}>← Артка</button>
      <h1 style={styles.title}>Тогуз Коргоол</h1>
      <p style={styles.status}>{message}</p>

      <div style={styles.board}>
        {/* Атаандаштын үйлөрү (P2) */}
        <div style={styles.row}>
          {[...p2Holes].reverse().map((count, i) => {
            const originalIndex = 8 - i;
            return (
              <div key={`p2-${originalIndex}`} onClick={() => makeMove(originalIndex, false)} style={styles.hole}>
                <span style={styles.count}>{count}</span>
                <div style={styles.holeLabel}>№{9 - originalIndex}</div>
              </div>
            );
          })}
        </div>

        {/* Казандар */}
        <div style={styles.kazanArea}>
          <div style={styles.kazanBox}>
            <div style={styles.kazanCount}>{kazan.p2}</div>
            <div style={styles.kazanLabel}>Оюнчу 2 Казаны</div>
          </div>
          <div style={styles.kazanBox}>
            <div style={styles.kazanCount}>{kazan.p1}</div>
            <div style={styles.kazanLabel}>Оюнчу 1 Казаны</div>
          </div>
        </div>

        {/* Оюнчунун үйлөрү (P1) */}
        <div style={styles.row}>
          {p1Holes.map((count, i) => (
            <div key={`p1-${i}`} onClick={() => makeMove(i, true)} style={styles.hole}>
              <span style={styles.count}>{count}</span>
              <div style={styles.holeLabel}>№{i + 1}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.turnIndicator}>
        Азыркы кезек: <b>{isP1Turn ? "Оюнчу 1 (Төмөнкү)" : "Оюнчу 2 (Өйдөкү)"}</b>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: { minHeight: '100vh', background: '#2c1810', color: '#f3e5ab', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px', fontFamily: 'Arial, sans-serif' },
  backBtn: { alignSelf: 'flex-start', background: 'transparent', color: '#f3e5ab', border: '1px solid #f3e5ab', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', marginBottom: '10px' },
  title: { fontSize: '32px', fontWeight: 'bold', marginBottom: '10px' },
  status: { fontSize: '16px', color: '#fff', marginBottom: '20px', minHeight: '24px' },
  board: { background: '#5d4037', padding: '25px', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)', border: '4px solid #3e2723' },
  row: { display: 'flex', gap: '8px', marginBottom: '15px' },
  hole: { width: '55px', height: '75px', background: '#3e2723', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', border: '2px solid #8d6e63', transition: '0.2s' },
  count: { fontSize: '22px', fontWeight: 'bold' },
  holeLabel: { fontSize: '9px', color: '#8d6e63', marginTop: '4px' },
  kazanArea: { display: 'flex', justifyContent: 'space-between', gap: '20px', margin: '15px 0' },
  kazanBox: { flex: 1, height: '80px', background: '#3e2723', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '2px solid #f3e5ab' },
  kazanCount: { fontSize: '28px', fontWeight: 'bold', color: '#fff' },
  kazanLabel: { fontSize: '11px', opacity: 0.8 },
  turnIndicator: { marginTop: '25px', fontSize: '18px', background: 'rgba(255,255,255,0.1)', padding: '10px 25px', borderRadius: '25px' }
};

export default ToguzKorgool;