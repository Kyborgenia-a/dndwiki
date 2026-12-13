import { Gauge, Home, LogIn, LogOut, Menu, UserPlus, Users, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { isAdmin } from '../../auth/permissions'
import { useAuth } from '../../auth/useAuth'
import { Avatar, RoleBadge } from '../UserBadges'
import { useToast } from '../useToast'

export function Header() {
  const { user, logout } = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const toast = useToast()

  useEffect(() => setIsMenuOpen(false), [location.pathname])

  const handleLogout = async () => {
    await logout()
    toast.info('Atsijungėte. Iki kito nuotykio!')
    navigate('/')
  }

  return (
    <header className="site-header">
      <div className="site-header__inner container">
        <Link to="/" className="brand" aria-label="D&D Forumas – pradžia">
          <img src="/favicon.svg" alt="" className="brand__logo" width={40} height={40} />
          <span className="brand__name">
            D&amp;D <span>Forumas</span>
          </span>
        </Link>

        <button
          type="button"
          className={`hamburger${isMenuOpen ? ' is-open' : ''}`}
          aria-expanded={isMenuOpen}
          aria-controls="main-menu"
          aria-label={isMenuOpen ? 'Uždaryti meniu' : 'Atidaryti meniu'}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
        </button>

        <div id="main-menu" className={`site-menu${isMenuOpen ? ' is-open' : ''}`}>
          <nav className="site-nav" aria-label="Pagrindinis meniu">
            <NavLink to="/" end className="site-nav__link">
              <Home size={18} aria-hidden="true" /> Pradžia
            </NavLink>
            {user !== null && (
              <NavLink to="/dashboard" className="site-nav__link">
                <Gauge size={18} aria-hidden="true" /> Panelė
              </NavLink>
            )}
            {isAdmin(user) && (
              <NavLink to="/admin/users" className="site-nav__link">
                <Users size={18} aria-hidden="true" /> Naudotojai
              </NavLink>
            )}
          </nav>

          <div className="site-account">
            {user === null ? (
              <>
                <Link to="/login" className="header-button">
                  <LogIn size={18} aria-hidden="true" /> Prisijungti
                </Link>
                <Link to="/register" className="header-button header-button--accent">
                  <UserPlus size={18} aria-hidden="true" /> Registruotis
                </Link>
              </>
            ) : (
              <>
                <span className="site-account__user">
                  <Avatar name={user.userName} size="small" />
                  <span className="site-account__name">{user.userName}</span>
                  <RoleBadge role={user.role} />
                </span>
                <button type="button" className="header-button" onClick={handleLogout}>
                  <LogOut size={18} aria-hidden="true" /> Atsijungti
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
