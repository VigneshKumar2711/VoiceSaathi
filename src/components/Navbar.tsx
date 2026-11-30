
import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import {
  Menu,
  X,
  Sun,
  Moon,
  UserCircle,
  LogOut,
  LayoutDashboard,
} from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { getCurrentUser, logout } from '../utils/auth'

const links = [
  { name: 'Home', path: '/' },
  { name: 'Assistant', path: '/assistant' },
  { name: 'Services', path: '/services' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const user = getCurrentUser()
  const navigate = useNavigate()

  const isLight = theme === 'light'

  const linkStyle = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition ${
      isActive
        ? 'text-cyan-400'
        : isLight
          ? 'text-slate-600 hover:text-cyan-600'
          : 'text-slate-300 hover:text-cyan-300'
    }`

  const handleLogout = () => {
    logout()
    setMenuOpen(false)
    navigate('/')
    window.location.reload()
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav
      className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-colors ${
        isLight
          ? 'border-slate-200 bg-white/90'
          : 'border-white/10 bg-slate-950/90'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-5 sm:py-4">
        <Link
          to="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-2.5 sm:gap-3"
        >
          <img
            src="/logo.png"
            alt="VoiceSaathi logo"
            className="h-12 w-12 shrink-0 rounded-xl object-contain sm:h-14 sm:w-14 lg:h-16 lg:w-16"
          />

          <span
            className={`whitespace-nowrap text-lg font-bold sm:text-xl lg:text-2xl ${
              isLight ? 'text-slate-900' : 'text-white'
            }`}
          >
            Voice<span className="text-cyan-400">Saathi</span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={linkStyle}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
            className={`rounded-xl border p-2.5 transition ${
              isLight
                ? 'border-slate-200 text-slate-700 hover:bg-slate-100'
                : 'border-white/10 text-slate-200 hover:bg-white/10'
            }`}
          >
            {isLight ? <Moon size={19} /> : <Sun size={19} />}
          </button>

          {user ? (
            <>
              <Link
                to="/dashboard"
                className={`flex items-center gap-2 text-sm font-medium ${
                  isLight ? 'text-slate-700' : 'text-slate-200'
                }`}
              >
                <UserCircle size={19} className="text-cyan-400" />
                <span className="max-w-28 truncate">{user.name}</span>
              </Link>

              <Link
                to="/dashboard"
                className="rounded-xl border border-cyan-400/30 px-4 py-2.5 text-sm font-semibold text-cyan-400 transition hover:bg-cyan-400/10"
              >
                Dashboard
              </Link>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
              >
                <LogOut size={16} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className={`text-sm font-semibold ${
                  isLight ? 'text-slate-700' : 'text-white'
                }`}
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className={`rounded-xl border p-2 ${
              isLight
                ? 'border-slate-200 text-slate-700'
                : 'border-white/10 text-white'
            }`}
          >
            {isLight ? <Moon size={19} /> : <Sun size={19} />}
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            className={`rounded-xl p-2 ${
              isLight ? 'text-slate-800' : 'text-white'
            }`}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          className={`border-t px-5 py-5 lg:hidden ${
            isLight
              ? 'border-slate-200 bg-white'
              : 'border-white/10 bg-slate-950'
          }`}
        >
          <div className="flex flex-col gap-5">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={closeMenu}
                className={linkStyle}
              >
                {link.name}
              </NavLink>
            ))}

            {user ? (
              <>
                <div
                  className={`flex items-center gap-2 border-t pt-4 text-sm ${
                    isLight
                      ? 'border-slate-200 text-slate-700'
                      : 'border-white/10 text-slate-200'
                  }`}
                >
                  <UserCircle className="text-cyan-400" size={20} />
                  {user.name}
                </div>

                <Link
                  to="/dashboard"
                  onClick={closeMenu}
                  className="flex items-center gap-2 font-semibold text-cyan-400"
                >
                  <LayoutDashboard size={18} />
                  Dashboard
                </Link>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-left text-sm font-semibold text-red-400"
                >
                  <LogOut size={17} />
                  Logout
                </button>
              </>
            ) : (
              <div className="flex gap-4 border-t border-white/10 pt-4">
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="font-semibold text-cyan-400"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  onClick={closeMenu}
                  className="font-semibold text-cyan-400"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
