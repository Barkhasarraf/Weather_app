const apiKey = "6f3c8cfd98614348844154624261805";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

// Search button click
searchBtn.addEventListener("click", () => {
  searchWeather();
});

// Enter key support
cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchWeather();
  }
});

function searchWeather() {

  let city = cityInput.value.trim();

  if (city === "") {
    alert("Please enter a city name");
    return;
  }

  // Automatically prefer India if user only types city
  if (!city.includes(",")) {
    city = city + ", India";
  }

  const apiUrl =
    `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;

  fetch(apiUrl)

    .then(response => response.json())

    .then(data => {

      // Error handling
      if (data.error) {
        alert("City not found!");
        return;
      }

      // Location
      document.getElementById("cityName").innerText =
        `${data.location.name}, ${data.location.region}, ${data.location.country}`;

      // Temperature
      document.getElementById("temp").innerText =
        `Temperature: ${data.current.temp_c}°C`;

      // Weather condition
      document.getElementById("condition").innerText =
        `Condition: ${data.current.condition.text}`;

      // Humidity
      document.getElementById("humidity").innerText =
        `Humidity: ${data.current.humidity}%`;

      // Wind speed
      document.getElementById("wind").innerText =
        `Wind Speed: ${data.current.wind_kph} km/h`;

    })

    .catch(error => {
      console.log(error);
      alert("Something went wrong!");
    });
}