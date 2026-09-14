# 🎁 GIFTo — AI Gift Assistant

![Status](https://img.shields.io/badge/Status-Live_on_Vercel-success?style=for-the-badge&logo=vercel)
![Frontend](https://img.shields.io/badge/Frontend-Vanilla_JavaScript-blue?style=for-the-badge)
![Backend](https://img.shields.io/badge/Backend-Vercel_Serverless-black?style=for-the-badge&logo=vercel)

GIFTo is a web-based AI gift assistant that helps users discover gift ideas based on the recipient's relationship, occasion, age, hobbies, and budget. The application combines Google Gemini for recommendations with Pexels for representative product imagery.

## 🌐 Live Demo

**[Open GIFTo](https://ai-gift-prediction.vercel.app/)**

## ✨ Features

- **AI-powered recommendations** — Generates personalized gift suggestions through the Google Gemini API.
- **Budget-aware suggestions** — The recommendation request includes the user's budget as part of the input.
- **Gift imagery** — Uses the Pexels API to retrieve a representative landscape image for a gift search.
- **Favorites** — Save gift ideas for later reference.
- **Search history** — Revisit previous gift searches from the application interface.
- **Sharing** — Share gift ideas through WhatsApp.
- **Marketplace search** — Open product searches on Tokopedia and Shopee from the gift results.
- **Light and dark themes** — The interface supports an adaptive dark theme.
- **Progressive Web App (PWA)** — Includes a web app manifest, installable icons, and a service worker for application-shell caching.
- **Serverless API layer** — Gemini and Pexels credentials are kept on the server side through Vercel Functions rather than exposed in the browser.

## 🧠 How It Works

1. The user provides information about the recipient, occasion, age, hobbies, and budget.
2. The frontend sends the gift request to the `/api/gemini` serverless endpoint.
3. The serverless function validates the request and forwards it to Google's Generative Language API using the `GEMINI_API_KEY` environment variable.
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
```

Do **not** commit API keys to the repository. The application is designed so these credentials are accessed by the serverless functions through environment variables.

## 🚀 Local Development

This project does not use a package manager or a `package.json` file. The frontend is a static HTML application, while the `api/` directory contains Vercel serverless functions.

For the complete application, deploy the repository to Vercel and configure the required environment variables. The API functions are configured in `vercel.json`.

If you only want to inspect the frontend, `index.html` can be opened directly in a browser, although the AI and image API features require the corresponding deployed/serverless endpoints and API credentials.

## ⚙️ API Endpoints

### `POST /api/gemini`

Accepts a JSON body containing a `prompt` string. The serverless function validates the request before forwarding it to the configured Gemini model.

### `GET /api/pexels?query=<term>`

Accepts a gift-related image search query and requests one landscape image from Pexels.

Both endpoints include basic method, input, and origin validation.

## 📱 PWA & Caching

GIFTo includes a web app manifest and service worker. The service worker caches the application shell and skips `/api/` requests, so API calls continue to use the network rather than being served from the service-worker cache.

## 🔒 Security Notes

The repository includes several basic deployment protections through `vercel.json`, including `X-Frame-Options`, `X-Content-Type-Options`, a restrictive `Referrer-Policy`, and a `Permissions-Policy` that disables camera, microphone, and geolocation access.

The API functions also restrict allowed origins and validate incoming input before making upstream API requests.

## 📌 Current Limitations

- Gift recommendations depend on the availability and behavior of the configured Gemini API.
- Gift images are representative Pexels images rather than verified product listings.
- The PWA service worker provides offline caching for the application shell; the AI and image APIs still require network access.
- Product links to Tokopedia and Shopee are search links, not an integrated checkout or product catalog.

## 📄 License

No license file is currently included in this repository. Unless a license is added, the repository should not be assumed to grant broad permission to reuse, modify, or redistribute the source code.
