const API_KEY_STORAGE = 'openweather_api_key';

const WEATHER_ICONS = {
    Clear: './image/clear.png',
    Clouds: './image/clouds.png',
    Drizzle: './image/drizzle.png',
    Mist: './image/mist.png',
    Haze: './image/mist.png',
    Fog: './image/mist.png',
    Smoke: './image/mist.png',
    Dust: './image/mist.png',
    Sand: './image/mist.png',
    Ash: './image/mist.png',
    Rain: './image/rain.png',
    Thunderstorm: './image/rain.png',
    Squall: './image/rain.png',
    Tornado: './image/rain.png',
    Snow: './image/snow.png'
};

const searchBar = document.querySelector('#input');
const searchBtn = document.querySelector('.s-btn');
const weatherIcon = document.querySelector('.weather-icon');
const weatherBox = document.querySelector('#weather-box');
const errorBox = document.querySelector('#error-box');
const errorText = document.querySelector('#error-text');
const apiSetup = document.querySelector('#api-setup');
const apiKeyInput = document.querySelector('#api-key-input');
const saveKeyBtn = document.querySelector('#save-key-btn');
const keyToggleBtn = document.querySelector('#key-toggle-btn');

function getApiKey() {
    return (localStorage.getItem(API_KEY_STORAGE) || '').trim();
}

function showError(message) {
    errorText.textContent = message;
    errorBox.style.display = 'block';
    weatherBox.style.display = 'none';
    errorBox.classList.remove('ani');
    void errorBox.offsetWidth;
    errorBox.classList.add('ani');
}

function renderWeather(data) {
    const weatherMain = data.weather?.[0]?.main || 'Clouds';
    const weatherDesc = data.weather?.[0]?.description || '';
    const windKmh = Math.round((data.wind?.speed || 0) * 3.6);

    document.querySelector('.temp').textContent = `${Math.round(data.main.temp)}°C`;
    document.querySelector('.city').textContent = data.name;
    document.querySelector('.condition').textContent = weatherDesc;
    document.querySelector('.humi').textContent = `${data.main.humidity}%`;
    document.querySelector('.wind').textContent = `${windKmh} km/h`;

    weatherIcon.src = WEATHER_ICONS[weatherMain] || './image/clouds.png';
    weatherIcon.alt = weatherDesc || weatherMain;

    errorBox.style.display = 'none';
    weatherBox.style.display = 'block';
    weatherBox.classList.remove('ani');
    void weatherBox.offsetWidth;
    weatherBox.classList.add('ani');
}

async function checkWeather(city) {
    const trimmedCity = city.trim();
    if (!trimmedCity) {
        showError('Please enter a city name.');
        return;
    }

    const apiKey = getApiKey();
    if (!apiKey) {
        apiSetup.hidden = false;
        showError('Please configure your OpenWeatherMap API key first.');
        return;
    }

    try {
        const endpoint = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(trimmedCity)}&appid=${encodeURIComponent(apiKey)}&units=metric`;
        const response = await fetch(endpoint);

        if (response.status === 404) {
            showError('Invalid city name. Please try again.');
            return;
        }
        if (response.status === 401) {
            apiSetup.hidden = false;
            showError('Invalid or inactive API key.');
            return;
        }
        if (!response.ok) {
            showError(`Unable to fetch weather data (HTTP ${response.status}).`);
            return;
        }

        const data = await response.json();
        renderWeather(data);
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

saveKeyBtn.addEventListener('click', () => {
    const key = apiKeyInput.value.trim();
    if (!key) {
        showError('API key cannot be empty.');
        return;
    }
    localStorage.setItem(API_KEY_STORAGE, key);
    apiKeyInput.value = '';
    apiSetup.hidden = true;
    errorBox.style.display = 'none';
    if (searchBar.value.trim()) {
        checkWeather(searchBar.value);
    }
});

keyToggleBtn.addEventListener('click', () => {
    apiSetup.hidden = !apiSetup.hidden;
});

if (!getApiKey()) {
    apiSetup.hidden = false;
}
