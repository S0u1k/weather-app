<div align="center">

# 🌦️ Weather App

**A responsive, zero-config JavaScript weather app powered by the Open-Meteo API — no API key required.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-2ea44f?style=for-the-badge&logo=github)](https://s0u1k.github.io/weather-app/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](./index.html)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](./style.css)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](./script.js)
[![Open-Meteo](https://img.shields.io/badge/API-Open--Meteo-0284c7?style=for-the-badge)](https://open-meteo.com/)

### 🚀 [Launch Live Weather App →](https://s0u1k.github.io/weather-app/)

<br />

<img src="./assets/preview.png" alt="Weather App Live Preview" width="680" />

<br /><br />

<p>
  <img src="./image/clear.png" alt="Clear Sky" width="44" />&nbsp;&nbsp;
  <img src="./image/clouds.png" alt="Cloudy" width="44" />&nbsp;&nbsp;
  <img src="./image/drizzle.png" alt="Drizzle" width="44" />&nbsp;&nbsp;
  <img src="./image/rain.png" alt="Rain" width="44" />&nbsp;&nbsp;
  <img src="./image/mist.png" alt="Mist and Fog" width="44" />&nbsp;&nbsp;
  <img src="./image/snow.png" alt="Snow" width="44" />
</p>

</div>

---

## ✨ Features

- **Live Out-of-the-Box Forecasts:** Automatically loads current weather for **Kolkata, India** on startup and lets you search any city worldwide with zero API key setup.
- **Fast Search Controls:** Search by clicking the search button or pressing `Enter`.
- **Rich Weather Metrics:** Displays rounded temperature (`°C`), city & country name, weather condition label, humidity (`%`), and wind speed (`km/h`).
- **Comprehensive WMO Icon Mapping:** Maps 28 WMO weather codes (`WMO_WEATHER`) to custom local icons for Clear, Cloudy, Drizzle, Rain, Fog/Mist, Snow, and Thunderstorm states.
- **Resilient Error Handling:** Clean inline feedback for empty searches, unknown cities, HTTP errors, and network issues.
- **Modern Glassmorphism UI:** Responsive frosted-glass card (`min(92vw, 430px)`) over a layered atmospheric gradient backdrop with smooth entrance animations.

## 🛠️ Tech Stack & APIs

| Layer | Details |
| :--- | :--- |
| **Frontend** | Semantic HTML5, CSS3 (Glassmorphism + Keyframe Animations), Vanilla JavaScript (ES6+ `async`/`await`) |
| **Geocoding API** | [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) (`geocoding-api.open-meteo.com`) |
| **Weather API** | [Open-Meteo Forecast API](https://open-meteo.com/en/docs) (`api.open-meteo.com`) |
| **Hosting** | [GitHub Pages](https://s0u1k.github.io/weather-app/) |

## 📁 Project Structure

```text
weather-app/
├── assets/
│   └── preview.png        # Live app screenshot
├── image/
│   ├── clear.png          # Weather & UI icons
│   ├── clouds.png
│   ├── drizzle.png
│   ├── humidity.png
│   ├── mist.png
│   ├── rain.png
│   ├── search.png
│   ├── snow.png
│   └── wind.png
├── index.html             # App markup & weather card layout
├── style.css              # Responsive glassmorphism styles
├── script.js              # Open-Meteo integration & WMO icon mapping
├── .gitignore
└── README.md
```

## 💻 Run Locally

```bash
git clone https://github.com/S0u1k/weather-app.git
cd weather-app
```

Then open [`index.html`](./index.html) directly in your browser, or explore the **[Live Demo](https://s0u1k.github.io/weather-app/)**.

---

<div align="center">
  Built by <a href="https://github.com/S0u1k"><strong>S0u1k</strong></a>
</div>
