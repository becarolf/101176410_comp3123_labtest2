import { useState, useEffect } from "react";
import { getWeather } from "./services/weatherService";
import SearchBar from "./components/SearchBar";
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
        setError(
          err.response?.data?.message || "Unable to fetch weather data.",
        );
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
      <h1>Weather App</h1>

      <SearchBar onSearch={handleSearch} />

      {loading && <p>Loading weather data...</p>}

      {error && <p className="error-message">{error}</p>}

      {!loading && !error && weather && (
        <section>
          <h2>{weather.name}</h2>
          <p>{Math.round(weather.main.temp)}°C</p>
          <p>{weather.weather[0].description}</p>
        </section>
      )}
    </main>
  );
}

export default App;
