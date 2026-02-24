import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import GrammarGame from './pages/GrammarGame';
import ProverbsGame from './pages/ProverbsGame';
import MathGame from './pages/MathGame';
import RatingPage from './pages/RatingPage';
import AuthorPage from './pages/AuthorPage';
import HistoryGame from './pages/HistoryGame';
import NomadicEcho from './pages/NomadicEcho';
import WordHunter from './pages/WordHunter';
import ToguzKorgool from './pages/ToguzKorgool';
import ChukoGame from './pages/ChukoGame';
import ManasQuiz from './pages/ManasQuiz';
import WordGame from './pages/WordGame';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/grammar" element={<GrammarGame />} />
      <Route path="/proverbs" element={<ProverbsGame />} />
      <Route path="/math" element={<MathGame />} />
      <Route path="/rating" element={<RatingPage />} />
      <Route path="/author" element={<AuthorPage />} />
      <Route path="/history" element={<HistoryGame />} />
      <Route path="/echo" element={<NomadicEcho />} />
      <Route path="/wordhunter" element={<WordHunter />} />
      <Route path="/toguz" element={<ToguzKorgool />} />
      <Route path="/chuko" element={<ChukoGame />} />
      <Route path="/manas-quiz" element={<ManasQuiz />} />
      <Route path="/wordgame" element={<WordGame />} />
    </Routes>
  );
}

export default App;