import ThemeToggle from "./ThemeToggle";
import React from "react";
export default function Header() {
  return (
    <header className="flex justify-between items-center p-4 bg-gray-300 dark:bg-gray-800 dark:text-white shadow">
      <h1 className="text-xl font-bold">📅 My Productivity Dashboard</h1>
      <ThemeToggle />
    </header>
  );
}
