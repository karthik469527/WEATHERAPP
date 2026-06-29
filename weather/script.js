const apiKey = "51af2e81dd30f184936a5704c7eecd05";

function getWeather() {
    const city = document.getElementById("city").value.trim();

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            console.log(data); // Check browser console

            if (data.cod == 200) {
                document.getElementById("result").innerHTML = `
                    <h3>${data.name}</h3>
                    <p>Temperature: ${data.main.temp} °C</p>
                    <p>Humidity: ${data.main.humidity}%</p>
                    <p>Weather: ${data.weather[0].description}</p>
                    <p>Wind Speed: ${data.wind.speed} m/s</p>
                `;
            } else {
                document.getElementById("result").innerHTML =
                    "Error: " + data.message;
            }
        })
        .catch(error => {
            document.getElementById("result").innerHTML =
                "Network Error";
            console.log(error);
        });
}