function Navbar({ unit, onToggleUnit }) {
  return (
    <nav className="navbar">
      <h2>🌦 Weather App</h2>

      <div className="nav-right">
        <ul>
          <li>
            <a href="#home">Home</a>
          </li>
          <li>
            <a href="#forecast">Forecast</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
        </ul>

        <button
          type="button"
          className="unit-toggle"
          onClick={onToggleUnit}
          aria-label="Toggle temperature unit"
        >
          °{unit}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
