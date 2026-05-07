export default function WeatherCard({ weather }) {
  return (
    <div className="card">
      <h2>{weather.city}</h2>

      <div className="temp">
        {Math.round(weather.temp)}°C
      </div>

      <p className="condition">{weather.weather}</p>

      <div className="details">
        <p>Humidity: {weather.humidity}%</p>
      </div>
      <p>
  {weather.weather === "Clear" && "☀️"}
  {weather.weather === "Clouds" && "☁️"}
  {weather.weather === "Rain" && "🌧️"}
</p>
    </div>

  );
}