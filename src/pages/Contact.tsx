
import { useState, type FormEvent } from 'react'
import {
  Mail,
  MessageCircle,
  Send,
  Mic,
  Sparkles,
  CheckCircle2,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const { theme } = useTheme()
  const isLight = theme === 'light'

  const headingStyle = isLight ? 'text-slate-900' : 'text-white'
  const textStyle = isLight ? 'text-slate-600' : 'text-slate-400'

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    setSubmitted(true)
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <section className="min-h-[80vh] px-6 py-16">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto inline-flex rounded-2xl bg-cyan-400/10 p-4 text-cyan-400">
            <MessageCircle size={36} />
          </div>

          <p className="mt-6 text-sm font-semibold tracking-widest text-cyan-500">
            WE WOULD LOVE TO HEAR FROM YOU
          </p>

          <h1 className={`mt-3 text-4xl font-bold md:text-5xl ${headingStyle}`}>
            Get in <span className="text-cyan-400">Touch</span>
          </h1>

          <p className={`mt-5 leading-8 ${textStyle}`}>
            Have feedback, suggestions or ideas to make VoiceSaathi better?
            Your thoughts can help us build a more accessible conversational experience.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">

          {/* Information */}
          <div className="flex flex-col gap-6">
            <div className={`rounded-3xl border p-8 ${
              isLight
                ? 'border-slate-200 bg-white shadow-sm'
                : 'border-white/10 bg-white/5'
            }`}>
              <div className="inline-flex rounded-xl bg-cyan-400/10 p-3 text-cyan-400">
                <Mic size={30} />
              </div>

              <h2 className={`mt-6 text-2xl font-bold ${headingStyle}`}>
                Let's make technology more accessible.
              </h2>

              <p className={`mt-4 leading-8 ${textStyle}`}>
                VoiceSaathi explores how voice interaction and conversational
                AI can make everyday information and digital experiences easier
                to approach.
              </p>

              <div className={`mt-8 flex items-center gap-3 rounded-xl border p-4 ${
                isLight
                  ? 'border-slate-200 bg-slate-50'
                  : 'border-white/10 bg-slate-900/70'
              }`}>
                <Mail size={21} className="text-cyan-400" />

                <div>
                  <p className={`text-sm font-semibold ${headingStyle}`}>
                    Share your feedback
                  </p>
                  <p className={`mt-1 text-xs ${textStyle}`}>
                    Use the feedback form on this page.
                  </p>
                </div>
              </div>
            </div>

            <div className={`rounded-3xl border p-7 ${
              isLight
                ? 'border-slate-200 bg-white'
                : 'border-white/10 bg-white/5'
            }`}>
              <div className="flex items-center gap-3">
                <Sparkles size={23} className="text-cyan-400" />
                <h3 className={`font-semibold ${headingStyle}`}>
                  Want to try VoiceSaathi?
                </h3>
              </div>

              <p className={`mt-3 text-sm leading-7 ${textStyle}`}>
                Start a conversation and explore the everyday AI assistant.
              </p>

              <Link
                to="/assistant"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-500 hover:text-cyan-400"
              >
                Talk to VoiceSaathi
                <Send size={16} />
              </Link>
            </div>
          </div>

          {/* Feedback Form */}
          <form
            onSubmit={handleSubmit}
            className={`rounded-3xl border p-8 ${
              isLight
                ? 'border-slate-200 bg-white shadow-sm'
                : 'border-white/10 bg-white/5'
            }`}
          >
            <h2 className={`text-2xl font-bold ${headingStyle}`}>
              Send Feedback
            </h2>

            <p className={`mt-2 text-sm ${textStyle}`}>
              Tell us what you think about VoiceSaathi.
            </p>

            <label className={`mb-2 mt-7 block text-sm font-medium ${headingStyle}`}>
              Your name
            </label>

            <input
              required
              value={name}
              onChange={(event) => {
                setName(event.target.value)
                setSubmitted(false)
              }}
              autoComplete="name"
              placeholder="Enter your name"
              className={`w-full rounded-xl border p-4 outline-none transition focus:border-cyan-400 ${
                isLight
                  ? 'border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400'
                  : 'border-white/10 bg-slate-900 text-white placeholder:text-slate-500'
              }`}
            />

            <label className={`mb-2 mt-5 block text-sm font-medium ${headingStyle}`}>
              Email address
            </label>

            <input
              type="email"
              required
              value={email}
              onChange={(event) => {
                setEmail(event.target.value)
                setSubmitted(false)
              }}
              autoComplete="email"
              placeholder="you@example.com"
              className={`w-full rounded-xl border p-4 outline-none transition focus:border-cyan-400 ${
                isLight
                  ? 'border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400'
                  : 'border-white/10 bg-slate-900 text-white placeholder:text-slate-500'
              }`}
            />

            <label className={`mb-2 mt-5 block text-sm font-medium ${headingStyle}`}>
              Your message
            </label>

            <textarea
              required
              rows={5}
              value={message}
              onChange={(event) => {
                setMessage(event.target.value)
                setSubmitted(false)
              }}
              placeholder="Share your feedback or suggestions..."
              className={`w-full resize-none rounded-xl border p-4 outline-none transition focus:border-cyan-400 ${
                isLight
                  ? 'border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400'
                  : 'border-white/10 bg-slate-900 text-white placeholder:text-slate-500'
              }`}
            />

            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 py-4 font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Submit Feedback
              <Send size={18} />
            </button>

            {submitted && (
              <div
                role="status"
                className="mt-5 flex items-center gap-2 rounded-xl bg-cyan-400/10 p-4 text-sm text-cyan-500"
              >
                <CheckCircle2 size={19} />
                Thank you! Your demo feedback was acknowledged locally.
              </div>
            )}

            <p className={`mt-4 text-center text-xs leading-5 ${textStyle}`}>
              Prototype only. This form does not send or store your information
              on a server.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
