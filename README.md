# Fuelyy

Full-stack project foundation built with React.js, Tailwind CSS, Node.js (Express), and PostgreSQL (Neon).

## Project Structure

```text
Fuelyy/
├── client/         # React.js + Vite + Tailwind CSS frontend
├── server/         # Node.js + Express + PostgreSQL (Neon) backend
├── .env.example    # Environment variable template
├── eslint.config.js
├── .prettierrc
└── package.json    # npm workspaces & root scripts
```

## Prerequisites

- Node.js (v20+ recommended)
- npm
- A [Neon](https://neon.tech/) PostgreSQL database

## Setup

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment variables:**

   Copy `.env.example` to `.env` and fill in your Neon `DATABASE_URL`:

   ```bash
   cp .env.example .env
   ```

3. **Run in development:**

   ```bash
   npm run dev
   ```

   - Frontend: `http://localhost:5173`
   - Backend: `http://localhost:5000`
   - Health check: `GET http://localhost:5000/api/health`

## Available Scripts

| Command                | Description                                      |
| ---------------------- | ------------------------------------------------ |
| `npm run dev`          | Run client and server concurrently in watch mode |
| `npm run build`        | Build the React client for production            |
| `npm start`            | Start the Express server                         |
| `npm run lint`         | Run ESLint across all workspaces                 |
| `npm run lint:fix`     | Auto-fix ESLint issues                           |
| `npm run format`       | Format files with Prettier                       |
| `npm run format:check` | Check formatting with Prettier                   |
