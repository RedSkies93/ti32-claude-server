# ti32-claude-server

Minimal Node ESM Express server for the TI-32 project. Exposes a single
endpoint that asks Claude a question and returns a short, calculator-screen-sized
text answer.

## Endpoint

```
GET /gpt/ask?question=...
```

Returns a plain-text answer (kept to ~2 short lines by the system prompt).
Backed by the Anthropic API using model `claude-sonnet-4-6`.

## Run locally

```bash
cd server
cp .env.example .env      # then put your real key in .env
npm install
npm start                 # -> "listening on 8080"
```

Test:

```bash
curl "http://localhost:8080/gpt/ask?question=what%20is%2012%20times%2012"
```

## Configuration

| Env var             | Required | Notes                                             |
| ------------------- | -------- | ------------------------------------------------- |
| `ANTHROPIC_API_KEY` | yes      | Your Anthropic API key. Never commit it.          |
| `PORT`              | no       | Defaults to `8080`. Set automatically on Render.  |

## Deploy on Render

This repo includes a `render.yaml` (Blueprint) at the root. It defines a Node
web service with root directory `server`, build `npm install`, start `npm start`,
and an `ANTHROPIC_API_KEY` env var you set in the Render dashboard (never
committed).
