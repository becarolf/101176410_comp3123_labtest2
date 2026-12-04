import { useState, useEffect } from "react";
import { getWeather } from "./services/weatherService";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import WeatherDetails from "./components/WeatherDetails";
import "./App.css";

function App() {
  const [city, setCity] = useState("Toronto");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const subscription = getWeather(city).subscribe({
      next: (data) => {
        setWeather(data);
        setLoading(false);
      },
      error: (err) => {
        if (err.response?.status === 404) {
          setError("Sorry! City not found.");
        } else {
          setError("Unable to fetch weather data.");
        }
        setLoading(false);
      },
    });

    // Clean up the observable subscription
    return () => subscription.unsubscribe();
  }, [city]);

  const handleSearch = (newCity) => {
    if (newCity === city) return;

    setLoading(true);
    setError("");
    setWeather(null);
    setCity(newCity);
  };

  return (
    <main className="weather-app">
      <h1>Weather Forecast</h1>

      <SearchBar onSearch={handleSearch} />

      {loading && <p>Loading weather data...</p>}

      {error && <p className="error-message">{error}</p>}

      {!loading && !error && weather && (
        <div className="weather-container">
          <WeatherCard weather={weather} />
          <WeatherDetails weather={weather} />
        </div>
      )}

      <footer>
        Beatriz Ferreira - 101176410 | Powered by OpenWeatherMap API
      </footer>
    </main>
  );
}

export default App;
