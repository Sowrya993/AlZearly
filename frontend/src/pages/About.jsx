import {
  ArrowDown, ArrowRight, CircleCheck, ClipboardList, Droplets, Dumbbell, Footprints, Gauge, HeartPulse, Hourglass,
  MapPin, MessageCircle, MessagesSquare, Microscope, Moon, Pause, Play, Salad, Smile, TriangleAlert, Users,
  BookOpen, Brain, CalendarDays, Clock, KeyRound,
} from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import NeuronScene from '../components/art/NeuronScene'

const SYMPTOMS = [
  ['memory', Brain], ['repeat', MessagesSquare], ['confusion', MapPin],
  ['language', MessageCircle], ['mood', Smile, 'mood-v2'], ['tasks', ClipboardList],
]
const CAUSES = [
  ['age', Hourglass], ['family', Users], ['head', TriangleAlert],
  ['diabetes', Droplets], ['bp', Gauge], ['lifestyle', Footprints],
]
const COMPARISONS = [['memory', Brain], ['objects', KeyRound], ['time', Clock], ['words', MessageCircle]]
const STAGES = ['mild', 'moderate', 'severe']
const TIPS = [Dumbbell, Salad, Moon, BookOpen, Users, HeartPulse]
const GUIDE = [
  ['symptoms', 'about.symptoms.title'],
  ['brain', 'about.brain.lens'],
  ['comparison', 'about.compare.title'],
  ['risk-factors', 'about.causes.title'],
  ['stages', 'about.stages.title'],
]

function SectionHead({ id, title, subtitle }) {
  return (
    <div className="section-head">
      <h2 id={id}>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  )
}

function HomeHero() {
  const { t } = useTranslation()
  const [moving, setMoving] = useState(true)
  const MotionIcon = moving ? Pause : Play
  const motionLabel = t(moving ? 'about.pauseAnimation' : 'about.playAnimation')

  return (
    <section className="home-hero" aria-labelledby="about-title">
      <div className="home-hero-copy">
        <h1 id="about-title">{t('about.title')}</h1>
        <p>{t('about.intro')}</p>
        <div className="hero-actions">
          <a href="#symptoms" className="btn btn-light">{t('about.symptoms.title')} <ArrowDown size={17} /></a>
          <Link to="/tests" className="btn home-hero-link">{t('about.ctaTests')} <ArrowRight size={17} /></Link>
        </div>
      </div>
      <figure className="hero-brain" data-moving={moving}>
        <div className="hero-orbit" aria-hidden="true" />
        <img src="/editorial/home/brain-motion.png" alt="" fetchPriority="high" />
        <button type="button" className="motion-control icon-btn" onClick={() => setMoving(!moving)}
          aria-label={motionLabel} title={motionLabel}><MotionIcon size={17} /></button>
      </figure>
    </section>
  )
}

