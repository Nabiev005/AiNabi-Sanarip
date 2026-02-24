import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';

const AuthorPage: React.FC = () => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  // Экрандын өлчөмүн көзөмөлдөө (Адаптика үчүн)
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth <= 992;

  return (
    <div style={styles.container}>
      <Sidebar />
      
      <div style={{
        ...styles.content,
        padding: isMobile ? '20px' : '40px 60px'
      }}>
        {/* TOP BAR */}
        <div style={{
          ...styles.topBar,
          flexDirection: isMobile ? 'column' : 'row',
          alignItems: isMobile ? 'flex-start' : 'center',
          gap: isMobile ? '20px' : '0'
        }}>
          <div>
            <h2 style={styles.pageTitle}>Башкаруу панели</h2>
            <p style={styles.pageSubtitle}>Системанын абалы жана автордук маалыматтар</p>
          </div>
          <div style={styles.topActions}>
            <button style={styles.secondaryBtn}>💾 Отчёт жүктөө</button>
            <button style={styles.primaryBtn}>⚙️ Жөндөөлөр</button>
          </div>
        </div>

        {/* DASHBOARD GRID */}
        <div style={{
          ...styles.dashboardGrid,
          gridTemplateColumns: isMobile ? '1fr' : '2fr 1fr'
        }}>
          
          {/* LEFT COLUMN */}
          <div style={styles.leftCol}>
            {/* Main Profile Card */}
            <div style={styles.mainCard}>
              <div style={styles.profileHeader}>
                <div style={styles.avatarLarge}>Ai</div>
                <div style={styles.nameSection}>
                  <h3 style={styles.name}>AiNabi Dev Team</h3>
                  <p style={styles.role}>Software Development & Education</p>
                  <div style={styles.badgeRow}>
                    <span style={styles.verifiedBadge}>● Системалык Профиль</span>
                    <span style={styles.activeBadge}>● Online</span>
                  </div>
                </div>
              </div>

              <div style={styles.divider} />

              <div style={styles.section}>
                <h4 style={styles.sectionHeading}>Биз тууралуу</h4>
                <p style={styles.text}>
                  AiNabi — бул кыргыз тилдүү санариптик контентти өнүктүрүүгө багытталган инновациялык экосистема. 
                  Биздин платформа заманбап технологияларды (React, AI) колдонуу менен билим берүүнү жеткиликтүү кылат.
                </p>
              </div>

              {/* Progress Tracker (Жаңы функция) */}
              <div style={styles.section}>
                <h4 style={styles.sectionHeading}>Долбоордун даярдыгы</h4>
                <div style={styles.progressContainer}>
                  <div style={styles.progressLabel}>
                    <span>Жалпы иштеп чыгуу</span>
                    <span>85%</span>
                  </div>
                  <div style={styles.progressBarBg}>
                    <div style={{...styles.progressBarFill, width: '85%'}} />
                  </div>
                </div>
              </div>
            </div>

            {/* Activity Chart Placeholder (Жаңы функция) */}
            <div style={styles.chartCard}>
              <h4 style={styles.sectionHeading}>Акыркы жумадагы активдүүлүк</h4>
              <div style={styles.chartPlaceholder}>
                {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
                  <div key={i} style={{
                    ...styles.chartBar,
                    height: `${h}%`,
                    background: i === 3 ? '#4299e1' : '#ebf8ff'
                  }} title={`Күн ${i+1}: ${h}%`} />
                ))}
              </div>
              <div style={styles.chartLabels}>
                <span>Дүй</span><span>Шей</span><span>Шар</span><span>Бей</span><span>Жум</span><span>Ишем</span><span>Жек</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div style={styles.sideColumn}>
            {/* Quick Stats */}
            <div style={styles.statCard}>
              <h4 style={styles.statTitle}>Ыкчам көрсөткүчтөр</h4>
              <div style={styles.statItem}>
                <span>Жалпы оюндар</span>
                <span style={styles.statVal}>04</span>
              </div>
              <div style={styles.statItem}>
                <span>Сервердин абалы</span>
                <span style={{...styles.statVal, color: '#48BB78'}}>Туруктуу</span>
              </div>
              <div style={styles.statItem}>
                <span>Коопсуздук</span>
                <span style={{...styles.statVal, color: '#4299e1'}}>SSL Active</span>
              </div>
            </div>

            {/* Notifications (Жаңы функция) */}
            <div style={styles.notifCard}>
              <h4 style={styles.statTitle}>Билдирүүлөр</h4>
              <div style={styles.notifItem}>
                <div style={styles.notifDot} />
                <p style={styles.notifText}>Жаңы "Тарых" оюну кошулуу алдында турат.</p>
              </div>
              <div style={styles.notifItem}>
                <div style={styles.notifDot} />
                <p style={styles.notifText}>Система v1.0.4 версиясына жаңыртылды.</p>
              </div>
            </div>

            {/* Dark Contact Card */}
            <div style={styles.contactCard}>
              <h4 style={{...styles.statTitle, color: '#a0aec0'}}>Техникалык колдоо</h4>
              <p style={styles.contactEmail}>support@ainabi.kg</p>
              <div style={styles.socialRow}>
                {['IG', 'TG', 'WA'].map(s => (
                  <div key={s} style={styles.miniSocial}>{s}</div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: 'flex',
    background: '#f8fafc',
    minHeight: '100vh',
    fontFamily: '"Inter", sans-serif',
  },
  content: {
    flex: 1,
    transition: 'all 0.3s ease',
  },
  topBar: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '30px',
  },
  pageTitle: {
    fontSize: '24px',
    color: '#1e293b',
    margin: 0,
    fontWeight: '800',
  },
  pageSubtitle: {
    color: '#64748b',
    fontSize: '14px',
    margin: '4px 0 0 0',
  },
  topActions: {
    display: 'flex',
    gap: '12px',
  },
  primaryBtn: {
    padding: '10px 18px',
    background: '#4299e1',
    color: '#fff',
    border: 'none',
    borderRadius: '10px',
    fontWeight: '600',
    cursor: 'pointer',
    fontSize: '14px',
  },
  secondaryBtn: {
    padding: '10px 18px',
    background: '#fff',
    color: '#4a5568',
    border: '1px solid #e2e8f0',
    borderRadius: '10px',
    fontWeight: '600',
    cursor: 'pointer',
    fontSize: '14px',
  },
  dashboardGrid: {
    display: 'grid',
    gap: '24px',
  },
  leftCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  mainCard: {
    background: '#fff',
    borderRadius: '20px',
    padding: '30px',
    border: '1px solid #e2e8f0',
    boxShadow: '0 1px 3px rgba(0,0,0,0.02)',
  },
  profileHeader: {
    display: 'flex',
    gap: '20px',
    alignItems: 'center',
  },
  avatarLarge: {
    width: '70px',
    height: '70px',
    background: 'linear-gradient(135deg, #4299e1 0%, #3182ce 100%)',
    borderRadius: '18px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    fontSize: '24px',
    fontWeight: 'bold',
  },
  nameSection: {
    flex: 1,
  },
  name: {
    fontSize: '20px',
    margin: 0,
    color: '#1e293b',
    fontWeight: '700',
  },
  role: {
    color: '#64748b',
    fontSize: '14px',
    margin: '2px 0 8px 0',
  },
  badgeRow: {
    display: 'flex',
    gap: '8px',
  },
  verifiedBadge: {
    fontSize: '10px',
    background: '#ebf8ff',
    color: '#3182ce',
    padding: '3px 10px',
    borderRadius: '6px',
    fontWeight: '700',
  },
  activeBadge: {
    fontSize: '10px',
    background: '#f0fff4',
    color: '#38a169',
    padding: '3px 10px',
    borderRadius: '6px',
    fontWeight: '700',
  },
  divider: {
    height: '1px',
    background: '#f1f5f9',
    margin: '25px 0',
  },
  sectionHeading: {
    fontSize: '12px',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    color: '#94a3b8',
    marginBottom: '15px',
    fontWeight: '700',
  },
  text: {
    color: '#475569',
    lineHeight: '1.6',
    fontSize: '15px',
  },
  progressContainer: {
    marginTop: '10px',
  },
  progressLabel: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '13px',
    color: '#64748b',
    marginBottom: '8px',
  },
  progressBarBg: {
    height: '8px',
    background: '#f1f5f9',
    borderRadius: '10px',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    background: '#4299e1',
    borderRadius: '10px',
  },
  chartCard: {
    background: '#fff',
    borderRadius: '20px',
    padding: '30px',
    border: '1px solid #e2e8f0',
  },
  chartPlaceholder: {
    height: '120px',
    display: 'flex',
    alignItems: 'flex-end',
    gap: '12px',
    padding: '10px 0',
  },
  chartBar: {
    flex: 1,
    borderRadius: '4px 4px 0 0',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  },
  chartLabels: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '10px',
    fontSize: '11px',
    color: '#94a3b8',
  },
  sideColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  statCard: {
    background: '#fff',
    borderRadius: '20px',
    padding: '24px',
    border: '1px solid #e2e8f0',
  },
  statTitle: {
    fontSize: '14px',
    margin: '0 0 16px 0',
    color: '#94a3b8',
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  statItem: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '12px 0',
    borderBottom: '1px solid #f1f5f9',
    fontSize: '14px',
    color: '#475569',
  },
  statVal: {
    fontWeight: '700',
  },
  notifCard: {
    background: '#fff',
    borderRadius: '20px',
    padding: '24px',
    border: '1px solid #e2e8f0',
  },
  notifItem: {
    display: 'flex',
    gap: '12px',
    marginBottom: '15px',
    alignItems: 'flex-start',
  },
  notifDot: {
    width: '6px',
    height: '6px',
    background: '#4299e1',
    borderRadius: '50%',
    marginTop: '6px',
  },
  notifText: {
    fontSize: '13px',
    margin: 0,
    color: '#475569',
    lineHeight: '1.4',
  },
  contactCard: {
    background: '#1e293b',
    borderRadius: '20px',
    padding: '24px',
    color: '#fff',
  },
  contactEmail: {
    fontSize: '16px',
    fontWeight: '600',
    margin: '10px 0 20px 0',
  },
  socialRow: {
    display: 'flex',
    gap: '8px',
  },
  miniSocial: {
    width: '32px',
    height: '32px',
    background: 'rgba(255,255,255,0.1)',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '10px',
    fontWeight: 'bold',
    cursor: 'pointer',
  }
};

export default AuthorPage;