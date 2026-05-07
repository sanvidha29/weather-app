import { useEffect, useState } from "react";

export default function RecentSearches({ setWeather }) {
  const [cities, setCities] = useState([]);
  const [data, setData] = useState([]);

  const API_KEY = import.meta.env.VITE_API_KEY;

  useEffect(() => {
    const loadCities = async () => {
      const stored = JSON.parse(localStorage.getItem("recentCities")) || [];
      setCities(stored);

      // 🔥 fetch weather for each city
      const results = await Promise.all(
        stored.map(async (city) => {
          const res = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
          );
          const json = await res.json();

          return {
            city: json.name,
            temp: json.main.temp,
            weather: json.weather[0].main,
          };
        })
      );

      setData(results);
    };

    loadCities();

    window.addEventListener("storage", loadCities);
    return () => window.removeEventListener("storage", loadCities);
  }, []);

  return (
    <div className="recent">
      <h1 className="r-search">Recent Searches</h1>

      <div className="recent-grid">
        {data.map((item, index) => (
          <div
            key={index}
            className="recent-card"
            onClick={() => setWeather(item)}
          >
            <h4>{item.city}</h4>
            <p className="mini-temp">{Math.round(item.temp)}°C</p>
            <p>{item.weather}</p>
          </div>
        ))}
      </div>
    </div>
  );
}