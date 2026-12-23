import { ArrowLeft, ArrowUpRight, BookOpen, ClipboardList, Info, PlayCircle } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation, useParams } from 'react-router-dom'
import { testsApi } from '../services/api'
import { categoryOf, photoOf, priceOf, testGuides } from '../services/testGuides'

export default function TestDetail() {
  const { t, i18n } = useTranslation()
  const { id } = useParams()
  const { state } = useLocation()
  const [result, setResult] = useState(null)
  const [attempt, setAttempt] = useState(0)
  const recorded = useRef(null)
  const heading = useRef(null)
  const lang = i18n.resolvedLanguage || 'en'
  const back = (typeof state?.catalogue === 'string' && /^\/tests(?:\?|$)/.test(state.catalogue)) ? state.catalogue : '/tests'

  useEffect(() => {
    if (!/^\d+$/.test(id)) return undefined
    let active = true
    testsApi.detail(id).then(({ data }) => {
      if (!active) return
      setResult({ id, test: data })
      if (recorded.current !== id) {
        recorded.current = id
        testsApi.click(data.id).catch(() => {})
      }
    }).catch((err) => {
      if (active) setResult({ id, error: err.response?.status === 404 ? 'missing' : 'load' })
    })
    return () => { active = false }
  }, [id, attempt])

  const current = result?.id === id ? result : null
  const test = current?.test
  useEffect(() => {
    if (test) heading.current?.focus({ preventScroll: true })
  }, [test])

  const backLink = <Link className="study-back" to={back}><ArrowLeft size={17} aria-hidden="true" /> {t('study.back')}</Link>
  if (!/^\d+$/.test(id) || current?.error === 'missing') {
    return <div className="test-study">{backLink}<p className="empty" role="alert">{t('study.unavailable')}</p></div>
  }
  if (current?.error) {
    return <div className="test-study">{backLink}<div className="empty"><p role="alert">{t('tests.loadError')}</p>
      <button className="btn btn-primary" onClick={() => { setResult(null); setAttempt((count) => count + 1) }}>{t('tests.retry')}</button></div></div>
  }
  if (!test) return <div className="test-study">{backLink}<p role="status" className="empty">{t('tests.loading')}</p></div>

  const guide = testGuides[test.short_name]
  const title = test[`name_${lang}`] || test.name_en
  const description = test[`description_${lang}`] || test.description_en
  const [purpose, steps, results, limits] = guide ? t(`study.guides.${guide.key}`, { returnObjects:true }) : []
  return (
    <article className="test-study" aria-labelledby="test-study-title">
      {backLink}
      <header className="study-hero">
        <div className="study-heading">
          <span className="study-category"><ClipboardList size={17} aria-hidden="true" /> {t(`tests.filters.${categoryOf(test)}`)}</span>
          <h1 id="test-study-title" ref={heading} tabIndex={-1}>{title}</h1>
          <p>{description}</p>
        </div>
        <img src={photoOf(test)} width={780} height={520} alt="" fetchPriority="high" />
      </header>
      <div className="study-layout">
        <div className="study-main">
          <section className="study-panel"><h2>{t('study.purpose')}</h2><p>{purpose || description}</p></section>
          {steps && <section className="study-panel"><h2>{t('study.steps')}</h2>
            <ol className="study-steps">{steps.map((step) => <li key={step}>{step}</li>)}</ol>
          </section>}
          {results && <section className="study-panel"><h2>{t('study.results')}</h2><p>{results}</p></section>}
          {limits && <section className="study-panel study-limits"><h2><Info size={21} aria-hidden="true" /> {t('study.limits')}</h2><p>{limits}</p></section>}
        </div>
        <aside className="study-aside">
          <div className="study-panel study-cost"><span>{t('tests.approxCost')}</span><strong>{priceOf(test)}</strong><p>{t('tests.costNote')}</p></div>
          {guide?.video && <a className="study-video" href={guide.video} target="_blank" rel="noreferrer">
            <PlayCircle size={31} aria-hidden="true" /><span><strong>{t('study.video')}</strong><small>{t('study.external')}</small></span><ArrowUpRight size={16} aria-hidden="true" />
          </a>}
          {guide && <section className="study-panel study-sources">
            <h2><BookOpen size={19} aria-hidden="true" /> {t('study.sources')}</h2>
            <ul>{guide.sources.map(([name, href]) => <li key={href}><a href={href} target="_blank" rel="noreferrer">{name} <ArrowUpRight size={14} aria-hidden="true" /></a></li>)}</ul>
          </section>}
        </aside>
      </div>
    </article>
  )
}
