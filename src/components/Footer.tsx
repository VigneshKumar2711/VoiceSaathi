
import { Link } from 'react-router-dom'
import {
  Mic,
  ShieldCheck,
  MessageCircle,
  ArrowUpRight,
} from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

function Footer() {
  const { theme } = useTheme()
  const isLight = theme === 'light'

  const headingStyle = isLight ? 'text-slate-900' : 'text-white'
  const textStyle = isLight ? 'text-slate-600' : 'text-slate-400'

  const linkStyle = `transition hover:text-cyan-500 ${textStyle}`

  return (
    <footer
      className={`border-t ${
        isLight
          ? 'border-slate-200 bg-white'
          : 'border-white/10 bg-slate-950'
      }`}
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-14 md:grid-cols-3">

        {/* Brand */}
        <div>
          <Link to="/" aria-label="VoiceSaathi home">
            <img
              src="/logo.png"
              alt="VoiceSaathi"
              className="h-14 w-auto object-contain"
            />
          </Link>

          <p className={`mt-5 max-w-sm text-sm leading-7 ${textStyle}`}>
            Your everyday AI companion for conversations, learning, writing
            and exploring ideas through voice-first interaction.
          </p>

          <div className="mt-5 flex items-center gap-2 text-sm font-medium text-cyan-500">
            <Mic size={17} />
            Your Voice. Your Access.
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className={`font-semibold ${headingStyle}`}>
            Explore VoiceSaathi
          </h3>

          <div className="mt-5 flex flex-col items-start gap-4 text-sm">
            <Link to="/" className={linkStyle}>Home</Link>
            <Link to="/assistant" className={linkStyle}>AI Assistant</Link>
            <Link to="/services" className={linkStyle}>Everyday Assistance</Link>
            <Link to="/about" className={linkStyle}>About Us</Link>
            <Link to="/contact" className={linkStyle}>Contact</Link>
          </div>
        </div>

        {/* Commitment */}
        <div>
          <h3 className={`font-semibold ${headingStyle}`}>
            Our Commitment
          </h3>

          <div className={`mt-5 flex items-center gap-3 text-sm ${textStyle}`}>
            <ShieldCheck size={20} className="shrink-0 text-cyan-500" />
            <span>Accessible and approachable technology</span>
          </div>

          <div className={`mt-4 flex items-center gap-3 text-sm ${textStyle}`}>
            <MessageCircle size={20} className="shrink-0 text-cyan-500" />
            <span>Natural conversational experiences</span>
          </div>

          <Link
            to="/assistant"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-500 transition hover:text-cyan-400"
          >
            Start a conversation
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      {/* Copyright */}
      <div
        className={`border-t px-6 py-6 text-center text-xs ${
          isLight
            ? 'border-slate-200 text-slate-500'
            : 'border-white/10 text-slate-500'
        }`}
      >
        © 2026 VoiceSaathi. Built for Bharat.

        <p className="mt-2">
          AI-generated information may not always be accurate. Verify important information independently.
        </p>

        <p className="mt-2">
          Prototype demonstration. No real-world transactions or government applications are submitted.
        </p>
      </div>
    </footer>
  )
}

export default Footer
