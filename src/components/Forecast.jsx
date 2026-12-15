import {
  formatTemp,
  getOpenWeatherIconUrl,
  parseLocalDate,
} from "../utils/weather";

function Forecast({ daily = [], hourly = [], unit }) {
  if (daily.length === 0 && hourly.length === 0) return null;

  return (
    <section className="forecast" id="forecast">
      {hourly.length > 0 && (
        <div className="hourly-section">
          <h2>Next 24 Hours Forecast</h2>

          <div className="hourly-strip">
            {hourly.map((slot) => (
              <div className="hourly-card" key={slot.dt}>
                <span className="hourly-time">{slot.timeLabel}</span>
                {slot.icon && (
                  <img
                    src={getOpenWeatherIconUrl(slot.icon)}
                    alt={slot.description}
                    className="hourly-icon"
                  />
                )}
                <strong>{formatTemp(slot.temp, unit)}</strong>
                <span className="hourly-pop">💧 {slot.pop}%</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {daily.length > 0 && (
        <>
          <h2>5-Day Weather Forecast</h2>

          <div className="forecast-container">
            {daily.map((day) => {
              const localDate = parseLocalDate(day.date);
              const iconUrl = getOpenWeatherIconUrl(day.icon);

              return (
                <div className="forecast-card" key={day.date}>
                  <h3>
                    {localDate.toLocaleDateString("en-US", {
                      weekday: "short",
                    })}
                  </h3>

                  <h4>{localDate.toLocaleDateString()}</h4>

                  {iconUrl && (
                    <img
                      src={iconUrl}
                      alt={day.description}
                      className="forecast-icon-img"
                    />
                  )}

                  <p className="forecast-label">{day.description}</p>

                  <p>
                    <strong>Max:</strong> {formatTemp(day.maxTemp, unit)}
                  </p>

                  <p>
                    <strong>Min:</strong> {formatTemp(day.minTemp, unit)}
                  </p>
                </div>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}

export default Forecast;
