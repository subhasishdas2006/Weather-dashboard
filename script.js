const apiKey = "9f77f9b9cc0ae361e61aa03564533f55";

const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", getWeather);

async function getWeather() {

    const city = document.getElementById("city").value;

    if(city === ""){
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        const response = await fetch(url);

        if(!response.ok){
            throw new Error("City not found");
        }

        const data = await response.json();

        document.getElementById("cityName").innerHTML = data.name;

        document.getElementById("temp").innerHTML =
        "🌡 Temperature : " + data.main.temp + " °C";

        document.getElementById("humidity").innerHTML =
        "💧 Humidity : " + data.main.humidity + "%";

        document.getElementById("wind").innerHTML =
        "💨 Wind Speed : " + data.wind.speed + " m/s";

        document.getElementById("condition").innerHTML =
        "☁ Weather : " + data.weather[0].description;

    }

    catch(error){

        alert(error.message);

    }

}