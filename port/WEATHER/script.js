const btn = document.getElementById("btn");

btn.addEventListener("click", getWeather);

function getWeather(){

let city = document.getElementById("cityInput").value;

if(city === ""){
alert("Enter a city name");
return;
}

fetch(`https://wttr.in/${city}?format=j1`)

.then(response => response.json())

.then(data => {

let temp = data.current_condition[0].temp_C;
let weather = data.current_condition[0].weatherDesc[0].value;

document.getElementById("city").textContent =
"City: " + city;

document.getElementById("temp").textContent =
"Temperature: " + temp + " °C";

document.getElementById("condition").textContent =
"Condition: " + weather;

})

.catch(error => {

alert("Unable to fetch weather");

});

}