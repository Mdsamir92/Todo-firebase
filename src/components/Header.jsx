import React, { useContext, useState, useEffect } from "react";
import { ContextApi } from "../context/ContextApi";
import { FaSun, FaMoon, FaSignInAlt, FaSignOutAlt, FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Header() {
  const { theme, ToggleTheme } = useContext(ContextApi);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Fetch user from localStorage
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login"); // redirect to login page
  };

  // Handle login redirect
  const handleLogin = () => {
    navigate("/login");
  };

  return (
    <header
      className={`flex justify-between items-center px-6 py-4 shadow-md ${
        theme === "light" ? "bg-white text-black" : "bg-gray-900 text-white"
      }`}
    >
      {/* App Name */}
      <h1 className="text-2xl font-semibold tracking-wide">📝 To-Do List</h1>

      <div className="flex items-center gap-4">
        {/* User Info / Login-Logout */}
        {user ? (
          <div className="flex items-center gap-2">
            <FaUserCircle className="w-6 h-6" />
            <span>{user.email}</span>
            <button
              onClick={handleLogout}
              className="flex items-center cursor-pointer gap-1 px-3 py-1 rounded-md bg-red-500 text-white hover:bg-red-600 transition"
            >
              <FaSignOutAlt /> Logout
            </button>
          </div>
        ) : (
          <button
            onClick={handleLogin}
            className="flex items-center gap-1 px-3 py-1 rounded-md bg-green-500 text-white hover:bg-green-600 transition"
          >
            <FaSignInAlt /> Login
          </button>
        )}

        {/* Theme Toggle Button */}
        <button
          onClick={ToggleTheme}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border border-transparent transition-all duration-200 
          hover:scale-105 hover:bg-opacity-80 focus:outline-none
          bg-gradient-to-r from-indigo-500 to-purple-500 text-white cursor-pointer"
        >
          {theme === "light" ? (
            <>
              <FaMoon className="w-5 h-5" /> Dark Mode
            </>
          ) : (
            <>
              <FaSun className="w-5 h-5" /> Light Mode
            </>
          )}
        </button>
      </div>
    </header>
  );
}

export default Header;
