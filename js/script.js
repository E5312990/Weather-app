
// script.js

const inputBox = document.getElementById('inputBox');  // City input box
const searchBtn = document.getElementById('searchBtn');  // Search button
const weather_img = document.querySelector('.weather_img');  // Weather icon
const temperature = document.querySelector('.temperature');  // Temperature display
const description = document.querySelector('.description');  // Weather description
const humidity = document.getElementById('humidity');  // Humidity display
const wind_speed = document.getElementById('wind-speed');  // Wind speed display

// Your OpenWeatherMap API Key
const api_key = "your_openweathermap_api_key_here";

// Function to fetch and display weather data
async function checkWeather(city) {
    const api_key="57c4326f57910c2c8927dd63f6bc5736"
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`;

    try {
        // Fetch weather data
        const response = await fetch(url);
        const weather_data = await response.json();

        // If the city is not found, display an alert
        if (weather_data.cod === "404") {
            alert("City not found. Please enter a valid city.");
            return;
        }

        // Update weather info in the UI
        const tempCelsius = (weather_data.main.temp - 273.15).toFixed(1);  // Kelvin to Celsius
        const icon = weather_data.weather[0].icon;  // Weather icon

        temperature.innerHTML = `${tempCelsius}°C`;
        description.innerHTML = weather_data.weather[0].description;
        humidity.innerHTML = `Humidity: ${weather_data.main.humidity}%`;
        wind_speed.innerHTML = `Wind Speed: ${weather_data.wind.speed} m/s`;
        weather_img.src = `http://openweathermap.org/img/wn/${icon}.png`;  // Set weather icon image
    } catch (error) {
        console.error("Error fetching weather data:", error);
    }
}

// Add event listener for the search button
searchBtn.addEventListener('click', () => {
    const city = inputBox.value;
    if (city) {
        checkWeather(city);  // Call checkWeather with user input
    } else {
        alert("Please enter a city name.");
    }
});
