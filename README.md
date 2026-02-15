# AI SaaS Platform

A premium AI SaaS application featuring a commercial landing page and a ChatGPT-style interface powered by NVIDIA NIM APIs (Kimi k2.5 model).

<img width="1919" height="876" alt="image" src="https://github.com/user-attachments/assets/bc7b4ccb-1fd2-45fb-bbc6-1c7ba6b623b5" />


## 🚀 Features

- **Commercial Landing Page**: Modern, animated, and responsive.
- **AI Chat Interface**: Streaming-like experience, markdown support, code highlighting.
- **NVIDIA NIM Integration**: Uses the `kimi-k2.5` model for intelligence.
- **Tech Stack**: Next.js 14, React, TailwindCSS, Framer Motion, Express.js.

## 🛠️ Setup Instructions

### Prerequisites

- Node.js (v18+)
- NVIDIA API Key (Get it from [NVIDIA NIM](https://build.nvidia.com/explore/discover))

### 1. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd ai-saas-platform/backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables:
   - Open `.env`
   - Add your API Key: `NVIDIA_API_KEY=nvapi-xxxxxxxx...`
4. Start the server:
   ```bash
   node server.js
   ```
   Server runs on `http://localhost:5000`.

### 2. Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd ai-saas-platform/frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Deployment

- **Frontend**: Deploy to [Vercel](https://vercel.com).
- **Backend**: Deploy to [Render](https://render.com) or [Railway](https://railway.app).
  - Check `backend/server.js` to ensure `PORT` is handled via `process.env`.
  - Add `NVIDIA_API_KEY` to your deployment environment variables.

## 🎨 Design System

- **Font**: Inter (Body), JetBrains Mono (Code).
- **Colors**: Luxury Dark Theme (#0B0B0B background).
