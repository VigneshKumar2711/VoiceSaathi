
import { Navigate, Routes, Route } from 'react-router-dom'

import { ThemeProvider } from './context/ThemeContext'
import { getCurrentUser } from './utils/auth'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import Services from './pages/Services'
import About from './pages/About'
import Contact from './pages/Contact'
import Assistant from './pages/Assistant'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'

function ProtectedDashboard() {
  const user = getCurrentUser()

  return user ? <Dashboard /> : <Navigate to="/login" replace />
}

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-slate-950 text-white transition-colors duration-300">
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/assistant" element={<Assistant />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/dashboard" element={<ProtectedDashboard />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </ThemeProvider>
  )
}

export default App
