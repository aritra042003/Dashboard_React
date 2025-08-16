import React, { useState, useEffect } from "react";

export default function NotesSection() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState("");

  // Save notes to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  // Add a note
  const addNote = () => {
    if (input.trim() === "") return;
    const newNote = { id: Date.now(), text: input };
    setNotes([newNote, ...notes]);
    setInput("");
  };

  // Delete a note
  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  return (
    <div>
      {/* Add Note */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Write a note..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 p-2 border rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-700"
        />
        <button
          onClick={addNote}
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
        >
          Add
        </button>
      </div>

      {/* Notes List */}
      {notes.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400">No notes yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {notes.map((note) => (
            <div
              key={note.id}
              className="p-4 bg-yellow-100 dark:bg-gray-700 rounded-md shadow-md relative"
            >
              <button
                onClick={() => deleteNote(note.id)}
                className="absolute top-1 right-2 text-red-500 hover:text-red-700"
              >
                ✕
              </button>
              <p className="whitespace-pre-wrap">{note.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
