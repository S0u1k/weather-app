# Weather App

A responsive JavaScript weather application built with HTML, CSS, and the OpenWeatherMap API. Enter any city name to view current temperature, weather condition, humidity, and wind speed.

## Features

- City search via button click or `Enter` key
- Dynamic weather icons for Clear, Clouds, Rain, Drizzle, Mist/Haze/Fog, Snow, and Thunderstorm conditions
- Temperature in Celsius (`°C`), humidity percentage, and wind speed in `km/h`
- Friendly validation and error feedback for missing city names, invalid cities, invalid API keys, or network issues
- Client-side API key storage via `localStorage` so no secret key is hardcoded in source files
- Responsive frosted-glass card layout

## Setup & Usage

1. Get a free API key from [OpenWeatherMap](https://openweathermap.org/api).
2. Open `index.html` in a web browser (or serve the folder with a static server).
3. Enter your OpenWeatherMap API key in the **Configure API Key** box and click **Save** (stored only in your browser's `localStorage`).
4. Search for any city name to fetch live weather conditions.

## Project Structure

- `index.html` — App markup and weather display layout
- `style.css` — Responsive glassmorphism styling and animations
- `script.js` — OpenWeatherMap API integration, error handling, and DOM updates
- `image/` — Weather condition and UI icons
