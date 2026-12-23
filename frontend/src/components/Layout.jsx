import { Activity, BookOpen, FlaskConical, History, Hospital, KeyRound, LogOut, Menu, ShieldCheck, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import LanguageSwitcher from './LanguageSwitcher'
import Logo from './Logo'

const NAV = [
  { to: '/about', key: 'about', icon: BookOpen },
  { to: '/tests', key: 'tests', icon: FlaskConical },
  { to: '/prediction', key: 'prediction', icon: Activity, soon: true },
  { to: '/hospitals', key: 'hospitals', icon: Hospital, soon: true },
  { to: '/history', key: 'history', icon: History, soon: true },
]

function Sidebar({ name, username, onLogout, onClose }) {
  const { t } = useTranslation()

  return (
    <div className="side-panel">
      <div className="side-brand">
        <Link to="/about" onClick={onClose} aria-label={t('app.name')}><Logo /></Link>
        {onClose && <button type="button" className="icon-btn side-close" onClick={onClose} aria-label={t('common.close')}>
          <X size={20} />
        </button>}
      </div>
      <nav className="side-links" aria-label={t('nav.menu')}>
        {NAV.map(({ to, key, icon: Icon, soon }) => (
          <NavLink key={to} to={to} className="nav-link" onClick={onClose}>
            <Icon size={18} aria-hidden="true" />
            <span>{t(`nav.${key}`)}</span>
            {soon && <span className="soon-badge">{t('nav.soon')}</span>}
          </NavLink>
        ))}
      </nav>
      <div className="side-tools">
        <NavLink to="/account/password" className="nav-link" onClick={onClose}><KeyRound size={18} aria-hidden="true" />{t('recovery.changeTitle')}</NavLink>
        <LanguageSwitcher tone={onClose ? 'drawer' : 'sidebar'} />
        <div className="nav-account">
          <span className="avatar" aria-hidden="true">{name.charAt(0).toUpperCase()}</span>
          <div className="nav-user"><strong title={name}>{name}</strong>{username && <span>@{username}</span>}</div>
          <button type="button" className="icon-btn" onClick={onLogout} title={t('nav.logout')} aria-label={t('nav.logout')}>
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Layout() {
  const { t } = useTranslation()
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const drawer = useRef(null)
  const [open, setOpen] = useState(false)
  const name = user?.first_name || user?.username || ''

  useEffect(() => {
    drawer.current?.close()
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 881px)')
    const closeOnDesktop = () => { if (desktop.matches) drawer.current?.close() }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  function openMenu() {
    drawer.current.showModal()
    setOpen(true)
  }

  function closeMenu() {
    drawer.current?.close()
    setOpen(false)
  }

  async function handleLogout() {
    closeMenu()
    await logout()
    navigate('/login', { replace: true })
  }

  const sidebarProps = { name, username: user?.username, onLogout: handleLogout }

  return (
    <div className="shell">
      <aside className="site-sidebar"><Sidebar {...sidebarProps} /></aside>
      <dialog ref={drawer} id="site-menu" className="nav-drawer" aria-label={t('nav.menu')}
        onClose={() => setOpen(false)} onClick={(event) => { if (event.target === event.currentTarget) closeMenu() }}>
        <Sidebar {...sidebarProps} onClose={closeMenu} />
      </dialog>
      <div className="site-content">
        <header className="mobile-bar">
          <button type="button" className="icon-btn" onClick={openMenu} aria-label={t('nav.menu')}
            aria-expanded={open} aria-controls="site-menu"><Menu size={22} /></button>
          <Link to="/about" aria-label={t('app.name')}><Logo /></Link>
        </header>
        <main className="page"><Outlet /></main>
        <footer className="disclaimer"><ShieldCheck size={16} aria-hidden="true" /><span>{t('common.disclaimer')}</span></footer>
      </div>
    </div>
  )
}
