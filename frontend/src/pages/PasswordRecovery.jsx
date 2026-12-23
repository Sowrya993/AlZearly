import { ArrowLeft, ArrowRight, Lock, User } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import { ErrorAlert, Field, PasswordInput, Spinner } from '../components/FormBits'
import { useAuth } from '../context/AuthContext'
import { authApi, errorKey } from '../services/api'

export default function PasswordRecovery({ mode }) {
  const { t } = useTranslation()
  const { isLoggedIn, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const signedInChange = mode === 'change'
  const [username, setUsername] = useState(location.state?.username ?? '')
  const [currentPassword, setCurrentPassword] = useState('')
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(event) {
    event.preventDefault()
    setError('')
    setBusy(true)
    try {
      const newPassword = { password, confirm_password: confirmation }
      if (signedInChange) {
        await authApi.changePassword(newPassword)
      } else {
        await authApi.resetPassword({ ...newPassword, username, current_password: currentPassword })
      }
      if (isLoggedIn) await logout()
      navigate('/login', { replace: true, state: { passwordChanged: true } })
    } catch (err) {
      setError(err.response?.status === 429 ? 'reset_slow_down' : errorKey(err))
      setBusy(false)
    }
  }

  const content = <>
    <div className="auth-card-head compact recovery-heading">
      <h1>{t(signedInChange ? 'recovery.changeTitle' : 'recovery.requestTitle')}</h1>
    </div>
    <form onSubmit={submit}>
      <ErrorAlert code={error} />
      {!signedInChange && <>
        <Field id="reset-username" label={t('auth.username')} icon={User}>
          <input id="reset-username" value={username} onChange={(event) => setUsername(event.target.value)}
            autoComplete="username" maxLength={150} required />
        </Field>
        <Field id="current-password" label={t('recovery.currentPassword')} icon={Lock}>
          <PasswordInput id="current-password" value={currentPassword}
            onChange={(event) => setCurrentPassword(event.target.value)} autoComplete="current-password" required />
        </Field>
      </>}
      <Field id="new-password" label={t('recovery.newPassword')} icon={Lock}>
        <PasswordInput id="new-password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="new-password" required />
      </Field>
      <Field id="confirm-new-password" label={t('auth.confirmPassword')} icon={Lock}>
        <PasswordInput id="confirm-new-password" value={confirmation} onChange={(event) => setConfirmation(event.target.value)} autoComplete="new-password" required />
      </Field>
      <p className="recovery-intro">{t('recovery.passwordHelp')}</p>
      <button className="btn btn-primary btn-block" disabled={busy}>
        {busy ? <><Spinner /> {t('recovery.working')}</> : <>{t('recovery.savePassword')} <ArrowRight size={18} /></>}
      </button>
    </form>
  </>

  if (signedInChange) return <section className="account-recovery-card">{content}</section>

  return <AuthLayout recovery>
    {content}
    <Link className="auth-recovery-link" to="/login">
      <ArrowLeft size={15} aria-hidden="true" /> {t('recovery.backToLogin')}
    </Link>
  </AuthLayout>
}
