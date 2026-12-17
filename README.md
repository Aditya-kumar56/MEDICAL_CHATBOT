# 🩺 AI Health Assistant Chatbot

A full-stack chatbot where users describe their symptoms and get a friendly, easy-to-read response with **possible general causes** and the **type of doctor to consult**. Built with **React + Vite** on the frontend and **Node.js + Express** on the backend, powered by the **Google Gemini API**.

> ⚠️ **Disclaimer:** This project is for learning and demonstration purposes only. It does **not** provide medical diagnosis or treatment advice. Always consult a qualified doctor for any health concern.

---

## ✨ Features

- 💬 Clean, mobile-style chat interface with message timestamps and "seen" status
- ⌨️ Typing indicator while the bot is preparing a reply
- 🧠 Gemini-powered replies guided by a custom system prompt
- 🏥 Suggests the most relevant specialist (General Physician, Dermatologist, Cardiologist, etc.)
- 🚨 Emergency handling: serious symptoms (chest pain, breathing difficulty, stroke signs, etc.) trigger an urgent "seek emergency help" message only
- 🔁 Automatic retry (up to 3 attempts) when the Gemini API is busy (HTTP 503)
- 🔒 API key stays on the server and is never exposed to the browser
- ⏎ `Enter` to send, `Shift + Enter` for a new line

---

## 🛠️ Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, Vite, Tailwind CSS 4, Lucide React |
| Backend | Node.js, Express 5, CORS, dotenv |
| AI | Google Gemini API (`gemini-flash-latest`) |

---

## 📁 Project Structure

```
ChatBot/
├── backend/
│   ├── config/
│   │   └── gemini.js            # Gemini API key, model and URL
│   ├── controllers/
│   │   └── chatController.js    # Request validation and error handling
│   ├── prompts/
│   │   └── systemPrompt.js      # Rules that guide the bot's behavior
│   ├── routes/
│   │   └── chatRoutes.js        # POST /api/chat
│   ├── services/
│   │   └── medicalAssistant.js  # Calls Gemini, with retry logic
│   ├── server.js                # Express app entry point
│   └── package.json
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/          # ChatWidget, ChatHeader, MessageList, MessageInput, etc.
    │   ├── data/                # Initial greeting message
    │   ├── pages/               # ChatPage
    │   ├── utils/               # Time formatting helper
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- A Gemini API key from [Google AI Studio](https://aistudio.google.com/)

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/<repo-name>.git
cd <repo-name>
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a file named `.env` inside the `backend` folder:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

Start the server:

```bash
npm run dev
```

The backend runs on **http://localhost:5000**.

### 3. Set up the frontend

Open a new terminal:

```bash
cd frontend
npm install
```

Create a file named `.env` inside the `frontend` folder:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start the app:

```bash
npm run dev
```

Open the URL shown in the terminal (usually **http://localhost:5173**) and start chatting.

---

## 🔌 API Reference

### `POST /api/chat`

Sends the conversation history and returns the bot's reply.

**Request body**

```json
{
  "history": [
    { "from": "bot", "text": "Hello! How can I help you today?" },
    { "from": "user", "text": "I have a headache and mild fever since yesterday." }
  ]
}
```

**Success response**

```json
{
  "reply": "I'm sorry you're feeling unwell. This could be related to..."
}
```

**Error responses**

| Status | Meaning |
| --- | --- |
| `400` | `history` is missing or not a non-empty array |
| `500` | Something went wrong while getting a response from Gemini |

If Gemini is overloaded (503), the server retries automatically and, if it still fails, returns a friendly "please try again" message as the reply.

---

## 🔐 Environment Variables

| File | Variable | Description |
| --- | --- | --- |
| `backend/.env` | `GEMINI_API_KEY` | Your Google Gemini API key |
| `frontend/.env` | `VITE_API_BASE_URL` | Base URL of the backend API |

> Never commit your `.env` files. Both are listed in `.gitignore`.

---

## 🧭 How It Works

1. The user types symptoms in the chat window.
2. The frontend sends the full conversation history to `POST /api/chat`.
3. The backend forwards it to Gemini along with a system prompt that defines the bot's rules.
4. The bot replies with possible causes and a recommended specialist, never a definitive diagnosis, and never specific medicines or dosages.
5. The reply is shown in the chat.

---

## 🗺️ Future Improvements

- [ ] Rate limiting and restricting CORS to the deployed frontend
- [ ] Markdown rendering for bot replies
- [ ] Save chat history
- [ ] Multi-language support (Hindi / English)
- [ ] Deploy the frontend and backend

---

## 🤝 Contributing

Suggestions and pull requests are welcome. Feel free to open an issue to discuss what you would like to change.

---

## 📬 Contact

Made by **(https://www.linkedin.com/in/aditya-kumar-1a2036333/)**
