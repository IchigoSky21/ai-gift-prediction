# 🎁 GIFTo — AI Gift Assistant

![Status](https://img.shields.io/badge/Status-Live_on_Vercel-success?style=for-the-badge&logo=vercel)
![Frontend](https://img.shields.io/badge/Frontend-Vanilla_JavaScript-blue?style=for-the-badge)
![Backend](https://img.shields.io/badge/Backend-Vercel_Serverless-black?style=for-the-badge&logo=vercel)

GIFTo is a web-based AI gift assistant that helps users discover gift ideas based on the recipient's relationship, occasion, age, hobbies, and budget. The application combines Google Gemini for recommendations with Pexels for representative product imagery.

## 🌐 Live Demo

**[Open GIFTo](https://ai-gift-prediction.vercel.app/)**

## ✨ Features

- **AI-powered recommendations** — Generates personalized gift suggestions through the Google Gemini API.
- **Budget-aware suggestions** — The user's budget is validated server-side and passed to the model; prices shown are AI estimates.
- **Result filters** — "Budget Rendah" / "Paling Unik" re-run the search with a separate modifier instead of editing the form.
- **Gift imagery** — Uses the Pexels API for a representative photo per gift, with photographer credit. Photos are cached in the saved history/favorites so reopening them costs no extra API calls.
- **Favorites** — Save gift ideas for later reference.
- **Search history** — Revisit previous gift searches from the application interface.
- **Sharing** — Share gift ideas through WhatsApp.
- **Marketplace search** — Open product searches on Tokopedia and Shopee from the gift results.
- **Light and dark themes** — The interface supports an adaptive dark theme.
- **Progressive Web App (PWA)** — Includes a web app manifest, installable icons, and a service worker for application-shell caching.
- **Serverless API layer** — Gemini and Pexels credentials are kept on the server side through Vercel Functions rather than exposed in the browser.

## 🧠 How It Works

1. The user provides information about the recipient, occasion, age, hobbies, and budget.
2. The frontend sends **structured fields** (not a raw prompt) to `/api/gemini`.
3. The serverless function validates every field against allowlists/ranges, builds the prompt itself, and calls Google's Generative Language API (default model `gemini-3.8-flash`, thinking level `low`) using `GEMINI_API_KEY`. The API key is sent in a header, never in the URL.
4. Gift results are displayed in the frontend.
5. The application can request a representative image through `/api/pexels`, which uses the `PEXELS_API_KEY` environment variable.
6. Users can save, revisit, share, or search for selected gift ideas through the available UI actions.

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, Vanilla JavaScript |
| Styling | Custom CSS + Tailwind CSS via CDN |
| AI | Google Gemini / Generative Language API |
| Images | Pexels API |
| Backend | Vercel Serverless Functions |
| PWA | Web App Manifest + Service Worker |
| Deployment | Vercel |

## 📁 Project Structure

```text
AI-gift-prediction/
├── api/
│   ├── gemini.js       # Gemini API proxy and request validation
│   └── pexels.js       # Pexels image-search proxy
├── index.html          # Main application UI and client-side logic
├── manifest.json       # PWA metadata and icons
├── sw.js               # Service worker and app-shell caching
├── vercel.json         # Vercel headers and serverless function settings
├── apple-touch-icon.png
├── icon-192.png
├── icon-512.png
└── README.md
```

## 🔐 Environment Variables

The serverless functions require the following environment variables in the Vercel project:

```env
GEMINI_API_KEY=your_gemini_api_key
PEXELS_API_KEY=your_pexels_api_key

# Optional
GEMINI_MODEL=gemini-3.8-flash        # override the model without a redeploy of code
ALLOWED_ORIGINS=my-custom-domain.com  # extra hosts allowed to call /api/* (comma-separated)
```

Do **not** commit API keys to the repository. The application is designed so these credentials are accessed by the serverless functions through environment variables.

## 🚀 Local Development

This project does not use a package manager or a `package.json` file. The frontend is a static HTML application, while the `api/` directory contains Vercel serverless functions.

For the complete application, deploy the repository to Vercel and configure the required environment variables. The API functions are configured in `vercel.json`.

If you only want to inspect the frontend, `index.html` can be opened directly in a browser, although the AI and image API features require the corresponding deployed/serverless endpoints and API credentials.

## ⚙️ API Endpoints

### `POST /api/gemini`

Accepts JSON: `{ hubungan, acara, gender, usia, hobi, budget, modifier? }`. `hubungan`, `acara`, `gender` and `modifier` (`murah` | `unik`) must match server-side allowlists; `usia` is 1–120, `budget` is Rp1.000–Rp1.000.000.000, `hobi` is capped at 300 characters. Returns `{ recommendations: [{ namaKado, estimasiHarga, alasan, kataKunciPencarian, keywordInggris }] }` (max 6). Upstream rate limits are surfaced as HTTP 429.

### `GET /api/pexels?query=<term>`

Returns `{ photo: { src, alt, photographer, photographerUrl, pageUrl } | null }` for one landscape image. Responses are CDN-cached (`s-maxage=86400`) to protect the Pexels quota (200 requests/hour by default).

Both endpoints validate the HTTP method, input, and that the request comes from the same host (or `localhost` / `ALLOWED_ORIGINS`).

## 📱 PWA & Caching

GIFTo includes a web app manifest and service worker. The service worker caches the application shell and skips `/api/` requests, so API calls continue to use the network rather than being served from the service-worker cache.

## 🔒 Security Notes

The repository includes several basic deployment protections through `vercel.json`, including `X-Frame-Options`, `X-Content-Type-Options`, a restrictive `Referrer-Policy`, and a `Permissions-Policy` that disables camera, microphone, and geolocation access.

The API functions also restrict allowed origins and validate incoming input before making upstream API requests.

**Rate limiting** is not implemented in code. Add a rule in the Vercel dashboard (Firewall → Custom Rules → Rate Limit) for `/api/gemini`, e.g. ~10 requests/minute per IP, and a looser one for `/api/pexels`. An origin check only deters casual browser abuse; it does not stop scripted clients, so the rate limit matters.

## 📌 Current Limitations

- Gift recommendations depend on the availability and behavior of the configured Gemini API.
- Gift images are illustrative Pexels photos rather than verified product listings, and prices are AI estimates.
- Pexels requires visible attribution; the app shows the photographer credit on each photo and a "Pexels" link in the footer — keep both if you modify the UI.
- The PWA service worker provides offline caching for the application shell; the AI and image APIs still require network access.
- Product links to Tokopedia and Shopee are search links, not an integrated checkout or product catalog.

## 📄 License

No license file is currently included in this repository. Unless a license is added, the repository should not be assumed to grant broad permission to reuse, modify, or redistribute the source code.
