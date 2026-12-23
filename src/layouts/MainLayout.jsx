import { Outlet } from 'react-router-dom'
import GlobalFooter from '../components/layout/GlobalFooter.jsx'
import GlobalNav from '../components/layout/GlobalNav.jsx'

function MainLayout() {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <GlobalNav />
      <main id="main-content">
        <Outlet />
      </main>
      <GlobalFooter />
    </div>
  )
}

export default MainLayout