export default function About() {
  const { t } = useTranslation()
  const [mode, setMode] = useState('healthy')

  return (
    <div className="about">
      <HomeHero />

      <nav className="guide-nav" aria-label={t('about.inGuide')}>
        {GUIDE.map(([id, label]) => <a key={id} href={`#${id}`}>{t(label)}</a>)}
      </nav>

      <section id="symptoms" aria-labelledby="symptoms-title">
        <SectionHead id="symptoms-title" title={t('about.symptoms.title')} subtitle={t('about.symptoms.subtitle')} />
        <div className="symptom-grid">
          {SYMPTOMS.map(([key, Icon, image = key]) => (
            <article className="symptom-card" key={key}>
              <img src={`/editorial/home/symptom-${image}.jpg`} alt="" loading="lazy" decoding="async" width="660" height="440" />
              <div className="symptom-copy">
                <span className="feature-icon"><Icon size={20} strokeWidth={1.75} aria-hidden="true" /></span>
                <h3>{t(`about.symptoms.${key}.t`)}</h3>
                <p>{t(`about.symptoms.${key}.d`)}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="brain-section" id="brain" aria-labelledby="brain-title">
        <div>
          <SectionHead id="brain-title" title={t('about.brain.title')} subtitle={t('about.brain.text')} />
          <div className="toggle" role="group" aria-label={t('about.brain.hint')}>
            {['healthy', 'alz'].map((key) => (
              <button type="button" key={key} aria-pressed={mode === key} onClick={() => setMode(key)}>{t(`about.brain.${key}`)}</button>
            ))}
          </div>
          <ul className="legend">
            <li><span className="lg-signal" />{t('about.brain.legendSignal')}</li>
            {mode === 'alz' && <li><span className="lg-plaque" />{t('about.brain.legendPlaque')}</li>}
            {mode === 'alz' && <li><span className="lg-dead" />{t('about.brain.legendDead')}</li>}
          </ul>
        </div>
        <figure className="lens">
          <figcaption><Microscope size={16} aria-hidden="true" /> {t('about.brain.lens')} <span>{t(`about.brain.${mode}`)}</span></figcaption>
          <div className="lens-art" aria-hidden="true"><NeuronScene mode={mode} /></div>
        </figure>
      </section>

      <section id="comparison" aria-labelledby="compare-title">
        <SectionHead id="compare-title" title={t('about.compare.title')} subtitle={t('about.compare.subtitle')} />
        <table className="compare" role="table" aria-labelledby="compare-title">
          <thead role="rowgroup">
            <tr role="row">
              <th role="columnheader" className="compare-topic-head" scope="col">{t('about.compare.area')}</th>
              <th role="columnheader" scope="col">{t('about.compare.normal')}</th>
              <th role="columnheader" scope="col">{t('about.compare.alz')}</th>
            </tr>
          </thead>
          <tbody role="rowgroup">
            {COMPARISONS.map(([topic, Icon], index) => (
              <tr role="row" key={topic}>
                <th role="rowheader" scope="row"><span><Icon size={18} aria-hidden="true" />{t(`about.compare.topics.${topic}`)}</span></th>
                <td role="cell">{t(`about.compare.r${index + 1}n`)}</td>
                <td role="cell">{t(`about.compare.r${index + 1}a`)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section id="risk-factors" className="risk-section" aria-labelledby="risk-title">
        <SectionHead id="risk-title" title={t('about.causes.title')} subtitle={t('about.causes.subtitle')} />
        <div className="risk-grid">
          {CAUSES.map(([key, Icon]) => (
            <article className="risk-card" key={key}>
              <span className="feature-icon"><Icon size={20} strokeWidth={1.75} aria-hidden="true" /></span>
              <div><h3>{t(`about.causes.${key}.t`)}</h3><p>{t(`about.causes.${key}.d`)}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section id="stages" className="stages-section" aria-labelledby="stages-title">
        <SectionHead id="stages-title" title={t('about.stages.title')} subtitle={t('about.stages.subtitle')} />
        <ol className="stage-list">
          {STAGES.map((key, index) => (
            <li key={key} className="stage-card" data-stage={key}>
              <div className="stage-art">
                <span className="stage-number" aria-hidden="true">{index + 1}</span>
                <img src={`/editorial/home/stage-${key}.png`} alt="" loading="lazy" decoding="async" />
              </div>
              <div className="stage-copy">
                <span className="eyebrow">{t(`about.stages.${key}.tag`)}</span>
                <h3>{t(`about.stages.${key}.t`)}</h3>
                <p>{t(`about.stages.${key}.d`)}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="stage-note">{t('about.stages.artNote')}</p>
      </section>

      <section className="early" aria-labelledby="early-title">
        <div className="early-copy">
          <span className="feature-icon"><CalendarDays size={22} aria-hidden="true" /></span>
          <SectionHead id="early-title" title={t('about.early.title')} subtitle={t('about.early.text')} />
          <Link to="/tests" className="btn btn-light">{t('about.cta.tests')} <ArrowRight size={17} /></Link>
        </div>
        <ul className="checks">
          {['p1', 'p2', 'p3', 'p4'].map((key) => (
            <li key={key}><CircleCheck size={18} aria-hidden="true" />{t(`about.early.${key}`)}</li>
          ))}
        </ul>
      </section>

      <section className="habits-section" aria-labelledby="habits-title">
        <SectionHead id="habits-title" title={t('about.healthy.title')} />
        <ul className="habits">
          {TIPS.map((Icon, index) => (
            <li key={index}><span className="feature-icon"><Icon size={21} aria-hidden="true" /></span>{t(`about.healthy.t${index + 1}`)}</li>
          ))}
        </ul>
      </section>
    </div>
  )
}



