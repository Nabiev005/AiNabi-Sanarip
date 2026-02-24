import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

interface Question {
  id: number;
  location: string;
  question: string;
  options: string[];
  correct: number;
  info: string;
}

const quizData: Question[] = [
  {
    id: 1,
    location: "Талас (Манас Ордо)",
    question: "Манас баатырдын атасы ким?",
    options: ["Жакып", "Акбалта", "Чыйырды", "Бакай"],
    correct: 0,
    info: "Жакып кан — Манастын атасы. Ал баласыздыктан зар болуп жүрүп, кийин Манас төрөлгөндө чоң той берген."
  },
  {
    id: 2,
    location: "Алтай",
    question: "Манастын тулпарынын аты ким?",
    options: ["Тайбуруул", "Гулсарат", "Аккула", "Чалкуйрук"],
    correct: 2,
    info: "Аккула — Манастын ажырагыс тулпары. Ал эпосто Манас менен кошо төрөлгөн өзгөчө ат катары сүрөттөлөт."
  },
  {
    id: 3,
    location: "Бээжин",
    question: "Манастын эң жакын чоросу жана акылман кеңешчиси ким болгон?",
    options: ["Чубак", "Бакай", "Сыргак", "Ажыбай"],
    correct: 1,
    info: "Бакай ата — Манастын гана эмес, бүтүндөй кыргыздын акылман кеңешчиси жана жол көрсөтүүчүсү."
  },
  {
    id: 4,
    location: "Каркыра",
    question: "Манастын жубайы Каныкейдин өз аты ким?",
    options: ["Арууке", "Айчүрөк", "Санирабига", "Карабөрк"],
    correct: 2,
    info: "Каныкейдин кыз кезиндеги аты Санирабига болгон. Ал Букардын каны Темиркандын кызы."
  }
];

