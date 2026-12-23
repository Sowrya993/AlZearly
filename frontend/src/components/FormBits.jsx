import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

export function Field({ label, icon: Icon, id, children, hint }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="input-wrap">
        {Icon && <Icon size={18} className="input-icon" aria-hidden="true" />}
        {children}
      </div>
      {hint}
    </div>
  )
}

export function PasswordInput({ id, value, onChange, placeholder, autoComplete, required }) {
  const { t } = useTranslation()
  const [show, setShow] = useState(false)
  return (
    <>
      <input id={id} type={show ? 'text' : 'password'} value={value} onChange={onChange}
        placeholder={placeholder} autoComplete={autoComplete} required={required} />
      <button type="button" className="eye-btn" onClick={() => setShow((s) => !s)}
        aria-label={show ? t('auth.hide') : t('auth.show')} title={show ? t('auth.hide') : t('auth.show')}>
        {show ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </>
  )
}

export function ErrorAlert({ code }) {
  const { t } = useTranslation()
  return (
    <AnimatePresence>
      {code && (
        <motion.div key={code} className="alert" role="alert"
          initial={{ opacity: 0, height: 0, x: 0 }}
          animate={{ opacity: 1, height: 'auto', x: [0, -8, 8, -5, 5, 0] }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.45 }}>
          <AlertCircle size={18} />
          <span>{t(`errors.${code}`, { defaultValue: t('errors.generic') })}</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function Spinner() {
  return <span className="spinner" aria-hidden="true" />
}
