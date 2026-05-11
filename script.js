const apiKey = "f10b2f2eb27d42f08b8100430260605";

const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", getWeather);

function getWeather() {

    const cityInput = document.getElementById("cityInput").value;

    const city = document.getElementById("city");
    const temp = document.getElementById("temp");
    const condition = document.getElementById("condition");
    const icon = document.getElementById("icon");
    const error = document.getElementById("error");

    // Clear previous data
    error.innerText = "";

    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${cityInput}&aqi=yes`;

    fetch(url)
        .then(response => response.json())
        .then(data => {

            // Error handling
            if (data.error) {
                error.innerText = data.error.message;

                city.innerText = "";
                temp.innerText = "";
                condition.innerText = "";
                icon.src = "";

                return;
            }

            city.innerText = data.location.name + ", " + data.location.country;

            temp.innerText = "Temperature: " + data.current.temp_c + "°C";

            condition.innerText = data.current.condition.text;

            icon.src = "https:" + data.current.condition.icon;
        })
        .catch(err => {
            error.innerText = "Something went wrong";
            console.log(err);
        });
}