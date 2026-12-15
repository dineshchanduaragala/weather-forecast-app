import { useState } from "react";

function SearchBox({ onSearch, onLocation, loading }) {
  const [city, setCity] = useState("");
  const [validationError, setValidationError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = city.trim();

    if (!trimmed) {
      setValidationError("Please enter a city name.");
      return;
    }

    setValidationError("");
    onSearch(trimmed);
    setCity("");
  };

  return (
    <div className="search-wrapper">
      <div className="search-box">
        <form onSubmit={handleSubmit} noValidate>
          <input
            type="text"
            placeholder="🔍 Enter City Name (e.g. Hyderabad, London)..."
            value={city}
            onChange={(e) => {
              setCity(e.target.value);
              if (validationError) setValidationError("");
            }}
            aria-label="City name"
            disabled={loading}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Searching..." : "Search"}
          </button>
        </form>

        <button
          type="button"
          className="location-btn"
          onClick={onLocation}
          disabled={loading}
        >
          📍 Current Location
        </button>
      </div>

      {validationError && (
        <p className="validation-error" role="alert">
          {validationError}
        </p>
      )}
    </div>
  );
}

export default SearchBox;
