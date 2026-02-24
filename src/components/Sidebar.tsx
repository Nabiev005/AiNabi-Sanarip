import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
// Реалдуу иконкаларды импорттоо
import { 
  FaWhatsapp, 
  FaInstagram, 
  FaTelegramPlane, 
  FaYoutube,
  FaHome,
  FaBook,
  FaQuoteLeft,
  FaHorse,
  FaMoon,
  FaBullseye,
  FaTrophy,
  FaUser
} from 'react-icons/fa';
import { HiMenuAlt2, HiChevronLeft } from 'react-icons/hi';

const Sidebar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);

  const sections = [
    {
      title: 'Оюндар',
      items: [
        { name: 'Башкы бет', icon: <FaHome />, path: '/', hit: false },
        { name: 'Грамматика', icon: <FaBook />, path: '/grammar', hit: true },
        { name: 'Макалдар', icon: <FaQuoteLeft />, path: '/proverbs', hit: false },
        { name: 'Тулпар эсеп', icon: <FaHorse />, path: '/math', hit: false },
        { name: 'Көчмөн Эхосу', icon: <FaMoon />, path: '/echo', hit: false, new: true },
        { name: 'Сөз-Мерген', icon: <FaBullseye />, path: '/wordhunter', hit: false },
      ]
    },
    {
      title: 'Башка',
      items: [
        { name: 'Рейтинг', icon: <FaTrophy />, path: '/rating', hit: false },
        { name: 'Автор', icon: <FaUser />, path: '/author', hit: false },
      ]
    }
  ];

  const socialLinks = [
    { 
      icon: <FaWhatsapp color="#25D366" />, 
      url: 'https://wa.me/996702952200',
      title: 'WhatsApp' 
    },
    { 
      icon: <FaTelegramPlane color="#0088cc" />, 
      url: 'https://t.me/aibek_dev', // Телеграм никнейм болгону жакшы
      title: 'Telegram' 
    },
    { 
      icon: <FaInstagram color="#E1306C" />, 
      url: 'https://instagram.com/aibek__dev',
      title: 'Instagram' 
    },
    { 
      icon: <FaYoutube color="#FF0000" />, 
      url: 'https://youtube.com/@aibek__dev',
      title: 'YouTube' 
    },
  ];

  return (
    <>
      <div style={{
        ...styles.sidebar,
        width: isOpen ? '260px' : '80px',
      }}>
        
        <div style={styles.header}>
          {isOpen && (
            <div style={styles.logoWrapper}>
              <div style={styles.logoIcon}>🚀</div>
              <h2 style={styles.logoText}>AiNabi</h2>
            </div>
          )}
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            style={styles.toggleBtn}
          >
            {isOpen ? <HiChevronLeft /> : <HiMenuAlt2 />}
          </button>
        </div>

        <div style={styles.menuContainer}>
          {sections.map((section, sIdx) => (
            <div key={sIdx} style={{ marginBottom: '25px' }}>
              <p style={{ 
                ...styles.sectionTitle, 
                textAlign: isOpen ? 'left' : 'center',
                paddingLeft: isOpen ? '12px' : '0'
              }}>
                {isOpen ? section.title : '•••'}
              </p>

              {section.items.map((item, index) => (
                <NavLink
                  key={index}
                  to={item.path}
                  style={({ isActive }) => ({
                    ...styles.menuItem,
                    backgroundColor: isActive ? '#ebf8ff' : 'transparent',
                    color: isActive ? '#3182ce' : '#4a5568',
                    textDecoration: 'none',
                    justifyContent: isOpen ? 'flex-start' : 'center',
                    borderLeft: isActive && isOpen ? '4px solid #3182ce' : '4px solid transparent',
                  })}
                >
                  <span style={{...styles.icon, color: 'inherit'}}>{item.icon}</span>
                  {isOpen && <span style={styles.name}>{item.name}</span>}
                  
                  {isOpen && (
                    <div style={{ marginLeft: 'auto', display: 'flex', gap: '4px' }}>
                      {item.hit && <span style={styles.hitBadge}>ХИТ</span>}
                      {item.new && <span style={styles.newBadge}>ЖАҢЫ</span>}
                    </div>
                  )}
                </NavLink>
              ))}
            </div>
          ))}
        </div>

        <div style={{ ...styles.footer, alignItems: 'center' }}>
          {isOpen && (
            <div style={styles.socialIcons}>
              {socialLinks.map((link, idx) => (
                <a 
                  key={idx}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={link.title}
                  style={styles.socialIcon}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          )}
          <p style={styles.footerText}>
            {isOpen ? 'v1.0.4 | © 2026 AiNabi' : 'v1.0'}
          </p>
        </div>
      </div>

      <div style={{ 
        width: isOpen ? '260px' : '80px', 
        transition: '0.3s ease',
        flexShrink: 0 
      }} />
    </>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  sidebar: {
    position: 'fixed',
    left: 0,
    top: 0,
    height: '100vh',
    background: '#ffffff',
    borderRight: '1px solid #edf2f7',
    padding: '25px 15px',
    transition: '0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    zIndex: 1000,
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '4px 0 15px rgba(0,0,0,0.03)',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '40px',
  },
  logoWrapper: { display: 'flex', alignItems: 'center', gap: '12px' },
  logoIcon: { fontSize: '24px', background: '#f0f7ff', padding: '5px', borderRadius: '10px' },
  logoText: { color: '#2d3748', fontSize: '22px', margin: 0, fontWeight: '850', letterSpacing: '-0.8px' },
  toggleBtn: {
    background: '#f7fafc',
    border: '1px solid #e2e8f0',
    borderRadius: '10px',
    width: '32px',
    height: '32px',
    cursor: 'pointer',
    color: '#718096',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '18px'
  },
  menuContainer: { flex: 1, overflowY: 'auto' },
  sectionTitle: { fontSize: '11px', color: '#cbd5e0', fontWeight: '700', letterSpacing: '1.2px', marginBottom: '10px', textTransform: 'uppercase' },
  menuItem: {
    display: 'flex',
    alignItems: 'center',
    padding: '12px 14px',
    borderRadius: '12px',
    marginBottom: '4px',
    transition: '0.2s all ease',
    gap: '12px'
  },
  icon: { fontSize: '18px', display: 'flex', alignItems: 'center' },
  name: { fontSize: '15px', fontWeight: '600', whiteSpace: 'nowrap' },
  hitBadge: { background: '#fed7d7', color: '#9b2c2c', fontSize: '9px', padding: '2px 7px', borderRadius: '6px', fontWeight: '800' },
  newBadge: { background: '#c6f6d5', color: '#22543d', fontSize: '9px', padding: '2px 7px', borderRadius: '6px', fontWeight: '800' },
  footer: { marginTop: 'auto', paddingTop: '20px', borderTop: '1px solid #f7fafc', display: 'flex', flexDirection: 'column', gap: '15px' },
  socialIcons: { display: 'flex', gap: '8px', justifyContent: 'center', width: '100%' },
  socialIcon: {
    fontSize: '20px',
    padding: '8px',
    borderRadius: '12px',
    background: '#f8fafc',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: '0.3s',
    border: '1px solid #edf2f7',
    textDecoration: 'none'
  },
  footerText: { fontSize: '11px', color: '#a0aec0', fontWeight: '500', textAlign: 'center', width: '100%' }
};

export default Sidebar;