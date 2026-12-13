import { Outlet, useLocation } from 'react-router-dom'
import { Footer } from './Footer'
import { Header } from './Header'

export function Layout() {
  const location = useLocation()

  return (
    <div className="app-shell">
      <a href="#content" className="skip-link">
        Pereiti prie turinio
      </a>
      <Header />
      {/* The key restarts the page-enter animation on every navigation. */}
      <main id="content" className="site-content" key={location.pathname}>
        <div className="container page-enter">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  )
}
