
import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { User, Mail, Lock, Mic, ArrowRight } from 'lucide-react'
import { signup } from '../utils/auth'
import { useTheme } from '../context/ThemeContext'

function Signup() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()
  const { theme } = useTheme()
  const isLight = theme === 'light'

  const handleSignup = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')

    if (!name.trim() || !email.trim() || password.length < 6) {
      setError('Please enter valid details. Password must be at least 6 characters.')
      return
    }

    setLoading(true)

    try {
      const result = await signup(name, email, password)

      if (!result.success) {
        setError(result.message)
        return
      }

      navigate('/dashboard', { replace: true })
    } catch {
      setError('Unable to create your account. Please try again.')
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
            Join VoiceSaathi
          </h1>

          <p className={`mt-3 text-sm ${
            isLight ? 'text-slate-500' : 'text-slate-400'
          }`}>
            Create your VoiceSaathi account.
          </p>
        </div>

        <form onSubmit={handleSignup} className="mt-8 space-y-5">
          <div>
            <label className={labelStyle}>Full name</label>

            <div className={`flex items-center gap-3 rounded-xl border px-4 ${
              isLight ? 'border-slate-200 bg-slate-50' : 'border-white/10 bg-slate-900'
            }`}>
              <User size={18} className="text-cyan-400" />

              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className={fieldStyle}
                autoComplete="name"
              />
            </div>
          </div>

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
                className={fieldStyle}
                autoComplete="email"
              />
            </div>
          </div>

          <div>
            <label className={labelStyle}>
              Password (minimum 6 characters)
            </label>

            <div className={`flex items-center gap-3 rounded-xl border px-4 ${
              isLight ? 'border-slate-200 bg-slate-50' : 'border-white/10 bg-slate-900'
            }`}>
              <Lock size={18} className="text-cyan-400" />

              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create password"
                className={fieldStyle}
                autoComplete="new-password"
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
            {loading ? 'Creating account...' : 'Create Account'}
            {!loading && <ArrowRight size={18} />}
          </button>
        </form>

        <p className={`mt-6 text-center text-sm ${
          isLight ? 'text-slate-500' : 'text-slate-400'
        }`}>
          Already registered?{' '}
          <Link to="/login" className="font-semibold text-cyan-500 hover:text-cyan-400">
            Login
          </Link>
        </p>

        <p className="mt-5 text-center text-xs text-amber-500">
          Prototype authentication: account data is stored locally in this browser. Do not use real or sensitive passwords.
        </p>
      </div>
    </section>
  )
}

export default Signup
