import { ArrowRight, Lock, User } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import { ErrorAlert, Field, PasswordInput, Spinner } from '../components/FormBits'
import { useAuth } from '../context/AuthContext'
import { errorKey } from '../services/api'

export default function Login() {
  const { t } = useTranslation()
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setError(null)
    if (!username.trim() || !password) return setError('fields_required')
    setBusy(true)
    try {
      await login(username.trim(), password)
      navigate(location.state?.from || '/about', { replace: true })
    } catch (err) {
      setError(errorKey(err))
      setBusy(false)
    }
  }

  return (
    <AuthLayout>
      <div className="auth-card-head">
        <h1>{t('auth.welcome')}</h1>
      </div>

      {location.state?.passwordChanged && <p className="recovery-status" role="status">{t('recovery.passwordSaved')}</p>}
      <form onSubmit={submit} noValidate>
        <ErrorAlert code={error} />
        <Field id="username" label={t('auth.username')} icon={User}>
          <input id="username" value={username} onChange={(e) => setUsername(e.target.value)}
            placeholder={t('auth.usernamePh')} autoComplete="username" />
        </Field>
        <Field id="password" label={t('auth.password')} icon={Lock}>
          <PasswordInput id="password" value={password} onChange={(e) => setPassword(e.target.value)}
            placeholder={t('auth.loginPasswordPh')} autoComplete="current-password" />
        </Field>
        <button className="btn btn-primary btn-block btn-auth" disabled={busy}>
          {busy ? <><Spinner /> {t('auth.loggingIn')}</> : <>{t('auth.login')} <ArrowRight size={18} /></>}
        </button>
      </form>

      <Link className="auth-recovery-link" to="/forgot-password" state={{ username }}>
        {t('recovery.forgot')}
      </Link>

      <p className="auth-switch">
        {t('auth.noAccount')} <Link to="/register">{t('auth.createOne')}</Link>
      </p>
    </AuthLayout>
  )
}



