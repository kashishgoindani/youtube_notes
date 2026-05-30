# NoteAI 🎬

YouTube videos ko instantly AI-powered notes mein convert karo.

## Tech Stack
- React 18
- Plain CSS (CSS Variables)
- n8n Webhook (backend automation)
- Google Docs (output)

## Project Structure

```
noteai/
├── public/
│   └── index.html          ← HTML template
├── src/
│   ├── components/
│   │   ├── Background.jsx  ← Animated glows + grid
│   │   ├── Background.css
│   │   ├── Navbar.jsx      ← Top navigation bar
│   │   ├── Navbar.css
│   │   ├── Hero.jsx        ← Heading + subtitle
│   │   ├── Hero.css
│   │   ├── UrlForm.jsx     ← Input + submit logic
│   │   ├── UrlForm.css
│   │   ├── StatusMessage.jsx ← Loading/success/error UI
│   │   ├── StatusMessage.css
│   │   ├── Features.jsx    ← 3 feature cards
│   │   └── Features.css
│   ├── App.jsx             ← Root component
│   ├── App.css
│   ├── index.js            ← React entry point
│   ├── index.css           ← Global styles + CSS variables
│   └── constants.js        ← API URLs + feature data
└── package.json
```

## Local Setup

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm start

# App opens at http://localhost:3000
```

## Deploy to Netlify

```bash
# 1. Build karo
npm run build

# 2. Netlify par drag & drop karo
# netlify.com/drop → build/ folder upload karo
```

## API Config (`src/constants.js`)

```js
export const N8N_WEBHOOK = "your-n8n-webhook-url";
export const GDOC_URL    = "your-google-doc-url";
```
