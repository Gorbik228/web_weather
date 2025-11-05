document.getElementById('getWeatherBtn').addEventListener('click', getWeather);

async function getWeather() {
  const city = document.getElementById('cityInput').value;
  const apiKey = 'e1cbe0e09b684aac88d8864e1aa3be94';

  const endpoint = 'https://api.weatherbit.io/v2.0/current';
  const params = new URLSearchParams({
    city: city,
    key: apiKey,
    lang: 'ru',
    units: 'M' 
  });

  const fullUrl = `${endpoint}?${params.toString()}`;

  try {
    const response = await fetch(fullUrl);
    if (!response.ok) {
      throw new Error('Город не найден');
    }
    const result = await response.json();
    displayWeather(result.data[0]);
  } catch (error) {
    document.getElementById('weather').innerHTML = `<p style="color:red;">Ошибка: ${error.message}</p>`;
  }
}

function displayWeather(data) {
  const weatherDiv = document.getElementById('weather');
  const iconCode = data.weather.icon;
  const iconUrl = `https://www.weatherbit.io/static/img/icons/${iconCode}.png`;

  weatherDiv.innerHTML = `
    <h2>${data.city_name}</h2>
    <p>Температура: ${data.temp}°C</p>
    <p>${data.weather.description}</p>
    <img src="${iconUrl}" alt="Иконка погоды">
  `;
}
