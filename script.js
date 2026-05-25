// DOM Elements

const city =
  document.getElementById("city");

const date =
  document.getElementById("date");

const temperature =
  document.getElementById("temperature");

const condition =
  document.getElementById("condition");

const weatherIcon =
  document.getElementById("weather-icon");

const humidity =
  document.getElementById("humidity");

const wind =
  document.getElementById("wind");

const pressure =
  document.getElementById("pressure");

const uv =
  document.getElementById("uv");

const searchInput =
  document.getElementById("search-input");

const searchBtn =
  document.getElementById("search-btn");

const hourly =
  document.getElementById("hourly");


// Search Weather Function

function searchWeather(){

  const cityName =
    searchInput.value.trim();

  // Empty Input Check

  if(cityName === ""){

    alert("Please enter a city name");

    return;
  }

  // Fetch Coordinates

  getCoordinates(cityName);
  updateDateTime();
}


// Search Button Click

searchBtn.addEventListener(
  "click",
  searchWeather
);


// Enter Key Support

searchInput.addEventListener(
  "keydown",
  (event) => {

    if(event.key === "Enter"){

      searchWeather();
    }

  }
);


// Get Coordinates Function

async function getCoordinates(cityName){

  try{

    // Geocoding API

    const response =
      await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1`
      );

    const data =
      await response.json();

    // First Result

const location =
  data.results[0];
  // Update City Name

city.innerHTML =
  location.name;

// Latitude

const latitude =
  location.latitude;

// Longitude

const longitude =
  location.longitude;

console.log(latitude);
console.log(longitude);

// Fetch Weather

getWeather(latitude, longitude);

  }

  catch(error){

    console.log(
      "Error fetching coordinates"
    );

  }

}
// Get Weather Function

async function getWeather(latitude, longitude){

  try{

   const response =
  await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,pressure_msl,wind_speed_10m,weather_code&hourly=temperature_2m,weather_code`
  );

    const data =
      await response.json();

   // Current Weather Data

const current =
  data.current;
  // Hourly Data

const hourlyData =
  data.hourly;

console.log(hourlyData);

// Update Temperature

temperature.innerHTML =
  `${Math.round(current.temperature_2m)}°`;

// Update Humidity

humidity.innerHTML =
  `${current.relative_humidity_2m}%`;

// Update Wind Speed

wind.innerHTML =
  `${current.wind_speed_10m} km/h`;

// Update Pressure

pressure.innerHTML =
  `${current.pressure_msl} hPa`;

// Update Weather Condition

condition.innerHTML =
  getWeatherCondition(current.weather_code);
  // Update Weather Icon


  weatherIcon.src =
  getWeatherIcon(current.weather_code);

updateBackground(current.weather_code);
  // Clear Old Hourly Cards

hourly.innerHTML = "";


// Loop Through 8 Hours

for(let i = 0; i < 8; i++){

  // Time

  const time =
    hourlyData.time[i];

  // Temperature

  const temp =
    Math.round(
      hourlyData.temperature_2m[i]
    );

  // Weather Code

  const code =
    hourlyData.weather_code[i];

  // Convert Time

  const hour =
    new Date(time)
    .toLocaleTimeString(
      [],
      {
        hour: "numeric"
      }
    );

  // Create Card

  const card = `

    <div class="hour-card">

      <p>${hour}</p>

      <img src="${getWeatherIcon(code)}">

      <h4>${temp}°</h4>

    </div>

  `;

  // Add Card

  hourly.innerHTML += card;

}

console.log(current);
  }

  catch(error){

    console.log(
      "Error fetching weather data"
    );

  }

}
// Weather Condition Function

function getWeatherCondition(weatherCode){

  // Clear Sky

  if(weatherCode === 0){

    return "Clear Sky";
  }

  // Mainly Clear

  else if(weatherCode === 1){

    return "Mainly Clear";
  }

  // Partly Cloudy

  else if(weatherCode === 2){

    return "Partly Cloudy";
  }

  // Overcast

  else if(weatherCode === 3){

    return "Overcast";
  }

  // Rain

  else if(weatherCode >= 51 &&
          weatherCode <= 67){

    return "Rainy";
  }

  // Snow

  else if(weatherCode >= 71 &&
          weatherCode <= 77){

    return "Snow";
  }

  // Thunderstorm

  else if(weatherCode >= 95){

    return "Thunderstorm";
  }

  // Default

  else{

    return "Weather Unknown";
  }

}
// Get Weather Icon Function

function getWeatherIcon(code){

  // Clear Sky

  if(code === 0){

    return "icons/clear.png";
  }

  // Cloudy

  else if(
    code === 1 ||
    code === 2 ||
    code === 3
  ){

    return "icons/cloudy.png";
  }

  // Rain

  else if(
    code >= 51 &&
    code <= 67
  ){

    return "icons/rain.png";
  }

  // Snow

  else if(
    code >= 71 &&
    code <= 77
  ){

    return "icons/snow.png";
  }

  // Thunderstorm

  else if(
    code >= 95 &&
    code <= 99
  ){

    return "icons/thunderstorm.png";
  }

  // Default

  else{

    return "icons/cloudy.png";
  }

}
// Update Background Function

function updateBackground(weatherCode){

  // Clear Sky

  if(weatherCode === 0){

    document.body.style.backgroundImage =
      "url('backgrounds/sunny.png')";
  }

  // Cloudy

  else if(
    weatherCode === 1 ||
    weatherCode === 2 ||
    weatherCode === 3
  ){

    document.body.style.backgroundImage =
      "url('backgrounds/cloudy.png')";
  }

  // Rain

  else if(
    weatherCode >= 51 &&
    weatherCode <= 67
  ){

    document.body.style.backgroundImage =
      "url('backgrounds/rainy.png')";
  }

  // Snow

  else if(
    weatherCode >= 71 &&
    weatherCode <= 77
  ){

    document.body.style.backgroundImage =
      "url('backgrounds/snow.png')";
  }

  // Default

  else{

    document.body.style.backgroundImage =
      "url('backgrounds/night.png')";
  }

}
// Update Date And Time

function updateDateTime(){

  const now =
    new Date();

  date.innerHTML =
    now.toLocaleString(
      "en-US",
      {
        weekday: "long",
        hour: "numeric",
        minute: "numeric"
      }
    );

}
searchInput.value = "Delhi";

getCoordinates("Delhi");