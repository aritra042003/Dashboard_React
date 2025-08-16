import React, { useState, useEffect } from "react";

export default function ClockLocation() {
  const [time, setTime] = useState(new Date());
  const [location, setLocation] = useState({ city: "", country: "" });

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Fetch user's location via IP
  useEffect(() => {
    fetch("https://ipapi.co/json/")
      .then((res) => res.json())
      .then((data) => {
        setLocation({
          city: data.city,
          country: data.country_name,
        });
      })
      .catch(() => {
        setLocation({ city: "Unknown", country: "" });
      });
  }, []);

  const formattedTime = time.toLocaleTimeString();
  const formattedDate = time.toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg text-center transition">
      <h2 className="text-xl font-bold mb-2 dark:text-white">⏰ Current Time</h2>
      <p className="text-3xl font-mono dark:text-yellow-300">{formattedTime}</p>
      <p className="text-gray-600 dark:text-gray-300">{formattedDate}</p>
      {location.city && (
        <p className="mt-2 text-blue-600 dark:text-blue-400">
          📍 {location.city}, {location.country}
        </p>
      )}
    </div>
  );
}
