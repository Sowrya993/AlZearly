// All calls to the Django backend are kept in this one file.
import axios from 'axios'

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api', timeout: 15000 })

api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('token')
  if (token) config.headers.Authorization = `Token ${token}`
  return config
})

// If the token is missing or wrong, Django replies 401: go back to the login page.
let onUnauthorized = () => {}
export const setUnauthorizedHandler = (fn) => { onUnauthorized = fn }

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) onUnauthorized()
    return Promise.reject(err)
  },
)

/** Turn a Django error into a translation key under "errors.*". */
export function errorKey(err) {
  if (!err.response) return 'network'
  const data = err.response.data || {}
  if (typeof data.detail === 'string') return data.detail
  for (const value of Object.values(data)) {
    const code = Array.isArray(value) ? value[0] : value
    if (typeof code === 'string') return code
  }
  return 'generic'
}

export const authApi = {
  register: (data) => api.post('/auth/register/', data),
  login: (data) => api.post('/auth/login/', data),
  logout: () => api.post('/auth/logout/'),
  me: () => api.get('/auth/me/'),
  setLanguage: (language) => api.patch('/auth/language/', { language }),
  setRecoveryEmail: (data) => api.patch('/auth/recovery-email/', data),
  requestReset: (data) => api.post('/auth/password-reset/', data),
  confirmReset: (data) => api.post('/auth/password-reset/confirm/', data),
}

export const testsApi = {
  list: () => api.get('/tests/'),
  detail: (id) => api.get(`/tests/${id}/`),
  click: (id) => api.post(`/tests/${id}/click/`),
}

export default api
