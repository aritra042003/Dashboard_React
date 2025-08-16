import React, { useState } from "react";

export default function SearchFilter({ items, onFilter }) {
  const [query, setQuery] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    onFilter(value);
  };

  return (
    <div className="mb-4">
      <input
        type="text"
        placeholder="🔍 Search..."
        value={query}
        onChange={handleChange}
        className="w-full p-2 border rounded-lg dark:bg-gray-700 dark:text-white transition"
      />
    </div>
  );
}
