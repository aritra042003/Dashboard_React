import React, { useState } from "react";
import {
  WiDaySunny,
  WiCloudy,
  WiRain,
  WiSnow,
  WiThunderstorm,
  WiFog,
} from "react-icons/wi";

const WeatherCard = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = "1e8a57fd38d282391c7934bcedb91d60";

  const fetchWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      if (!res.ok) throw new Error("City not found");
      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  // Select weather icon based on API description
  const getWeatherIcon = (main) => {
    switch (main.toLowerCase()) {
      case "clear":
        return <WiDaySunny className="text-yellow-400 text-6xl animate-bounce" />;
      case "clouds":
        return <WiCloudy className="text-gray-400 text-6xl animate-pulse" />;
      case "rain":
        return <WiRain className="text-blue-500 text-6xl animate-bounce" />;
      case "snow":
        return <WiSnow className="text-blue-300 text-6xl animate-bounce" />;
      case "thunderstorm":
        return <WiThunderstorm className="text-yellow-600 text-6xl animate-pulse" />;
      case "fog":
      case "mist":
      case "haze":
        return <WiFog className="text-gray-500 text-6xl animate-pulse" />;
      default:
        return <WiDaySunny className="text-yellow-400 text-6xl animate-bounce" />;
    }
  };

  return (
    <div className="bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 dark:from-gray-800 dark:via-gray-900 dark:to-black shadow-lg rounded-2xl p-6 w-96 text-center transition-colors duration-300">
      <h2 className="text-2xl font-bold mb-4 text-white">🌤️ Weather Search</h2>

      {/* Input */}
      <div className="flex mb-4">
        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="border px-3 py-2 rounded-l w-full dark:bg-gray-700 dark:border-gray-600 dark:text-white"
        />
        <button
          onClick={fetchWeather}
          className="bg-yellow-400 text-black font-semibold px-4 rounded-r hover:bg-yellow-500 transition"
        >
          Search
        </button>
      </div>

      {/* Loading / Error */}
      {loading && <p className="text-white">Loading...</p>}
      {error && <p className="text-red-200">{error}</p>}

      {/* Weather Info */}
      {weather && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 mt-4 shadow-xl">
          <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">
            {weather.name}, {weather.sys.country}
          </h3>

          <div className="flex flex-col items-center my-4">
            {getWeatherIcon(weather.weather[0].main)}
            <p className="capitalize text-gray-600 dark:text-gray-300 mt-2">
              {weather.weather[0].description}
            </p>
          </div>

          <p className="text-3xl font-extrabold text-blue-600 dark:text-blue-400">
            {Math.round(weather.main.temp)}°C
          </p>

          <div className="mt-4 grid grid-cols-2 gap-4 text-sm text-gray-700 dark:text-gray-300">
            <p>💧 Humidity: {weather.main.humidity}%</p>
            <p>💨 Wind: {weather.wind.speed} m/s</p>
            <p>🌡️ Feels Like: {Math.round(weather.main.feels_like)}°C</p>
            <p>⬇️ Min: {Math.round(weather.main.temp_min)}°C</p>
            <p>⬆️ Max: {Math.round(weather.main.temp_max)}°C</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherCard;
