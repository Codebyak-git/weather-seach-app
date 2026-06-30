const apiKey = "b84f620b6ff586fe7d037a3bd3c89b59";

// =========================
// CURRENT WEATHER
// =========================

function getWeather() {

    const city = document.getElementById("city").value.trim();

    if (city === "") {
        alert("Please enter a city name.");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => response.json())
        .then(data => {

            console.log("Current Weather:", data);

            if (data.cod != 200) {
                document.getElementById("city-name").innerHTML = "City Not Found";
                document.getElementById("temperature").innerHTML = "--°C";
                document.getElementById("description").innerHTML = "";
                document.getElementById("forecast-container").innerHTML = "";
                return;
            }

            // Temperature
            document.getElementById("temperature").innerHTML =
                Math.round(data.main.temp) + "°C";

            // City
            document.getElementById("city-name").innerHTML =
                data.name + ", " + data.sys.country;

            // Description
            document.getElementById("description").innerHTML =
                data.weather[0].description;

            // Details
            document.getElementById("feels-like").innerHTML =
                Math.round(data.main.feels_like) + "°C";

            document.getElementById("humidity").innerHTML =
                data.main.humidity + "%";

            document.getElementById("wind").innerHTML =
                data.wind.speed + " m/s";

            document.getElementById("pressure").innerHTML =
                data.main.pressure + " hPa";

            // Weather Icon
            document.getElementById("weather-icon").src =
                `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

            // Background
            changeBackground(data.weather[0].main);

            // GET FORECAST
            getForecast(city);

        })
        .catch(error => {
            console.log(error);
            alert("Something went wrong!");
        });

}


// =========================
// 5 DAY FORECAST
// =========================

function getForecast(city) {

    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

    fetch(forecastUrl)
        .then(response => response.json())
        .then(data => {

            console.log("Forecast:", data);

            if (data.cod !== "200") {
                return;
            }

            const forecastContainer = document.getElementById("forecast-container");

            forecastContainer.innerHTML = "";

            const dailyForecast = data.list.filter(item =>
                item.dt_txt.includes("12:00:00")
            );

            dailyForecast.forEach(day => {

                const date = new Date(day.dt_txt);

                const dayName = date.toLocaleDateString("en-US", {
                    weekday: "short"
                });

                forecastContainer.innerHTML += `

                <div class="forecast-card">

                    <h3>${dayName}</h3>

                    <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png">

                    <h4>${Math.round(day.main.temp)}°C</h4>

                    <p>${day.weather[0].main}</p>

                </div>

                `;

            });

        })

        .catch(error => {
            console.log(error);
        });

}


// =========================
// BACKGROUND
// =========================

function changeBackground(weather) {

    weather = weather.toLowerCase();

    if (weather.includes("cloud")) {

        document.body.style.background =
            "linear-gradient(135deg,#3a6073,#16222A)";

    }

    else if (weather.includes("rain")) {

        document.body.style.background =
            "linear-gradient(135deg,#314755,#26a0da)";

    }

    else if (weather.includes("clear")) {

        document.body.style.background =
            "linear-gradient(135deg,#56CCF2,#2F80ED)";

    }

    else if (weather.includes("snow")) {

        document.body.style.background =
            "linear-gradient(135deg,#E6DADA,#274046)";

    }

    else if (weather.includes("thunderstorm")) {

        document.body.style.background =
            "linear-gradient(135deg,#232526,#414345)";

    }

    else {

        document.body.style.background =
            "linear-gradient(135deg,#0f2027,#203a43,#2c5364)";

    }

}