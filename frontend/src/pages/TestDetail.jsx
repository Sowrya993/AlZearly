import {
  Activity, ArrowLeft, ArrowUpRight, BookOpen, ChevronDown, CircleCheck, CircleHelp, ClipboardList, Clock, FileCheck, FileText,
  Info, Play, PlayCircle, Stethoscope,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation, useParams } from 'react-router-dom'
import { testsApi } from '../services/api'
import { categoryOf, photoOf, priceOf, secondPhotoOf, testGuides } from '../services/testGuides'

const FACT_ICONS = [Clock, Stethoscope, Activity, FileText]

/* The YouTube player is only loaded after the visitor presses play. */
function StudyVideo({ clip, poster }) {
  const { t } = useTranslation()
  const [playing, setPlaying] = useState(false)
  return (
    <section className="study-panel study-watch">
      <h2><PlayCircle size={21} aria-hidden="true" /> {t('study.watch')}</h2>
      <div className="study-player">
        {playing ? (
          <iframe src={`https://www.youtube.com/embed/${clip.id}?autoplay=1&rel=0&playsinline=1&origin=${encodeURIComponent(window.location.origin)}`} title={clip.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={t('study.play', { title: clip.title })}>
            <img src={poster} alt="" loading="lazy" decoding="async" />
            <span className="study-play" aria-hidden="true"><Play size={30} fill="currentColor" /></span>
          </button>
        )}
      </div>
      <p className="study-clip"><strong>{clip.title}</strong><span>{t('study.videoBy', { channel: clip.channel })} · {t('study.videoNote')}</span>
        <a href={`https://www.youtube.com/watch?v=${clip.id}`} target="_blank" rel="noreferrer">{t('study.openYoutube')} <ArrowUpRight size={14} aria-hidden="true" /></a></p>
    </section>
  )
}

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
  const more = guide ? t(`study.more.${guide.key}`, { returnObjects:true }) : null
  const factLabels = t('study.factLabels', { returnObjects:true })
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
      {more && <section className="study-facts" aria-label={t('study.glance')}>
        <dl>{more.facts.map((fact, index) => {
          const Icon = FACT_ICONS[index]
          return <div key={factLabels[index]}><Icon size={21} strokeWidth={1.7} aria-hidden="true" /><dt>{factLabels[index]}</dt><dd>{fact}</dd></div>
        })}</dl>
      </section>}
      <div className="study-layout">
        <div className="study-main">
          {guide?.clip && <StudyVideo key={guide.clip.id} clip={guide.clip} poster={secondPhotoOf(guide)} />}
          <section className="study-panel study-lead">
            <h2>{t('study.purpose')}</h2>
            <p>{purpose || description}</p>
          </section>
          {more && <section className="study-panel">
            <h2>{t('study.areas')}</h2>
            <ul className="study-areas">{more.areas.map((area) => {
              const cut = area.indexOf(': ')
              return <li key={area}><CircleCheck size={18} aria-hidden="true" />
                <span>{cut > 0 ? <><strong>{area.slice(0, cut)}</strong><span className="study-area-text">{area.slice(cut + 2)}</span></> : area}</span></li>
            })}</ul>
          </section>}
          {steps && <section className="study-panel">
            <h2>{t('study.steps')}</h2>
            <ol className="study-timeline">{steps.map((step) => <li key={step}><p>{step}</p></li>)}</ol>
          </section>}
          {(results || limits) && <div className="study-pair">
            {results && <section className="study-panel study-use">
              <h2><span className="study-icon"><FileCheck size={19} aria-hidden="true" /></span>{t('study.results')}</h2><p>{results}</p>
            </section>}
            {limits && <section className="study-panel study-limits">
              <h2><span className="study-icon"><Info size={19} aria-hidden="true" /></span>{t('study.limits')}</h2><p>{limits}</p>
            </section>}
          </div>}
          {more && <section className="study-panel">
            <h2><span className="study-icon"><CircleHelp size={19} aria-hidden="true" /></span>{t('study.faq')}</h2>
            <div className="study-faq">{more.faq.map(([question, answer], index) => (
              <details key={question}><summary><span className="study-q" aria-hidden="true">{index + 1}</span><span>{question}</span><ChevronDown size={18} aria-hidden="true" /></summary><p>{answer}</p></details>
            ))}</div>
          </section>}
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
