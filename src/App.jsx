import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import MainLayout from './layouts/MainLayout.jsx'
import './App.css'

const HomePage = lazy(() => import('./pages/HomePage.jsx'))
const AboutPage = lazy(() => import('./pages/AboutPage.jsx'))
const OpportunitiesPage = lazy(() => import('./pages/OpportunitiesPage.jsx'))
const InitiativesPage = lazy(() => import('./pages/InitiativesPage.jsx'))
const CommunityPage = lazy(() => import('./pages/CommunityPage.jsx'))
const JourneyPage = lazy(() => import('./pages/JourneyPage.jsx'))
const SpeakUpPage = lazy(() => import('./pages/SpeakUpPage.jsx'))
const CampusConnectPage = lazy(() => import('./pages/CampusConnectPage.jsx'))
const CollegesPage = lazy(() => import('./pages/CollegesPage.jsx'))
const BrandsPage = lazy(() => import('./pages/BrandsPage.jsx'))
const ContactPage = lazy(() => import('./pages/ContactPage.jsx'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'))

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="route-loading" role="status">Loading page…</div>}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="opportunities" element={<OpportunitiesPage />} />
            <Route path="initiatives" element={<InitiativesPage />} />
            <Route path="community" element={<CommunityPage />} />
            <Route path="journey" element={<JourneyPage />} />
            <Route path="speakup" element={<SpeakUpPage />} />
            <Route path="campus-connect" element={<CampusConnectPage />} />
            <Route path="colleges" element={<CollegesPage />} />
            <Route path="brands" element={<BrandsPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
