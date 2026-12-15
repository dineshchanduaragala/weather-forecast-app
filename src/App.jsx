import { useState, useEffect } from "react";
import axios from "axios";

import Navbar from "./components/Navbar";
import SearchBox from "./components/SearchBox";
import WeatherCard from "./components/WeatherCard";
import Forecast from "./components/Forecast";
import Footer from "./components/Footer";
import { groupDailyForecast } from "./utils/weather";

import "./App.css";

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY?.trim();
const BASE_URL = "https://api.openweathermap.org/data/2.5";

const mapCurrentWeather = (data) => ({
  city: data.name,
  country: data.sys?.country || "",
  temperature: data.main.temp,
  feels: data.main.feels_like,
  humidity: data.main.humidity,
  pressure: data.main.pressure,
  wind: Math.round((data.wind?.speed || 0) * 3.6),
  visibility:
    typeof data.visibility === "number"
      ? (data.visibility / 1000).toFixed(1)
      : null,
  description: data.weather?.[0]?.description || "Weather",
  icon: data.weather?.[0]?.icon || "",
});

const mapHourlyForecast = (list = []) =>
  list.slice(0, 8).map((item) => ({
    dt: item.dt,
    timeLabel: new Date(item.dt * 1000).toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
    }),
    temp: item.main.temp,
    icon: item.weather?.[0]?.icon || "",
    description: item.weather?.[0]?.description || "",
    pop: Math.round((item.pop || 0) * 100),
  }));

const fetchOpenWeather = async (queryParams) => {
  if (!API_KEY) throw new Error("MISSING_API_KEY");

  const params = `${queryParams}&units=metric&appid=${API_KEY}`;
  const [weatherRes, forecastRes] = await Promise.all([
    axios.get(`${BASE_URL}/weather?${params}`),
    axios.get(`${BASE_URL}/forecast?${params}`),
  ]);

  return {
    weather: mapCurrentWeather(weatherRes.data),
    forecast: {
      daily: groupDailyForecast(forecastRes.data.list),
      hourly: mapHourlyForecast(forecastRes.data.list),
    },
  };
};

const getErrorMessage = (err) => {
  if (err.message === "MISSING_API_KEY") {
    return "OpenWeather API key is missing. Add VITE_OPENWEATHER_API_KEY to .env.";
  }
  if (err.response?.status === 404) return "City Not Found";
  if (err.response?.status === 401) {
    return "Invalid or inactive OpenWeather API key.";
  }
  return "Unable to Fetch Weather";
};

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState({ daily: [], hourly: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [unit, setUnit] = useState("C");

  const applyResult = (result) => {
    setWeather(result.weather);
    setForecast(result.forecast);
  };

  useEffect(() => {
    let cancelled = false;

    fetchOpenWeather(`q=${encodeURIComponent("Hyderabad")}`)
      .then((result) => {
        if (!cancelled) applyResult(result);
      })
      .catch((err) => {
        if (!cancelled) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const loadWeather = async (queryParams) => {
    try {
      setLoading(true);
      setError("");
      applyResult(await fetchOpenWeather(queryParams));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const currentLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }

    setLoading(true);
    setError("");

    navigator.geolocation.getCurrentPosition(
      (pos) =>
        loadWeather(`lat=${pos.coords.latitude}&lon=${pos.coords.longitude}`),
      (geoError) => {
        setLoading(false);
        setError(
          geoError.code === geoError.PERMISSION_DENIED
            ? "Location permission denied. Please search by city name."
            : "Unable to retrieve your current location."
        );
      },
      { timeout: 10000 }
    );
  };

  return (
    <div className="app">
      <Navbar
        unit={unit}
        onToggleUnit={() => setUnit((u) => (u === "C" ? "F" : "C"))}
      />

      <main className="container" id="home">
        <SearchBox
          onSearch={(city) => loadWeather(`q=${encodeURIComponent(city)}`)}
          onLocation={currentLocation}
          loading={loading}
        />

        {loading && <p className="loading-banner">Loading weather...</p>}

        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}

        <WeatherCard weather={weather} unit={unit} />

        <Forecast
          daily={forecast.daily}
          hourly={forecast.hourly}
          unit={unit}
        />
      </main>

      <Footer />
    </div>
  );
}

export default App;
