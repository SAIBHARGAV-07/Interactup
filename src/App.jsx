import { lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import MainLayout from './layouts/MainLayout.jsx'
import './App.css'
import './styles/celestial.css'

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
const CommunityArchivePage = lazy(() => import('./pages/CommunityArchivePage.jsx'))
const BuilderLabPage = lazy(() => import('./pages/BuilderLabPage.jsx'))
const PortfolioBuilderPage = lazy(() => import('./pages/PortfolioBuilderPage.jsx'))
const StreakArenaPage = lazy(() => import('./pages/StreakArenaPage.jsx'))
const LeadershipPage = lazy(() => import('./pages/LeadershipPage.jsx'))
const MemberPortalPage = lazy(() => import('./pages/MemberPortalPage.jsx'))
const AdminConsolePage = lazy(() => import('./pages/AdminConsolePage.jsx'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'))

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="live-projects" element={<OpportunitiesPage />} />
          <Route path="opportunities" element={<OpportunitiesPage />} />
          <Route path="initiatives" element={<InitiativesPage />} />
          <Route path="community" element={<CommunityPage />} />
          <Route path="community-archive" element={<CommunityArchivePage />} />
          <Route path="journey" element={<JourneyPage />} />
          <Route path="speakup" element={<SpeakUpPage />} />
          <Route path="campus-connect" element={<CampusConnectPage />} />
          <Route path="colleges" element={<CollegesPage />} />
          <Route path="brands" element={<BrandsPage />} />
          <Route path="builder-lab" element={<BuilderLabPage />} />
          <Route path="portfolio-builder" element={<PortfolioBuilderPage />} />
          <Route path="streak-arena" element={<StreakArenaPage />} />
          <Route path="leadership" element={<LeadershipPage />} />
          <Route path="member-portal" element={<MemberPortalPage />} />
          <Route path="admin-console" element={<AdminConsolePage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
