import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ProgressProvider } from './context/ProgressContext'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { GuitarLessonsPage } from './pages/GuitarLessonsPage'
import { MusicTheoryPage } from './pages/MusicTheoryPage'
import { ChordLibraryPage } from './pages/ChordLibraryPage'
import { InteractiveToolsPage } from './pages/InteractiveToolsPage'
import { QuizAndProgressPage } from './pages/QuizAndProgressPage'
import { ContactPage } from './pages/ContactPage'

export function App() {
  return (
    <ProgressProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/guitar" element={<GuitarLessonsPage />} />
            <Route path="/theory" element={<MusicTheoryPage />} />
            <Route path="/chords" element={<ChordLibraryPage />} />
            <Route path="/tools" element={<InteractiveToolsPage />} />
            <Route path="/quiz" element={<QuizAndProgressPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </ProgressProvider>
  )
}

export default App
