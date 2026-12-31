import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import LearnMusicPage from './pages/LearnMusicPage';
import MusicLibraryPage from './pages/MusicLibraryPage';
import AskDevanoPage from './pages/AskDevanoPage';
import ConsultationPage from './pages/ConsultationPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ToolsPage from './pages/ToolsPage';
import GuitarChordAcademyPage from './pages/GuitarChordAcademyPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#07070A] text-[#F8FAFC] relative">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/learn" element={<LearnMusicPage />} />
            <Route path="/library" element={<MusicLibraryPage />} />
            <Route path="/ask" element={<AskDevanoPage />} />
            <Route path="/consultation" element={<ConsultationPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/tools" element={<ToolsPage />} />
            <Route path="/chord-academy" element={<GuitarChordAcademyPage />} />
            {/* Legacy route redirects so existing links never break */}
            <Route path="/guitar-academy" element={<Navigate to="/learn" replace />} />
            <Route path="/music-theory" element={<Navigate to="/learn?cat=music-theory" replace />} />
            <Route path="/journal" element={<Navigate to="/library" replace />} />
            <Route path="/journey" element={<Navigate to="/about" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
