const WMO_WEATHER = {
    0: { label: 'Clear Sky', icon: './image/clear.png' },
    1: { label: 'Mainly Clear', icon: './image/clear.png' },
    2: { label: 'Partly Cloudy', icon: './image/clouds.png' },
    3: { label: 'Overcast', icon: './image/clouds.png' },
    45: { label: 'Foggy', icon: './image/mist.png' },
    48: { label: 'Rime Fog', icon: './image/mist.png' },
    51: { label: 'Light Drizzle', icon: './image/drizzle.png' },
    53: { label: 'Moderate Drizzle', icon: './image/drizzle.png' },
    55: { label: 'Dense Drizzle', icon: './image/drizzle.png' },
    56: { label: 'Freezing Drizzle', icon: './image/drizzle.png' },
    57: { label: 'Heavy Freezing Drizzle', icon: './image/drizzle.png' },
    61: { label: 'Slight Rain', icon: './image/rain.png' },
    63: { label: 'Moderate Rain', icon: './image/rain.png' },
    65: { label: 'Heavy Rain', icon: './image/rain.png' },
    66: { label: 'Freezing Rain', icon: './image/rain.png' },
    67: { label: 'Heavy Freezing Rain', icon: './image/rain.png' },
    71: { label: 'Slight Snowfall', icon: './image/snow.png' },
    73: { label: 'Moderate Snowfall', icon: './image/snow.png' },
    75: { label: 'Heavy Snowfall', icon: './image/snow.png' },
    77: { label: 'Snow Grains', icon: './image/snow.png' },
    80: { label: 'Rain Showers', icon: './image/rain.png' },
    81: { label: 'Moderate Rain Showers', icon: './image/rain.png' },
    82: { label: 'Violent Rain Showers', icon: './image/rain.png' },
    85: { label: 'Snow Showers', icon: './image/snow.png' },
    86: { label: 'Heavy Snow Showers', icon: './image/snow.png' },
    95: { label: 'Thunderstorm', icon: './image/rain.png' },
    96: { label: 'Thunderstorm with Hail', icon: './image/rain.png' },
    99: { label: 'Severe Thunderstorm', icon: './image/rain.png' }
};

const searchBar = document.querySelector('#input');
const searchBtn = document.querySelector('.s-btn');
const weatherIcon = document.querySelector('.weather-icon');
const weatherBox = document.querySelector('#weather-box');
const errorBox = document.querySelector('#error-box');
const errorText = document.querySelector('#error-text');

function triggerAnimation(el) {
    el.classList.remove('ani');
    void el.offsetWidth;
    el.classList.add('ani');
}

function showError(message) {
    errorText.textContent = message;
    errorBox.style.display = 'block';
    weatherBox.style.display = 'none';
    triggerAnimation(errorBox);
}

function renderWeather(place, current) {
    const meta = WMO_WEATHER[current.weather_code] || {
        label: 'Cloudy',
        icon: './image/clouds.png'
    };
    const locationTitle = place.country ? `${place.name}, ${place.country}` : place.name;

    document.querySelector('.temp').textContent = `${Math.round(current.temperature_2m)}°C`;
    document.querySelector('.city').textContent = locationTitle;
    document.querySelector('.condition').textContent = meta.label;
    document.querySelector('.humi').textContent = `${Math.round(current.relative_humidity_2m)}%`;
    document.querySelector('.wind').textContent = `${Math.round(current.wind_speed_10m)} km/h`;

    weatherIcon.src = meta.icon;
    weatherIcon.alt = meta.label;

    errorBox.style.display = 'none';
    weatherBox.style.display = 'block';
    triggerAnimation(weatherBox);
}

async function checkWeather(city) {
    const trimmedCity = city.trim();
    if (!trimmedCity) {
        showError('Please enter a city name.');
        return;
    }

    try {
        const geoRes = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(trimmedCity)}&count=1&language=en&format=json`
        );
        if (!geoRes.ok) {
            showError(`Unable to look up city (HTTP ${geoRes.status}).`);
            return;
        }

        const geoData = await geoRes.json();
        const place = geoData.results?.[0];
        if (!place) {
            showError('City not found. Please check the spelling.');
            return;
        }

        const weatherRes = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`
        );
        if (!weatherRes.ok) {
            showError(`Unable to fetch weather data (HTTP ${weatherRes.status}).`);
            return;
        }

        const weatherData = await weatherRes.json();
        if (!weatherData.current) {
            showError('Weather data is unavailable for this location.');
            return;
        }

        renderWeather(place, weatherData.current);
    } catch {
        showError('Network error. Please check your connection.');
    }
}

searchBtn.addEventListener('click', () => {
    checkWeather(searchBar.value);
});

searchBar.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        checkWeather(searchBar.value);
    }
});

checkWeather('Kolkata');
