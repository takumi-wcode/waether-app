document.addEventListener("DOMContentLoaded", () => {
  const cityInput = document.getElementById("city-input");
  const searchButton = document.getElementById("search-button");
  const weatherDisplay = document.getElementById("weather-display");
  const message = document.querySelector(".message");
  const apiKey = "5caaf9bf5a252f98977e0f8ee2bf8bb4";

  //   const cityName = cityInput.addEventListener("input", (e) => {
  //     return e.value;
  //   });
  searchButton.addEventListener("click", async () => {
    message.textContent = "検索中";
    const cityName = cityInput.value;
    if (cityName) {
      console.log(cityName);
      try {
        const data = await getWeather(cityName);
        displayWeatherData(data);
      } catch (error) {
        displayError(error.message);
      }
    } else {
      message.textContent = "都市名を入力してください";
    }
  });

  async function getWeather(city) {
    const url = "https://api.openweathermap.org/data/2.5/weather";
    try {
      const response = await fetch(`${url}?q=${city}&appid=${apiKey}&units=metric&lang=ja`);
      console.log(response);
      if (!response.ok) {
        throw new Error(`'レスポンスステータス':${response.status}`);
      }
      const result = await response.json();
      return result;
    } catch (error) {
      throw error;
    }
  }

  function displayWeatherData(data) {
    weatherDisplay.innerHTML = "";
    // アイコンのパス
    const iconId = data.weather[0].icon;
    const icon = `http://openweathermap.org/img/wn/${iconId}@2x.png`;
    // 都市名
    const name = data.name;
    // 体感気温
    const feelsTemp = data.main.feels_like;
    // 気温
    const temp = data.main.temp;
    // 最高気温
    const tempMax = data.main.temp_max;
    // 最適気温
    const tempMin = data.main.temp_min;
    // 湿度
    const humidity = data.main.humidity;
    // 気圧
    const pressure = data.main.pressure;
    // 天気
    const description = data.weather[0].description;

    weatherDisplay.innerHTML = `
 <h2 class="city-name">${name}の天気</h2>
        <div class="container">
          <div class="flex">
            <p class="text">${description}</p>
            <div class="icon"><img src="${icon}" alt="${description}" /></div>
          </div>
          <div class="box">
            <p class="text">現在の気温:${temp}℃</p>
            <p class="text temp-max">最高気温:${tempMax}℃</p>
            <p class="text temp-min">最低気温:${tempMin}℃</p>
            <p class="text temp-feel">体感気温:${feelsTemp}℃</p>
          <p class="text">湿度:${humidity}%</p>
          <p class="text">気圧:${pressure}</p>
        </div>
    `;
  }
  function displayError(error) {
    weatherDisplay.innerHTML = `<p class="error-message">${error}</p>`;
  }
});
