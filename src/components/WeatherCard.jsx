function WeatherCard({ weather }) {
  const condition = weather.weather[0];

  const date = new Date((weather.dt + weather.timezone) * 1000);

  const day = date.toLocaleDateString("en-US", {
    weekday: "long",
    timeZone: "UTC",
  });

  const formattedDate = date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <section className="weather-card">
      <h2>{day}</h2>
      <p>{formattedDate}</p>

      <h2>
        {weather.name}, {weather.sys.country}
      </h2>

      <img
        src={`https://openweathermap.org/img/wn/${condition.icon}@2x.png`}
        alt={condition.description}
      />

      <h3>{Math.round(weather.main.temp)}°C</h3>
      <p>{condition.description}</p>

      <p>Feels like {Math.round(weather.main.feels_like)}°C</p>

      <div className="temperature-range">
        <span>Min: {Math.round(weather.main.temp_min)}°C</span>
        <span>Max: {Math.round(weather.main.temp_max)}°C</span>
      </div>
    </section>
  );
}

export default WeatherCard;
