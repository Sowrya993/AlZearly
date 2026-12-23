import { motion } from 'framer-motion'
import { ArrowRight, Check, Lock, Mail, User, UserRound } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import { ErrorAlert, Field, PasswordInput, Spinner } from '../components/FormBits'
import { useAuth } from '../context/AuthContext'
import { errorKey } from '../services/api'

const USERNAME_RE = /^[A-Za-z0-9_.]{4,20}$/
const STRENGTH = ['weak', 'weak', 'fair', 'good', 'strong']

function strengthOf(pw) {
  let score = 0
  if (pw.length >= 8) score++
  if (/[A-Za-z]/.test(pw) && /[0-9]/.test(pw)) score++
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++
  if (/[^A-Za-z0-9]/.test(pw) || pw.length >= 12) score++
  return score
}

function Rule({ ok, children }) {
  return (
    <li className={ok ? 'ok' : ''}>
      <span className="rule-dot">{ok && <Check size={10} strokeWidth={4} />}</span>
      {children}
    </li>
  )
}

export default function Register() {
  const { t, i18n } = useTranslation()
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    first_name: '', username: '', email: '', password: '', confirm_password: '',
  })
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))
  const language = i18n.resolvedLanguage || 'en'

  const pw = form.password
  const rules = {
    length: pw.length >= 8,
    letter: /[A-Za-z]/.test(pw),
    number: /[0-9]/.test(pw),
    match: pw.length > 0 && pw === form.confirm_password,
  }
  const strength = strengthOf(pw)
  const passwordRules = (
    <ul className="rules">
      <Rule ok={rules.length}>{t('auth.rules.length')}</Rule>
      <Rule ok={rules.letter}>{t('auth.rules.letter')}</Rule>
      <Rule ok={rules.number}>{t('auth.rules.number')}</Rule>
      <Rule ok={rules.match}>{t('auth.rules.match')}</Rule>
    </ul>
  )
  const badUsername = form.username.length > 0 && !USERNAME_RE.test(form.username)

  const submit = async (e) => {
    e.preventDefault()
    setError(null)
    // React checks first; Django checks everything again.
    if (!form.first_name.trim()) return setError('name_required')
    if (!form.username || !form.password || !form.confirm_password) return setError('required')
    if (!USERNAME_RE.test(form.username.trim())) return setError('username_format')
    if (!(rules.length && rules.letter && rules.number)) return setError('password_weak')
    if (!rules.match) return setError('password_mismatch')
    setBusy(true)
    try {
      await register({ ...form, language, first_name: form.first_name.trim(), username: form.username.trim() })
      navigate('/about', { replace: true })
    } catch (err) {
      setError(errorKey(err))
      setBusy(false)
    }
  }

  return (
    <AuthLayout wide>
      <div className="auth-card-head compact">
        <h1>{t('auth.createTitle')}</h1>
        <p>{t('auth.createSubtitle')}</p>
      </div>

      <form onSubmit={submit} noValidate>
        <ErrorAlert code={error} />
        <div className="two-col">
          <Field id="first_name" label={t('auth.fullName')} icon={UserRound}>
            <input id="first_name" value={form.first_name} onChange={set('first_name')} placeholder={t('auth.fullNamePh')} autoComplete="name" />
          </Field>
          <Field id="username" label={t('auth.username')} icon={User}
            hint={badUsername && <p className="hint bad">{t('auth.rules.username')}</p>}>
            <input id="username" value={form.username} onChange={set('username')} placeholder={t('auth.usernamePh')} autoComplete="username" />
          </Field>
          <div className="recovery-field-wide">
            <Field id="register-email" label={t('recovery.emailOptional')} icon={Mail}>
              <input id="register-email" type="email" value={form.email} onChange={set('email')} placeholder={t('recovery.emailPlaceholder')} autoComplete="email" />
            </Field>
          </div>
          <Field id="password" label={t('auth.password')} icon={Lock}>
            <PasswordInput id="password" value={form.password} onChange={set('password')} placeholder={t('auth.passwordPh')} autoComplete="new-password" />
          </Field>
          <Field id="confirm_password" label={t('auth.confirmPassword')} icon={Lock}>
            <PasswordInput id="confirm_password" value={form.confirm_password} onChange={set('confirm_password')} placeholder={t('auth.confirmPh')} autoComplete="new-password" />
          </Field>
        </div>

        <div className="pw-box">
          <div className="strength">
            <div className="strength-bars">
              {[1, 2, 3, 4].map((n) => (
                <span key={n} className="bar">
                  <motion.i className={`s-${STRENGTH[strength]}`} initial={false}
                    animate={{ scaleX: strength >= n ? 1 : 0 }} transition={{ duration: 0.3 }} />
                </span>
              ))}
            </div>
            <span className={`strength-label s-${pw ? STRENGTH[strength] : 'none'}`}>
              {pw ? t(`auth.strength.${STRENGTH[strength]}`) : t('auth.strength.label')}
            </span>
          </div>
          <div className="full-rules">{passwordRules}</div>
          <details className="compact-rules">
            <summary>{t('auth.passwordRequirements')}</summary>
            {passwordRules}
          </details>
        </div>

        <button className="btn btn-primary btn-block btn-auth" disabled={busy}>
          {busy ? <><Spinner /> {t('auth.registering')}</> : <>{t('auth.register')} <ArrowRight size={18} /></>}
        </button>
      </form>

      <p className="auth-switch">
        {t('auth.haveAccount')} <Link to="/login">{t('auth.loginHere')}</Link>
      </p>
    </AuthLayout>
  )
}





