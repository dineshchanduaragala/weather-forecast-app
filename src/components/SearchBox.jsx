import React, { useState } from "react";

function SearchBox({ onSearch, onLocation }) {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (city.trim() === "") {
      alert("Please enter a city name.");
      return;
    }

    onSearch(city);
    setCity("");
  };

  return (
    <div className="search-box">

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="🔍 Enter City Name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button type="submit">
          Search
        </button>

      </form>

      <button
        className="location-btn"
        onClick={onLocation}
      >
        📍 Current Location
      </button>

    </div>
  );
}

export default SearchBox;