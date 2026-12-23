import { AnimatePresence } from 'framer-motion'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Layout from './components/Layout'
import Login from './pages/Login'
import Register from './pages/Register'
import About from './pages/About'
import Tests from './pages/Tests'
import TestDetail from './pages/TestDetail'
import PasswordRecovery from './pages/PasswordRecovery'
import ComingSoon from './pages/ComingSoon'

function Protected({ children }) {
  const { isLoggedIn } = useAuth()
  const location = useLocation()
  return isLoggedIn ? children : <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />
}

function GuestOnly({ children }) {
  const { isLoggedIn } = useAuth()
  return isLoggedIn ? <Navigate to="/about" replace /> : children
}

function Entry() {
  const { isLoggedIn } = useAuth()
  return <Navigate to={isLoggedIn ? "/about" : "/register"} replace />
}

export default function App() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={['/login', '/register', '/forgot-password', '/reset-password'].includes(location.pathname) ? location.pathname : 'app'}>
        <Route path="/login" element={<GuestOnly><Login /></GuestOnly>} />
        <Route path="/register" element={<GuestOnly><Register /></GuestOnly>} />
        <Route path="/forgot-password" element={<PasswordRecovery />} />
        <Route path="/reset-password" element={<Navigate to="/forgot-password" replace />} />
        <Route element={<Protected><Layout /></Protected>}>
          <Route path="/about" element={<About />} />
          <Route path="/tests" element={<Tests />} />
          <Route path="/tests/:id" element={<TestDetail />} />
          <Route path="/account/password" element={<PasswordRecovery mode="change" />} />
          <Route path="/account/recovery" element={<Navigate to="/account/password" replace />} />
          <Route path="/prediction" element={<ComingSoon page="prediction" />} />
          <Route path="/hospitals" element={<ComingSoon page="hospitals" />} />
          <Route path="/history" element={<ComingSoon page="history" />} />
        </Route>
        <Route path="*" element={<Entry />} />
      </Routes>
    </AnimatePresence>
  )
}

