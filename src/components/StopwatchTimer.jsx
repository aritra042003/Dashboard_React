import React, { useState, useRef, useEffect } from "react";

export default function StopwatchTimer() {
  const [time, setTime] = useState(0); // milliseconds
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState("stopwatch"); // 'stopwatch' or 'timer'
  const [inputMinutes, setInputMinutes] = useState(1); // default 1 min
  const timerRef = useRef(null);

  // Start/Stop handler
  const startStop = () => {
    if (isRunning) {
      clearInterval(timerRef.current);
      setIsRunning(false);
    } else {
      if (mode === "timer" && time === 0) {
        setTime(inputMinutes * 60 * 1000);
      }
      timerRef.current = setInterval(() => {
        setTime((prev) => {
          if (mode === "timer") {
            if (prev <= 0) {
              clearInterval(timerRef.current);
              return 0;
            }
            return prev - 1000;
          }
          return prev + 1000;
        });
      }, 1000);
      setIsRunning(true);
    }
  };

  // Reset handler
  const reset = () => {
    clearInterval(timerRef.current);
    setIsRunning(false);
    setTime(mode === "timer" ? inputMinutes * 60 * 1000 : 0);
  };

  // Switch mode
  const switchMode = () => {
    clearInterval(timerRef.current);
    setIsRunning(false);
    setTime(mode === "timer" ? 0 : inputMinutes * 60 * 1000);
    setMode(mode === "timer" ? "stopwatch" : "timer");
  };

  // Format mm:ss
  const formatTime = (ms) => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
    const seconds = String(totalSeconds % 60).padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg max-w-sm mx-auto text-center transition">
      <h2 className="text-xl font-bold mb-4 dark:text-white">
        {mode === "timer" ? "⏳ Timer" : "⏱ Stopwatch"}
      </h2>

      {mode === "timer" && !isRunning && (
        <input
          type="number"
          min="1"
          value={inputMinutes}
          onChange={(e) => setInputMinutes(Number(e.target.value))}
          className="w-20 p-2 mb-2 border rounded text-center"
        />
      )}

      <div className="text-4xl font-mono mb-4 dark:text-gray-200">
        {formatTime(time)}
      </div>

      <div className="flex justify-center gap-2">
        <button
          onClick={startStop}
          className={`px-4 py-2 rounded text-white ${
            isRunning ? "bg-red-500" : "bg-green-500"
          }`}
        >
          {isRunning ? "Pause" : "Start"}
        </button>
        <button
          onClick={reset}
          className="px-4 py-2 rounded bg-gray-500 text-white"
        >
          Reset
        </button>
      </div>

      <button
        onClick={switchMode}
        className="mt-4 px-4 py-2 rounded bg-blue-500 text-white"
      >
        Switch to {mode === "timer" ? "Stopwatch" : "Timer"}
      </button>
    </div>
  );
}
