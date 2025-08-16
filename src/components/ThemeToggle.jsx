import { useEffect, useState } from "react";
import "./ThemeToggle.css"; // Import normal CSS
import React from "react";
export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    document.body.className = theme; // Apply class directly to <body>
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <button
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      className="theme-toggle-btn"
    >
      {theme === "light" ? "🌙 Dark Mode" : "☀ Light Mode"}
    </button>
  );
}
