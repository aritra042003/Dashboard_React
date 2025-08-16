import React, { useState, useEffect } from "react";
import ThemeToggle from "../components/ThemeToggle"; // ✅ import toggle

export default function Settings() {
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");

  // Load saved settings on mount
  useEffect(() => {
    const savedName = localStorage.getItem("username");
    const savedBio = localStorage.getItem("userbio");

    if (savedName) setName(savedName);
    if (savedBio) setBio(savedBio);
  }, []);

  // Save settings
  const handleSave = () => {
    localStorage.setItem("username", name);
    localStorage.setItem("userbio", bio);

    alert("✅ Settings saved successfully!");
  };

  // Delete account (clear storage + reset state)
  const handleDelete = () => {
    if (window.confirm("⚠️ Are you sure you want to delete your account? This action cannot be undone.")) {
      localStorage.removeItem("username");
      localStorage.removeItem("userbio");
      localStorage.removeItem("theme");

      setName("");
      setBio("");

      alert("🗑️ Account information deleted!");
    }
  };

  return (
    <div className="space-y-6 max-w-lg mx-auto bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 p-6 rounded-xl shadow-md transition-colors">
      <h2 className="text-2xl font-bold mb-4">⚙️ Settings</h2>

      {/* Name Input */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Your Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-3 py-2 border rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter your name"
        />
      </div>

      {/* Bio Input */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Your Bio
        </label>
        <textarea
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          className="w-full px-3 py-2 border rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows="3"
          placeholder="Write something about yourself..."
        ></textarea>
      </div>

      {/* Theme Toggle */}
      <div>
        <label className="block text-sm font-medium mb-2">Theme</label>
        <ThemeToggle />
      </div>

      {/* Save Button */}
      <button
        onClick={handleSave}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg w-full"
      >
        Save Settings
      </button>

      {/* Delete Account Button */}
      <button
        onClick={handleDelete}
        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg w-full"
      >
        Delete Account
      </button>
    </div>
  );
}
