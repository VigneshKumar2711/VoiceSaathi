
import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { GoogleGenAI } from '@google/genai'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000
const MODEL = 'gemini-3.5-flash-lite'
const MAX_RETRIES = 2

app.use(cors())
app.use(express.json({ limit: '20kb' }))

const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
  : null

const fallbackResponses = [
  {
    keywords: ['hello', 'hi', 'hey'],
    reply: 'Hello! Welcome to VoiceSaathi. What would you like to explore today?'
  },
  {
    keywords: ['income certificate'],
    reply: 'An Income Certificate is an official document showing the income of an individual or family. It may be needed for scholarships and government schemes. Visit our Services page for a guided demonstration.'
  },
  {
    keywords: ['email', 'gmail'],
    reply: 'To create an email account, visit a trusted provider such as Gmail, choose Create Account and follow its instructions. Never share your password or OTP.'
  },
  {
    keywords: ['study', 'education', 'learn', 'exam'],
    reply: 'I can help you learn step by step. Tell me your subject or topic, and we can break it into simple concepts and examples.'
  },
  {
    keywords: ['time management', 'daily routine', 'plan my day'],
    reply: 'Start by listing your tasks, prioritising the important ones and assigning realistic time slots. Remember to include short breaks.'
  },
  {
    keywords: ['digital safety', 'online safety', 'password', 'otp'],
    reply: 'Use strong passwords, enable two-factor authentication, avoid suspicious links and never share OTPs or banking details.'
  }
]

function getFallbackReply(message) {
  const text = message.toLowerCase()

  const match = fallbackResponses.find((item) =>
    item.keywords.some((keyword) => text.includes(keyword))
  )

  return match?.reply ||
    'I am VoiceSaathi. My AI service is currently unavailable. Please try again shortly.'
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function getErrorCode(error) {
  if (Number.isFinite(Number(error?.status))) {
    return Number(error.status)
  }

  if (Number.isFinite(Number(error?.statusCode))) {
    return Number(error.statusCode)
  }

  if (Number.isFinite(Number(error?.code))) {
    return Number(error.code)
  }

  const message = String(error?.message || '')

  try {
    const parsed = JSON.parse(message)
    if (parsed.error?.code) return Number(parsed.error.code)
  } catch {
    // The error message was not JSON.
  }

  const match = message.match(/"code"\s*:\s*(\d+)/)
  return match ? Number(match[1]) : 0
}

function isRetryable(error) {
  return [408, 429, 500, 502, 503, 504].includes(
    getErrorCode(error)
  )
}

// Remove Markdown formatting as a backup for natural speech and chat.
function cleanResponse(text) {
  return text
    .replace(/```[\s\S]*?```/g, ' ')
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
    .replace(/[ \t]{2,}/g, ' ')
    .trim()
}

function buildPrompt(message, language, history = []) {
  const conversation = history
    .slice(-10)
    .map((item) => {
      const role =
        item.role === 'assistant' ? 'VoiceSaathi' : 'User'

      const text = String(item.text || '').slice(0, 1500)

      return `${role}: ${text}`
    })
    .join('\n')

  return `
You are VoiceSaathi, a friendly, intelligent and helpful everyday AI assistant.

Your purpose is to make information and digital assistance accessible through natural, human-like conversation.

LANGUAGE:
Respond in ${language}.

PERSONALITY:
Be friendly, patient, respectful and approachable.
Sound like a helpful person having a natural conversation.
Understand the user's intention, including incomplete questions and follow-up questions.
Never sound robotic or unnecessarily formal.

ANSWER STYLE:
Use simple, clear and conversational language.
Explain unfamiliar concepts using practical examples.
Help with education, technology, writing, communication, productivity, digital literacy and everyday questions.
Keep answers concise but complete.
For complex topics, explain them in a logical sequence.
Answer the user's actual question directly.
Avoid unnecessary introductions and repetitive conclusions.

VERY IMPORTANT: PLAIN TEXT ONLY.
Never use Markdown formatting.
Never use asterisks, including single or double asterisks.
Never use hashtags, underscores, backticks or Markdown headings.
Never use bold, italics, Markdown bullet points or numbered Markdown lists.
Do not output decorative symbols or formatting characters.
Do not wrap answers in code fences.
When explaining multiple ideas, use natural sentences such as "First", "Next", "Another example is" and "Finally".
Write responses as natural paragraphs that sound good when read aloud by a text-to-speech voice.

CONVERSATION CONTEXT:
Use the previous conversation to understand references such as "it", "that", "the second one" and "explain more".
Answer follow-up questions in the context of the ongoing conversation.
Do not unnecessarily repeat information already explained.

SAFETY AND ACCURACY:
Never invent official government rules, eligibility requirements, deadlines or application status.
For government services, recommend verifying current information through official government websites.
Never request passwords, OTPs, banking credentials or unnecessary personal information.
If uncertain, say so honestly.
Do not present guesses as verified facts.

PREVIOUS CONVERSATION:
${conversation || 'No previous conversation.'}

CURRENT USER QUESTION:
${message}

Answer the current question directly in natural plain text.
`
}

async function generateWithRetry(prompt) {
  let lastError

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      return await ai.models.generateContent({
        model: MODEL,
        contents: prompt
      })
    } catch (error) {
      lastError = error

      if (!isRetryable(error) || attempt === MAX_RETRIES) {
        throw error
      }

      const delay = 1200 * (2 ** attempt)

      console.warn(
        `Gemini temporary error (${getErrorCode(error)}). Retry ${attempt + 1}/${MAX_RETRIES} in ${delay}ms.`
      )

      await sleep(delay)
    }
  }

  throw lastError
}

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    assistant: 'VoiceSaathi',
    aiEnabled: Boolean(ai),
    model: MODEL
  })
})

