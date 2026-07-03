import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>🌦 Weather App</h2>

      <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/">Forecast</a></li>
        <li><a href="/">About</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;