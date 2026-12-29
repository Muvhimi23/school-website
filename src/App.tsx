import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { Layout } from './components/Layout'
import { ScrollToTop } from './components/ScrollToTop'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { AcademicsPage } from './pages/AcademicsPage'
import { AdmissionsPage } from './pages/AdmissionsPage'
import { CampusLifePage } from './pages/CampusLifePage'
import { NewsPage } from './pages/NewsPage'
import { ArticlePage } from './pages/ArticlePage'
import { ContactPage } from './pages/ContactPage'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="academics" element={<AcademicsPage />} />
            <Route path="admissions" element={<AdmissionsPage />} />
            <Route path="campus-life" element={<CampusLifePage />} />
            <Route path="news" element={<NewsPage />} />
            <Route path="news/:slug" element={<ArticlePage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  )
}

export default App
