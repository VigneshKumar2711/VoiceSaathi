
import { useState } from 'react'
import {
  Mic,
  Send,
  Volume2,
  Sparkles,
  User,
  Bot,
  RotateCcw,
  MessageCircle,
  AudioLines,
} from 'lucide-react'

type Message = {
  role: 'user' | 'assistant'
  text: string
  mode?: 'gemini' | 'fallback' | 'unavailable' | 'error'
}

type SpeechRecognitionAlternativeLike = {
  transcript: string
}

type SpeechRecognitionResultLike = ArrayLike<SpeechRecognitionAlternativeLike>

type SpeechRecognitionResultEvent = {
  results: ArrayLike<SpeechRecognitionResultLike>
}

type SpeechRecognitionErrorEvent = {
  error: string
}

type SpeechRecognitionInstance = {
  lang: string
  continuous: boolean
  interimResults: boolean
  onstart: (() => void) | null
  onend: (() => void) | null
  onresult: ((event: SpeechRecognitionResultEvent) => void) | null
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null
  start: () => void
  stop: () => void
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance

type ChatApiResponse = {
  reply?: unknown
  mode?: unknown
}

function Assistant() {
  const [input, setInput] = useState('')
  const [listening, setListening] = useState(false)
  const [loading, setLoading] = useState(false)
  const [speaking, setSpeaking] = useState(false)

  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      text: 'Hello! I am VoiceSaathi, your AI-powered everyday assistant. Ask me anything in English using your voice or keyboard. I can help you learn, explore ideas and understand everyday tasks. How can I help you today?',
    },
  ])

  const speak = (text: string) => {
    if (!('speechSynthesis' in window)) return

    window.speechSynthesis.cancel()

    const cleanText = text
      .replace(/```[\s\S]*?```/g, ' Code block omitted. ')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/\*\*(.*?)\*\*/g, '$1')
      .replace(/\*(.*?)\*/g, '$1')
      .replace(/__(.*?)__/g, '$1')
      .replace(/_(.*?)_/g, '$1')
      .replace(/~~(.*?)~~/g, '$1')
      .replace(/^#{1,6}\s+/gm, '')
      .replace(/^\s*[-*+]\s+/gm, '')
      .replace(/^\s*\d+\.\s+/gm, '')
      .replace(/^\s*>\s?/gm, '')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/[*_~#`]/g, '')
      .replace(/\s+/g, ' ')
      .trim()

    if (!cleanText) return

    const utterance = new SpeechSynthesisUtterance(cleanText)
    const voices = window.speechSynthesis.getVoices()

    const preferredVoice =
      voices.find((voice) => voice.lang.toLowerCase() === 'en-in') ||
      voices.find((voice) => voice.lang.toLowerCase() === 'en-us') ||
      voices.find((voice) => voice.lang.toLowerCase().startsWith('en'))

    if (preferredVoice) {
      utterance.voice = preferredVoice
    }

    utterance.lang = preferredVoice?.lang || 'en-IN'
    utterance.rate = 0.95
    utterance.pitch = 1

    utterance.onstart = () => setSpeaking(true)
    utterance.onend = () => setSpeaking(false)
    utterance.onerror = () => setSpeaking(false)

    window.speechSynthesis.speak(utterance)
  }

  const sendMessage = async (text = input) => {
    const question = text.trim()

    if (!question || loading) return

    window.speechSynthesis?.cancel()
    setSpeaking(false)
    setInput('')
    setLoading(true)

    const conversationHistory = messages
      .slice(-10)
      .map(({ role, text }) => ({
        role,
        text,
      }))

    setMessages((previous) => [
      ...previous,
      { role: 'user', text: question },
    ])

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: question,
          language: 'English',
          history: conversationHistory,
        }),
      })

      const data: unknown = await response.json()

      if (
        typeof data !== 'object' ||
        data === null ||
        !('reply' in data)
      ) {
        throw new Error('Invalid assistant response')
      }

      const responseData = data as ChatApiResponse

      if (
        typeof responseData.reply !== 'string' ||
        !responseData.reply.trim()
      ) {
        throw new Error('Invalid assistant response')
      }

      const reply = responseData.reply.trim()
      let mode: Message['mode']

      if (responseData.mode === 'gemini') {
        mode = 'gemini'
      } else if (responseData.mode === 'fallback') {
        mode = 'fallback'
      } else if (responseData.mode === 'unavailable') {
        mode = 'unavailable'
      } else {
        mode = 'error'
      }

      if (!response.ok && mode !== 'fallback' && mode !== 'unavailable') {
        mode = 'error'
      }

      setMessages((previous) => [
        ...previous,
        {
          role: 'assistant',
          text: reply,
          mode,
        },
      ])

      speak(reply)
    } catch (error) {
      console.error('VoiceSaathi chat error:', error)

      const reply =
        'Sorry, I could not connect to VoiceSaathi right now. Please check your internet connection and try again.'

      setMessages((previous) => [
        ...previous,
        {
          role: 'assistant',
          text: reply,
          mode: 'error',
        },
      ])

      speak(reply)
    } finally {
      setLoading(false)
    }
  }

  const startListening = () => {
    if (loading || listening) return

    const speechWindow = window as Window & {
      SpeechRecognition?: SpeechRecognitionConstructor
      webkitSpeechRecognition?: SpeechRecognitionConstructor
    }

    const Recognition =
      speechWindow.SpeechRecognition ||
      speechWindow.webkitSpeechRecognition

    if (!Recognition) {
      alert(
        'Voice recognition is not supported in this browser. Please use Google Chrome or type your question.',
      )
      return
    }

    window.speechSynthesis?.cancel()
    setSpeaking(false)

    const recognition = new Recognition()

    recognition.lang = 'en-IN'
    recognition.continuous = false
    recognition.interimResults = false

    recognition.onstart = () => {
      setListening(true)
    }

    recognition.onend = () => {
      setListening(false)
    }

    recognition.onresult = (event: SpeechRecognitionResultEvent) => {
      const transcript = event.results?.[0]?.[0]?.transcript

      if (transcript?.trim()) {
        setInput(transcript)
        void sendMessage(transcript)
      }
    }

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      setListening(false)

      console.error('Speech recognition error:', event.error)

      const errors: Record<string, string> = {
        'not-allowed':
          'Microphone permission was denied. Please allow microphone access in your browser.',
        'audio-capture':
          'No microphone was detected. Please check your microphone.',
        'no-speech':
          'No speech detected. Please try speaking again.',
        network:
          'Speech recognition network error. Please check your internet connection.',
        'language-not-supported':
          'English voice recognition is not supported by this browser.',
        aborted:
          'Voice recognition was stopped.',
      }

      if (event.error !== 'aborted') {
        alert(
          errors[event.error] ||
            'Voice recognition failed. Please try again or type your question.',
        )
      }
    }

    try {
      recognition.start()
    } catch (error) {
      console.error('Microphone start error:', error)
      setListening(false)
      alert('Unable to start the microphone. Please try again.')
    }
  }

  const clearChat = () => {
    if (loading) return

    window.speechSynthesis?.cancel()
    setSpeaking(false)

    setMessages([
      {
        role: 'assistant',
        text: 'Hello! I am VoiceSaathi. Your conversation has been cleared. Ask me anything in English!',
      },
    ])

    setInput('')
  }

  const suggestions = [
    'Explain artificial intelligence',
    'How does the internet work?',
    'Help me prepare for an interview',
    'How can I improve my communication skills?',
    'How can I stay safe online?',
  ]

  return (
    <section className="min-h-[80vh] px-5 py-12 md:px-10">
      <div className="mx-auto max-w-4xl">

        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400/10">
            <Sparkles className="text-cyan-400" size={32} />
          </div>

          <h1 className="mt-5 text-3xl font-bold md:text-4xl">
            Your Voice,{' '}
            <span className="text-cyan-400">Your Assistant.</span>
          </h1>

          <p className="mt-3 text-slate-400">
            Speak naturally. Learn, explore and get everyday assistance.
          </p>
        </div>

        <div className="mt-8 rounded-3xl border border-cyan-400/20 bg-cyan-400/[0.04] p-6 text-center">
          <p className="mb-4 text-sm font-medium text-slate-300">
            Your voice is the easiest way to get started
          </p>

          <button
            onClick={startListening}
            disabled={loading}
            aria-label="Start voice conversation"
            className={`mx-auto flex h-24 w-24 items-center justify-center rounded-full transition-all duration-300 disabled:opacity-40 ${
              listening
                ? 'animate-pulse bg-red-500 shadow-lg shadow-red-500/30'
                : 'bg-cyan-400 shadow-lg shadow-cyan-400/20 hover:scale-105 hover:bg-cyan-300'
            }`}
          >
            <Mic size={38} className="text-slate-950" />
          </button>

          <p className="mt-4 font-semibold text-cyan-300">
            {listening
              ? 'Listening... Speak now'
              : loading
                ? 'VoiceSaathi is thinking...'
                : 'Tap to speak'}
          </p>

          <p className="mt-2 text-xs text-slate-500">
            English voice input • Gemini AI responses • Automatic speech
          </p>
        </div>

        <div className="mt-6 rounded-3xl border border-white/10 bg-white/[0.03] p-4 md:p-7">

          <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-3">
              <Bot className="text-cyan-400" size={24} />

              <div>
                <p className="font-semibold">
                  VoiceSaathi Assistant
                </p>
                <p className="text-xs text-slate-500">
                  AI-powered everyday assistant
                </p>
              </div>
            </div>

            <button
              onClick={clearChat}
              disabled={loading}
              className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-400 transition hover:border-cyan-400/40 hover:text-cyan-300 disabled:opacity-40"
            >
              <RotateCcw size={14} />
              Clear chat
            </button>
          </div>

          <div className="mb-5 flex flex-wrap gap-2">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => void sendMessage(suggestion)}
                disabled={loading}
                className="rounded-full border border-cyan-400/20 bg-cyan-400/5 px-3 py-2 text-xs text-cyan-200 transition hover:bg-cyan-400/15 disabled:opacity-40"
              >
                {suggestion}
              </button>
            ))}
          </div>

          <div className="flex min-h-72 flex-col gap-5">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex gap-3 ${
                  message.role === 'user'
                    ? 'flex-row-reverse'
                    : ''
                }`}
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10">
                  {message.role === 'user' ? (
                    <User size={18} className="text-cyan-300" />
                  ) : (
                    <Bot size={18} className="text-cyan-300" />
                  )}
                </div>

                <div
                  className={`max-w-[85%] rounded-2xl p-4 text-sm leading-7 whitespace-pre-wrap ${
                    message.role === 'user'
                      ? 'bg-cyan-400 text-slate-950'
                      : 'border border-white/10 bg-slate-900 text-slate-200'
                  }`}
                >
                  {message.text}

                  {message.role === 'assistant' && (
                    <>
                      {message.mode && (
                        <p className="mt-2 text-[10px] text-slate-500">
                          {message.mode === 'gemini'
                            ? '✦ Gemini AI response'
                            : message.mode === 'fallback'
                              ? 'Built-in response'
                              : message.mode === 'unavailable'
                                ? 'AI service temporarily unavailable'
                                : 'Assistant connection issue'}
                        </p>
                      )}

                      <button
                        onClick={() => speak(message.text)}
                        className="mt-3 flex items-center gap-2 text-xs text-cyan-300 transition hover:text-cyan-200"
                      >
                        <Volume2 size={15} />
                        Listen
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-3 text-sm text-cyan-300">
                <AudioLines size={18} className="animate-pulse" />
                Gemini is preparing your answer...
              </div>
            )}
          </div>

          <div className="mt-7 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row">
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  void sendMessage()
                }
              }}
              placeholder="Or type your question here..."
              className="min-w-0 flex-1 rounded-xl border border-white/10 bg-slate-900 px-4 py-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
            />

            <button
              onClick={() => void sendMessage()}
              disabled={!input.trim() || loading}
              className="flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-4 font-medium text-slate-950 transition hover:bg-cyan-300 disabled:opacity-40"
            >
              <Send size={19} />
              Send
            </button>
          </div>

          <div className="mt-4 flex items-start justify-center gap-2 text-center text-xs text-slate-500">
            <MessageCircle size={14} className="mt-0.5 shrink-0" />
            <p>
              Powered by Gemini AI when available.
              Recent conversation messages provide context for follow-up questions.
              Browser speech recognition may use an online service.
            </p>
          </div>

          {speaking && (
            <p className="mt-3 flex items-center justify-center gap-2 text-xs text-cyan-300">
              <Volume2 size={14} />
              VoiceSaathi is speaking...
            </p>
          )}
        </div>
      </div>
    </section>
  )
}

export default Assistant
