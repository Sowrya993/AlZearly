import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import i18n from '../i18n'
import { authApi, setUnauthorizedHandler } from '../services/api'

const AuthContext = createContext(null)

function readUser() {
  try { return JSON.parse(sessionStorage.getItem('user')) } catch { return null }
}

export function AuthProvider({ children }) {
  // The token lives in sessionStorage: it disappears when the browser tab is closed.
  const [token, setToken] = useState(() => sessionStorage.getItem('token'))
  const [user, setUser] = useState(readUser)

  const clear = useCallback(() => {
    sessionStorage.removeItem('token')
    sessionStorage.removeItem('user')
    setToken(null)
    setUser(null)
  }, [])

  const saveSession = useCallback(({ token: newToken, user: newUser }) => {
    sessionStorage.setItem('token', newToken)
    sessionStorage.setItem('user', JSON.stringify(newUser))
    setToken(newToken)
    setUser(newUser)
    if (newUser.language) i18n.changeLanguage(newUser.language)
  }, [])

  useEffect(() => { setUnauthorizedHandler(clear) }, [clear])

  // Refresh the user details once when the app opens with a saved token.
  useEffect(() => {
    if (!token) return
    authApi.me()
      .then(({ data }) => {
        setUser(data)
        sessionStorage.setItem('user', JSON.stringify(data))
      })
      .catch(() => {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const login = useCallback(async (username, password) => {
    const { data } = await authApi.login({ username, password })
    saveSession(data)
  }, [saveSession])

  const register = useCallback(async (form) => {
    const { data } = await authApi.register(form)
    saveSession(data)
  }, [saveSession])

  const logout = useCallback(async () => {
    try { await authApi.logout() } catch { /* token is removed locally anyway */ }
    clear()
  }, [clear])

  const changeLanguage = useCallback((lng) => {
    i18n.changeLanguage(lng)
    if (token) {
      authApi.setLanguage(lng).then(({ data }) => {
        setUser(data)
        sessionStorage.setItem('user', JSON.stringify(data))
      }).catch(() => {})
    }
  }, [token])

  const value = useMemo(
    () => ({ token, user, isLoggedIn: Boolean(token), login, register, logout, changeLanguage }),
    [token, user, login, register, logout, changeLanguage],
  )
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
