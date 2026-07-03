import React from "react";

function WeatherCard({ weather }) {

  if (!weather) return null;

  return (

    <div className="weather-card">

      <h2>
        📍 {weather.city} {weather.country && `, ${weather.country}`}
      </h2>

      <h1>{weather.temperature}°C</h1>

      <h3>🌤 Current Weather</h3>

      <div className="details">

        <div className="detail-box">
          <h4>🌡 Temperature</h4>
          <p>{weather.temperature}°C</p>
        </div>

        <div className="detail-box">
          <h4>🤗 Feels Like</h4>
          <p>{weather.feels}°C</p>
        </div>

        <div className="detail-box">
          <h4>💧 Humidity</h4>
          <p>{weather.humidity}%</p>
        </div>

        <div className="detail-box">
          <h4>🌬 Wind Speed</h4>
          <p>{weather.wind} km/h</p>
        </div>

        <div className="detail-box">
          <h4>📈 Pressure</h4>
          <p>{weather.pressure} hPa</p>
        </div>

      </div>

    </div>

  );

}

export default WeatherCard;