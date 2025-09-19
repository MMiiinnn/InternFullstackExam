
import './App.css'
// import ContextProvider from './context/contextProvider'
import { Routes, Route } from 'react-router-dom'

import ConfirmEmail from './pages/ConfirmEmail'
import LoginPage from './pages/LoginPage'
import SignUp from './pages/SignUp'
import Dashboard from './pages/Dashboard'

function App() {

  return (
    <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/confirm-email" element={<ConfirmEmail />} />
        <Route path="/sign-up" element={<SignUp />} />
    </Routes>
  )
}

export default App
