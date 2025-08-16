import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false); // For desktop collapse
  const [isOpen, setIsOpen] = useState(false); // For mobile menu

  return (
    <>
      {/* Mobile Hamburger Button */}
      <button
        className="sm:hidden p-2 text-2xl text-black dark:text-white"
        onClick={() => setIsOpen(true)}
      >
        <FiMenu />
      </button>

      {/* Sidebar for Desktop (collapsible) */}
      <aside
        className={`hidden sm:flex flex-col min-h-screen transition-all duration-300 
          ${isCollapsed ? "w-16" : "w-48"} 
          bg-gray-200 dark:bg-gray-800 text-black dark:text-white p-4`}
      >
        {/* Collapse / Expand Button */}
        <button
          className="mb-6 text-xl self-end sm:self-start"
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          {isCollapsed ? <FiMenu /> : <FiX />}
        </button>

        <nav>
          <ul className="space-y-4">
            <li>
              <Link to="/" className="hover:underline flex items-center gap-2">
                🏠 {!isCollapsed && "Home"}
              </Link>
            </li>
            <li>
              <Link to="/tasks" className="hover:underline flex items-center gap-2">
                ✅ {!isCollapsed && "Tasks"}
              </Link>
            </li>
            <li>
              <Link to="/notes" className="hover:underline flex items-center gap-2">
                📝 {!isCollapsed && "Notes"}
              </Link>
            </li>
            <li>
              <Link to="/settings" className="hover:underline flex items-center gap-2">
                ⚙️ {!isCollapsed && "Settings"}
              </Link>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Sidebar for Mobile (Slide-In) */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black bg-opacity-50 sm:hidden"
          onClick={() => setIsOpen(false)}
        >
          <aside
            className="absolute left-0 top-0 w-64 p-4 bg-gray-200 dark:bg-gray-800 text-black dark:text-white h-full shadow-lg"
            onClick={(e) => e.stopPropagation()} // prevent closing on click inside
          >
            <button className="mb-6 text-2xl" onClick={() => setIsOpen(false)}>
              <FiX />
            </button>
            <nav>
              <ul className="space-y-4">
                <li>
                  <Link to="/" onClick={() => setIsOpen(false)}>🏠 Home</Link>
                </li>
                <li>
                  <Link to="/tasks" onClick={() => setIsOpen(false)}>✅ Tasks</Link>
                </li>
                <li>
                  <Link to="/notes" onClick={() => setIsOpen(false)}>📝 Notes</Link>
                </li>
                <li>
                  <Link to="/settings" onClick={() => setIsOpen(false)}>⚙️ Settings</Link>
                </li>
              </ul>
            </nav>
          </aside>
        </div>
      )}
    </>
  );
};

export default Sidebar;
