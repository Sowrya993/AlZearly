import { motion } from 'framer-motion'
import { Languages } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../context/AuthContext'
import { LANGUAGES } from '../i18n'

const SHORT = { en: 'EN', te: 'తె', hi: 'हि' }

export default function LanguageSwitcher({ tone = 'light', full = false }) {
  const { t, i18n } = useTranslation()
  const { changeLanguage } = useAuth()
  const current = i18n.resolvedLanguage

  return (
    <div className={`lang-switch lang-${tone}`} role="group" aria-label={t('lang.label')}>
      <Languages size={16} className="lang-icon" aria-hidden="true" />
      {LANGUAGES.map((lng) => (
        <button
          key={lng}
          type="button"
          className={current === lng ? 'active' : ''}
          aria-pressed={current === lng}
          title={t(`lang.${lng}`)}
          onClick={() => changeLanguage(lng)}
        >
          {current === lng && (
            <motion.span layoutId={`lang-pill-${tone}`} className="lang-pill" transition={{ type: 'spring', stiffness: 420, damping: 32 }} />
          )}
          <span className="lang-txt" lang={lng}>{full ? t(`lang.${lng}`) : SHORT[lng]}</span>
        </button>
      ))}
    </div>
  )
}
