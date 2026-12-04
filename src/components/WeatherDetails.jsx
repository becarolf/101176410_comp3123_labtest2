function WeatherDetails({ weather }) {
  const formatTime = (timestamp) => {
    return new Date((timestamp + weather.timezone) * 1000).toLocaleTimeString(
      "en-US",
      {
        hour: "numeric",
        minute: "2-digit",
        timeZone: "UTC",
      },
    );
  };

  const details = [
    {
      label: "Humidity",
      value: `${weather.main.humidity}%`,
    },
    {
      label: "Wind speed",
      value: `${(weather.wind.speed * 3.6).toFixed(1)} km/h`,
    },
    {
      label: "Wind direction",
      value: `${weather.wind.deg}°`,
    },
    {
      label: "Pressure",
      value: `${weather.main.pressure} hPa`,
    },
    {
      label: "Visibility",
      value: `${weather.visibility / 1000} km`,
    },
    {
      label: "Cloudiness",
      value: `${weather.clouds.all}%`,
    },
    {
      label: "Sunrise",
      value: formatTime(weather.sys.sunrise),
    },
    {
      label: "Sunset",
      value: formatTime(weather.sys.sunset),
    },
    {
      label: "Latitude",
      value: `${weather.coord.lat}°`,
    },
    {
      label: "Longitude",
      value: `${weather.coord.lon}°`,
    },
  ];

  return (
    <section className="weather-details">
      <h2>Weather Details</h2>

      <div className="details-grid">
        {details.map((detail) => (
          <div className="detail-card" key={detail.label}>
            <h3>{detail.label}</h3>
            <p>{detail.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WeatherDetails;