app.post('/api/chat', async (req, res) => {
  try {
    const {
      message,
      language = 'English',
      history = []
    } = req.body

    if (typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({
        error: 'Please enter a valid question.'
      })
    }

    if (message.length > 2000) {
      return res.status(400).json({
        error: 'Please keep your question under 2000 characters.'
      })
    }

    const safeLanguage =
      typeof language === 'string' && language.length <= 30
        ? language
        : 'English'

    const safeHistory = Array.isArray(history)
      ? history
          .filter((item) =>
            item &&
            ['user', 'assistant'].includes(item.role) &&
            typeof item.text === 'string'
          )
          .slice(-10)
      : []

    if (!ai) {
      return res.json({
        reply: getFallbackReply(message),
        mode: 'fallback'
      })
    }

    const prompt = buildPrompt(
      message.trim(),
      safeLanguage,
      safeHistory
    )

    const result = await generateWithRetry(prompt)

    const rawReply = result.text?.trim()

    if (!rawReply) {
      throw new Error('Gemini returned an empty response.')
    }

    const reply = cleanResponse(rawReply)

    if (!reply) {
      throw new Error('Response was empty after formatting cleanup.')
    }

    return res.json({
      reply,
      mode: 'gemini'
    })
  } catch (error) {
    const code = getErrorCode(error)

    console.error('Assistant error:', {
      code,
      message: error?.message || 'Unknown Gemini error'
    })

    if ([408, 429, 500, 502, 503, 504].includes(code)) {
      return res.status(503).json({
        reply: 'I am temporarily unable to connect to my AI service. Please try again shortly.',
        mode: 'unavailable'
      })
    }

    return res.status(500).json({
      reply: 'I encountered a technical issue while processing your question. Please try again.',
      mode: 'error'
    })
  }
})

app.listen(PORT, '0.0.0.0', () => {
  console.log(`VoiceSaathi backend running on port ${PORT}`)
  console.log(`Gemini AI: ${ai ? 'Enabled' : 'Disabled - using fallback'}`)
  console.log(`Gemini model: ${MODEL}`)
})