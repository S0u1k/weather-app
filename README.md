# Weather App

A responsive JavaScript weather application built with HTML, CSS, and the [Open-Meteo](https://open-meteo.com/) API — **no API key required**, works live out of the box.

**[Live Demo](https://s0u1k.github.io/weather-app/)**

## Features

- Live city search via button click or `Enter` key (with automatic default load for Kolkata)
- Zero-config public weather & geocoding API (no API key or signup required)
- Dynamic weather icons for Clear, Cloudy, Drizzle, Rain, Fog/Mist, Snow, and Thunderstorm conditions
- Temperature (`°C`), humidity percentage (`%`), and wind speed (`km/h`)
- Clean validation and error feedback for empty input, unknown cities, or network errors
- Responsive glassmorphism card design

## Local Usage

Open `index.html` directly in your browser or visit the **[Live Demo](https://s0u1k.github.io/weather-app/)**.

## Project Structure

- `index.html` — App markup and weather card layout
- `style.css` — Responsive glassmorphism styling and animations
- `script.js` — Open-Meteo geocoding + forecast integration and DOM updates
- `image/` — Weather condition and UI icons
