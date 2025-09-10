// ---------------------- Input Logic ----------------------
const showInputError = (inputError, message) => {
  if (inputError) {
    inputError.textContent = message;
    inputError.classList.remove('d-none');
  }
};

const hideInputError = (inputError) => {
  inputError?.classList.add('d-none');
};

const validateInput = (input, inputError, cardInfo) => {
  const value = input?.value.trim();
  if (!value) {
    showInputError(inputError, 'Please enter a city name.');
    cardInfo?.classList.add('info-hidden');
    return null;
  }
  hideInputError(inputError);
  return value;
};

const handleInputChange = (input, inputError) => {
  if (input.value.trim().length > 0) {
    hideInputError(inputError);
  }
};

const initInputValidation = () => {
  const input = document.getElementById('text');
  const inputError = document.getElementById('inputError');

  input?.addEventListener('input', () => handleInputChange(input, inputError));
};

// ---------------------- Weather Fetch Logic ----------------------
const fetchWeatherData = async (city) => {
  const geocodingUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

  const geocodingResponse = await fetch(geocodingUrl);
  if (!geocodingResponse.ok) throw new Error(`Geocoding API HTTP ${geocodingResponse.status}`);
  
  const geocodingData = await geocodingResponse.json();
  const result = geocodingData?.results?.[0];
  
  if (!result) throw new Error(`No results found for city: ${city}`);

  const { latitude, longitude, name, country } = result;

  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(latitude)}&longitude=${encodeURIComponent(longitude)}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code,visibility&timezone=auto`;
  const weatherResponse = await fetch(weatherUrl);
  if (!weatherResponse.ok) throw new Error(`Weather API HTTP ${weatherResponse.status}`);

  const weatherData = await weatherResponse.json();
  return {
    weather: weatherData,
    location: { name, country }
  };
};

const setCityName = (location) => {
  const cityNameEl = document.getElementById('city-name');
  if (cityNameEl) {
    const parts = [location?.name, location?.country].filter(Boolean);
    cityNameEl.textContent = parts.join(', ');
  }
};

const setTemperature = (weather) => {
  const tempEl = document.getElementById('temp-value');
    if (tempEl && weather?.current?.temperature_2m) {
      tempEl.textContent = Math.round(weather.current.temperature_2m);
    }
  };

  const setFeelLike = (weather) => {
    const feelsEl = document.getElementById('feels-like-value');
    if (feelsEl && weather?.current?.apparent_temperature) {
      feelsEl.textContent = `${Math.round(weather.current.apparent_temperature)}°`;
    }
  };

  const setHumidity = (weather) => {
    const humidityEl = document.getElementById('humidity-value');
    if (humidityEl && weather?.current?.relative_humidity_2m) {
      humidityEl.textContent = `${Math.round(weather.current.relative_humidity_2m)}%`;
    }
  };

  const setWind = (weather) => {
    const windEl = document.getElementById('wind-speed-value');
    if (windEl && weather?.current?.wind_speed_10m) {
      windEl.textContent = `${Math.round(weather.current.wind_speed_10m)} km/h`;
    }
  };

  const setVisibility = (weather) => {
    const visibilityEl = document.getElementById('visibility-value');
    if (visibilityEl && weather?.current?.visibility) {
      visibilityEl.textContent = `${Math.round(weather.current.visibility)} m`;
    }
  };

// ---------------------- Form Submit Logic ----------------------
const handleFormSubmit = async (event, input, cardInfo, loader, inputError) => {
  event.preventDefault();

  const city = validateInput(input, inputError, cardInfo);
  if (!city) return;

  loader?.classList.remove('d-none');
  cardInfo?.classList.add('info-hidden');

  try {
    const { weather, location } = await fetchWeatherData(city);
    setCityName(location);
    setTemperature(weather);
    setFeelLike(weather);
    setHumidity(weather);
    setWind(weather);
    setVisibility(weather);
    cardInfo?.classList.remove('info-hidden');
  } catch (error) {
    console.error('Failed to fetch weather data:', error);
    showInputError(inputError, error.message);
    cardInfo?.classList.add('info-hidden');
  } finally {
    loader?.classList.add('d-none');
  }
};

const initSearchForm = () => {
  const searchForm = document.getElementById('searchForm');
  const input = document.getElementById('text');
  const cardInfo = document.getElementById('card-info');
  const loader = document.getElementById('loader');
  const inputError = document.getElementById('inputError');

  searchForm?.addEventListener('submit', (event) => handleFormSubmit(event, input, cardInfo, loader, inputError));
};

// ---------------------- Temperature Toggle ----------------------
const convertTemperature = (activeBtn) => {
  const tempEl = document.getElementById('temp-value');
  const temperature = tempEl.textContent;
  if (activeBtn?.textContent === '°F') {
    tempEl.textContent = (temperature * 9/5) + 32;
  } else {
    tempEl.textContent = (temperature - 32) * 5/9
  }
};

const toggleTemperatureUnit = (activeBtn, inactiveBtn) => {
  activeBtn?.classList.add('btn-primary');
  activeBtn?.classList.remove('btn-outline-primary');
  inactiveBtn?.classList.add('btn-outline-primary');
  inactiveBtn?.classList.remove('btn-primary');
  convertTemperature(activeBtn);
};

const initTemperatureToggle = () => {
  const btnCelsius = document.getElementById('btnC');
  const btnFahrenheit = document.getElementById('btnF');

  btnCelsius?.addEventListener('click', () => toggleTemperatureUnit(btnCelsius, btnFahrenheit));
  btnFahrenheit?.addEventListener('click', () => toggleTemperatureUnit(btnFahrenheit, btnCelsius));
};

// ---------------------- Initialize ----------------------
document.addEventListener("DOMContentLoaded", () => {
  initTemperatureToggle();
  initSearchForm();
  initInputValidation();
});
