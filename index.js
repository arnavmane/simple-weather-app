const API_KEY = "YOUR_WEATHER_API_KEY";
const cityInput = document.getElementById("city");
const card = document.getElementById("card");
const error = document.getElementById("error");

cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        fetchData();
    }
});

function fetchData() {
    const city = cityInput.value.trim();
    error.textContent = "";

    if (!city) {
        error.textContent = "Enter a city name!";
        return;
    }

    const api = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
    getWeather(api);
}

async function getWeather(api) {
    try {
        const response = await fetch(api);

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error("City not found");
            }
            throw new Error("Something went wrong");
        }

        const data = await response.json();
        showWeather(data);

    } catch (err) {
        error.textContent = err.message;
    }
}

function showWeather(data) {
    const cityTitle = document.getElementById("cityTitle");
    const temp = document.getElementById("temp");
    const humidity = document.getElementById("humidity");
    const description = document.getElementById("description");
    const emoji = document.getElementById("emoji");
    const feels = document.getElementById("feels");
    const wind = document.getElementById("wind");

    cityTitle.textContent = `${data.name}, ${data.sys.country}`;
    temp.textContent = Math.round(data.main.temp);
    humidity.textContent = data.main.humidity + "%";
    description.textContent = data.weather[0].description;
    feels.textContent = Math.round(data.main.feels_like) + "°C";
    wind.textContent = data.wind.speed + " m/s";
    emoji.textContent = getEmoji(data.weather[0].id);
}

function getEmoji(id) {
    if (id >= 200 && id < 300) return "⛈️";
    if (id >= 300 && id < 400) return "🌦️";
    if (id >= 500 && id < 600) return "🌧️";
    if (id >= 600 && id < 700) return "❄️";
    if (id >= 700 && id < 800) return "🌫️";
    if (id === 800) return "☀️";
    return "☁️";
}
