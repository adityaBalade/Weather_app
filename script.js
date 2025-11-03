const apiKey = "9aef3ccd486f44fb3c78fbc1a72ae598";
const weatherInfo = document.getElementById("weatherInfo");

window.onload = () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(showWeatherByLocation, showError);
  } else {
    weatherInfo.innerHTML = "<p>Geolocation not supported.</p>";
  }
};

function showWeatherByLocation(position) {
  const lat = position.coords.latitude;
  const lon = position.coords.longitude;
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
  fetchWeather(url);
}

function getWeatherByCity() {
  const city = document.getElementById("cityInput").value.trim();
  if (city === "") {
    alert("Please enter a city name!");
    return;
  }
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
  fetchWeather(url);
}

async function fetchWeather(url) {
  try {
    const response = await fetch(url);
    const data = await response.json();
    if (data.cod !== 200) {
      weatherInfo.innerHTML = `<p>City not found. Try again.</p>`;
      return;
    }

    const weatherHTML = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <p><b>${data.weather[0].main}</b> - ${data.weather[0].description}</p>
      <p>🌡 Temperature: ${data.main.temp}°C</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
      <p>🌬 Wind: ${data.wind.speed} m/s</p>
    `;

    weatherInfo.innerHTML = weatherHTML;
  } catch (error) {
    weatherInfo.innerHTML = `<p>Error fetching weather data.</p>`;
  }
}

function showError(error) {
  weatherInfo.innerHTML = `<p>Unable to get your location. Please search manually.</p>`;
}
