import { Activity, ArrowLeft, ArrowRight, History, Hospital } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

const ICONS = { prediction: Activity, hospitals: Hospital, history: History }

export default function ComingSoon({ page }) {
  const { t } = useTranslation()
  const Icon = ICONS[page]

  return (
    <section className="soon">
      <span className="feature-icon"><Icon size={24} aria-hidden="true" /></span>
      <h1>{t('soon.title', { page: t(`nav.${page}`) })}</h1>
      <p>{t('soon.text')}</p>
      <div className="hero-actions">
        <Link to="/about" className="btn btn-secondary"><ArrowLeft size={17} /> {t('soon.back')}</Link>
        <Link to="/tests" className="btn btn-primary">{t('soon.tests')} <ArrowRight size={17} /></Link>
      </div>
    </section>
  )
}
