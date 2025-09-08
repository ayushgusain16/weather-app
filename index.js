// ---------------------- Temperature Toggle ----------------------
const toggleTemperatureUnit = (activeBtn, inactiveBtn) => {
  activeBtn?.classList.add('btn-primary');
  activeBtn?.classList.remove('btn-outline-primary');
  inactiveBtn?.classList.add('btn-outline-primary');
  inactiveBtn?.classList.remove('btn-primary');
};

const initTemperatureToggle = () => {
  const btnCelsius = document.getElementById('btnC');
  const btnFahrenheit = document.getElementById('btnF');

  btnCelsius?.addEventListener('click', () => toggleTemperatureUnit(btnCelsius, btnFahrenheit));
  btnFahrenheit?.addEventListener('click', () => toggleTemperatureUnit(btnFahrenheit, btnCelsius));
};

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

  const { latitude, longitude } = result;
  console.log('Latitude:', latitude, 'Longitude:', longitude);

  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(latitude)}&longitude=${encodeURIComponent(longitude)}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code,visibility&timezone=auto`;
  const weatherResponse = await fetch(weatherUrl);
  if (!weatherResponse.ok) throw new Error(`Weather API HTTP ${weatherResponse.status}`);

  return weatherResponse.json();
};

// ---------------------- Form Submit Logic ----------------------
const handleFormSubmit = async (event, input, cardInfo, loader, inputError) => {
  event.preventDefault();

  const city = validateInput(input, inputError, cardInfo);
  if (!city) return;

  loader?.classList.remove('d-none');
  cardInfo?.classList.add('info-hidden');

  try {
    const weatherData = await fetchWeatherData(city);
    console.table(weatherData);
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

// ---------------------- Initialize ----------------------
document.addEventListener("DOMContentLoaded", () => {
  initTemperatureToggle();
  initSearchForm();
  initInputValidation();
});
