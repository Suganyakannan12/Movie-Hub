// src/components/Navbar.jsx
import React from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 w-full z-20 bg-black bg-opacity-70 backdrop-blur-lg text-white p-4 flex justify-between items-center shadow-md">
      <Link to="/" className="text-2xl font-bold text-red-500">
        🎥 MovieHub
      </Link>

      <div className="flex gap-6 text-gray-300">
        <Link to="/" className={location.pathname === "/" ? "text-white font-semibold" : ""}>
          Home
        </Link>
        <Link
          to="/moviehub"
          className={location.pathname === "/moviehub" ? "text-white font-semibold" : ""}
        >
          Movie Hub
        </Link>
        <Link
          to="/watchlist"
          className={location.pathname === "/watchlist" ? "text-white font-semibold" : ""}
        >
          Watchlist
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;