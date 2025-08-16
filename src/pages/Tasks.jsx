// src/pages/Tasks.jsx
import React from "react";
import TodoList from "../components/TodoList";
import StopwatchTimer from "../components/StopwatchTimer";

export default function Tasks() {
  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Page Header */}
      <h1 className="text-3xl font-bold mb-6 text-center">✅ Tasks & ⏱ Timer</h1>
      <p className="text-gray-600 dark:text-gray-300 text-center mb-10">
        Manage your daily tasks and track your focus time in one place.
      </p>

      {/* Layout with grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Todo Section */}
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6">
          <h2 className="text-xl font-semibold mb-4">📝 To-Do List</h2>
          <TodoList />
        </div>

        {/* Stopwatch Section */}
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6">
          <h2 className="text-xl font-semibold mb-4">⏱ Stopwatch Timer</h2>
          <StopwatchTimer />
        </div>
      </div>
    </div>
  );
}
