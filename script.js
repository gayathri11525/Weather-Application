const apikey = "e3dd3a9d62cd5b5dc6e1f01f03652441"
const getWeatherButton = document.getElementById("getWeather");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");

getWeatherButton.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city === "") {
    weatherResult.innerHTML = "Please enter a city name.";
    return;
  }
  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${'e3dd3a9d62cd5b5dc6e1f01f03652441'}&units=metric`)
  .then(response => {
      if (!response.ok) {
        throw new Error("City not found");
      }
      return response.json();
    })
    .then(data => {
      const { name, main, weather } = data;
      weatherResult.innerHTML = `
        <h2>${name}</h2>
        <p>Temperature: ${main.temp}°C</p>
        <p>Weather: ${weather[0].description}</p>
        <p>Humidity: ${main.humidity}%</p>
      `;
    })
    .catch(error => {
      weatherResult.innerHTML = "Error: " + error.message;
    });
});