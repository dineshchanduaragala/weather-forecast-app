import { formatTemp, getOpenWeatherIconUrl } from "../utils/weather";

function WeatherCard({ weather, unit }) {
  if (!weather) return null;

  const iconUrl = getOpenWeatherIconUrl(weather.icon);
  const metrics = [
    { label: "🌡 Temperature", value: formatTemp(weather.temperature, unit) },
    { label: "🤗 Feels Like", value: formatTemp(weather.feels, unit) },
    { label: "💧 Humidity", value: `${weather.humidity}%` },
    { label: "🌬 Wind Speed", value: `${weather.wind} km/h` },
    { label: "📈 Pressure", value: `${weather.pressure} hPa` },
    ...(weather.visibility
      ? [{ label: "👁 Visibility", value: `${weather.visibility} km` }]
      : []),
  ];

  return (
    <section className="weather-card">
      <h2>
        📍 {weather.city}
        {weather.country ? `, ${weather.country}` : ""}
      </h2>

      <div className="weather-hero">
        {iconUrl && (
          <img
            src={iconUrl}
            alt={weather.description}
            className="weather-icon-img"
          />
        )}
        <h1>{formatTemp(weather.temperature, unit)}</h1>
      </div>

      <p className="weather-condition">{weather.description}</p>

      <div className="details">
        {metrics.map((metric) => (
          <div className="detail-box" key={metric.label}>
            <h4>{metric.label}</h4>
            <p>{metric.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WeatherCard;
