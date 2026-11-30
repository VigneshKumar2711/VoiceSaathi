
import {
  Info,
  Mic,
  BrainCircuit,
  Users,
  Target,
  Code2,
  Sparkles,
  ArrowRight,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

function About() {
  const { theme } = useTheme()
  const isLight = theme === 'light'

  const headingStyle = isLight ? 'text-slate-900' : 'text-white'
  const textStyle = isLight ? 'text-slate-600' : 'text-slate-400'

  const principles = [
    {
      icon: Mic,
      title: 'Voice First',
      description:
        'Interact naturally through speech instead of depending entirely on typing.',
    },
    {
      icon: BrainCircuit,
      title: 'AI Powered',
      description:
        'Use Gemini-powered conversations to explore questions and everyday topics.',
    },
    {
      icon: Users,
      title: 'Designed for Everyone',
      description:
        'Make everyday digital interactions more approachable for people with different levels of digital confidence.',
    },
  ]

  const technologies = [
    'React',
    'TypeScript',
    'Tailwind CSS',
    'Node.js',
    'Express',
    'Gemini API',
    'Web Speech API',
  ]

  return (
    <section className="min-h-[80vh] px-6 py-16">
      <div className="mx-auto max-w-6xl">

        {/* Hero */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto inline-flex rounded-2xl bg-cyan-400/10 p-4 text-cyan-400">
            <Info size={36} />
          </div>

          <p className="mt-6 text-sm font-semibold tracking-widest text-cyan-500">
            GET TO KNOW US
          </p>

          <h1 className={`mt-3 text-4xl font-bold md:text-5xl ${headingStyle}`}>
            About <span className="text-cyan-400">VoiceSaathi</span>
          </h1>

          <p className={`mt-6 text-lg leading-8 ${textStyle}`}>
            Your Voice. Your Access.
          </p>

          <p className={`mt-4 leading-8 ${textStyle}`}>
            VoiceSaathi is a voice-first everyday AI assistant built to make
            information, learning and digital conversations easier to access.
            We believe interacting with technology should feel as natural as
            having a conversation.
          </p>
        </div>

        {/* Problem and Solution */}
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <div className={`rounded-3xl border p-8 ${
            isLight
              ? 'border-slate-200 bg-white shadow-sm'
              : 'border-white/10 bg-white/5'
          }`}>
            <div className="inline-flex rounded-xl bg-amber-400/10 p-3 text-amber-500">
              <Target size={27} />
            </div>

            <h2 className={`mt-5 text-2xl font-bold ${headingStyle}`}>
              The Problem
            </h2>

            <p className={`mt-4 leading-8 ${textStyle}`}>
              Many people find digital interactions difficult because of
              typing barriers, unfamiliar interfaces, language preferences
              and limited digital confidence. Traditional text-based
              interfaces can create unnecessary friction.
            </p>
          </div>

          <div className={`rounded-3xl border p-8 ${
            isLight
              ? 'border-slate-200 bg-white shadow-sm'
              : 'border-white/10 bg-white/5'
          }`}>
            <div className="inline-flex rounded-xl bg-cyan-400/10 p-3 text-cyan-400">
              <Sparkles size={27} />
            </div>

            <h2 className={`mt-5 text-2xl font-bold ${headingStyle}`}>
              Our Solution
            </h2>

            <p className={`mt-4 leading-8 ${textStyle}`}>
              VoiceSaathi brings voice interaction and conversational AI
              together. Users can speak their questions, receive AI-generated
              responses and listen to spoken replies in supported browser
              environments.
            </p>
          </div>
        </div>

        {/* Principles */}
        <div className="mt-16">
          <div className="text-center">
            <h2 className={`text-3xl font-bold ${headingStyle}`}>
              What We Believe In
            </h2>

            <p className={`mt-3 ${textStyle}`}>
              Three principles guide the VoiceSaathi experience.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {principles.map((item) => {
              const Icon = item.icon

              return (
                <div
                  key={item.title}
                  className={`rounded-2xl border p-7 text-center ${
                    isLight
                      ? 'border-slate-200 bg-white shadow-sm'
                      : 'border-white/10 bg-white/5'
                  }`}
                >
                  <Icon size={32} className="mx-auto text-cyan-400" />

                  <h3 className={`mt-5 text-lg font-semibold ${headingStyle}`}>
                    {item.title}
                  </h3>

                  <p className={`mt-3 text-sm leading-7 ${textStyle}`}>
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Technology */}
        <div className={`mt-16 rounded-3xl border p-8 md:p-10 ${
          isLight
            ? 'border-slate-200 bg-white'
            : 'border-white/10 bg-white/5'
        }`}>
          <div className="flex items-center gap-3">
            <Code2 size={28} className="text-cyan-400" />

            <h2 className={`text-2xl font-bold ${headingStyle}`}>
              Technology Behind VoiceSaathi
            </h2>
          </div>

          <p className={`mt-4 leading-7 ${textStyle}`}>
            Our prototype combines a modern web interface, a backend API,
            generative AI and browser speech capabilities.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {technologies.map((technology) => (
              <span
                key={technology}
                className={`rounded-xl border px-4 py-2 text-sm font-medium ${
                  isLight
                    ? 'border-slate-200 bg-slate-50 text-slate-700'
                    : 'border-white/10 bg-slate-900 text-slate-300'
                }`}
              >
                {technology}
              </span>
            ))}
          </div>

          <p className={`mt-5 text-xs leading-6 ${textStyle}`}>
            Voice input currently verified in English in our tested browser
            setup. Speech recognition and available voices vary by browser
            and device. Additional language support is a future development
            goal.
          </p>
        </div>

        {/* Vision CTA */}
        <div className="mt-16 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950 px-7 py-12 text-center">
          <h2 className="text-3xl font-bold text-white">
            A More Conversational Digital Experience
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-300">
            Our vision is to make everyday interactions with technology
            simpler, more approachable and more inclusive.
          </p>

          <Link
            to="/assistant"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-7 py-4 font-bold text-slate-950 transition hover:bg-cyan-300"
          >
            Explore VoiceSaathi
            <ArrowRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  )
}

export default About
