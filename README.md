# VoiceSaathi 🇮🇳
### Your Voice. Your Access.

**VoiceSaathi** is a voice-first, AI-powered conversational assistant designed to make digital interactions simpler and more accessible. It enables users to communicate naturally through voice or text and receive AI-powered guidance in a user-friendly interface.

Built with React, TypeScript, Web Speech APIs and Google Gemini, VoiceSaathi explores how conversational AI can reduce language and digital accessibility barriers.

## 🚀 Problem Statement

Many people face difficulties interacting with digital platforms because of:

- Language barriers and limited digital literacy.
- Complex information and unfamiliar digital interfaces.
- Dependence on typing and traditional text-based interactions.
- Difficulty understanding digital information and instructions.

These barriers can make everyday digital experiences less accessible.

## 💡 Our Solution

VoiceSaathi provides a conversational, voice-first experience that allows users to interact with an AI assistant using natural language.

The application combines browser-based speech capabilities with Gemini AI to support accessible and intuitive interactions.

## ✨ Key Features

- **Voice Interaction:** Speak to the assistant using browser-supported speech recognition.
- **Text-Based Chat:** Communicate with the assistant through a text input interface.
- **AI-Powered Responses:** Generate conversational responses using Google Gemini.
- **Speech Output:** Listen to assistant responses using browser text-to-speech capabilities.
- **Multilingual Foundation:** Designed with language selection and speech-language configuration for supported languages.
- **Conversation Experience:** View and interact with messages in a conversational interface.
- **Responsive UI:** Access the application across different screen sizes.
- **Fallback Handling:** Provides graceful handling when the Gemini API key is unavailable.
- **Docker Support:** Run the frontend and backend together using Docker Compose.

## 🛠️ Technology Stack

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React
- Web Speech API

### Backend
- Node.js
- Express.js
- Google Gemini API
- Google GenAI SDK

### Deployment & Development
- Docker
- Docker Compose
- Nginx
- Git & GitHub

## 🏗️ Application Architecture

VoiceSaathi uses a separate frontend and backend architecture.

1. The React frontend provides the conversational user interface.
2. Browser speech recognition converts supported voice input into text.
3. The frontend sends messages to the Express backend through REST API endpoints.
4. The backend communicates with Google Gemini when an API key is configured.
5. AI responses are returned to the frontend and can be spoken using browser text-to-speech.

## ⚙️ Getting Started

### Prerequisites

- Node.js 22 or later
- npm
- Google Gemini API key (for AI-powered responses)

### 1. Clone the Repository

```bash
git clone https://github.com/VigneshKumar2711/VoiceSaathi.git
cd VoiceSaathi
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root using `.env.example` as a reference.

```env
PORT=5000
GEMINI_API_KEY=your_gemini_api_key_here
```

Replace the placeholder with your own Gemini API key.

**Important:** Never commit your actual `.env` file or expose your API key publicly.

### 4. Start the Application

Start the backend:

```bash
npm run server
```

Open another terminal and start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 🐳 Run Using Docker

VoiceSaathi supports Docker Compose for running the frontend and backend together.

### Prerequisites
- Docker Desktop or Docker Engine
- Docker Compose

### 1. Configure the API Key

Create a `.env` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

The API key is optional for starting the application. Gemini-powered responses require a valid key.

### 2. Build and Start Containers

```bash
docker compose up --build -d
```

### 3. Access VoiceSaathi

Open:

```text
http://localhost:8080
```

### 4. Check Backend Health

```text
http://localhost:8080/api/health
```

### 5. Stop Containers

```bash
docker compose down
```

## 🔐 Security & Privacy

- API keys are managed through environment variables.
- The `.env` file is excluded from version control.
- The `.env.example` file provides a safe configuration template.
- The backend handles Gemini API communication.
- Voice recognition and speech synthesis depend on browser capabilities and permissions.

## ⚠️ Prototype Disclaimer

VoiceSaathi is an independent prototype developed to explore accessible, voice-first AI interactions.

AI-generated responses may require verification. The application does not submit official government applications or replace government services.

Feature availability may vary depending on browser support, microphone permissions, network connectivity and API configuration.

## 🎯 Hackathon

**Scaler HackOS × Wispr Flow — Build for Bharat 2026**

VoiceSaathi is being developed as a voice-first AI solution focused on improving accessibility and simplifying digital interactions.

## 👨‍💻 Developer

**Vignesh Kumar**

- GitHub: [VigneshKumar2711](https://github.com/VigneshKumar2711)
- Portfolio: [Vignesh Kumar Portfolio](https://vignesh-kumar-portfolio-2-0.vercel.app/)

---

**VoiceSaathi — Your Voice. Your Access. 🇮🇳**