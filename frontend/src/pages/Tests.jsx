import {
  ArrowDown, ArrowRight, ClipboardList, Dna, Droplets, FlaskConical, Info,
  RefreshCw, ScanLine, Search, Stethoscope, X,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useSearchParams } from 'react-router-dom'
import { errorKey, testsApi } from '../services/api'
import { categoryOf, photoOf, priceOf } from '../services/testGuides'
const ICONS = { clinical: ClipboardList, scan: ScanLine, lab: FlaskConical }
const FILTERS = ['all', 'clinical', 'scan', 'lab']
const JOURNEY = [ClipboardList, Stethoscope, Droplets, ScanLine, Dna]
function TestCard({ test, lang, catalogue }) {
  const { t } = useTranslation()
  const category = categoryOf(test)
  const Icon = ICONS[category]
  const title = test[`name_${lang}`] || test.name_en

  return (
    <article className="test-card" data-category={category}>
      <div className="test-card-media">
        <img className="test-card-photo" src={photoOf(test)} alt="" loading="lazy" decoding="async" width={780} height={520} />
        <span className="test-category"><Icon size={15} aria-hidden="true" />{t(`tests.filters.${category}`)}</span>
      </div>
      <div className="test-card-body">
        <h3>{title}</h3>
        <p>{test[`description_${lang}`] || test.description_en}</p>
      </div>
      <div className="test-card-foot">
        <div className="test-price"><span>{t('tests.approxCost')}</span><strong>{priceOf(test)}</strong></div>
        <Link to={`/tests/${test.id}`} state={{ catalogue }} className="test-open" aria-label={`${t('tests.viewDetails')}: ${title}`}>
          <span>{t('tests.viewDetails')}</span><ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}

export default function Tests() {
  const { t, i18n } = useTranslation()
  const lang = i18n.resolvedLanguage || 'en'
  const [collection, setCollection] = useState({ status: 'loading', tests: [] })
  const [attempt, setAttempt] = useState(0)
  const [params, setParams] = useSearchParams()
  const filter = FILTERS.includes(params.get('type')) ? params.get('type') : 'all'
  const query = params.get('q') || ''
  const catalogue = `/tests${params.size ? `?${params}` : ''}`
  const setParam = (key, value) => setParams((previous) => {
    const next = new URLSearchParams(previous)
    if (value) next.set(key, value)
    else next.delete(key)
    return next
  }, { replace: true })
  const search = useRef(null)

  useEffect(() => {
    let active = true
    testsApi.list()
      .then(({ data }) => { if (active) setCollection({ status: 'ready', tests: data }) })
      .catch((err) => { if (active) setCollection({ status: 'error', tests: [], error: errorKey(err) }) })
    return () => { active = false }
  }, [attempt])

  const { status, tests, error } = collection
  const normalized = query.trim().toLowerCase()
  const visible = tests.filter((test) => {
    if (filter !== 'all' && categoryOf(test) !== filter) return false
    return [test.short_name, test.name_en, test.name_te, test.name_hi, test[`description_${lang}`]]
      .some((value) => value?.toLowerCase().includes(normalized))
  })

  function retry() {
    setCollection({ status: 'loading', tests: [] })
    setAttempt((current) => current + 1)
  }

  return (
    <div className="tests-page">
      <section className="tests-hero" aria-labelledby="tests-title">
        <div className="tests-hero-copy">
          <span className="eyebrow"><FlaskConical size={17} aria-hidden="true" /> {t('tests.eyebrow')}</span>
          <h1 id="tests-title">{t('tests.title')}</h1>
          <p>{t('tests.subtitle')}</p>
          <a href="#catalogue" className="btn btn-light">{t('tests.catalogue')} <ArrowDown size={17} aria-hidden="true" /></a>
        </div>
        <div className="tests-hero-media"><img src="/editorial/tests-blue/hero.jpg" alt="" fetchPriority="high" /></div>
      </section>

      <section className="journey" aria-labelledby="journey-title">
        <div className="journey-heading">
          <h2 id="journey-title">{t('tests.journeyTitle')}</h2>
          <p>{t('tests.tipText')}</p>
        </div>
        <ol>
          {JOURNEY.map((Icon, index) => (
            <li key={index}>
              <span className="journey-number" aria-hidden="true">{index + 1}</span>
              <Icon size={24} strokeWidth={1.65} aria-hidden="true" />
              <span className="journey-name">{t(`tests.journey.j${index + 1}`)}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="test-catalogue" id="catalogue" aria-labelledby="catalogue-title">
        <div className="catalogue-title-row">
          <h2 id="catalogue-title">{t('tests.catalogue')}</h2>
          {status === 'ready' && <p className="result-count" role="status">{t('tests.count', { count: visible.length })}</p>}
        </div>
        <div className="toolbar">
          <div className="filters" role="group" aria-label={t('tests.type')}>
            {FILTERS.map((key) => (
              <button type="button" key={key} className="filter" aria-pressed={filter === key} onClick={() => setParam('type', key === 'all' ? '' : key)}>
                {t(`tests.filters.${key}`)}
              </button>
            ))}
          </div>
          <div className="search">
            <Search size={18} aria-hidden="true" />
            <input ref={search} type="search" value={query} onChange={(event) => setParam('q', event.target.value)}
              placeholder={t('tests.search')} aria-label={t('tests.search')} />
            {query && <button type="button" className="icon-btn" aria-label={t('tests.clearSearch')}
              onClick={() => { setParam('q', ''); search.current?.focus() }}><X size={16} /></button>}
          </div>
        </div>
        {status === 'loading' && <p className="empty" role="status">{t('tests.loading')}</p>}
        {status === 'error' && (
          <div className="empty">
            <p role="alert"><strong>{t('tests.loadError')}</strong> {t(`errors.${error}`, { defaultValue: '' })}</p>
            <button type="button" className="btn btn-primary" onClick={retry}><RefreshCw size={16} /> {t('tests.retry')}</button>
          </div>
        )}
        {status === 'ready' && (visible.length > 0 ? (
          <div className="test-grid">
            {visible.map((test) => <TestCard key={test.id} test={test} lang={lang} catalogue={catalogue} />)}
          </div>
        ) : <p className="empty">{t('tests.noResults')}</p>)}
        <p className="note page-note"><Info size={17} aria-hidden="true" />{t('tests.costNote')}</p>
      </section>
    </div>
  )
}
