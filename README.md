# Chef Claude

A small React app that helps users turn a list of available ingredients into a recipe suggestion.

The app lets the user add ingredients, view the list, and generate a recipe recommendation from the selected items. The response is rendered as Markdown so ingredients, steps, and formatting display cleanly.

## Features

- Add ingredients to a list
- Show ingredients currently on hand
- Generate a recipe suggestion from the ingredients provided
- Render AI recipe output as Markdown
- Clean, simple styling with Vite + React

## Tech Stack

- React
- Vite
- JavaScript
- Gemini Developer API
- react-markdown
- remark-gfm

## Project Structure

```bash
chef-claude/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│   └── Components/
│       ├── Header.jsx
│       ├── Main.jsx
│       ├── IngredientsList.jsx
│       └── ClaudeRecipe.jsx
├── ai.js
├── .env
├── .env.example
├── package.json
├── vite.config.js
├── index.html
└── README.md
```

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Add the following line to `.env` in the project root, replacing the placeholder with your Google AI Studio API key:

```env
VITE_GEMINI_API_KEY=your_google_ai_studio_api_key_here
```

3. Start the development server:

```bash
npm run dev
```

4. Open the local Vite URL shown in the terminal.

## Available Scripts

```bash
npm run dev
```

Starts the local development server.

```bash
npm run build
```

Builds the app for production.

```bash
npm run preview
```

Previews the production build locally.

## Notes

- This project is built for learning and experimenting with React and AI-powered recipe generation.
- For a production app, API keys should ideally be handled in a backend instead of being exposed directly in the browser.
- The current AI integration uses the Gemini Developer API and renders recipe output as Markdown for a more readable result.
- `VITE_GEMINI_API_KEY` is bundled into the browser app. Use this setup only for local learning; use a backend to protect the key in a public deployment.

## License

This project is for learning purposes.
