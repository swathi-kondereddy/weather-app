var weatherApi = "/weather";
const weatherForm = document.querySelector("form");
const search = document.querySelector("input");
const weatherIcon = document.querySelector(".weatherIcon i");
const weatherCondition = document.querySelector(".weatherCondition");
const tempElement = document.querySelector(".temperature span");
const locationElemnt = document.querySelector(".place");
const dateElement = document.querySelector(".date");

// Show current date
const currentdate = new Date();
const options = { month: "long" };
const monthname = currentdate.toLocaleString("en-US", options);
dateElement.textContent = currentdate.getDate() + " " + monthname;

// Try geolocation
if ("geolocation" in navigator) {
  locationElemnt.textContent = "Loading...";
  navigator.geolocation.getCurrentPosition(
    function (position) {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      const apiUrl = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`;
      fetch(apiUrl)
        .then((response) => response.json())
        .then((data) => {
          if (data && data.address && data.address.city) {
            ShowData(data.address.city);
          } else {
            locationElemnt.textContent = "City not found";
          }
        })
        .catch((error) => console.log(error));
    },
    function (error) {
      console.log(error.message);
    }
  );
} else {
  console.log("geolocation not available");
}

// Handle form submit
weatherForm.addEventListener("submit", (e) => {
  e.preventDefault();
  locationElemnt.textContent = "Loading...";
  weatherIcon.className = "";
  tempElement.textContent = "";
  weatherCondition.textContent = "";
  ShowData(search.value);
});

// Show data function
function ShowData(city) {
  getWeatherData(city, (result) => {
    if (result.cod === 200) {
      // Icon logic
      const condition = result.weather[0].main.toLowerCase();
      if (condition.includes("rain")) {
        weatherIcon.className = "wi wi-day-rain";
      } else if (condition.includes("fog")) {
        weatherIcon.className = "wi wi-day-fog";
      } else if (condition.includes("clear")) {
        weatherIcon.className = "wi wi-day-sunny";
      } else {
        weatherIcon.className = "wi wi-day-cloudy";
      }

      locationElemnt.textContent = result.name;
      tempElement.textContent =
        (result.main.temp - 273.15).toFixed(2) + String.fromCharCode(176);
      weatherCondition.textContent =
        result.weather[0].description.toUpperCase();
    } else {
      locationElemnt.textContent = "City not found";
    }
  });
}

// Fetch weather from backend
function getWeatherData(city, callback) {
  const locationApi = weatherApi + "?address=" + city;
  fetch(locationApi).then((response) => {
    response.json().then((data) => {
      callback(data);
    });
  });
}
