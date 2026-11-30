
import {
  MessageCircle,
  Sparkles,
  BookOpen,
  PenLine,
  Lightbulb,
  UserCircle,
  ArrowRight,
  Mic,
  ShieldCheck,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { getCurrentUser } from '../utils/auth'
import { useTheme } from '../context/ThemeContext'

function Dashboard() {
  const user = getCurrentUser()
  const { theme } = useTheme()
  const isLight = theme === 'light'

  const cardStyle = `rounded-2xl border p-6 transition duration-300 hover:-translate-y-1 ${
    isLight
      ? 'border-slate-200 bg-white shadow-sm hover:shadow-lg'
      : 'border-white/10 bg-white/5 hover:border-cyan-400/30'
  }`

  const textStyle = isLight ? 'text-slate-600' : 'text-slate-400'
  const headingStyle = isLight ? 'text-slate-900' : 'text-white'

  const features = [
    {
      title: 'Everyday Conversations',
      description: 'Ask questions, explore ideas and get helpful explanations through natural conversations.',
      icon: MessageCircle,
    },
    {
      title: 'Learning & Knowledge',
      description: 'Understand concepts, explore new topics and learn something useful every day.',
      icon: BookOpen,
    },
    {
      title: 'Writing Assistance',
      description: 'Get help drafting messages, improving sentences and expressing your ideas.',
      icon: PenLine,
    },
    {
      title: 'Ideas & Creativity',
      description: 'Brainstorm ideas, discover possibilities and get inspiration for your next task.',
      icon: Lightbulb,
    },
  ]

  return (
    <section className="min-h-[75vh] px-6 py-16">
      <div className="mx-auto max-w-6xl">

        {/* Welcome */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold tracking-widest text-cyan-500">
              YOUR WORKSPACE
            </p>

            <h1 className={`mt-3 text-3xl font-bold md:text-4xl ${headingStyle}`}>
              Welcome back,{' '}
              <span className="text-cyan-400">
                {user?.name || 'Friend'}
              </span>
              !
            </h1>

            <p className={`mt-4 ${textStyle}`}>
              Your voice, your ideas, your everyday AI companion.
            </p>
          </div>

          <div className={`flex items-center gap-3 rounded-2xl border p-4 ${
            isLight
              ? 'border-slate-200 bg-white'
              : 'border-white/10 bg-white/5'
          }`}>
            <UserCircle size={34} className="text-cyan-400" />

            <div>
              <p className={`font-semibold ${headingStyle}`}>
                {user?.name || 'VoiceSaathi User'}
              </p>
              <p className={`text-sm ${textStyle}`}>
                {user?.email || 'Welcome to VoiceSaathi'}
              </p>
            </div>
          </div>
        </div>

        {/* Main Assistant Banner */}
        <div className="relative mt-10 overflow-hidden rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950 p-8 md:p-10">
          <div className="relative z-10 max-w-2xl">
            <div className="flex items-center gap-2 text-cyan-300">
              <Sparkles size={20} />
              <span className="text-sm font-semibold">
                YOUR AI COMPANION
              </span>
            </div>

            <h2 className="mt-5 text-3xl font-bold text-white md:text-4xl">
              What would you like to explore today?
            </h2>

            <p className="mt-4 leading-7 text-slate-300">
              Ask questions, learn something new, get writing help or simply
              have a conversation with VoiceSaathi.
            </p>

            <Link
              to="/assistant"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-6 py-3.5 font-bold text-slate-950 transition hover:bg-cyan-300"
            >
              <Mic size={19} />
              Start Talking
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="pointer-events-none absolute -right-10 -top-16 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />
        </div>

        {/* Everyday Capabilities */}
        <div className="mt-14">
          <div>
            <h2 className={`text-2xl font-bold ${headingStyle}`}>
              Explore Everyday Assistance
            </h2>
            <p className={`mt-2 ${textStyle}`}>
              Discover the different ways VoiceSaathi can help.
            </p>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon

              return (
                <div key={feature.title} className={cardStyle}>
                  <div className="inline-flex rounded-xl bg-cyan-400/10 p-3 text-cyan-400">
                    <Icon size={25} />
                  </div>

                  <h3 className={`mt-5 text-lg font-semibold ${headingStyle}`}>
                    {feature.title}
                  </h3>

                  <p className={`mt-3 text-sm leading-6 ${textStyle}`}>
                    {feature.description}
                  </p>

                  <Link
                    to="/assistant"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-500"
                  >
                    Try it <ArrowRight size={15} />
                  </Link>
                </div>
              )
            })}
          </div>
        </div>

        {/* Voice Status */}
        <div className={`mt-10 flex flex-col gap-4 rounded-2xl border p-6 sm:flex-row sm:items-center sm:justify-between ${
          isLight
            ? 'border-slate-200 bg-white'
            : 'border-white/10 bg-white/5'
        }`}>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-400">
              <Mic size={24} />
            </div>

            <div>
              <h3 className={`font-semibold ${headingStyle}`}>
                Voice Interaction
              </h3>
              <p className={`mt-1 text-sm ${textStyle}`}>
                English voice input and spoken responses are currently supported in the tested browser setup.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-cyan-500">
            <ShieldCheck size={18} />
            Prototype
          </div>
        </div>

        {/* Footer Note */}
        <p className={`mt-8 text-center text-xs ${textStyle}`}>
          VoiceSaathi is an AI-powered prototype. Responses may require verification.
        </p>

      </div>
    </section>
  )
}

export default Dashboard
