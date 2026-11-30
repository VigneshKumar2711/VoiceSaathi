
import {
  MessageCircle,
  BookOpen,
  PenLine,
  CalendarDays,
  Lightbulb,
  Globe,
  ArrowRight,
  Sparkles,
  Mic,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

const services = [
  {
    title: 'Everyday Conversations',
    description:
      'Ask questions, discuss everyday topics and get helpful responses through natural conversations.',
    examples: ['Ask a question', 'Explore a topic', 'Get a simple explanation'],
    icon: MessageCircle,
  },
  {
    title: 'Learning & Explanations',
    description:
      'Understand difficult concepts, learn new subjects and explore topics at your own pace.',
    examples: ['Explain a concept', 'Learn something new', 'Understand a topic'],
    icon: BookOpen,
  },
  {
    title: 'Writing & Communication',
    description:
      'Get assistance with messages, emails, sentence improvements and expressing your thoughts.',
    examples: ['Draft a message', 'Improve a sentence', 'Write an email'],
    icon: PenLine,
  },
  {
    title: 'Daily Planning',
    description:
      'Organise everyday tasks, create simple plans and think through your daily priorities.',
    examples: ['Plan my day', 'Create a task list', 'Organise my schedule'],
    icon: CalendarDays,
  },
  {
    title: 'Ideas & Creativity',
    description:
      'Brainstorm ideas, explore creative possibilities and get inspiration for personal projects.',
    examples: ['Brainstorm ideas', 'Suggest a project', 'Explore possibilities'],
    icon: Lightbulb,
  },
  {
    title: 'General Knowledge',
    description:
      'Explore general information, discover interesting facts and learn about the world around you.',
    examples: ['Ask general questions', 'Explore a subject', 'Discover useful facts'],
    icon: Globe,
  },
]

function Services() {
  const { theme } = useTheme()
  const isLight = theme === 'light'

  const headingStyle = isLight ? 'text-slate-900' : 'text-white'
  const descriptionStyle = isLight ? 'text-slate-600' : 'text-slate-400'

  return (
    <section className="min-h-[80vh] px-6 py-16">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto inline-flex rounded-2xl bg-cyan-400/10 p-4 text-cyan-400">
            <Sparkles size={35} />
          </div>

          <p className="mt-6 text-sm font-semibold tracking-widest text-cyan-500">
            EXPLORE WHAT YOU CAN DO
          </p>

          <h1 className={`mt-3 text-4xl font-bold md:text-5xl ${headingStyle}`}>
            Everyday Assistance,
            <span className="text-cyan-400"> Made Simple.</span>
          </h1>

          <p className={`mt-5 leading-8 ${descriptionStyle}`}>
            From learning and writing to everyday questions and creative ideas,
            VoiceSaathi helps you explore more through AI-powered conversations.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon

            return (
              <article
                key={service.title}
                className={`group rounded-3xl border p-7 transition duration-300 hover:-translate-y-1 ${
                  isLight
                    ? 'border-slate-200 bg-white shadow-sm hover:shadow-xl'
                    : 'border-white/10 bg-white/5 hover:border-cyan-400/30 hover:bg-white/[0.07]'
                }`}
              >
                <div className="inline-flex rounded-2xl bg-cyan-400/10 p-3 text-cyan-400 transition group-hover:bg-cyan-400/20">
                  <Icon size={27} />
                </div>

                <h2 className={`mt-6 text-xl font-semibold ${headingStyle}`}>
                  {service.title}
                </h2>

                <p className={`mt-3 text-sm leading-7 ${descriptionStyle}`}>
                  {service.description}
                </p>

                <div className="mt-5 space-y-2">
                  {service.examples.map((example) => (
                    <div
                      key={example}
                      className={`flex items-center gap-2 text-sm ${descriptionStyle}`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                      {example}
                    </div>
                  ))}
                </div>

                <Link
                  to="/assistant"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-cyan-500 transition group-hover:gap-3"
                >
                  Try with VoiceSaathi
                  <ArrowRight size={17} />
                </Link>
              </article>
            )
          })}
        </div>

        {/* CTA */}
        <div className="mt-16 rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950 px-7 py-12 text-center">
          <div className="mx-auto inline-flex rounded-2xl bg-cyan-400/10 p-3 text-cyan-300">
            <Mic size={30} />
          </div>

          <h2 className="mt-5 text-3xl font-bold text-white">
            Ready to start a conversation?
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-300">
            Choose a topic, ask a question and let VoiceSaathi help you explore
            the possibilities.
          </p>

          <Link
            to="/assistant"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-7 py-4 font-bold text-slate-950 transition hover:bg-cyan-300"
          >
            Talk to VoiceSaathi
            <ArrowRight size={18} />
          </Link>
        </div>

        <p className={`mt-8 text-center text-xs ${descriptionStyle}`}>
          AI-generated information may not always be accurate. Verify important information independently.
        </p>
      </div>
    </section>
  )
}

export default Services
