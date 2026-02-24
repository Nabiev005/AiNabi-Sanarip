import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

const ChukoGame: React.FC = () => {
  const navigate = useNavigate();
  const [score, setScore] = useState(0);
  const [shots, setShots] = useState(10);
  const [isDragging, setIsDragging] = useState(false);
  const [sakaPos, setSakaPos] = useState({ x: 150, y: 300 });
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [chukos, setChukos] = useState([
    { id: 1, x: 600, y: 150, active: true, isKhan: false },
    { id: 2, x: 650, y: 300, active: true, isKhan: false },
    { id: 3, x: 600, y: 450, active: true, isKhan: false },
    { id: 4, x: 750, y: 300, active: true, isKhan: true }, // Хан
  ]);

  const checkCollision = useCallback((finalX: number, finalY: number) => {
    setChukos(prevChukos => {
      return prevChukos.map(chuko => {
        const distance = Math.sqrt(
          Math.pow(finalX - chuko.x, 2) + Math.pow(finalY - chuko.y, 2)
        );
        // Эгер сака чүкөгө 60 пиксель жакын келсе, тийди деп эсептейбиз
        if (chuko.active && distance < 65) {
          setScore(s => s + (chuko.isKhan ? 50 : 10));
          return { ...chuko, active: false };
        }
        return chuko;
      });
    });
  }, []);

  const handleMouseDown = () => {
    if (shots <= 0) return;
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const currentX = e.clientX - rect.left;
    const currentY = e.clientY - rect.top;

    const dx = currentX - 150;
    const dy = currentY - 300;
    
    // Саканы өтө алыс тарттырбоо үчүн чектөө (150 пиксель)
    if (Math.abs(dx) < 150 && Math.abs(dy) < 150) {
        setDragOffset({ x: dx, y: dy });
    }
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);

    // Атуу күчү (тартылган багытка карама-каршы)
    const powerX = -dragOffset.x * 5;
    const powerY = -dragOffset.y * 5;

    const finalX = 150 + powerX;
    const finalY = 300 + powerY;

    // 1. Саканы учуруу
    setSakaPos({ x: finalX, y: finalY });
    setShots(s => s - 1);

    // 2. Тийгенин текшерүү
    setTimeout(() => {
      checkCollision(finalX, finalY);
      
      // 3. Саканы кайра баштапкы ордуна алып келүү
      setTimeout(() => {
        setSakaPos({ x: 150, y: 300 });
        setDragOffset({ x: 0, y: 0 });
      }, 600);
    }, 400);
  };

  return (
    <div style={styles.container}>
      <button onClick={() => navigate('/')} style={styles.backBtn}>← Артка</button>
      
      <div style={styles.header}>
        <h1 style={styles.title}>Чүкө Атуу 🎯</h1>
        <div style={styles.stats}>
          <div style={styles.statItem}>Упай: <span>{score}</span></div>
          <div style={styles.statItem}>Аракет: <span>{shots}</span></div>
        </div>
      </div>

      <div 
        style={styles.gameBoard}
        onMouseMove={handleMouseMove}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={() => setIsDragging(false)}
      >
        {/* Багыт берүүчү пунктир сызык */}
        {isDragging && (
          <div style={{
            ...styles.trajectory,
            width: Math.sqrt(dragOffset.x**2 + dragOffset.y**2) * 2.5,
            transform: `rotate(${Math.atan2(-dragOffset.y, -dragOffset.x) * 180 / Math.PI}deg)`,
            left: 150,
            top: 300,
          }} />
        )}

        {/* Сака (Көк чүкө) */}
        <div style={{
          ...styles.saka,
          left: isDragging ? 150 + dragOffset.x : sakaPos.x,
          top: isDragging ? 300 + dragOffset.y : sakaPos.y,
          transition: isDragging ? 'none' : 'all 0.5s cubic-bezier(0.18, 0.89, 0.32, 1.28)'
        }}>
          🔵
        </div>

        {/* Чүкөлөр (Ордодогу буталар) */}
        {chukos.map(chuko => chuko.active && (
          <div key={chuko.id} style={{ 
            ...styles.chuko, 
            left: chuko.x, 
            top: chuko.y, 
            background: chuko.isKhan ? '#FFD700' : '#fff',
            boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
          }}>
            {chuko.isKhan ? '👑' : '🦴'}
          </div>
        ))}

        <div style={styles.ordoLine} />
      </div>

      <div style={styles.instructions}>
        <b>Оюн эрежеси:</b> Саканы (көк тегерек) чычкан менен <b>солго</b> (артка) тартып, анан коё бериңиз. 
        Сака оң тараптагы чүкөлөргө тийгенде упай кошулат. <b>Ханды (таажы)</b> атсаңыз 50 упай!
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: { minHeight: '100vh', background: '#1a472a', color: '#fff', padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', userSelect: 'none' },
  backBtn: { alignSelf: 'flex-start', padding: '12px 24px', borderRadius: '12px', border: 'none', cursor: 'pointer', background: '#2d5a27', color: '#fff', fontWeight: 'bold' },
  header: { textAlign: 'center', margin: '15px 0' },
  title: { fontSize: '36px', marginBottom: '10px', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' },
  stats: { display: 'flex', gap: '20px', fontSize: '22px' },
  statItem: { background: 'rgba(0,0,0,0.4)', padding: '10px 25px', borderRadius: '15px', border: '1px solid rgba(255,255,255,0.1)' },
  gameBoard: { width: '900px', height: '550px', background: '#2d5a27', borderRadius: '40px', border: '12px solid #3e2723', position: 'relative', cursor: 'crosshair', overflow: 'hidden', boxShadow: '0 25px 50px rgba(0,0,0,0.6)' },
  saka: { position: 'absolute', fontSize: '45px', width: '60px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10 },
  chuko: { position: 'absolute', width: '45px', height: '45px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', border: '2px solid #8d6e63', transition: '0.3s ease' },
  ordoLine: { position: 'absolute', left: '500px', height: '100%', width: '4px', background: 'rgba(255,255,255,0.05)', borderStyle: 'dashed' },
  trajectory: { position: 'absolute', height: '2px', background: 'rgba(255,255,255,0.4)', transformOrigin: 'left center', zIndex: 5, borderBottom: '2px dashed #fff' },
  instructions: { marginTop: '25px', background: 'rgba(0,0,0,0.2)', padding: '20px', borderRadius: '20px', maxWidth: '700px', textAlign: 'center', lineHeight: '1.5', border: '1px solid rgba(255,255,255,0.1)' }
};

export default ChukoGame;