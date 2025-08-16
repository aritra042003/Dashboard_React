// src/pages/Notes.jsx
import React from "react";
import NotesSection from "../components/NotesSection";

export default function Notes() {
  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Page Header */}
      <h1 className="text-3xl font-bold mb-6 text-center">📒 My Notes</h1>
      <p className="text-gray-600 dark:text-gray-300 text-center mb-8">
        Save your thoughts, reminders, and ideas here.  
        They will be stored safely even after refreshing 🚀
      </p>

      {/* Notes Section Component */}
      <NotesSection />
    </div>
  );
}
