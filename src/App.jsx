import React, { useState, useEffect } from "react";
import axios from "axios";

import Navbar from "./components/Navbar";
import SearchBox from "./components/SearchBox";
import WeatherCard from "./components/WeatherCard";
import Forecast from "./components/Forecast";
import Footer from "./components/Footer";

import "./App.css";

function App() {

  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [error, setError] = useState("");

  const getWeather = async (city) => {

    try {

      setError("");

      // Get Coordinates

      const geo = await axios.get(

        `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`

      );

      if (!geo.data.results) {

        setError("City Not Found");

        return;
      }

      const place = geo.data.results[0];

      // Get Weather

      const weatherRes = await axios.get(

        `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,pressure_msl,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`

      );

      setWeather({

        city: place.name,

        country: place.country,

        temperature:

          weatherRes.data.current.temperature_2m,

        humidity:

          weatherRes.data.current.relative_humidity_2m,

        feels:

          weatherRes.data.current.apparent_temperature,

        pressure:

          weatherRes.data.current.pressure_msl,

        wind:

          weatherRes.data.current.wind_speed_10m

      });

      setForecast(weatherRes.data.daily);

    }

    catch {

      setError("Unable to Fetch Weather");

    }

  };

  // Current Location

  const currentLocation = () => {

    navigator.geolocation.getCurrentPosition(async(pos)=>{

      const lat = pos.coords.latitude;

      const lon = pos.coords.longitude;

      const res = await axios.get(

`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,pressure_msl,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`

      );

      setWeather({

        city:"Current Location",

        country:"",

        temperature:res.data.current.temperature_2m,

        humidity:res.data.current.relative_humidity_2m,

        feels:res.data.current.apparent_temperature,

        pressure:res.data.current.pressure_msl,

        wind:res.data.current.wind_speed_10m

      });

      setForecast(res.data.daily);

    });

  };

  useEffect(()=>{

    getWeather("Hyderabad");

  },[]);

  return (

    <>

      <Navbar/>

      <div className="container">

      <SearchBox

      onSearch={getWeather}

      onLocation={currentLocation}

      />

      {error &&

      <h2 className="error">

      {error}

      </h2>

      }

      <WeatherCard

      weather={weather}

      />

      <Forecast

      forecast={forecast}

      />

      </div>

      <Footer/>

    </>

  );

}

export default App;