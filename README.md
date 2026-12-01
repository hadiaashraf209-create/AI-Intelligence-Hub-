# AI Intelligence Hub

<p align="center">
  <img src="assets/banner.svg" alt="AI Intelligence Hub banner" width="100%">
</p>

<p align="center">
  <strong>A collection of six AI tools for chat, writing, coding, document analysis, image generation, and research.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Frontend-HTML%20%7C%20CSS%20%7C%20JavaScript-brown" alt="Frontend">
  <img src="https://img.shields.io/badge/Backend-Node.js-green" alt="Node.js">
  <img src="https://img.shields.io/badge/Framework-Express-blue" alt="Express">
  <img src="https://img.shields.io/badge/AI-Ollama%20%7C%20Gemma-orange" alt="AI stack">
</p>

<!-- TODO: Add GitHub repository URL, author links, and a live demo URL if available. -->

---

## Overview

AI Intelligence Hub is a web application that brings six AI utilities together in one interface. Users can interact with an AI assistant, generate written content and code, analyze documents, generate images, and create research content.

The backend uses Express and connects to a locally running Ollama model for text-generation requests. Image generation is handled through the Pollinations API.

### Problem

Using separate applications for everyday AI tasks can make workflows inconvenient. This project brings several common AI tasks into one web interface.

### Solution

The application provides separate pages for six tools and uses a shared backend to process AI requests.

## Key Features

### Six AI tools

1. **Chat Assistant** – Sends user messages to the Gemma model and displays AI responses.
2. **AI Writing Studio** – Generates and improves written content in different formats and tones.
3. **AI Code Assistant** – Helps generate, explain, debug, and improve code.
4. **Document Analyzer** – Accepts supported documents and generates summaries or analysis.
5. **AI Image Studio** – Generates images from text prompts and provides an image download option.
6. **AI Research Assistant** – Generates research content, explanations, key points, and outlines.

### Other features

- Separate pages for the individual tools.
- Shared backend API for AI text requests.
- Local AI model integration through Ollama.
- Image generation through Pollinations.
- Environment-based storage for the Pollinations API key.

## System Architecture

```mermaid
flowchart TD
    A[User] --> B[Frontend HTML CSS JavaScript]
    B --> C[Express Backend]
    C --> D{API Route}
    D -->|POST /api/chat| E[Ollama API]
    E --> F[Gemma 3 4B]
    F --> C
    D -->|POST /api/generate-image| G[Pollinations API]
    G --> C
    C --> B
    B --> H[Display result to user]
```

### Main components

- **Frontend:** HTML, CSS, and JavaScript pages provide the user interface.
- **Backend:** Express handles HTTP requests on port `3000`.
- **Text generation:** The backend sends chat requests to Ollama at `localhost:11434` using `gemma3:4b`.
- **Image generation:** The backend sends image prompts to Pollinations using an API key stored in the backend environment file.

No database, vector store, RAG pipeline, or authentication system is configured in the inspected backend code.

## Tech Stack

| Category | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js |
| Backend framework | Express |
| Middleware | CORS |
| Environment configuration | dotenv |
| Text AI model | Gemma 3 4B through Ollama |
| Image generation | Pollinations API |
| Package manager | npm |

## Project Structure

```text
AI-Intelligence-Hub/
│
├── backend/
│   ├── node_modules/       # Installed backend dependencies
│   ├── .env                # Private environment variables (not committed)
│   ├── .gitignore          # Backend ignore rules
│   ├── package.json        # Backend dependencies and scripts
│   ├── package-lock.json   # Dependency lock file
│   └── server.js           # Express server and API routes
│
├── chatroot.html           # Chat Assistant page
├── chatroot.js             # Chat Assistant logic
├── writing.html            # AI Writing Studio page
├── writing.js              # Writing Studio logic
├── code.html               # AI Code Assistant page
├── code.js                 # Code Assistant logic
├── document.html           # Document Analyzer page
├── document.js             # Document Analyzer logic
├── image.html              # AI Image Studio page
├── image.js                # Image Studio logic
├── research.html           # AI Research Assistant page
├── research.js             # Research Assistant logic
├── index.html              # Main landing page
├── script.js               # Main page JavaScript
├── style.css               # Shared styling
├── open-website.vbs        # Windows website launcher
├── start-backend.bat       # Windows backend launcher
├── test.txt                # Test document
├── README.md               # Project documentation
├── .env.example            # Environment variable template
├── assets/
│   └── banner.svg          # Project banner
└── docs/
    └── screenshots/        # Project screenshots
```

