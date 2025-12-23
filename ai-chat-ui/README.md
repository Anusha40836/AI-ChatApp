MERN + AI Chat Application

A real-time AI-powered chat application built with the MERN stack (MongoDB, Express, React, Node.js) and OpenAI API, featuring multi-message chat and streaming responses.

Features

Real-time chat with AI powered by OpenAI GPT-4o-mini.

Multi-message conversation with history maintained during session.

Streaming responses for a real-time AI typing effect.

Responsive React frontend.

Backend powered by Node.js and Express.

Easy to extend with additional AI features like abort, persistent history, or multiple AI models.

Tech Stack
Layer	Technology
Frontend	React, JavaScript, HTML, CSS
Backend	Node.js, Express
AI	OpenAI GPT-4o-mini
Database	Optional: MongoDB (future enhancement)
Deployment	Any cloud provider (e.g., Vercel, Heroku, AWS)
Installation
1. Clone the repository
git clone https://github.com/YourUsername/ai-chat-mern.git
cd ai-chat-mern

2. Install dependencies
Backend
cd backend
npm install

Frontend
cd frontend
npm install

3. Environment Variables

Create a .env file in your backend folder with the following content:

OPENAI_API_KEY=your_openai_api_key_here
PORT=5000


Get your API key from OpenAI Account
.

4. Run the Application Locally
Backend
cd backend
node server.js

Frontend
cd frontend
npm run dev


Open your browser at http://localhost:5173
 (Vite default port).

Chat with the AI in real-time!

API Endpoints
Endpoint	Method	Description
/api/ai/chat	POST	Send user messages and receive AI response (streaming supported).

Request Example (POST JSON)

{
  "messages": [
    { "role": "user", "content": "Explain MERN stack" }
  ]
}


Response: Streaming AI text in real-time.

Folder Structure
ai-chat-mern/
│
├─ backend/
│   ├─ controllers/ai.controller.js
│   ├─ routes/ai.routes.js
│   ├─ services/ai.service.js
│   ├─ server.js
│   └─ package.json
│
├─ frontend/
│   ├─ src/App.jsx
│   ├─ src/main.jsx
│   └─ package.json
│
└─ README.md

Next Steps / Future Enhancements

Add abort / stop response feature.

Persist chat history in MongoDB.

Add multiple AI model selection.

Improve UI with markdown rendering for code, bold, links.

Deploy the app to Vercel / Heroku / AWS for global access.

License

This project is licensed under the MIT License.