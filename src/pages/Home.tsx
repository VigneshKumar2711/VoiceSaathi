
import { Link } from 'react-router-dom'
import {
  Mic,
  ArrowRight,
  BookOpen,
  PenLine,
  CalendarDays,
  Lightbulb,
  ShieldCheck,
  MessageCircle,
  Sparkles,
  BrainCircuit,
  Globe,
} from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const features = [
  {
    icon: MessageCircle,
    title: 'Everyday Conversations',
    description:
      'Ask questions, explore topics and get helpful responses through natural AI conversations.',
  },
  {
    icon: BookOpen,
    title: 'Learning & Explanations',
    description:
      'Understand difficult concepts with simple explanations tailored to your questions.',
  },
  {
    icon: PenLine,
    title: 'Writing Assistance',
    description:
      'Draft messages, improve sentences and express your thoughts more clearly.',
  },
  {
    icon: CalendarDays,
    title: 'Daily Planning',
    description:
      'Organise everyday tasks, create simple plans and manage your priorities.',
  },
  {
    icon: Lightbulb,
    title: 'Ideas & Creativity',
    description:
      'Brainstorm ideas, explore possibilities and find inspiration for projects.',
  },
  {
    icon: Globe,
    title: 'General Knowledge',
    description:
      'Discover useful information and explore subjects from everyday life.',
  },
]

function Home() {
  const { theme } = useTheme()
  const isLight = theme === 'light'

  const headingStyle = isLight ? 'text-slate-900' : 'text-white'
  const textStyle = isLight ? 'text-slate-600' : 'text-slate-400'

  return (
    <div className="overflow-hidden">

      {/* Hero */}
      <section className="relative px-6 py-20 md:py-28">
        <div className="pointer-events-none absolute left-1/2 top-10 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[100px]" />

        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-500">
              <Sparkles size={16} />
              Your voice-first everyday AI companion
            </div>

            <h1 className={`text-4xl font-bold leading-tight tracking-tight md:text-6xl ${headingStyle}`}>
              Your world,
              <span className="block text-cyan-400">
                just a conversation away.
              </span>
            </h1>

            <p className={`mt-7 max-w-xl text-lg leading-8 ${textStyle}`}>
              Meet VoiceSaathi — an AI-powered voice assistant that helps
              you learn, write, plan and explore everyday questions through
              natural conversations.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/assistant"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-cyan-400 px-7 py-4 font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                <Mic size={20} />
                Talk to VoiceSaathi
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/services"
                className={`inline-flex items-center justify-center gap-2 rounded-xl border px-7 py-4 font-semibold transition hover:border-cyan-400/50 hover:text-cyan-500 ${
                  isLight
                    ? 'border-slate-300 text-slate-800'
                    : 'border-white/15 text-white'
                }`}
              >
                Explore Capabilities
              </Link>
            </div>

            <div className={`mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm ${textStyle}`}>
              <span className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-cyan-400" />
                Privacy-conscious prototype
              </span>

              <span className="flex items-center gap-2">
                <BrainCircuit size={16} className="text-cyan-400" />
                Gemini-powered AI
              </span>
            </div>
          </div>

          {/* Assistant Preview */}
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-cyan-400/10 blur-3xl" />

            <div className={`relative rounded-3xl border p-7 shadow-2xl md:p-10 ${
              isLight
                ? 'border-slate-200 bg-white'
                : 'border-white/10 bg-slate-900/90'
            }`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-sm ${textStyle}`}>
                    Your AI companion
                  </p>

                  <h2 className={`mt-1 text-xl font-semibold ${headingStyle}`}>
                    Hello! How can I help?
                  </h2>
                </div>

                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-500">
                  Voice First
                </span>
              </div>

              <div className="my-12 flex items-center justify-center">
                <div className="flex h-36 w-36 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 shadow-[0_0_70px_rgba(34,211,238,0.12)]">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-cyan-400 text-slate-950">
                    <Mic size={42} />
                  </div>
                </div>
              </div>

              <div className={`rounded-2xl border p-5 ${
                isLight
                  ? 'border-slate-200 bg-slate-50'
                  : 'border-white/10 bg-slate-950'
              }`}>
                <p className="text-xs font-medium uppercase tracking-wider text-cyan-500">
                  VoiceSaathi
                </p>

                <p className={`mt-2 leading-7 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                  Ask me anything. I can help you learn something new,
                  write a message or plan your day.
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {['Learn something', 'Write a message', 'Plan my day'].map((item) => (
                  <span
                    key={item}
                    className={`rounded-lg border px-3 py-2 text-xs ${
                      isLight
                        ? 'border-slate-200 bg-slate-50 text-slate-600'
                        : 'border-white/10 text-slate-400'
                    }`}
                  >
                    {item}
                  </span>
                ))}
              </div>

              <p className={`mt-5 text-center text-xs ${textStyle}`}>
                Preview of the VoiceSaathi experience
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className={`border-y px-6 py-20 ${
        isLight
          ? 'border-slate-200 bg-slate-100/70'
          : 'border-white/10 bg-white/[0.02]'
      }`}>
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-cyan-500">
              Explore the possibilities
            </p>

            <h2 className={`mt-4 text-3xl font-bold md:text-4xl ${headingStyle}`}>
              One voice. Many possibilities.
            </h2>

            <p className={`mt-4 leading-7 ${textStyle}`}>
              A conversational AI companion for the things you do,
              learn and explore every day.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon

              return (
                <div
                  key={feature.title}
                  className={`rounded-2xl border p-6 transition hover:-translate-y-1 hover:border-cyan-400/30 ${
                    isLight
                      ? 'border-slate-200 bg-white shadow-sm'
                      : 'border-white/10 bg-slate-900/70'
                  }`}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-500">
                    <Icon size={24} />
                  </div>

                  <h3 className={`mt-5 text-lg font-semibold ${headingStyle}`}>
                    {feature.title}
                  </h3>

                  <p className={`mt-3 text-sm leading-7 ${textStyle}`}>
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Voice capability */}
      <section className="px-6 py-16">
        <div className="mx-auto grid max-w-6xl gap-8 rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950 p-8 md:grid-cols-2 md:items-center md:p-12">

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-cyan-300">
              Built around your voice
            </p>

            <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
              Less typing.
              <span className="block text-cyan-300">
                More conversation.
              </span>
            </h2>

            <p className="mt-5 leading-8 text-slate-300">
              Speak your question using the microphone and receive an
              AI-generated response with spoken output in supported
              browser environments.
            </p>

            <p className="mt-4 text-xs leading-6 text-slate-400">
              English voice input is currently verified in our tested browser
              setup. Additional language support is a future development goal.
            </p>
          </div>

          <div className="flex items-center justify-center">
            <div className="flex h-44 w-44 items-center justify-center rounded-full border border-cyan-300/30 bg-cyan-400/10 shadow-[0_0_80px_rgba(34,211,238,0.15)]">
              <Mic size={76} className="text-cyan-300" />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-5xl rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 to-blue-500/5 px-7 py-12 text-center md:px-12">
          <h2 className={`text-3xl font-bold md:text-4xl ${headingStyle}`}>
            Your voice deserves to be heard.
          </h2>

          <p className={`mx-auto mt-5 max-w-2xl leading-7 ${textStyle}`}>
            Start exploring a simpler, more conversational way to interact
            with everyday information and ideas.
          </p>

          <Link
            to="/assistant"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-7 py-4 font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            Start a Conversation
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
