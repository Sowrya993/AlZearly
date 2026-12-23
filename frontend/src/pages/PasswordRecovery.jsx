import { ArrowLeft, ArrowRight, Lock, Mail, User } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import { ErrorAlert, Field, PasswordInput, Spinner } from '../components/FormBits'
import { useAuth } from '../context/AuthContext'
import { authApi, errorKey } from '../services/api'

export default function PasswordRecovery({ mode }) {
  const { t } = useTranslation()
  const location = useLocation()
  const { isLoggedIn, logout } = useAuth()
  const reset = mode === 'reset'
  const manage = mode === 'manage'
  const [form, setForm] = useState({ username: location.state?.username || '', email: '', password: '', confirm_password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)
  const parameters = new URLSearchParams(location.hash.slice(1))
  const uid = parameters.get('uid')
  const token = parameters.get('token')
  const missingReset = reset && (!uid || !token)
  const update = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }))
  const title = manage ? 'email' : reset ? 'resetTitle' : 'requestTitle'
  const action = manage ? 'saveEmail' : reset ? 'savePassword' : 'sendLink'

  async function submit(event) {
    event.preventDefault()
    setError('')
    setBusy(true)
    try {
      if (manage) await authApi.setRecoveryEmail({ email: form.email.trim(), password: form.password })
      else if (reset) {
        await authApi.confirmReset({ uid, token, password: form.password, confirm_password: form.confirm_password })
        if (isLoggedIn) await logout()
      }
      else await authApi.requestReset({ username: form.username.trim(), email: form.email.trim() })
      setDone(true)
    } catch (err) {
      setError(err.response?.status === 429 ? 'reset_slow_down' : errorKey(err))
    } finally {
      setBusy(false)
    }
  }

  const content = <>
    <div className="auth-card-head compact"><h1>{t(`recovery.${title}`)}</h1></div>
    {done ? <p className="recovery-status" role="status">{t(`recovery.${manage ? 'emailSaved' : reset ? 'passwordSaved' : 'requested'}`)}</p> :
      missingReset ? <><ErrorAlert code="reset_invalid" /><Link className="auth-recovery-link" to="/forgot-password">{t('recovery.requestTitle')}</Link></> :
      <form onSubmit={submit}>
        <ErrorAlert code={error} />
        <p className="recovery-intro">{t(`recovery.${manage ? 'manageHelp' : reset ? 'resetHelp' : 'requestHelp'}`)}</p>
        {!manage && !reset && <Field id="recovery-username" label={t('auth.username')} icon={User}>
          <input id="recovery-username" required maxLength={150} autoComplete="username" value={form.username} onChange={update('username')} />
        </Field>}
        {!reset && <Field id="recovery-email" label={t('recovery.email')} icon={Mail}>
          <input id="recovery-email" required type="email" maxLength={254} autoComplete="email" value={form.email} onChange={update('email')} />
        </Field>}
        {(reset || manage) && <Field id="new-password" label={t(manage ? 'recovery.currentPassword' : 'recovery.newPassword')} icon={Lock}>
          <PasswordInput id="new-password" value={form.password} onChange={update('password')} autoComplete={manage ? 'current-password' : 'new-password'} required />
        </Field>}
        {reset && <Field id="confirm-new-password" label={t('auth.confirmPassword')} icon={Lock}>
          <PasswordInput id="confirm-new-password" value={form.confirm_password} onChange={update('confirm_password')} autoComplete="new-password" required />
        </Field>}
        <button className="btn btn-primary btn-block btn-auth" disabled={busy}>
          {busy ? <><Spinner /> {t('recovery.working')}</> : <>{t(`recovery.${action}`)} <ArrowRight size={18} /></>}
        </button>
      </form>}
    {!manage && <Link className="auth-recovery-link" to="/login"><ArrowLeft size={15} aria-hidden="true" /> {t('recovery.backToLogin')}</Link>}
  </>
  return manage ? <section className="account-recovery-card">{content}</section> : <AuthLayout>{content}</AuthLayout>
}
