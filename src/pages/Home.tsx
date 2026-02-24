import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('Баары');
  const [isLoaded, setIsLoaded] = useState(false);

  // Анимация эффекти үчүн
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsLoaded(true);
  }, []);

  const games = [
    {
      id: 'toguz',
      title: 'Тогуз Коргоол',
      description: 'Кыргыздын интеллектуалдык мурасы. Математикалык тактык жана стратегия оюну.',
      icon: '🪵',
      color: '#FFE0B2',
      path: '/toguz',
      status: 'Эксклюзив',
      category: 'Логика',
      players: '5.2k'
    },
    {
      id: 'chuko',
      title: 'Чүкө Атуу',
      description: 'Сака менен чүкөлөрдү көздөй атып, "Алчы" түшүрүп упай топтоңуз.',
      icon: '🦴',
      color: '#C6F6D5',
      path: '/chuko',   
      status: 'Жаңы',
      category: 'Логика',
      players: '950'
    },
    {
      id: 'wordgame',
      title: "Ким Көп Билет?",
      desc: "Берилген тамгадан башталган сөздөрдү тез таап, сөз байлыгыңызды сынаңыз!",
      icon: "🧠",
      color: "#48bb78", // Жашыл түс
      path: "/wordgame",
      category: "Сөз байлыгы",
      players: "1.2к ойноодо"
    },
    {
      id: 'manas',
      title: 'Манас Таануу',
      description: 'Манас эпосу боюнча саякаттап, викторина аркылуу билимиңизди сынаңыз.',
      icon: '🐎',
      color: '#FEF08A',
      path: '/manas-quiz',
      status: 'Окутуучу',
      category: 'Тил',
      players: '2.5k'
    },
    {
      id: 'grammar',
      title: 'Тамга чабыш',
      description: 'Кыргыз тилинин грамматикасын тест аркылуу тереңдетип үйрөнүңүз.',
      icon: '✍️',
      color: '#E3F2FD',
      path: '/grammar',
      status: 'Жаңы',
      category: 'Тил',
      players: '1.2k'
    },
    {
      id: 'proverbs',
      title: 'Макал-Лабиринт',
      description: 'Элдик акылмандыкты сынап, макалдардын аягын табыңыз.',
      icon: '📜',
      color: '#F1F8E9',
      path: '/proverbs',
      status: 'Хит',
      category: 'Тил',
      players: '3.5k'
    },
    {
      id: 'math',
      title: 'Тулпар эсеп',
      description: 'Тез эсептөө менен тулпарыңызды марага биринчи жеткириңиз.',
      icon: '🐎',
      color: '#FFF3E0',
      path: '/math',
      status: 'Активдүү',
      category: 'Логика',
      players: '2.8k'
    },
    {
      id: 'echo',
      title: 'Көчмөн Эхосу',
      description: 'Көзүңүздү жумуп, үндүн изи менен сырдуу лабиринттен чыгыңыз.',
      icon: '🌙',
      color: '#E2E8F0',
      path: '/echo',
      status: 'Жаңы',
      category: 'Логика',
      players: '500'
    },
    {
      id: 'wordhunter',
      title: 'Сөз-Мерген',
      description: '5 тамгадан турган жашыруун сөздү 6 аракетте табыңыз.',
      icon: '🎯',
      color: '#EBF8FF',
      path: '/wordhunter',
      status: 'Жаңы',
      category: 'Тил',
      players: '2.1k'
    }
  ];

  const filteredGames = games.filter(game => {
    const matchesSearch = game.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = activeTab === 'Баары' || game.category === activeTab;
    return matchesSearch && matchesTab;
  });

  return (
    <div style={styles.container}>
      <Sidebar />
      
      <div style={{ ...styles.content, opacity: isLoaded ? 1 : 0, transition: '1s ease' }}>
        {/* Top Header */}
        <div style={styles.topHeader}>
          <div style={styles.searchBox}>
            <span style={{marginRight: '10px'}}>🔍</span>
            <input 
              type="text" 
              placeholder="Оюн издөө..." 
              style={styles.searchInput}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div style={styles.userStats}>
            <div style={styles.statMini}>
              <span style={styles.statLabel}>🏆 Упай:</span>
              <span style={styles.statValue}>1,250</span>
            </div>
            <div style={styles.statMini}>
              <span style={styles.statLabel}>⚡️ Деңгээл:</span>
              <span style={styles.statValue}>5</span>
            </div>
          </div>
        </div>

        {/* Banner Section */}
        <div style={styles.banner}>
          <div style={styles.bannerText}>
            <span style={styles.badge}>Санариптик билим</span>
            <h1 style={styles.bannerTitle}>Акыл толкуну — AiNabi</h1>
            <p style={styles.bannerSubtitle}>
              Интерактивдүү оюндар аркылуу кыргыз тилин, тарыхын жана математиканы жаңыча үйрөнүңүз.
            </p>
            <button 
              onClick={() => document.getElementById('games-grid')?.scrollIntoView({ behavior: 'smooth' })} 
              style={styles.bannerBtn}
            >
              Оюндарды баштоо
            </button>
          </div>
          <div style={styles.bannerImage}>
            <div style={styles.abstractShape}>Ai</div>
          </div>
          <div style={styles.bannerDecoration}>
             <div style={styles.circle1}></div>
             <div style={styles.circle2}></div>
          </div>
        </div>

        {/* "Акыркы ойнолгон" же Тез кирүү бөлүмү */}
        <div style={styles.quickStart}>
           <h4 style={{marginBottom: '15px', fontSize: '18px'}}>🚀 Улантуу</h4>
           <div style={styles.quickCard} onClick={() => navigate('/toguz')}>
              <span style={{fontSize: '24px'}}>🪵</span>
              <div>
                 <div style={{fontWeight: 'bold'}}>Тогуз Коргоол</div>
                 <div style={{fontSize: '12px', opacity: 0.7}}>Акыркы жолу 2 саат мурун</div>
              </div>
              <div style={{marginLeft: 'auto', color: '#4299e1'}}>Улантуу →</div>
           </div>
        </div>

        {/* Section Header */}
        <div style={styles.sectionHeader}>
          <h3 style={styles.sectionTitle}>⭐️ Сунушталган оюндар</h3>
          <div style={styles.filterTabs}>
            {['Баары', 'Тил', 'Логика'].map(tab => (
              <span 
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={activeTab === tab ? styles.activeTab : styles.tab}
              >
                {tab}
              </span>
            ))}
          </div>
        </div>

        {/* Cards Grid */}
        <div id="games-grid" style={styles.grid}>
          {filteredGames.length > 0 ? filteredGames.map((game) => (
            <div 
              key={game.id} 
              style={styles.card}
              onClick={() => navigate(game.path)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.borderColor = '#4299e1';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = '#f1f5f9';
              }}
            >
              <div style={styles.cardHeader}>
                <div style={{ ...styles.iconBox, background: game.color }}>
                  {game.icon}
                </div>
                <div style={styles.statusWrapper}>
                  <span style={styles.playerCount}>👤 {game.players}</span>
                  {game.status && (
                    <span style={{ 
                      ...styles.gameStatus, 
                      background: game.status === 'Хит' ? '#ff4d4d' : 
                                  game.status === 'Эксклюзив' ? '#daa520' :
                                  game.status === 'Активдүү' ? '#48BB78' : '#4299e1' 
                    }}>
                      {game.status}
                    </span>
                  )}
                </div>
              </div>
              
              <h4 style={styles.cardTitle}>{game.title}</h4>
              <p style={styles.cardDesc}>{game.description}</p>
              
              <div style={styles.cardFooter}>
                <span style={styles.categoryTag}>{game.category}</span>
                <span style={styles.playText}>Ойноо →</span>
              </div>
            </div>
          )) : (
            <div style={styles.noResults}>
               <span>🔍</span>
               <p>Мындай оюн табылган жок...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: { display: 'flex', background: '#f8fafc', minHeight: '100vh', fontFamily: '"Inter", sans-serif' },
  content: { flex: 1, padding: '30px 40px', overflowY: 'auto', maxWidth: '1400px', margin: '0 auto' },
  topHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' },
  searchBox: { background: '#fff', padding: '12px 20px', borderRadius: '15px', display: 'flex', alignItems: 'center', width: '350px', border: '1px solid #e2e8f0', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' },
  searchInput: { border: 'none', outline: 'none', width: '100%', fontSize: '14px', background: 'transparent' },
  userStats: { display: 'flex', gap: '15px' },
  statMini: { background: '#fff', padding: '10px 18px', borderRadius: '14px', border: '1px solid #e2e8f0', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' },
  statLabel: { color: '#64748b' },
  statValue: { fontWeight: '800', color: '#1e293b' },
  banner: { background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)', borderRadius: '30px', padding: '50px', color: '#fff', marginBottom: '40px', position: 'relative', display: 'flex', overflow: 'hidden' },
  bannerText: { flex: 1, zIndex: 2 },
  bannerTitle: { fontSize: '48px', margin: '15px 0', fontWeight: '850', letterSpacing: '-1px' },
  bannerSubtitle: { fontSize: '18px', opacity: 0.8, maxWidth: '550px', lineHeight: '1.6' },
  bannerBtn: { marginTop: '30px', padding: '16px 40px', borderRadius: '16px', border: 'none', background: '#4299e1', color: '#fff', fontWeight: 'bold', cursor: 'pointer', transition: '0.3s', boxShadow: '0 10px 15px -3px rgba(66, 153, 225, 0.4)' },
  quickStart: { marginBottom: '40px' },
  quickCard: { background: '#fff', padding: '15px 25px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '20px', cursor: 'pointer', border: '1px solid #e2e8f0', transition: '0.2s' },
  sectionHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' },
  sectionTitle: { fontSize: '24px', color: '#1e293b', fontWeight: '800' },
  filterTabs: { display: 'flex', gap: '20px' },
  activeTab: { color: '#4299e1', fontWeight: 'bold', borderBottom: '3px solid #4299e1', cursor: 'pointer', paddingBottom: '5px' },
  tab: { color: '#64748b', cursor: 'pointer', paddingBottom: '5px', transition: '0.2s' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '25px' },
  card: { background: '#fff', padding: '25px', borderRadius: '24px', transition: '0.3s ease', display: 'flex', flexDirection: 'column', border: '2px solid #f1f5f9', cursor: 'pointer' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', marginBottom: '20px' },
  iconBox: { width: '55px', height: '55px', borderRadius: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px' },
  cardTitle: { fontSize: '20px', color: '#1e293b', margin: '0 0 8px 0', fontWeight: '700' },
  cardDesc: { fontSize: '14px', color: '#64748b', lineHeight: '1.5', marginBottom: '20px', flexGrow: 1 },
  cardFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '15px', borderTop: '1px solid #f1f5f9' },
  categoryTag: { fontSize: '12px', background: '#f8fafc', padding: '4px 10px', borderRadius: '8px', color: '#64748b' },
  playText: { fontSize: '14px', fontWeight: '700', color: '#4299e1' },
  noResults: { gridColumn: '1 / -1', textAlign: 'center', padding: '50px', color: '#64748b' },
  // Декорациялар
  bannerImage: { flex: 0.3, zIndex: 2, display: 'flex', justifyContent: 'center' },
  abstractShape: { width: '100px', height: '100px', background: 'rgba(255,255,255,0.1)', borderRadius: '24px', transform: 'rotate(15deg)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '32px', fontWeight: 'bold' },
  badge: { background: 'rgba(66, 153, 225, 0.2)', color: '#63b3ed', padding: '6px 16px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' },
  circle1: { position: 'absolute', width: '250px', height: '250px', background: 'rgba(66, 153, 225, 0.1)', borderRadius: '50%', top: '-50px', right: '-50px' },
  circle2: { position: 'absolute', width: '120px', height: '120px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '50%', bottom: '10px', right: '80px' },
  statusWrapper: { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' },
  playerCount: { fontSize: '11px', color: '#94a3b8' },
  gameStatus: { color: '#fff', fontSize: '9px', padding: '3px 10px', borderRadius: '8px', fontWeight: 'bold' },
};

export default Home;