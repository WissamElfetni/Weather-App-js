
let input = document.getElementById("city")
let btn = document.getElementById("btn")
let result = document.getElementById("result")

const API_KEY = "9a0901f7fa733f0f58a1db32ce71fc9c";

async function weather(city) {
  try {
    let res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=en`);

    if (!res.ok) {
      throw new Error(`The city does not exist!`);
    }

    let data = await res.json();
    console.log(data);

    result.innerHTML = `
      <h2>${data.name}</h2>
      <p>🌡 ${data.main.temp} °C</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
      <p>${data.weather[0].description}</p>
    `;

  } catch (error) {
    result.innerHTML = `<p style="color:red">${error.message}</p>`;
    console.log(error.message);
  }
}


btn.onclick = function () {
  if (input.value.trim() === "") return
  weather(input.value)
}