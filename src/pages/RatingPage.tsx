import React from 'react';
import Sidebar from '../components/Sidebar';

const RatingPage: React.FC = () => {
  // Тесттик маалыматтар (Оюнчулардын рейтинги)
  const leaderboard = [
    { id: 1, name: "Айбек Саматов", score: 1250, level: "Тулпар", avatar: "🥇" },
    { id: 2, name: "Мээрим Осмонова", score: 1100, level: "Аргымак", avatar: "🥈" },
    { id: 3, name: "Бакыт Нуров", score: 950, level: "Көчмөн", avatar: "🥉" },
    { id: 4, name: "Айсулуу Таштанбекова", score: 820, level: "Көчмөн", avatar: "👤" },
    { id: 5, name: "Эркин Кадыров", score: 700, level: "Жорго", avatar: "👤" },
    { id: 6, name: "Нуриза Алмазова", score: 650, level: "Жорго", avatar: "👤" },
  ];

  return (
    <div style={styles.container}>
      <Sidebar />
      
      <div style={styles.content}>
        <div style={styles.header}>
          <h1 style={styles.title}>Лидерлер тактасы 🏆</h1>
          <p style={styles.subtitle}>Платформадагы эң жигердүү жана билимдүү колдонуучулар</p>
        </div>

        <div style={styles.tableCard}>
          <div style={styles.tableHeader}>
            <span style={styles.colHeader}>Орун</span>
            <span style={{ ...styles.colHeader, flex: 2 }}>Колдонуучу</span>
            <span style={styles.colHeader}>Даража</span>
            <span style={styles.colHeader}>Упай</span>
          </div>

          {leaderboard.map((user, index) => (
            <div key={user.id} style={{
              ...styles.row,
              background: index % 2 === 0 ? '#ffffff' : '#f8fafc'
            }}>
              <div style={styles.rank}>
                {index < 3 ? user.avatar : `#${index + 1}`}
              </div>
              
              <div style={{ ...styles.userInfo, flex: 2 }}>
                <span style={styles.userName}>{user.name}</span>
              </div>

              <div style={styles.levelBadge}>
                <span style={{
                  ...styles.statusDot,
                  background: user.level === 'Тулпар' ? '#48BB78' : '#4299e1'
                }} />
                {user.level}
              </div>

              <div style={styles.score}>
                {user.score.toLocaleString()} 
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: 'flex',
    background: '#f1f5f9',
    minHeight: '100vh',
    fontFamily: '"Inter", sans-serif',
  },
  content: {
    flex: 1,
    padding: '50px',
  },
  header: {
    marginBottom: '40px',
  },
  title: {
    fontSize: '32px',
    color: '#1e293b',
    fontWeight: '800',
    marginBottom: '10px',
  },
  subtitle: {
    color: '#64748b',
    fontSize: '16px',
  },
  tableCard: {
    background: '#fff',
    borderRadius: '24px',
    boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)',
    overflow: 'hidden',
    border: '1px solid #e2e8f0',
  },
  tableHeader: {
    display: 'flex',
    padding: '20px 30px',
    background: '#f8fafc',
    borderBottom: '1px solid #e2e8f0',
  },
  colHeader: {
    flex: 1,
    fontSize: '13px',
    fontWeight: '700',
    color: '#94a3b8',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  row: {
    display: 'flex',
    padding: '20px 30px',
    alignItems: 'center',
    transition: '0.2s',
  },
  rank: {
    flex: 1,
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#475569',
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  userName: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#1e293b',
  },
  levelBadge: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '14px',
    color: '#64748b',
    fontWeight: '500',
  },
  statusDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
  },
  score: {
    flex: 1,
    fontSize: '18px',
    fontWeight: '800',
    color: '#3182ce',
  }
};

export default RatingPage;