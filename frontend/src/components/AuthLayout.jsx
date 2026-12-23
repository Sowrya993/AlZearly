import { ShieldCheck } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import LanguageSwitcher from './LanguageSwitcher'
import Logo from './Logo'

export default function AuthLayout({ children, wide = false, recovery = false }) {
  const { t } = useTranslation()

  return (
    <main className={`auth ${wide ? 'auth-register' : recovery ? 'auth-reset' : 'auth-login'}`}>
      <div className="auth-panel">
        <header className="auth-panel-top">
          <Logo />
          <LanguageSwitcher />
        </header>
        <div className="auth-center">
          <div className={`auth-card ${wide ? 'wide' : ''}`}>{children}</div>
        </div>
        <footer className="auth-footer"><ShieldCheck size={16} aria-hidden="true" />{t('common.disclaimer')}</footer>
      </div>
      <aside className="auth-hero">
        <img src="/editorial/login-blue.jpg" alt="" fetchPriority="high" />
        <div className="auth-hero-text">
          <h2>{t('auth.heroTitle')}</h2>
          <p>{t('auth.heroText')}</p>
        </div>
      </aside>
    </main>
  )
}




