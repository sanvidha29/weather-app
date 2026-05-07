import { useState, useEffect } from "react";
import Background from "./Background";
import SearchBox from "./SearchBox";
import WeatherCard from "./WeatherCard";
import Forecast from "./Forecast";
import RecentSearches from "./RecentSearches";
import "./App.css";

export default function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  const API_KEY = import.meta.env.VITE_API_KEY;

  // 🌆 fallback city
  const fetchDefaultCity = async () => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=Delhi&appid=${API_KEY}&units=metric`
      );

      const data = await res.json();

      setWeather({
        city: data.name,
        temp: data.main.temp,
        humidity: data.main.humidity,
        weather: data.weather[0].main,
      });
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      // ✅ success
      async (pos) => {
        try {
          const lat = pos.coords.latitude;
          const lon = pos.coords.longitude;

          const res = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
          );

          const data = await res.json();

          setWeather({
            city: data.name,
            temp: data.main.temp,
            humidity: data.main.humidity,
            weather: data.weather[0].main,
          });
        } catch (err) {
          console.log(err);
        } finally {
          setLoading(false);
        }
      },

      // ❗ if location denied
      () => {
        console.log("Location denied");
        fetchDefaultCity();
      }
    );
  }, [API_KEY]);

  return (
    <>
      <Background 
        condition={weather?.weather} 
        temp={weather?.temp} 
      />

      <div className="app-container">

        {/* 🔝 TOP SECTION */}
        <div className="top-section">
          <h1 className="title">Weather App</h1>

          <SearchBox setWeather={setWeather} />

          {loading ? (
            <div className="loader"></div>
          ) : (
            weather && <WeatherCard weather={weather} />
          )}
        </div>

        {/* 🔽 BOTTOM SECTION */}
        {!loading && weather && (
          <div className="bottom-section">
            <RecentSearches setWeather={setWeather} />
            <Forecast city={weather.city} />
          </div>
        )}

      </div>
    </>
  );
}