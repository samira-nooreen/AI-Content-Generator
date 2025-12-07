# Ollama + Mistral — Local Setup Guide (Free)

This guide walks you through running a local LLM with Ollama and integrating it into your AI Content Studio project (Next.js). Everything below works offline on your machine — no API keys, no costs.

## 1) Install Ollama

Download the installer for your OS:

https://ollama.com/download

Follow the installer instructions for Windows / macOS / Linux.

Verify installation:

```powershell
ollama --version
```

## 2) Pull a model

Recommended free models for content generation:

- `mistral` (recommended)
- `llama3:8b`
- `phi3`
- `gemma:7b`

Pull Mistral (example):

```powershell
ollama pull mistral
```

After download, test the model interactively:

```powershell
ollama run mistral
```

Or run a quick generation via REST (Ollama runs a local API by default):

```powershell
curl -s -X POST "http://localhost:11434/api/generate" -H "Content-Type: application/json" -d '{"model":"mistral","prompt":"Write a short marketing blurb for a productivity app."}'
```

## 3) Configure your Next.js app to use Ollama

In your project root create or update `.env.local` with the following (example):

```
# Use Ollama as the local LLM
USE_OLLAMA=true
# Optional: Ollama REST API base (default: http://localhost:11434/api/generate)
OLLAMA_URL=http://localhost:11434/api/generate
# Optional model to use (defaults to request content type or 'mistral')
OLLAMA_MODEL=mistral
```

Restart your Next.js dev server after editing `.env.local`.

## 4) How this project integrates

The project includes a server-side API route at `app/api/generate/route.ts`. When `USE_OLLAMA=true` or `OLLAMA_URL` is set, the route will call your local Ollama REST endpoint and return the generated content to the frontend.

The frontend (in `app/generator/page.tsx`) POSTs `{ prompt, systemPrompt, contentType, tone, length }` to `/api/generate` and displays the returned `content`.

## 5) Run the app locally

1. Start Ollama (if not already running) and ensure `mistral` is pulled:

```powershell
# Pull model (if you haven't already)
ollama pull mistral

# Run a quick test generation (optional)
ollama run mistral
```

2. Start your dev server from project root:

```powershell
npm install
npm run dev
```

3. Open the app in your browser (default Next.js dev URL):

http://localhost:3000/generator

Enter a brief in the "Content Brief" box and click "Generate Content" — the app will proxy the request to your local Ollama server and display the response.

## 6) Example prompts (templates)

- "Write a 200-word marketing intro about a time-tracking app that increases productivity by 30%"
- "Create 3 Instagram captions for a sustainable fashion brand with a friendly tone"
- "Write a product announcement email for a new noise-cancelling headphone, persuasive tone"
- "Generate a short landing page headline and subheadline for a SaaS analytics tool"

## 7) Troubleshooting

- If you get CORS or network errors, verify Ollama is running and listening on `http://localhost:11434`.
- If the app returns unexpected JSON, check the exact response shape from Ollama (it can vary by version). The project includes fallback parsing but you can inspect server logs for `_provider: "ollama"` responses.
- If you want to go back to Anthropic or a cloud provider, set `USE_OLLAMA=false` and configure `ANTHROPIC_API_KEY` in `.env.local`.

## 8) Security / Notes

- Running a local model means all data stays on your machine.
- Ollama exposes an HTTP API on localhost by default — avoid binding to 0.0.0.0 in production unless you know what you're doing.

Enjoy your free, local AI Content Studio! If you'd like, I can:

- Add a dedicated settings panel to switch between Ollama and Anthropic in the UI
- Improve parsing of Ollama responses for different versions
- Add a one-click "Test Ollama" button in the generator UI
