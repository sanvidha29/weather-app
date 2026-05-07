
import { useState } from "react";

export default function SearchBox({ setWeather }) {
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = import.meta.env.VITE_API_KEY;

  const handleSearch = async (e) => {
    e.preventDefault();

    const trimmedCity = city.trim();
    if (!trimmedCity) return;

    try {
      setLoading(true);
      setError("");
      setWeather(null);

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${trimmedCity}&appid=${API_KEY}&units=metric`
      );

      if (!res.ok) {
        throw new Error("City not found");
      }

      const data = await res.json();

      // ✅ UPDATE WEATHER
      setWeather({
        city: data.name,
        temp: data.main.temp,
        humidity: data.main.humidity,
        weather: data.weather[0].main,
      });

      // ✅ SAVE RECENT SEARCHES (clean + safe)
      let prev = JSON.parse(localStorage.getItem("recentCities")) || [];

      // remove duplicates (case-insensitive)
      prev = prev.filter(
        (item) => item.toLowerCase() !== trimmedCity.toLowerCase()
      );

      // add new city at top
      prev.unshift(trimmedCity);

      // keep only last 5
      const updated = prev.slice(0, 6);
      localStorage.setItem("recentCities", JSON.stringify(updated));

      // 🔥 IMPORTANT: notify other components (RecentSearches)
      window.dispatchEvent(new Event("storage"));

      setCity("");
    } catch (err) {
      setError("City not found ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSearch}>
      <input
        type="text"
        placeholder="Enter city..."
        value={city}
        onChange={(e) => {
          setCity(e.target.value);
          setError(""); // clear error while typing
        }}
      />

      <button type="submit" disabled={loading}>
        {loading ? "Searching..." : "Search"}
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}