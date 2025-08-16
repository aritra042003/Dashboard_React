import React, { useState, useEffect } from "react";
import ClockLocation from "../components/ClockLocation";
import QuoteOfTheDay from "../components/QuoteOfTheDay";
import TodoList from "../components/TodoList";
import WeatherCard from "../components/WeatherCard";
import NotesSection from "../components/NotesSection";
import StopwatchTimer from "../components/StopwatchTimer";

export default function Home() {
  const [name, setName] = useState("");
  const [savedName, setSavedName] = useState("");

  useEffect(() => {
    // Check if name is already saved
    const storedName = localStorage.getItem("username");
    if (storedName) {
      setSavedName(storedName);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      localStorage.setItem("username", name);
      setSavedName(name);
    }
  };

  return (
    <div className="space-y-8">
      {!savedName ? (
        // Ask name for the first time
        <section className="p-6 bg-gray-100 dark:bg-gray-800 rounded-2xl shadow-md">
          <h2 className="text-2xl font-semibold mb-4">👋 Welcome!</h2>
          <p className="mb-4">Please enter your name to personalize your dashboard:</p>
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="p-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600 flex-1"
              placeholder="Enter your name"
              required
            />
            <button
              type="submit"
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            >
              Save
            </button>
          </form>
        </section>
      ) : (
        // Dashboard content after name is saved
        <>
          <section>
            <h2 className="text-2xl font-semibold mb-2">Welcome, {savedName}! 🎉</h2>
            <p>This is your dashboard. Dark/Light mode works 🎉</p>
          </section>

          <ClockLocation />
          <QuoteOfTheDay />
          <WeatherCard />
        </>
      )}
    </div>
  );
}