## Getting Started

### Prerequisites

Install or configure:

- Node.js 18 or later.
- npm.
- Ollama.
- The `gemma3:4b` model in Ollama.
- A Pollinations API key for image generation.
- A modern web browser.

### Installation

1. Clone or download this repository.

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd AI-Intelligence-Hub
```

2. Install backend dependencies.

```bash
cd backend
npm install
```

3. Pull the required Ollama model.

```bash
ollama pull gemma3:4b
```

4. Create `backend/.env` and add your Pollinations API key.

```env
POLLINATIONS_API_KEY=your_pollinations_api_key
```

5. Start the backend.

```bash
npm start
```

6. Open `index.html` in your browser.

> [!NOTE]
> Keep Ollama running when using text-generation features. The backend expects Ollama at `http://localhost:11434`.

> [!WARNING]
> Never commit `backend/.env` or publish your real API key. Use `.env.example` as a template.

## Usage

1. Start Ollama and make sure the `gemma3:4b` model is available.
2. Start the Express backend from the `backend` directory.
3. Open the project's `index.html` in a browser.
4. Select one of the six tools.
5. Enter a prompt, upload a supported document, or provide code depending on the selected tool.
6. View or copy the generated result. In AI Image Studio, use the download option to save the generated image.

### Example chat request

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d "{\"message\":\"Explain artificial intelligence in simple words.\"}"
```

Example response shape:

```json
{
  "reply": "AI is a technology that allows computers to perform tasks..."
}
```

The actual reply is generated by the locally running model.

## API Reference

The backend currently exposes these routes:

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| GET | `/` | Not required | Checks whether the backend is running |
| POST | `/api/chat` | Not required | Sends a message to Ollama |
| POST | `/api/generate-image` | Not required by this backend route | Requests an image from Pollinations |

### `GET /`

Returns a backend status message.

```text
AI Intelligence Hub Backend is Running!
```

### `POST /api/chat`

Request:

```json
{
  "message": "Explain Python in simple words."
}
```

Response:

```json
{
  "reply": "Generated response from Gemma."
}
```

### `POST /api/generate-image`

Request:

```json
{
  "prompt": "A futuristic city at sunset, cinematic lighting."
}
```

Response shape:

```json
{
  "imageUrl": "URL_RETURNED_BY_POLLINATIONS"
}
```

The image endpoint requires `POLLINATIONS_API_KEY` in `backend/.env`.

## Testing & Quality

The backend `package.json` currently contains a placeholder test script:

```bash
npm test
```

It exits with an error because no automated tests have been configured yet.

Manual testing should cover:

- Chat response generation.
- Writing and code generation.
- Document upload and analysis.
- Image generation and download.
- Research generation.
- Backend availability at `http://localhost:3000/`.

<!-- TODO: Add automated tests and record verified test results. -->

## Security & Limitations

- The Pollinations API key is read from `backend/.env`.
- Do not commit `.env` files or expose API keys.
- The inspected backend does not implement authentication or rate limiting.
- CORS is enabled for all origins in the current backend configuration.
- The chat route does not validate that the `message` field is present before sending the request to Ollama.
- The backend depends on a locally running Ollama service for text generation.
- Image generation depends on an external Pollinations API and a valid API key.

For a public production deployment, review CORS settings, add request validation, and consider authentication and rate limiting.

## Roadmap

- [ ] Add automated backend tests.
- [ ] Add request validation to all API routes.
- [ ] Configure restricted CORS origins for production.
- [ ] Add authentication and rate limiting if public access is required.
- [ ] Add project screenshots and a demonstration video.
- [ ] Add deployment instructions after a deployment platform is selected.

## Author

**<!-- TODO: Add author name -->**

- GitHub: <!-- TODO: Add GitHub profile URL -->
- LinkedIn: <!-- TODO: Add LinkedIn profile URL -->

## License

<!-- TODO: Check the repository's root LICENSE file and add the confirmed license here. The backend package.json declares ISC, which does not by itself establish the repository's license. -->
