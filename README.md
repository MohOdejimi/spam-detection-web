# Spam Detection Web

Web interface for [spam-detection-api](https://github.com/MohOdejimi/spam-detection-api), a FastAPI service that classifies SMS messages as `spam` or `ham` with a Multinomial Naive Bayes model.

## Features

- Classify a message and see the verdict with the model's confidence
- Sample spam and ham messages to try the model quickly
- Live API health indicator (polls `GET /health` every 30s)
- Model details panel: algorithm, accuracy, vocabulary size, and per-class precision/recall/F1 from `GET /model-info`
- Last 10 checks saved in the browser (`localStorage`); click one to load it again
- Clear errors for validation failures (422) and an unreachable API (502)
- Light and dark mode, `Ctrl`/`Cmd` + `Enter` to submit

## Architecture

```
Browser ──▶ Next.js (this app)
              ├─ /              React UI (client components)
              └─ /api/predict    ──▶ POST {SPAM_API_URL}/predict
                 /api/health     ──▶ GET  {SPAM_API_URL}/health
                 /api/model-info ──▶ GET  {SPAM_API_URL}/model-info
```

The browser only calls this app's own `/api/*` Route Handlers, which forward requests to the FastAPI service on the server side. This means:

- No CORS setup is needed on the API for the deployed frontend's origin
- The site can be served over HTTPS even when the API is plain HTTP on a VM (no mixed-content blocking)
- The API address is configured in one server-side variable and never shipped to the browser

| Path | Purpose |
|---|---|
| `src/app/page.tsx` | Page layout and header |
| `src/components/` | `SpamChecker`, `ResultCard`, `ModelInfoPanel`, `HistoryList`, `HealthBadge` |
| `src/app/api/*/route.ts` | Proxy Route Handlers |
| `src/lib/spam-api.ts` | Server-side fetch to the API (10s timeout, 502 on failure) |
| `src/lib/client.ts` | Browser-side API client and error messages |
| `src/lib/history.ts` | `localStorage` history store |

## Configuration

| Variable | Default | Description |
|---|---|---|
| `SPAM_API_URL` | `http://localhost:8000` | Base URL of the spam-detection-api service. Read on the server only. |

Copy `.env.example` to `.env.local` and set `SPAM_API_URL` to point at another instance, for example your Azure VM.

## Local development

Prerequisites: Node.js 20+ and a running spam-detection-api.

```bash
# 1. Start the API (in the spam-detection-api repo)
docker compose up -d --build

# 2. Start the web app (in this repo)
npm install
cp .env.example .env.local   # optional, defaults to http://localhost:8000
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