const ManasQuiz: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [showExplanation, setShowExplanation] = useState(false);
  const [lastSelected, setLastSelected] = useState<number | null>(null);

  const handleNextStep = useCallback(() => {
    setShowExplanation(false);
    setLastSelected(null);
    setTimeLeft(15);

    if (currentStep < quizData.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      setShowResult(true);
    }
  }, [currentStep]);

  useEffect(() => {
    if (showResult || showExplanation) return;

    if (timeLeft === 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      handleNextStep();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, showResult, showExplanation, handleNextStep]);

  const handleAnswer = (index: number) => {
    if (showExplanation) return;
    
    setLastSelected(index);
    if (index === quizData[currentStep].correct) {
      setScore(prev => prev + 1);
    }
    setShowExplanation(true);
  };

  const restartGame = () => {
    setCurrentStep(0);
    setScore(0);
    setShowResult(false);
    setTimeLeft(15);
    setShowExplanation(false);
    setLastSelected(null);
  };

  return (
    <div style={styles.container}>
      <button onClick={() => navigate('/')} style={styles.backBtn}>← Артка</button>

      <div style={styles.content}>
        <h1 style={styles.title}>Манас Таануу: Саякат 🐎</h1>

        {!showResult ? (
          <>
            <div style={styles.mapContainer}>
              <div style={styles.mapLine} />
              {quizData.map((step, index) => (
                <div key={step.id} style={styles.stepWrapper}>
                  <div style={{
                    ...styles.stepDot,
                    background: index === currentStep ? '#FFD700' : index < currentStep ? '#48BB78' : '#A0AEC0',
                    border: index === currentStep ? '4px solid #3e2723' : 'none'
                  }}>
                    {index === currentStep ? '🏇' : index < currentStep ? '✅' : '📍'}
                  </div>
                  <span style={styles.locationName}>{step.location}</span>
                </div>
              ))}
            </div>

            <div style={styles.timerTrack}>
              <div style={{...styles.timerBar, width: `${(timeLeft / 15) * 100}%`, background: timeLeft < 5 ? '#F56565' : '#4299E1'}} />
            </div>

            <div style={styles.quizCard}>
              <h2 style={styles.locationTitle}>📍 {quizData[currentStep].location}</h2>
              <p style={styles.questionText}>{quizData[currentStep].question}</p>
              
              <div style={styles.optionsGrid}>
                {quizData[currentStep].options.map((option, index) => {
                  let btnBg = '#F7FAFC';
                  let btnBorder = '#EDF2F7';
                  
                  if (showExplanation) {
                    if (index === quizData[currentStep].correct) {
                      btnBg = '#C6F6D5';
                      btnBorder = '#48BB78';
                    } else if (index === lastSelected) {
                      btnBg = '#FED7D7';
                      btnBorder = '#F56565';
                    }
                  }
                  
                  return (
                    <button 
                      key={index} 
                      onClick={() => handleAnswer(index)}
                      style={{ ...styles.optionBtn, background: btnBg, borderColor: btnBorder }}
                      disabled={showExplanation}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {showExplanation && (
                <div style={styles.explanationBox}>
                  <p style={styles.infoText}><b>Биле жүр:</b> {quizData[currentStep].info}</p>
                  <button onClick={handleNextStep} style={styles.nextBtn}>Кийинки аялдама ➔</button>
                </div>
              )}
            </div>
          </>
        ) : (
          <div style={styles.resultCard}>
            <h2 style={{fontSize: '32px', color: '#2D3748'}}>Саякат аяктады! 🎉</h2>
            <div style={styles.scoreCircle}>
                <span style={{fontSize: '40px'}}>{score} / {quizData.length}</span>
            </div>
            <p style={styles.feedbackText}>
              {score === quizData.length 
                ? "Сиз чыныгы Манас таануучусуз! Сизге 'Чоро' наамы берилди." 
                : "Жакшы аракет! Эпосту дагы бир сыйра окуп чыгууну сунуштайбыз."}
            </p>
            <button onClick={restartGame} style={styles.restartBtn}>Кайра баштоо</button>
          </div>
        )}
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: { minHeight: '100vh', background: '#F7FAFC', padding: '20px', fontFamily: 'sans-serif' },
  backBtn: { padding: '10px 20px', background: '#3e2723', color: '#fff', border: 'none', borderRadius: '10px', cursor: 'pointer' },
  content: { maxWidth: '800px', margin: '0 auto', textAlign: 'center' },
  title: { color: '#2D3748', fontSize: '32px', margin: '20px 0' },
  mapContainer: { display: 'flex', justifyContent: 'space-between', marginBottom: '30px', position: 'relative' },
  mapLine: { position: 'absolute', top: '25px', left: '0', right: '0', height: '3px', background: '#E2E8F0', zIndex: 1 },
  stepWrapper: { display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 2, width: '80px' },
  stepDot: { width: '50px', height: '50px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', transition: '0.3s' },
  locationName: { marginTop: '8px', fontSize: '12px', fontWeight: 'bold' },
  timerTrack: { height: '8px', background: '#E2E8F0', borderRadius: '4px', marginBottom: '20px', overflow: 'hidden' },
  timerBar: { height: '100%', transition: '1s linear' },
  quizCard: { background: '#fff', padding: '30px', borderRadius: '20px', boxShadow: '0 10px 25px rgba(0,0,0,0.05)', textAlign: 'left' },
  locationTitle: { color: '#718096', fontSize: '14px', marginBottom: '10px' },
  questionText: { fontSize: '22px', fontWeight: 'bold', marginBottom: '20px' },
  optionsGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' },
  optionBtn: { padding: '15px', fontSize: '16px', borderRadius: '12px', border: '2px solid', cursor: 'pointer', transition: '0.2s', fontWeight: '500' },
  explanationBox: { marginTop: '20px', padding: '20px', background: '#EBF8FF', borderRadius: '15px' },
  infoText: { fontSize: '15px', lineHeight: '1.6', color: '#2C5282' },
  nextBtn: { marginTop: '15px', padding: '10px 20px', background: '#3182CE', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer' },
  resultCard: { background: '#fff', padding: '40px', borderRadius: '25px', boxShadow: '0 15px 35px rgba(0,0,0,0.1)' },
  scoreCircle: { margin: '20px auto', width: '150px', height: '150px', borderRadius: '50%', border: '10px solid #3e2723', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' },
  feedbackText: { fontSize: '18px', color: '#4A5568', marginBottom: '30px' },
  restartBtn: { padding: '15px 40px', background: '#3e2723', color: '#fff', borderRadius: '12px', border: 'none', cursor: 'pointer', fontSize: '18px' }
};

export default ManasQuiz;