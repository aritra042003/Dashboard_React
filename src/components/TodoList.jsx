import React, { useState, useEffect } from "react";
import SearchFilter from "./SearchFilter";

export default function ToDoList() {
  const [todos, setTodos] = useState(() => {
    return JSON.parse(localStorage.getItem("todos")) || [];
  });
  const [filteredTodos, setFilteredTodos] = useState(todos);
  const [newTodo, setNewTodo] = useState("");

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
    setFilteredTodos(todos);
  }, [todos]);

  // Filtering logic
  const handleFilter = (query) => {
    setFilteredTodos(
      todos.filter((todo) =>
        todo.text.toLowerCase().includes(query.toLowerCase())
      )
    );
  };

  const addTodo = () => {
    if (newTodo.trim() === "") return;
    setTodos([...todos, { text: newTodo, done: false }]);
    setNewTodo("");
  };

  const toggleDone = (index) => {
    const updated = [...todos];
    updated[index].done = !updated[index].done;
    setTodos(updated);
  };

  const removeTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg transition">
      <h2 className="text-xl font-bold mb-4 dark:text-white">📝 To-Do List</h2>

      {/* Search bar */}
      <SearchFilter items={todos} onFilter={handleFilter} />

      {/* Input to add new task */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Add new task..."
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          className="flex-1 p-2 border rounded-lg dark:bg-gray-700 dark:text-white"
        />
        <button
          onClick={addTodo}
          className="px-4 py-2 bg-green-500 text-white rounded-lg"
        >
          Add
        </button>
      </div>

      {/* List */}
      <ul className="space-y-2">
        {filteredTodos.length > 0 ? (
          filteredTodos.map((todo, index) => (
            <li
              key={index}
              className={`flex justify-between items-center p-2 rounded-lg ${
                todo.done
                  ? "bg-green-100 dark:bg-green-900"
                  : "bg-gray-100 dark:bg-gray-700"
              }`}
            >
              <span
                onClick={() => toggleDone(index)}
                className={`cursor-pointer ${
                  todo.done ? "line-through opacity-70" : ""
                }`}
              >
                {todo.text}
              </span>
              <button
                onClick={() => removeTodo(index)}
                className="text-red-500 hover:text-red-700"
              >
                ❌
              </button>
            </li>
          ))
        ) : (
          <p className="text-gray-500 dark:text-gray-400">No tasks found</p>
        )}
      </ul>
    </div>
  );
}
