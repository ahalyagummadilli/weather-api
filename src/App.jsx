import React, { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const getWeather = async () => {
    if (city === "") {
      alert("Enter city name");
      return;
    }

    try {
      // Step 1: Get latitude & longitude from city name
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
      );
      const geoData = await geoRes.json();

      if (!geoData.results) {
        alert("City not found ❌");
        return;
      }

      const { latitude, longitude, name } = geoData.results[0];

      // Step 2: Get weather using lat & lon
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );
      const weatherData = await weatherRes.json();

      setWeather({
        name: name,
        temp: weatherData.current_weather.temperature,
        wind: weatherData.current_weather.windspeed,
      });

    } catch (error) {
      console.log(error);
      alert("Error fetching weather");
    }
  };

  return (
    <div className="app">
      <h1>🌦️ Weather App (No API Key)</h1>

      <input
        type="text"
        placeholder="Enter city"
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={getWeather}>Search</button>

      {weather && (
        <div className="weather-box">
          <h2>{weather.name}</h2>
          <p>🌡 Temperature: {weather.temp} °C</p>
          <p>🌬 Wind Speed: {weather.wind} km/h</p>
        </div>
      )}
    </div>
  );
}

export default App;