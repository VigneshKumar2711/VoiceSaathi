
import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mic, Mail, Lock, ArrowRight } from 'lucide-react'
import { login } from '../utils/auth'
import { useTheme } from '../context/ThemeContext'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()
  const { theme } = useTheme()
  const isLight = theme === 'light'

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const result = await login(email, password)

      if (!result.success) {
        setError(result.message)
        return
      }

      navigate('/dashboard', { replace: true })
    } catch {
      setError('Unable to sign in. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const fieldStyle = `w-full bg-transparent py-4 outline-none ${
    isLight ? 'text-slate-900 placeholder:text-slate-400' : 'text-white placeholder:text-slate-500'
  }`

  const labelStyle = `mb-2 block text-sm ${
    isLight ? 'text-slate-700' : 'text-slate-300'
  }`

  return (
    <section className="flex min-h-[80vh] items-center justify-center px-6 py-16">
      <div
        className={`w-full max-w-md rounded-3xl border p-8 shadow-2xl ${
          isLight
            ? 'border-slate-200 bg-white'
            : 'border-white/10 bg-white/5'
        }`}
      >
        <div className="text-center">
          <Mic size={38} className="mx-auto text-cyan-400" />

          <h1 className={`mt-5 text-3xl font-bold ${
            isLight ? 'text-slate-900' : 'text-white'
          }`}>
            Welcome Back
          </h1>

          <p className={`mt-3 text-sm ${
            isLight ? 'text-slate-500' : 'text-slate-400'
          }`}>
            Sign in to explore VoiceSaathi.
          </p>
        </div>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">
          <div>
            <label className={labelStyle}>Email address</label>

            <div className={`flex items-center gap-3 rounded-xl border px-4 ${
              isLight ? 'border-slate-200 bg-slate-50' : 'border-white/10 bg-slate-900'
            }`}>
              <Mail size={18} className="text-cyan-400" />

              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                className={fieldStyle}
              />
            </div>
          </div>

          <div>
            <label className={labelStyle}>Password</label>

            <div className={`flex items-center gap-3 rounded-xl border px-4 ${
              isLight ? 'border-slate-200 bg-slate-50' : 'border-white/10 bg-slate-900'
            }`}>
              <Lock size={18} className="text-cyan-400" />

              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                autoComplete="current-password"
                className={fieldStyle}
              />
            </div>
          </div>

          {error && (
            <p role="alert" className="rounded-xl bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 py-4 font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Signing in...' : 'Login'}
            {!loading && <ArrowRight size={18} />}
          </button>
        </form>

        <p className={`mt-6 text-center text-sm ${
          isLight ? 'text-slate-500' : 'text-slate-400'
        }`}>
          New here?{' '}
          <Link to="/signup" className="font-semibold text-cyan-500 hover:text-cyan-400">
            Create an account
          </Link>
        </p>

        <p className="mt-5 text-center text-xs text-amber-500">
          Prototype authentication only. Do not use real or sensitive passwords.
        </p>
      </div>
    </section>
  )
}

export default Login
