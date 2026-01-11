// OpenWeatherMap API key
const API_KEY = "1d8ac9ff2fa7c56dd771c8bfb1e492d2";

// DOM elements
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherInfo = document.getElementById("weatherInfo");
const errorMsg = document.getElementById("error");

// Button click event
searchBtn.addEventListener("click", getWeather);

function getWeather() {
  const cityName = cityInput.value.trim();

  if (cityName === "") {
    errorMsg.textContent = "Please enter a city name";
    return;
  }

  // Clear previous data
  weatherInfo.innerHTML = "";
  errorMsg.textContent = "";

  fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
  )
    .then((response) => {
      if (!response.ok) {
        throw new Error("City not found");
      }
      return response.json();
    })
    .then((data) => {
      displayWeather(data);
    })
    .catch((error) => {
      errorMsg.textContent = error.message;
    });
}

function displayWeather(data) {
  weatherInfo.innerHTML = `
    <div class="temp">${Math.round(data.main.temp)}°C</div>
    <div class="description">${data.weather[0].description}</div>
    <div>Humidity: ${data.main.humidity}%</div>
    <div>Wind Speed: ${data.wind.speed} km/h</div>
  `;
}
