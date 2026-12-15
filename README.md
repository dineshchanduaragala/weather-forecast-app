# Weather Forecast App

A responsive weather forecast application built with **React + Vite** and the **OpenWeatherMap API** (`/data/2.5/weather` and `/data/2.5/forecast`).

## Features

- Search real-time weather and forecasts for any city worldwide
- Detect current weather and city/country automatically via browser geolocation
- **Next 24 Hours** forecast (3-hour intervals with precipitation chance) and **5-Day Weather Forecast**
- Live OpenWeather weather icons, condition descriptions, visibility, wind speed, humidity, and pressure
- `°C` / `°F` temperature unit toggle in the navbar
- Loading states and inline error handling

## Project Structure

```text
weather-forecast-app/
├── .env.example
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── App.jsx
    ├── App.css
    ├── index.css
    ├── main.jsx
    ├── utils/
    │   └── weather.js
    └── components/
        ├── Navbar.jsx
        ├── SearchBox.jsx
        ├── WeatherCard.jsx
        ├── Forecast.jsx
        └── Footer.jsx
```

## Setup & Running Locally

> **Windows PowerShell note:** If `npm` is blocked by execution policy (`npm.ps1`), use `npm.cmd`.

1. Create `.env` from `.env.example`:

```env
VITE_OPENWEATHER_API_KEY=your_openweather_api_key_here
```

2. Install and run:

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start Vite development server
- `npm run build` — Build production bundle into `dist/`
- `npm run lint` — Run ESLint
- `npm run preview` — Preview production build locally

## Deploying to Vercel

This project includes [vercel.json](vercel.json) pre-configured for Vite static deployment and SPA routing.

1. Commit and push your repository to GitHub (`.env` is gitignored).
2. Import the project on Vercel with **Root Directory** set to `./` (build settings are auto-detected from `vercel.json`).
3. Add `VITE_OPENWEATHER_API_KEY` under **Project Settings → Environment Variables** (for Production and Preview).
4. Click **Deploy**.
