import React from "react";

function Forecast({ forecast }) {

  if (!forecast || !forecast.time) return null;

  return (

    <div className="forecast">

      <h2>7-Day Weather Forecast</h2>

      <div className="forecast-container">

        {forecast.time.map((date, index) => (

          <div className="forecast-card" key={index}>

            <h3>
              {new Date(date).toLocaleDateString("en-US", {
                weekday: "short",
              })}
            </h3>

            <h4>
              {new Date(date).toLocaleDateString()}
            </h4>

            <div style={{fontSize:"40px",margin:"10px 0"}}>
              🌤
            </div>

            <p>
              <strong>Max:</strong>
              {" "}
              {forecast.temperature_2m_max[index]}°C
            </p>

            <p>
              <strong>Min:</strong>
              {" "}
              {forecast.temperature_2m_min[index]}°C
            </p>

          </div>

        ))}

      </div>

    </div>

  );

}

export default Forecast;