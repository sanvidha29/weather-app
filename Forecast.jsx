import { useEffect, useState } from "react";

export default function Forecast({ city }) {
  const [forecast, setForecast] = useState([]);

  const API_KEY = import.meta.env.VITE_API_KEY;

 useEffect(() => {
  if (!city) return;

  const fetchForecast = async () => {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
    );

    const data = await res.json();

    console.log(data); // DEBUG

    if (!data.list) return;

    const dailyData = data.list.filter((_, index) => index % 8 === 0);

    setForecast(dailyData);
  };

  fetchForecast();
}, [city]);
  return (
  <div className="forecast">
    <h1 className="f-title">7-Day Forecast</h1>

    <div className="forecast-row">
      {forecast.map((day, index) => (
        <div key={index} className="forecast-card">
          <p className="date">
            {new Date(day.dt_txt).toLocaleDateString("en-IN", {
              weekday: "short",
            })}
          </p>

          <p className="temp">
            {Math.round(day.main.temp)}°C
          </p>
        </div>
      ))}
    </div>
  </div>
);
}